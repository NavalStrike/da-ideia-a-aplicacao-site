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
