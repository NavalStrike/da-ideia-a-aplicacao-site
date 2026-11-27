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
