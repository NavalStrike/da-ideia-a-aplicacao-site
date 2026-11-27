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
