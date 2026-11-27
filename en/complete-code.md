# Technical Annex — the complete code

[← Back to the start](./)

**Goal:** have all the code the tutorial uses in one place, so you can copy it, compare it and test it without needing anything else.

Everything in this annex has been run: the SQL passes the 40 automated tests in section A4; the app builds and passes the tests in section A3 with the versions listed in A2. An earlier version of the same design (before the order-status rules), in the Portuguese edition, also passed 39 tests on a real Supabase project on 18/11/2026.

## A1 — The complete SQL for Step 7

Paste it all at once into the Supabase **SQL Editor**, in a new project, and click **Run**. Then run the sample products from Step 7.4.

> **✅ DON'T TRY TO MEMORISE THIS CODE**
>
> The goal isn't to learn it by heart. Focus on:
>
> - understanding what it does;
> - spotting the main parts;
> - explaining the logic to the AI.
>
> Nobody memorises all of this code.

```sql
-- =====================================================================
-- Grandma Leila's Boutique — database (version 2)
-- Run it all at once in the Supabase SQL Editor.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. PROFILES: who is a customer and who is an admin
-- ---------------------------------------------------------------------
create table public.profiles (
  id        uuid primary key
      references auth.users(id) on delete cascade,
  role     text not null default 'customer'
      check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

-- Automatically creates a "customer" profile for every new account
create function public.create_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_user_created
  after insert on auth.users
  for each row execute function public.create_profile();

-- Asks "is the signed-in user an admin?"
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------
-- 2. PRODUCTS: what the boutique sells
-- ---------------------------------------------------------------------
create table public.products (
  id        bigint generated always as identity primary key,
  name      text not null check (length(name) between 2 and 80),
  price     numeric(10,2) not null check (price >= 0),
  stock     int not null default 0 check (stock >= 0),
  photo_url  text,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 3. ORDERS and ITEMS
-- ---------------------------------------------------------------------
create table public.orders (
  id                 bigint generated always as identity primary key,
  customer_id         uuid not null
      references auth.users(id) on delete cascade,
  address             text not null
      check (length(address) between 5 and 200),
  status             text not null default 'new'
                     check (status in ('new', 'preparing', 'shipped',
                         'delivered', 'cancelled')),
  total              numeric(10,2) not null default 0
      check (total >= 0),
  idempotency_key uuid not null,
  created_at          timestamptz not null default now(),
  unique (customer_id, idempotency_key)
);

create table public.order_items (
  id             bigint generated always as identity primary key,
  order_id   bigint not null
      references public.orders(id) on delete cascade,
  product_id     bigint not null references public.products(id),
  quantity     int not null check (quantity between 1 and 20),
  unit_price numeric(10,2) not null check (unit_price >= 0)
);

create index on public.orders (customer_id);
create index on public.order_items (order_id);
create index on public.order_items (product_id);

-- ---------------------------------------------------------------------
-- 4. THE ONLY WAY TO CREATE AN ORDER
-- All in one transaction: either everything works, or nothing is saved.
-- ---------------------------------------------------------------------
create function public.create_order(p_address text, p_items jsonb,
    p_key uuid)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_customer uuid := auth.uid();
  v_id      bigint;
  v_total   numeric(10,2) := 0;
  v_item    record;
  v_product public.products%rowtype;
begin
  if v_customer is null then
    raise exception 'Sign in to place an order.';
  end if;

  -- Idempotency: if this customer already used this key, return the
  -- same order
  select id into v_id from public.orders
   where customer_id = v_customer and idempotency_key = p_key;
  if found then
    return v_id;
  end if;

  if p_address is null
      or length(trim(p_address)) not between 5 and 200 then
    raise exception 'Enter an address between 5 and 200 characters.';
  end if;

  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) = 0
         or jsonb_array_length(p_items) > 20 then
    raise exception 'The basket is empty or invalid.';
  end if;

  begin
    insert into public.orders (customer_id, address, idempotency_key)
    values (v_customer, trim(p_address), p_key)
    returning id into v_id;
  exception when unique_violation then
    -- Two clicks at almost the same time: return the order that won
    select id into v_id from public.orders
     where customer_id = v_customer and idempotency_key = p_key;
    return v_id;
  end;

  for v_item in
    select (e ->> 'product_id')::bigint as product_id,
           (e ->> 'quantity')::int    as quantity
      from jsonb_array_elements(p_items) as e
     order by 1               -- fixed order avoids deadlocks
  loop
    if v_item.quantity is null
        or v_item.quantity not between 1 and 20 then
      raise exception 'Invalid quantity.';
    end if;

    -- Locks the product row until the end of the transaction
    select * into v_product from public.products
     where id = v_item.product_id and active
     for update;
    if not found then
      raise exception 'One of the items is no longer available.';
    end if;

    if v_product.stock < v_item.quantity then
      raise exception 'Not enough stock: %', v_product.name;
    end if;

    update public.products set stock = stock - v_item.quantity
     where id = v_product.id;

    insert into public.order_items (order_id, product_id, quantity,
        unit_price)
    values (v_id, v_product.id, v_item.quantity, v_product.price);

    v_total := v_total + v_product.price * v_item.quantity;
  end loop;

  update public.orders set total = v_total where id = v_id;
  return v_id;
end;
$$;

-- ---------------------------------------------------------------------
-- 4b. STATUS RULES: an order only moves forward
--     new -> preparing -> shipped -> delivered
--     It can only be cancelled while it is "new" or "preparing",
--     and cancelling puts the items back in stock.
-- ---------------------------------------------------------------------
create function public.check_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = old.status then
    return new;
  end if;

  if not (
       (old.status = 'new'
          and new.status in ('preparing', 'cancelled'))
    or (old.status = 'preparing'
          and new.status in ('shipped', 'cancelled'))
    or (old.status = 'shipped'
          and new.status = 'delivered')
  ) then
    raise exception 'An order cannot go from "%" to "%".',
      old.status, new.status;
  end if;

  if new.status = 'cancelled' then
    -- puts the items back in stock (adds up repeated items first)
    update public.products p
       set stock = p.stock + i.total_quantity
      from (select product_id, sum(quantity) as total_quantity
              from public.order_items
             where order_id = new.id
             group by product_id) i
     where p.id = i.product_id;
  end if;

  return new;
end;
$$;

create trigger before_status_change
  before update of status on public.orders
  for each row execute function public.check_status_change();

-- ---------------------------------------------------------------------
-- 5. PERMISSIONS (GRANT): which doors exist for each role
--    Close everything first; then open only what is needed.
-- ---------------------------------------------------------------------
revoke all on public.profiles, public.products, public.orders,
    public.order_items
  from anon, authenticated;
grant select on public.products to anon, authenticated;
-- admin only, via RLS
grant insert, update, delete on public.products to authenticated;
grant select on public.orders, public.order_items to authenticated;
-- admin only, via RLS
grant update (status) on public.orders to authenticated;
grant select on public.profiles to authenticated;

revoke execute on function public.create_order(text, jsonb, uuid)
    from public, anon;
grant  execute on function public.create_order(text, jsonb, uuid)
    to authenticated;
revoke execute on function public.is_admin() from public;
grant  execute on function public.is_admin() to anon, authenticated;
revoke execute on function public.create_profile() from public, anon,
    authenticated;
revoke execute on function public.check_status_change() from public,
    anon, authenticated;

-- ---------------------------------------------------------------------
-- 6. RLS: who gets through each door
-- ---------------------------------------------------------------------
alter table public.profiles          enable row level security;
alter table public.products        enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;

create policy "everyone sees their own profile; admin sees all"
    on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

create policy "active products are public; admin sees all"
    on public.products
  for select to anon, authenticated
  using (active or (select public.is_admin()));

create policy "admin creates products" on public.products
  for insert to authenticated with check ((select public.is_admin()));
create policy "admin updates products" on public.products
  for update to authenticated
  using ((select public.is_admin()))
      with check ((select public.is_admin()));
create policy "admin deletes products" on public.products
  for delete to authenticated using ((select public.is_admin()));

create policy "customers see their own orders; admin sees all"
    on public.orders
  for select to authenticated
  using (customer_id = (select auth.uid())
      or (select public.is_admin()));

create policy "admin changes the status" on public.orders
  for update to authenticated
  using ((select public.is_admin()))
      with check ((select public.is_admin()));

create policy "customers see their own items; admin sees all"
    on public.order_items
  for select to authenticated
  using (
    (select public.is_admin())
    or exists (select 1 from public.orders e
                where e.id = order_id
                    and e.customer_id = (select auth.uid()))
  );
```

## A2 — Tested versions (package.json)

If something doesn't work, compare the versions in your `package.json` with these:

> **✅ DON'T TRY TO MEMORISE THIS CODE**
>
> The goal isn't to learn it by heart. Focus on:
>
> - understanding what it does;
> - spotting the main parts;
> - explaining the logic to the AI.
>
> Nobody memorises all of this code.

```json
{
  "name": "boutique-leila",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.119.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.1.2",
    "oxlint": "^1.90.0",
    "vite": "^8.3.6",
    "vite-plugin-pwa": "^2.0.0",
    "vitest": "^5.1.1"
  }
}
```

## A3 — The app files not shown in Step 8

**src/components/Login.jsx** — requests the sign-in link by email

> **✅ DON'T TRY TO MEMORISE THIS CODE**
>
> The goal isn't to learn it by heart. Focus on:
>
> - understanding what it does;
> - spotting the main parts;
> - explaining the logic to the AI.
>
> Nobody memorises all of this code.

```jsx
import { useState } from 'react'
import { supabase } from '../supabase'

export default function Login({ notify }) {
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)

  async function requestLink(e) {
    e.preventDefault()
    setSending(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    })
    setSending(false)
    notify(
      error
        ? 'Could not send the link. Try again in a little while.'
        : 'Open the link we sent to your email.',
    )
  }

  return (
    <form onSubmit={requestLink}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Your email"
        required
        autoComplete="email"
      />
      <button disabled={sending}>
        {sending ? 'Sending…' : 'Get sign-in link'}
      </button>
    </form>
  )
}
```

**src/components/Catalog.jsx** — shows the items

*✅ The same goes for the next block: don't memorise it; read it to understand what it does.*

```jsx
import { money } from '../rules'

export default function Catalog({ products, basket, add }) {
  if (products.length === 0) return <p>No items available yet.</p>
  return (
    <section className="grid">
      {products.map(p => {
        const inBasket = basket[p.id] || 0
        const soldOut = p.stock === 0
        return (
          <article key={p.id} className="card">
            <h2>{p.name}</h2>
            <p>{money(p.price)}</p>
            <button
              onClick={() => add(p)}
              disabled={soldOut || inBasket >= p.stock}
            >
              {soldOut ? 'Sold out' : `+ Add (${inBasket})`}
            </button>
          </article>
        )
      })}
    </section>
  )
}
```

**src/useOnline.js** — tells whether there is an internet connection

*✅ The same goes for the next block: don't memorise it; read it to understand what it does.*

```js
import { useEffect, useState } from 'react'

// Tells whether the phone is connected to the internet right now.
export function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const goOnline = () => setOnline(true)
    const goOffline = () => setOnline(false)
    window.addEventListener('online', goOnline)
    window.addEventListener('offline', goOffline)
    return () => {
      window.removeEventListener('online', goOnline)
      window.removeEventListener('offline', goOffline)
    }
  }, [])
  return online
}
```

**src/rules.test.js** — the tests behind `npm test`

*✅ The same goes for the next block: don't memorise it; read it to understand what it does.*

```js
import { describe, expect, test } from 'vitest'
import { itemsToSend, basketTotal, validateOrder, money } from './rules'

const products = [
  { id: 1, price: '45.00' },
  { id: 2, price: '60.00' },
]

describe('basket rules', () => {
  test('total adds price × quantity', () => {
    expect(basketTotal({ 1: 2, 2: 1 }, products)).toBe(150)
  })
  test('empty basket is refused', () => {
    expect(validateOrder({}, '12 Flower Street')).toBe(
      'Pick at least one item.',
    )
  })
  test('short address is refused', () => {
    expect(validateOrder({ 1: 1 }, 'St')).toBe(
      'Enter the delivery address.',
    )
  })
  test('valid order passes', () => {
    expect(validateOrder({ 1: 1 }, '12 Flower Street')).toBeNull()
  })
  test('items in the function format', () => {
    expect(itemsToSend({ 1: 2, 2: 0 })).toEqual([
      { product_id: 1, quantity: 2 },
    ])
  })
  test('money is shown in US dollars', () => {
    expect(money(45)).toBe('$45.00')
  })
})
```

## A4 — Automated database security tests

This script runs the SQL from A1 on a test PostgreSQL database, inside your own computer (with the PGlite library), and checks 40 rules: profiles, products, orders, duplicates, stock, admin and deleted account. It doesn't touch your Supabase project.

1.  In a new folder, save the SQL from A1 as `schema.sql` and the SQL from Step 7.4 as `seed.sql`.
2.  Save the script below as `tests.mjs` in the same folder.
3.  In the terminal: `npm install @electric-sql/pglite` and then `node tests.mjs`.
4.  The last line should say `40 passed, 0 failed`.

> **✅ DON'T TRY TO MEMORISE THIS CODE**
>
> The goal isn't to learn it by heart. Focus on:
>
> - understanding what it does;
> - spotting the main parts;
> - explaining the logic to the AI.
>
> Nobody memorises all of this code.

```js
// Tests for the Step 7 SQL in PGlite, with Supabase's auth layer
// imitated.
import { PGlite } from '@electric-sql/pglite'
import fs from 'fs'
const db = new PGlite()
let pass = 0,
  fail = 0
const A = '00000000-0000-0000-0000-00000000000a'
const B = '00000000-0000-0000-0000-00000000000b'
const ADM = '00000000-0000-0000-0000-0000000000ad'
const K1 = '11111111-1111-1111-1111-111111111111'
const K2 = '22222222-2222-2222-2222-222222222222'
const K3 = '33333333-3333-3333-3333-333333333333'

async function run(sql) {
  const r = await db.exec(sql)
  return r.at(-1)?.rows ?? []
}
function as(role, uid) {
  return `reset role; select set_config('request.jwt.claim.sub','${uid ?? ''}',false); set role ${role};`
}
async function expect(label, sql, check) {
  let ok, info
  try {
    const rows = await run(sql)
    ok = check.ok ? check.ok(rows) : !check.err
    info = JSON.stringify(rows).slice(0, 120)
  } catch (e) {
    ok =
      !!check.err &&
      (check.err === true || e.message.includes(check.err))
    info = 'ERROR: ' + e.message
  }
  ok ? pass++ : fail++
  console.log(ok ? 'PASS' : 'FAIL', '|', label, '|', info)
}

await db.exec(`
create role anon nologin; create role authenticated nologin;
create schema auth;
create table auth.users (id uuid primary key, email text);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
grant usage on schema auth to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;
grant usage on schema public to anon, authenticated;
`)
await db.exec(
  fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'),
)
await db.exec(
  fs.readFileSync(new URL('./seed.sql', import.meta.url), 'utf8'),
)
await db.exec(`insert into auth.users values ('${A}','a@x.pt'),('${B}','b@x.pt'),('${ADM}','leila@x.pt');
update public.profiles set role='admin' where id='${ADM}';`)

console.log('--- Profiles')
await expect(
  'Trigger created 3 profiles',
  `select count(*)::int n from public.profiles`,
  { ok: r => r[0].n === 3 },
)
await expect(
  'A only sees their own profile',
  as('authenticated', A) + `select id from public.profiles`,
  { ok: r => r.length === 1 && r[0].id === A },
)
await expect(
  'A cannot promote themselves to admin',
  as('authenticated', A) +
    `update public.profiles set role='admin' where id='${A}'`,
  { err: 'permission denied' },
)

console.log('--- Products')
await expect(
  'Anonymous sees 4 active products',
  as('anon') + `select id from public.products`,
  { ok: r => r.length === 4 },
)
await expect(
  'Anonymous cannot change prices',
  as('anon') + `update public.products set price=1`,
  { err: 'permission denied' },
)
await expect(
  'Customer cannot change prices (0 rows)',
  as('authenticated', A) +
    `update public.products set price=1 returning id`,
  { ok: r => r.length === 0 },
)
await expect(
  'Customer cannot create products',
  as('authenticated', A) +
    `insert into public.products (name,price) values ('Falso',1)`,
  { err: 'row-level security' },
)
await expect(
  'Admin creates an inactive product',
  as('authenticated', ADM) +
    `insert into public.products (name,price,stock,active) values ('Gorro',15,5,false) returning id`,
  { ok: r => r.length === 1 },
)
await expect(
  'Anonymous does not see the inactive one',
  as('anon') + `select id from public.products where name='Gorro'`,
  { ok: r => r.length === 0 },
)
await expect(
  'Admin sees the inactive one',
  as('authenticated', ADM) +
    `select id from public.products where name='Gorro'`,
  { ok: r => r.length === 1 },
)

const gorro = (
  await run(
    `reset role; select id from public.products where name='Gorro'`,
  )
)[0].id
console.log('--- Orders')
await expect(
  'Customer cannot insert orders directly',
  as('authenticated', A) +
    `insert into public.orders (customer_id,address,idempotency_key) values ('${A}','Rua 1 abc','${K1}')`,
  { err: 'permission denied' },
)
await expect(
  'Customer cannot insert items directly',
  as('authenticated', A) +
    `insert into public.order_items (order_id,product_id,quantity,unit_price) values (1,1,1,0)`,
  { err: 'permission denied' },
)
await expect(
  'Anonymous cannot order',
  as('anon') +
    `select public.create_order('12 Flower Street','[{"product_id":1,"quantity":1}]','${K1}')`,
  { err: 'permission denied' },
)
await expect(
  'A orders 2 dresses + 1 cardigan',
  as('authenticated', A) +
    `select public.create_order('12 Flower Street','[{"product_id":1,"quantity":2},{"product_id":2,"quantity":1}]','${K1}') id`,
  { ok: r => r[0].id === 1 },
)
await expect(
  'Total calculated on the server = 150.00',
  as('authenticated', A) + `select total from public.orders where id=1`,
  {
    ok: r =>
      String(r[0].total) === '150.00' || Number(r[0].total) === 150,
  },
)
await expect(
  'Unit price recorded (45 and 60)',
  as('authenticated', A) +
    `select unit_price from public.order_items where order_id=1 order by product_id`,
  { ok: r => r.map(x => Number(x.unit_price)).join() === '45,60' },
)
await expect(
  'Stock reduced (14→12, 8→7)',
  as('authenticated', ADM) +
    `select stock from public.products where id in (1,2) order by id`,
  { ok: r => r.map(x => x.stock).join() === '12,7' },
)
await expect(
  'Repeating the same key returns the same order',
  as('authenticated', A) +
    `select public.create_order('12 Flower Street','[{"product_id":1,"quantity":2}]','${K1}') id`,
  { ok: r => r[0].id === 1 },
)
await expect(
  '...and does not reduce stock again',
  as('authenticated', ADM) +
    `select stock from public.products where id=1`,
  { ok: r => r[0].stock === 12 },
)
await expect(
  'Not enough stock: 20 cardigans (7 in stock)',
  as('authenticated', A) +
    `select public.create_order('12 Flower Street','[{"product_id":2,"quantity":20}]','${K2}')`,
  { err: 'Not enough stock' },
)
await expect(
  'A failure halfway leaves no empty order',
  as('authenticated', ADM) +
    `select count(*)::int n from public.orders`,
  { ok: r => r[0].n === 1 },
)
await expect(
  'Quantity -5 refused',
  as('authenticated', A) +
    `select public.create_order('12 Flower Street','[{"product_id":1,"quantity":-5}]','${K2}')`,
  { err: 'Invalid quantity' },
)
await expect(
  'Inactive product refused',
  as('authenticated', A) +
    `select public.create_order('12 Flower Street','[{"product_id":${gorro},"quantity":1}]','${K2}')`,
  { err: 'no longer available' },
)
await expect(
  'Empty basket refused',
  as('authenticated', A) +
    `select public.create_order('12 Flower Street','[]','${K2}')`,
  { err: 'basket is empty' },
)
await expect(
  'Short address refused',
  as('authenticated', A) +
    `select public.create_order('St','[{"product_id":1,"quantity":1}]','${K2}')`,
  { err: 'Enter an address' },
)
await expect(
  'B orders 1 scarf',
  as('authenticated', B) +
    `select public.create_order('5 Central Avenue','[{"product_id":3,"quantity":1}]','${K3}') id`,
  { ok: r => r[0].id >= 2 },
)
await expect(
  'B only sees their own order',
  as('authenticated', B) + `select customer_id from public.orders`,
  { ok: r => r.length === 1 && r[0].customer_id === B },
)
await expect(
  "B does not see A's items",
  as('authenticated', B) +
    `select * from public.order_items where order_id=1`,
  { ok: r => r.length === 0 },
)
await expect(
  'A cannot change their order status',
  as('authenticated', A) +
    `update public.orders set status='delivered' returning id`,
  { ok: r => r.length === 0 },
)
await expect(
  'A cannot change the total (no column permission)',
  as('authenticated', A) + `update public.orders set total=0`,
  { err: 'permission denied' },
)
await expect(
  'A cannot delete orders',
  as('authenticated', A) + `delete from public.orders`,
  { err: 'permission denied' },
)
await expect(
  'Admin sees every order',
  as('authenticated', ADM) + `select id from public.orders`,
  { ok: r => r.length === 2 },
)
await expect(
  'Admin moves order 1 from "new" to "preparing"',
  as('authenticated', ADM) +
    `update public.orders set status='preparing' where id=1 returning status`,
  { ok: r => r[0].status === 'preparing' },
)
await expect(
  'Admin cannot move it back to "new"',
  as('authenticated', ADM) +
    `update public.orders set status='new' where id=1`,
  { err: 'cannot go from' },
)
await expect(
  'Admin moves it to "shipped"',
  as('authenticated', ADM) +
    `update public.orders set status='shipped' where id=1 returning status`,
  { ok: r => r[0].status === 'shipped' },
)
await expect(
  'Admin cannot cancel a shipped order',
  as('authenticated', ADM) +
    `update public.orders set status='cancelled' where id=1`,
  { err: 'cannot go from' },
)
await expect(
  'Admin cannot set a made-up status',
  as('authenticated', ADM) +
    `update public.orders set status='lost' where id=1`,
  { err: true },
)
await expect(
  "Cancelling B's order puts the scarf back in stock (25)",
  as('authenticated', ADM) +
    `update public.orders set status='cancelled' where customer_id='${B}'; select stock from public.products where id=3`,
  { ok: r => r[0].stock === 25 },
)
await expect(
  'Admin cannot change the total',
  as('authenticated', ADM) +
    `update public.orders set total=1 where id=1`,
  { err: 'permission denied' },
)

console.log('--- Deleted account (deletion request)')
await expect(
  "Deleting B's account removes profile and orders",
  `reset role; delete from auth.users where id='${B}'; select (select count(*) from public.orders where customer_id='${B}')::int n`,
  { ok: r => r[0].n === 0 },
)

console.log(`\n${pass} passed, ${fail} failed`)
```
