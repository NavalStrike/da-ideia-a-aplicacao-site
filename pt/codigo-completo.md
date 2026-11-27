# Anexo Técnico — o código completo

[← Voltar ao início](../)


**Objetivo:** ter num só sítio todo o código que o tutorial usa, para copiares, comparares e testares sem precisares de mais nada.

Tudo o que está neste anexo foi executado: o SQL passa os 40 testes automáticos da secção A4 (uma versão anterior, sem as regras do estado das encomendas, passou 39 testes num projeto Supabase real a 18/11/2026); a app compila e passa os testes da secção A3 com as versões indicadas em A2.

## A1 — O SQL completo do Passo 7

Cola tudo de uma vez no **SQL Editor** do Supabase, num projeto novo, e carrega em **Run**. Depois corre os produtos de exemplo do Passo 7.4.

> **✅ NÃO TENTES MEMORIZAR ESTE CÓDIGO**
>
> O objetivo não é decorar. Concentra-te em:
>
> - perceber o que faz;
> - identificar as partes principais;
> - explicar a lógica à IA.
>
> Ninguém memoriza todo este código.

```sql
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
```

## A2 — Versões testadas (package.json)

Se algo não funcionar, compara as versões do teu `package.json` com estas:

> **✅ NÃO TENTES MEMORIZAR ESTE CÓDIGO**
>
> O objetivo não é decorar. Concentra-te em:
>
> - perceber o que faz;
> - identificar as partes principais;
> - explicar a lógica à IA.
>
> Ninguém memoriza todo este código.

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

## A3 — Os ficheiros da app que não aparecem no Passo 8

**src/componentes/Entrar.jsx** — pede o link de acesso por e-mail

> **✅ NÃO TENTES MEMORIZAR ESTE CÓDIGO**
>
> O objetivo não é decorar. Concentra-te em:
>
> - perceber o que faz;
> - identificar as partes principais;
> - explicar a lógica à IA.
>
> Ninguém memoriza todo este código.

```jsx
import { useState } from 'react'
import { supabase } from '../supabase'

export default function Entrar({ aviso }) {
  const [email, setEmail] = useState('')
  const [aEnviar, setAEnviar] = useState(false)

  async function pedirLink(e) {
    e.preventDefault()
    setAEnviar(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    })
    setAEnviar(false)
    aviso(
      error
        ? 'Não foi possível enviar o link. Tenta daqui a pouco.'
        : 'Abre o link que enviámos para o teu e-mail.',
    )
  }

  return (
    <form onSubmit={pedirLink}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="O teu e-mail"
        required
        autoComplete="email"
      />
      <button disabled={aEnviar}>
        {aEnviar ? 'A enviar…' : 'Receber link de acesso'}
      </button>
    </form>
  )
}
```

**src/componentes/Catalogo.jsx** — mostra as peças

*✅ O mesmo vale para o bloco seguinte: não o memorizes; lê-o para perceberes o que faz.*

```jsx
import { dinheiro } from '../regras'

export default function Catalogo({ produtos, cesto, adicionar }) {
  if (produtos.length === 0)
    return <p>Ainda não há peças disponíveis.</p>
  return (
    <section className="grelha">
      {produtos.map(p => {
        const noCesto = cesto[p.id] || 0
        const esgotado = p.stock === 0
        return (
          <article key={p.id} className="cartao">
            <h2>{p.nome}</h2>
            <p>{dinheiro(p.preco)}</p>
            <button
              onClick={() => adicionar(p)}
              disabled={esgotado || noCesto >= p.stock}
            >
              {esgotado ? 'Esgotado' : `+ Adicionar (${noCesto})`}
            </button>
          </article>
        )
      })}
    </section>
  )
}
```

**src/useOnline.js** — diz se há ligação à internet

*✅ O mesmo vale para o bloco seguinte: não o memorizes; lê-o para perceberes o que faz.*

```js
import { useEffect, useState } from 'react'

// Diz se o telemóvel tem ligação à internet neste momento.
export function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const ligar = () => setOnline(true)
    const desligar = () => setOnline(false)
    window.addEventListener('online', ligar)
    window.addEventListener('offline', desligar)
    return () => {
      window.removeEventListener('online', ligar)
      window.removeEventListener('offline', desligar)
    }
  }, [])
  return online
}
```

**src/regras.test.js** — os testes de `npm test`

*✅ O mesmo vale para o bloco seguinte: não o memorizes; lê-o para perceberes o que faz.*

```js
import { describe, expect, test } from 'vitest'
import {
  dinheiro,
  itensParaEnviar,
  totalDoCesto,
  validarEncomenda,
} from './regras'

const produtos = [
  { id: 1, preco: '45.00' },
  { id: 2, preco: '60.00' },
]

describe('regras do cesto', () => {
  test('total soma preço × quantidade', () => {
    expect(totalDoCesto({ 1: 2, 2: 1 }, produtos)).toBe(150)
  })
  test('cesto vazio é recusado', () => {
    expect(validarEncomenda({}, 'Rua das Flores 12')).toBe(
      'Escolhe pelo menos uma peça.',
    )
  })
  test('morada curta é recusada', () => {
    expect(validarEncomenda({ 1: 1 }, 'Rua')).toBe(
      'Indica a morada de entrega.',
    )
  })
  test('encomenda válida passa', () => {
    expect(validarEncomenda({ 1: 1 }, 'Rua das Flores 12')).toBeNull()
  })
  test('itens no formato da função', () => {
    expect(itensParaEnviar({ 1: 2, 2: 0 })).toEqual([
      { produto_id: 1, quantidade: 2 },
    ])
  })
  test('o dinheiro aparece com duas casas decimais', () => {
    expect(dinheiro(45)).toMatch(/45,00/)
  })
})
```

## A4 — Testes automáticos de segurança da base de dados

Este script corre o SQL de A1 numa base de dados PostgreSQL de teste, dentro do teu computador (com a biblioteca PGlite), e confirma 40 regras: perfis, produtos, encomendas, duplicados, stock, admin e conta apagada. Não toca no teu projeto Supabase.

1.  Numa pasta nova, guarda o SQL de A1 como `schema.sql` e o SQL do Passo 7.4 como `seed.sql`.
2.  Guarda o script abaixo como `testes.mjs` na mesma pasta.
3.  No terminal: `npm install @electric-sql/pglite` e depois `node testes.mjs`.
4.  A última linha deve dizer `40 passam, 0 falham`.

> **✅ NÃO TENTES MEMORIZAR ESTE CÓDIGO**
>
> O objetivo não é decorar. Concentra-te em:
>
> - perceber o que faz;
> - identificar as partes principais;
> - explicar a lógica à IA.
>
> Ninguém memoriza todo este código.

```js
// Testes do SQL v2 em PGlite, com a camada auth do Supabase imitada.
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
    info = 'ERRO: ' + e.message
  }
  ok ? pass++ : fail++
  console.log(ok ? 'PASSA' : 'FALHA', '|', label, '|', info)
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
update public.perfis set papel='admin' where id='${ADM}';`)

console.log('--- Perfis')
await expect(
  'Trigger criou 3 perfis',
  `select count(*)::int n from public.perfis`,
  { ok: r => r[0].n === 3 },
)
await expect(
  'A vê só o seu perfil',
  as('authenticated', A) + `select id from public.perfis`,
  { ok: r => r.length === 1 && r[0].id === A },
)
await expect(
  'A não se pode promover a admin',
  as('authenticated', A) +
    `update public.perfis set papel='admin' where id='${A}'`,
  { err: 'permission denied' },
)

console.log('--- Produtos')
await expect(
  'Anónimo vê 4 produtos ativos',
  as('anon') + `select id from public.produtos`,
  { ok: r => r.length === 4 },
)
await expect(
  'Anónimo não altera preços',
  as('anon') + `update public.produtos set preco=1`,
  { err: 'permission denied' },
)
await expect(
  'Cliente não altera preços (0 linhas)',
  as('authenticated', A) +
    `update public.produtos set preco=1 returning id`,
  { ok: r => r.length === 0 },
)
await expect(
  'Cliente não cria produtos',
  as('authenticated', A) +
    `insert into public.produtos (nome,preco) values ('Falso',1)`,
  { err: 'row-level security' },
)
await expect(
  'Admin cria produto inativo',
  as('authenticated', ADM) +
    `insert into public.produtos (nome,preco,stock,ativo) values ('Gorro',15,5,false) returning id`,
  { ok: r => r.length === 1 },
)
await expect(
  'Anónimo não vê o inativo',
  as('anon') + `select id from public.produtos where nome='Gorro'`,
  { ok: r => r.length === 0 },
)
await expect(
  'Admin vê o inativo',
  as('authenticated', ADM) +
    `select id from public.produtos where nome='Gorro'`,
  { ok: r => r.length === 1 },
)

const gorro = (
  await run(
    `reset role; select id from public.produtos where nome='Gorro'`,
  )
)[0].id
console.log('--- Encomendas')
await expect(
  'Cliente não insere encomendas diretamente',
  as('authenticated', A) +
    `insert into public.encomendas (cliente_id,morada,chave_idempotencia) values ('${A}','Rua 1 abc','${K1}')`,
  { err: 'permission denied' },
)
await expect(
  'Cliente não insere itens diretamente',
  as('authenticated', A) +
    `insert into public.itens_encomenda (encomenda_id,produto_id,quantidade,preco_unitario) values (1,1,1,0)`,
  { err: 'permission denied' },
)
await expect(
  'Anónimo não pode encomendar',
  as('anon') +
    `select public.criar_encomenda('Rua das Flores 12','[{"produto_id":1,"quantidade":1}]','${K1}')`,
  { err: 'permission denied' },
)
await expect(
  'A encomenda 2 vestidos + 1 casaco',
  as('authenticated', A) +
    `select public.criar_encomenda('Rua das Flores 12','[{"produto_id":1,"quantidade":2},{"produto_id":2,"quantidade":1}]','${K1}') id`,
  { ok: r => r[0].id === 1 },
)
await expect(
  'Total calculado no servidor = 150.00',
  as('authenticated', A) +
    `select total from public.encomendas where id=1`,
  {
    ok: r =>
      String(r[0].total) === '150.00' || Number(r[0].total) === 150,
  },
)
await expect(
  'Preço unitário gravado (45 e 60)',
  as('authenticated', A) +
    `select preco_unitario from public.itens_encomenda where encomenda_id=1 order by produto_id`,
  { ok: r => r.map(x => Number(x.preco_unitario)).join() === '45,60' },
)
await expect(
  'Stock descontado (14→12, 8→7)',
  as('authenticated', ADM) +
    `select stock from public.produtos where id in (1,2) order by id`,
  { ok: r => r.map(x => x.stock).join() === '12,7' },
)
await expect(
  'Repetir a mesma chave devolve a mesma encomenda',
  as('authenticated', A) +
    `select public.criar_encomenda('Rua das Flores 12','[{"produto_id":1,"quantidade":2}]','${K1}') id`,
  { ok: r => r[0].id === 1 },
)
await expect(
  '...e não desconta stock outra vez',
  as('authenticated', ADM) +
    `select stock from public.produtos where id=1`,
  { ok: r => r[0].stock === 12 },
)
await expect(
  'Stock insuficiente: 20 casacos (7 em stock)',
  as('authenticated', A) +
    `select public.criar_encomenda('Rua das Flores 12','[{"produto_id":2,"quantidade":20}]','${K2}')`,
  { err: 'Stock insuficiente' },
)
await expect(
  'Falha a meio não deixa encomenda vazia',
  as('authenticated', ADM) +
    `select count(*)::int n from public.encomendas`,
  { ok: r => r[0].n === 1 },
)
await expect(
  'Quantidade -5 recusada',
  as('authenticated', A) +
    `select public.criar_encomenda('Rua das Flores 12','[{"produto_id":1,"quantidade":-5}]','${K2}')`,
  { err: 'Quantidade inválida' },
)
await expect(
  'Produto inativo recusado',
  as('authenticated', A) +
    `select public.criar_encomenda('Rua das Flores 12','[{"produto_id":${gorro},"quantidade":1}]','${K2}')`,
  { err: 'já não está disponível' },
)
await expect(
  'Cesto vazio recusado',
  as('authenticated', A) +
    `select public.criar_encomenda('Rua das Flores 12','[]','${K2}')`,
  { err: 'cesto está vazio' },
)
await expect(
  'Morada curta recusada',
  as('authenticated', A) +
    `select public.criar_encomenda('Rua','[{"produto_id":1,"quantidade":1}]','${K2}')`,
  { err: 'Indica uma morada' },
)
await expect(
  'B encomenda 1 lenço',
  as('authenticated', B) +
    `select public.criar_encomenda('Avenida Central 5','[{"produto_id":3,"quantidade":1}]','${K3}') id`,
  { ok: r => r[0].id >= 2 },
)
await expect(
  'B vê só a sua encomenda',
  as('authenticated', B) + `select cliente_id from public.encomendas`,
  { ok: r => r.length === 1 && r[0].cliente_id === B },
)
await expect(
  'B não vê itens de A',
  as('authenticated', B) +
    `select * from public.itens_encomenda where encomenda_id=1`,
  { ok: r => r.length === 0 },
)
await expect(
  'A não muda o estado da sua encomenda',
  as('authenticated', A) +
    `update public.encomendas set estado='entregue' returning id`,
  { ok: r => r.length === 0 },
)
await expect(
  'A não muda o total (sem permissão na coluna)',
  as('authenticated', A) + `update public.encomendas set total=0`,
  { err: 'permission denied' },
)
await expect(
  'A não apaga encomendas',
  as('authenticated', A) + `delete from public.encomendas`,
  { err: 'permission denied' },
)
await expect(
  'Admin vê todas as encomendas',
  as('authenticated', ADM) + `select id from public.encomendas`,
  { ok: r => r.length === 2 },
)
await expect(
  'Admin passa a encomenda 1 de "nova" para "a preparar"',
  as('authenticated', ADM) +
    `update public.encomendas set estado='a preparar' where id=1 returning estado`,
  { ok: r => r[0].estado === 'a preparar' },
)
await expect(
  'Admin não a pode voltar a pôr "nova"',
  as('authenticated', ADM) +
    `update public.encomendas set estado='nova' where id=1`,
  { err: 'não pode passar de' },
)
await expect(
  'Admin passa-a para "enviada"',
  as('authenticated', ADM) +
    `update public.encomendas set estado='enviada' where id=1 returning estado`,
  { ok: r => r[0].estado === 'enviada' },
)
await expect(
  'Admin não pode cancelar uma encomenda enviada',
  as('authenticated', ADM) +
    `update public.encomendas set estado='cancelada' where id=1`,
  { err: 'não pode passar de' },
)
await expect(
  'Admin não pode pôr estado inventado',
  as('authenticated', ADM) +
    `update public.encomendas set estado='perdida' where id=1`,
  { err: true },
)
await expect(
  'Cancelar a encomenda de B devolve o lenço ao stock (25)',
  as('authenticated', ADM) +
    `update public.encomendas set estado='cancelada' where cliente_id='${B}'; select stock from public.produtos where id=3`,
  { ok: r => r[0].stock === 25 },
)
await expect(
  'Admin não altera o total',
  as('authenticated', ADM) +
    `update public.encomendas set total=1 where id=1`,
  { err: 'permission denied' },
)

console.log('--- Conta apagada (pedido de eliminação)')
await expect(
  'Apagar a conta de B remove perfil e encomendas',
  `reset role; delete from auth.users where id='${B}'; select (select count(*) from public.encomendas where cliente_id='${B}')::int n`,
  { ok: r => r[0].n === 0 },
)

console.log(`\n${pass} passam, ${fail} falham`)
```