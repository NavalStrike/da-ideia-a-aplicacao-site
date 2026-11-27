# Anexo opcional — Pagamentos em modo de teste

[← Voltar ao início](../)


**Objetivo:** ver, sem dinheiro real, como um pagamento online se liga à app da boutique de forma segura.

> **LÊ ISTO PRIMEIRO**
>
> - Este anexo usa o **Stripe** como exemplo porque tem um modo de teste completo e grátis. O Stripe não está disponível em todos os países. Se não estiver no teu, a lógica é a mesma noutros serviços: página de pagamento do serviço + webhook assinado.
> - Tudo aqui é em **modo de teste**: cartões fictícios, nenhum dinheiro real.
> - Criar uma conta num serviço de pagamentos exige 18 anos ou mais. Se tens menos, é o adulto que cria a conta e que usa o painel do Stripe; tu podes acompanhar e rever o código com ele.
> - **Nível de verificação:** este código segue a documentação oficial do Supabase e do Stripe, mas não foi executado de ponta a ponta para este livro. Trata-o como um modelo a testar, não como código pronto para produção.
> - **As encomendas por pagar ficam com o stock.** O balcão tira as peças do stock quando a encomenda é criada. Se o cliente nunca pagar, essas peças ficam reservadas até a avó cancelar a encomenda no ecrã dela (cancelar devolve-as).
> - **Modo de teste não é produção.** Passar todos os testes deste anexo **não** torna a tua app pronta para receber dinheiro real. Antes disso precisas, no mínimo, de: conta de pagamentos verificada em nome de um adulto ou empresa, política de reembolsos, faturação de acordo com a lei do teu país e uma revisão por alguém com experiência em pagamentos (ver Consulta 1).

## O que vais construir

![Fluxograma: pagamento em modo de teste, do botão à confirmação.](./imagens/f17_pagamento_teste.png)

A app nunca envia o valor e nunca diz "está paga". Quem decide são o servidor e o Stripe.

## A.1 Preparar a base de dados

No SQL Editor do Supabase:

```sql
alter table public.encomendas
  add column pago_em timestamptz,
  add column stripe_sessao text unique;
```

As colunas novas não recebem `GRANT update`: o cliente pode lê-las, mas só o servidor as altera.

## A.2 Chaves de teste do Stripe

1.  Cria uma conta em [dashboard.stripe.com](https://dashboard.stripe.com) e confirma que estás em **modo de teste** (*Test mode*).
2.  Em **Developers** → **API keys**, copia a **Secret key** de teste (`sk_test_...`). É secreta: nunca vai para a app.

## A.3 Instalar a Supabase CLI e criar as funções

No terminal, na pasta do projeto:

    npx supabase login
    npx supabase link --project-ref O-TEU-PROJECT-REF
    npx supabase functions new criar-pagamento
    npx supabase functions new stripe-webhook

**`supabase/functions/criar-pagamento/index.ts`** — cria a página de pagamento com o total da base de dados:

> **✅ NÃO TENTES MEMORIZAR ESTE CÓDIGO**
>
> O objetivo não é decorar. Concentra-te em:
>
> - perceber o que faz;
> - identificar as partes principais;
> - explicar a lógica à IA.
>
> Ninguém memoriza todo este código.

```ts
import { createClient } from 'npm:@supabase/supabase-js@2'
import Stripe from 'npm:stripe'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!)
const URL = Deno.env.get('SUPABASE_URL')!
const PUBLICA = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')!)[
  'default'
]
const SECRETA = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!)[
  'default'
]

Deno.serve(async req => {
  // 1. Quem está a pedir? (lê a sessão do cliente)
  const cliente = createClient(URL, PUBLICA, {
    global: {
      headers: {
        Authorization: req.headers.get('Authorization') ?? '',
      },
    },
  })
  const {
    data: { user },
  } = await cliente.auth.getUser()
  if (!user) return new Response('Inicia sessão.', { status: 401 })

  // 2. A encomenda é deste cliente? (a RLS só deixa ler as suas)
  const { encomenda_id } = await req.json()
  const { data: enc } = await cliente
    .from('encomendas')
    .select('id, total, estado, pago_em')
    .eq('id', encomenda_id)
    .single()
  if (!enc)
    return new Response('Encomenda não encontrada.', { status: 404 })
  if (enc.pago_em)
    return new Response('Esta encomenda já está paga.', { status: 409 })
  if (enc.estado === 'cancelada')
    return new Response('Esta encomenda foi cancelada.', {
      status: 409,
    })

  // 3. Página de pagamento com o total calculado pelo servidor
  const sessao = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'eur',
          // em cêntimos
          unit_amount: Math.round(Number(enc.total) * 100),
          product_data: {
            name: `Encomenda #${enc.id} — Boutique da Avó Leila`,
          },
        },
      },
    ],
    metadata: { encomenda_id: String(enc.id) },
    success_url: `${req.headers.get('origin')}/?pagamento=ok`,
    cancel_url: `${req.headers.get('origin')}/?pagamento=cancelado`,
  })

  // 4. Guarda a última sessão, só para consulta (com a chave secreta,
  // só no servidor)
  const admin = createClient(URL, SECRETA)
  await admin
    .from('encomendas')
    .update({ stripe_sessao: sessao.id })
    .eq('id', enc.id)

  return Response.json({ url: sessao.url })
})
```

**`supabase/functions/stripe-webhook/index.ts`** — recebe o aviso do Stripe e marca a encomenda como paga:

*✅ O mesmo vale para o bloco seguinte: não o memorizes; lê-o para perceberes o que faz.*

```ts
import { createClient } from 'npm:@supabase/supabase-js@2'
import Stripe from 'npm:stripe'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!)
const cripto = Stripe.createSubtleCryptoProvider()
const admin = createClient(
  Deno.env.get('SUPABASE_URL')!,
  JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!)['default'],
)

Deno.serve(async req => {
  const assinatura = req.headers.get('Stripe-Signature')
  const corpo = await req.text()
  let evento
  try {
    // Sem assinatura válida, o pedido é recusado: pode ser falso.
    evento = await stripe.webhooks.constructEventAsync(
      corpo,
      assinatura!,
      Deno.env.get('STRIPE_WEBHOOK_SIGNING_SECRET')!,
      undefined,
      cripto,
    )
  } catch (erro) {
    return new Response(
      `Assinatura inválida: ${(erro as Error).message}`,
      { status: 400 },
    )
  }

  if (evento.type === 'checkout.session.completed') {
    const sessao = evento.data.object
    if (sessao.payment_status === 'paid') {
      // 1. Procura a encomenda pelo número que guardámos nos metadados
      const id = Number(sessao.metadata?.encomenda_id)
      const { data: enc } = await admin
        .from('encomendas')
        .select('id, total')
        .eq('id', id)
        .single()

      // 2. Confirma o valor e a moeda com a base de dados, nunca com a
      // app
      const esperado = Math.round(Number(enc?.total) * 100)
      if (
        !enc ||
        sessao.amount_total !== esperado ||
        sessao.currency !== 'eur'
      ) {
        console.error(
          'Pagamento não confere com a encomenda',
          id,
          sessao.id,
        )
        // regista o problema; não marca como paga
        return Response.json({ recebido: true })
      }

      // 3. Marca como paga; "is null" faz com que um aviso repetido não
      // altere nada
      await admin
        .from('encomendas')
        .update({ pago_em: new Date().toISOString() })
        .eq('id', enc.id)
        .is('pago_em', null)
    }
  }
  return Response.json({ recebido: true })
})
```

## A.4 Segredos e publicação

    npx supabase secrets set STRIPE_SECRET_KEY=sk_test_xxxx
    npx supabase functions deploy criar-pagamento
    npx supabase functions deploy stripe-webhook --no-verify-jwt

O `--no-verify-jwt` só vai na função do webhook: o Stripe não tem sessão no teu Supabase, por isso a proteção é a **assinatura**.

No Stripe, em **Developers** → **Webhooks** → **Add endpoint** (o *endpoint* é o endereço da tua função que vai receber os avisos):

- Endereço: `https://O-TEU-PROJECT-REF.supabase.co/functions/v1/stripe-webhook`
- Evento: `checkout.session.completed`

Copia o **Signing secret** (`whsec_...`) e guarda-o:

    npx supabase secrets set STRIPE_WEBHOOK_SIGNING_SECRET=whsec_xxxx

## A.5 Botão "Pagar" na app

Depois de criar a encomenda, a app chama a função e abre a página do Stripe:

```js
const { data, error } = await supabase.functions.invoke(
  'criar-pagamento',
  {
    body: { encomenda_id: numero },
  },
)
if (error) aviso('Não foi possível abrir o pagamento.')
else window.location.href = data.url
```

## A.6 Testar

1.  Faz uma encomenda e carrega em **Pagar**.
2.  Na página do Stripe, usa o cartão de teste `4242 4242 4242 4242`, uma data futura e qualquer código de 3 dígitos (lista oficial: [docs.stripe.com/testing](https://docs.stripe.com/testing)).
3.  No Supabase, a coluna `pago_em` da encomenda fica preenchida.
4.  No Stripe, em **Webhooks**, carrega em **Resend** no mesmo evento: `pago_em` não muda.
5.  Tenta chamar a função `stripe-webhook` sem assinatura (por exemplo, com `curl`): a resposta deve ser 400.
6.  Abre a página de pagamento duas vezes (duas abas) e paga na primeira: a encomenda tem de ficar paga na mesma.
7.  Cancela uma encomenda no ecrã da Vozica e tenta pagá-la: a função responde "Esta encomenda foi cancelada.".

## ✔ Verificação

- A app nunca envia o valor a pagar.
- Só o webhook com assinatura válida marca a encomenda como paga.
- Um aviso repetido não altera nada.
- O valor e a moeda pagos são comparados com o total guardado na base de dados.
- Uma encomenda cancelada não pode ser paga.
- A chave `sk_test_...` e o `whsec_...` só existem nos segredos do Supabase.

Documentação oficial: [Supabase — Stripe webhooks](https://supabase.com/docs/guides/functions/examples/stripe-webhooks), [Supabase — variáveis das funções](https://supabase.com/docs/guides/functions/secrets), [Stripe Checkout](https://docs.stripe.com/payments/checkout).