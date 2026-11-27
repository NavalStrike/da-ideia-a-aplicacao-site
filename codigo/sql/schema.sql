-- =====================================================================
-- Boutique da Avó Leila — base de dados (versão 2)
-- Corre tudo de uma vez no SQL Editor do Supabase.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. PERFIS: quem é cliente e quem é administrador
-- ---------------------------------------------------------------------
create table public.perfis (
  id        uuid primary key
      references auth.users(id) on delete cascade,
  papel     text not null default 'cliente'
      check (papel in ('cliente', 'admin')),
  criado_em timestamptz not null default now()
);

-- Cria um perfil "cliente" automaticamente para cada conta nova
create function public.criar_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.perfis (id) values (new.id);
  return new;
end;
$$;

create trigger ao_criar_utilizador
  after insert on auth.users
  for each row execute function public.criar_perfil();

-- Pergunta "o utilizador com sessão iniciada é administrador?"
create function public.e_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.perfis
    where id = (select auth.uid()) and papel = 'admin'
  );
$$;

-- ---------------------------------------------------------------------
-- 2. PRODUTOS: o que a boutique vende
-- ---------------------------------------------------------------------
create table public.produtos (
  id        bigint generated always as identity primary key,
  nome      text not null check (length(nome) between 2 and 80),
  preco     numeric(10,2) not null check (preco >= 0),
  stock     int not null default 0 check (stock >= 0),
  foto_url  text,
  ativo     boolean not null default true,
  criado_em timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 3. ENCOMENDAS e ITENS
-- ---------------------------------------------------------------------
create table public.encomendas (
  id                 bigint generated always as identity primary key,
  cliente_id         uuid not null
      references auth.users(id) on delete cascade,
  morada             text not null
      check (length(morada) between 5 and 200),
  estado             text not null default 'nova'
                     check (estado in ('nova', 'a preparar', 'enviada',
                         'entregue', 'cancelada')),
  total              numeric(10,2) not null default 0
      check (total >= 0),
  chave_idempotencia uuid not null,
  criado_em          timestamptz not null default now(),
  unique (cliente_id, chave_idempotencia)
);

create table public.itens_encomenda (
  id             bigint generated always as identity primary key,
  encomenda_id   bigint not null
      references public.encomendas(id) on delete cascade,
  produto_id     bigint not null references public.produtos(id),
  quantidade     int not null check (quantidade between 1 and 20),
  preco_unitario numeric(10,2) not null check (preco_unitario >= 0)
);

create index on public.encomendas (cliente_id);
create index on public.itens_encomenda (encomenda_id);
create index on public.itens_encomenda (produto_id);

-- ---------------------------------------------------------------------
-- 4. A ÚNICA FORMA DE CRIAR UMA ENCOMENDA
--    Tudo numa transação: ou corre tudo bem, ou nada fica gravado.
-- ---------------------------------------------------------------------
create function public.criar_encomenda(p_morada text, p_itens jsonb,
    p_chave uuid)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_cliente uuid := auth.uid();
  v_id      bigint;
  v_total   numeric(10,2) := 0;
  v_item    record;
  v_produto public.produtos%rowtype;
begin
  if v_cliente is null then
    raise exception 'Inicia sessão para encomendar.';
  end if;

  -- Idempotência: se esta chave já foi usada por este cliente, devolve
  -- a mesma encomenda
  select id into v_id from public.encomendas
   where cliente_id = v_cliente and chave_idempotencia = p_chave;
  if found then
    return v_id;
  end if;

  if p_morada is null
      or length(trim(p_morada)) not between 5 and 200 then
    raise exception 'Indica uma morada com 5 a 200 caracteres.';
  end if;

  if p_itens is null or jsonb_typeof(p_itens) <> 'array'
     or jsonb_array_length(p_itens) = 0
         or jsonb_array_length(p_itens) > 20 then
    raise exception 'O cesto está vazio ou é inválido.';
  end if;

  begin
    insert into public.encomendas (cliente_id, morada,
        chave_idempotencia)
    values (v_cliente, trim(p_morada), p_chave)
    returning id into v_id;
  exception when unique_violation then
    -- Dois cliques quase ao mesmo tempo: devolve a encomenda que ganhou
    select id into v_id from public.encomendas
     where cliente_id = v_cliente and chave_idempotencia = p_chave;
    return v_id;
  end;

  for v_item in
    select (e ->> 'produto_id')::bigint as produto_id,
           (e ->> 'quantidade')::int    as quantidade
      from jsonb_array_elements(p_itens) as e
     order by 1               -- ordem fixa evita bloqueios cruzados
  loop
    if v_item.quantidade is null
        or v_item.quantidade not between 1 and 20 then
      raise exception 'Quantidade inválida.';
    end if;

    -- Bloqueia a linha do produto até ao fim da transação
    select * into v_produto from public.produtos
     where id = v_item.produto_id and ativo
     for update;
    if not found then
      raise exception 'Uma das peças já não está disponível.';
    end if;

    if v_produto.stock < v_item.quantidade then
      raise exception 'Stock insuficiente: %', v_produto.nome;
    end if;

    update public.produtos set stock = stock - v_item.quantidade
     where id = v_produto.id;

    insert into public.itens_encomenda (encomenda_id, produto_id,
        quantidade, preco_unitario)
    values (v_id, v_produto.id, v_item.quantidade, v_produto.preco);

    v_total := v_total + v_produto.preco * v_item.quantidade;
  end loop;

  update public.encomendas set total = v_total where id = v_id;
  return v_id;
end;
$$;

-- ---------------------------------------------------------------------
-- 4b. REGRAS DO ESTADO: uma encomenda só anda para a frente
--     nova -> a preparar -> enviada -> entregue
--     Só pode ser cancelada enquanto está "nova" ou "a preparar",
--     e cancelar devolve as peças ao stock.
-- ---------------------------------------------------------------------
create function public.verificar_mudanca_estado()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.estado = old.estado then
    return new;
  end if;

  if not (
       (old.estado = 'nova'
          and new.estado in ('a preparar', 'cancelada'))
    or (old.estado = 'a preparar'
          and new.estado in ('enviada', 'cancelada'))
    or (old.estado = 'enviada'
          and new.estado = 'entregue')
  ) then
    raise exception 'Uma encomenda não pode passar de "%" para "%".',
      old.estado, new.estado;
  end if;

  if new.estado = 'cancelada' then
    -- devolve as peças ao stock (soma primeiro as peças repetidas)
    update public.produtos p
       set stock = p.stock + i.quantidade_total
      from (select produto_id, sum(quantidade) as quantidade_total
              from public.itens_encomenda
             where encomenda_id = new.id
             group by produto_id) i
     where p.id = i.produto_id;
  end if;

  return new;
end;
$$;

create trigger antes_de_mudar_estado
  before update of estado on public.encomendas
  for each row execute function public.verificar_mudanca_estado();

-- ---------------------------------------------------------------------
-- 5. PERMISSÕES (GRANT): que portas existem para cada papel
--    Primeiro fecha tudo; depois abre só o necessário.
-- ---------------------------------------------------------------------
revoke all on public.perfis, public.produtos, public.encomendas,
    public.itens_encomenda
  from anon, authenticated;
grant select on public.produtos to anon, authenticated;
-- só admin, pela RLS
grant insert, update, delete on public.produtos to authenticated;
grant select on public.encomendas, public.itens_encomenda
    to authenticated;
-- só admin, pela RLS
grant update (estado) on public.encomendas to authenticated;
grant select on public.perfis to authenticated;

revoke execute on function public.criar_encomenda(text, jsonb, uuid)
    from public, anon;
grant  execute on function public.criar_encomenda(text, jsonb, uuid)
    to authenticated;
revoke execute on function public.e_admin() from public;
grant  execute on function public.e_admin() to anon, authenticated;
revoke execute on function public.criar_perfil() from public, anon,
    authenticated;
revoke execute on function public.verificar_mudanca_estado()
    from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- 6. RLS: quem passa por cada porta
-- ---------------------------------------------------------------------
alter table public.perfis          enable row level security;
alter table public.produtos        enable row level security;
alter table public.encomendas      enable row level security;
alter table public.itens_encomenda enable row level security;

create policy "cada um ve o seu perfil; admin ve todos" on public.perfis
  for select to authenticated
  using (id = (select auth.uid()) or (select public.e_admin()));

create policy "produtos ativos sao publicos; admin ve todos"
    on public.produtos
  for select to anon, authenticated
  using (ativo or (select public.e_admin()));

create policy "admin cria produtos" on public.produtos
  for insert to authenticated with check ((select public.e_admin()));
create policy "admin altera produtos" on public.produtos
  for update to authenticated
  using ((select public.e_admin()))
      with check ((select public.e_admin()));
create policy "admin apaga produtos" on public.produtos
  for delete to authenticated using ((select public.e_admin()));

create policy "cliente ve as suas encomendas; admin ve todas"
    on public.encomendas
  for select to authenticated
  using (cliente_id = (select auth.uid()) or (select public.e_admin()));

create policy "admin muda o estado" on public.encomendas
  for update to authenticated
  using ((select public.e_admin()))
      with check ((select public.e_admin()));

create policy "cliente ve os seus itens; admin ve todos"
    on public.itens_encomenda
  for select to authenticated
  using (
    (select public.e_admin())
    or exists (select 1 from public.encomendas e
                where e.id = encomenda_id
                    and e.cliente_id = (select auth.uid()))
  );
