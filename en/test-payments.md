# Optional annex — Payments in test mode

[← Back to the start](./)

**Goal:** see, with no real money, how an online payment connects safely to the boutique's app.

> **READ THIS FIRST**
>
> - This annex uses **Stripe** as an example because it has a complete, free test mode. Stripe is not available in every country. If it isn't in yours, the logic is the same with other services: the service's payment page + a signed webhook.
> - Everything here is in **test mode**: fake cards, no real money.
> - Creating an account with a payment service requires you to be 18 or older. If you are younger, the adult creates the account and is the one who uses the Stripe dashboard; you can follow along and review the code with them.
> - **Verification level:** this code follows Supabase's and Stripe's official documentation, but it was not run end to end for this book. Treat it as a template to test, not as production-ready code.
> - **Unpaid orders keep their stock.** The counter takes the items out of stock when the order is created. If a customer never pays, those items stay reserved until Grandma cancels the order on her screen (cancelling puts them back).
> - **Test mode is not production.** Passing every test in this annex does **not** make your app ready to take real money. Before that you need, at the very least: a verified payments account in the name of an adult or a business, a refund policy, invoicing that follows your country's law, and a review by someone with payments experience (see Reference 1).

## What you will build

![Flowchart: a payment in test mode, from the button to the confirmation.](./images/f17_pagamento_teste.png)

The app never sends the amount and never says "it's paid". The server and Stripe decide.

## A.1 Prepare the database

In the Supabase SQL Editor:

```sql
alter table public.orders
  add column paid_at timestamptz,
  add column stripe_session text unique;
```

The new columns get no `GRANT update`: the customer can read them, but only the server changes them.

## A.2 Stripe test keys

1.  Create an account at [dashboard.stripe.com](https://dashboard.stripe.com) and confirm you are in **Test mode**.
2.  Under **Developers** → **API keys**, copy the test **Secret key** (`sk_test_...`). It is secret: it never goes into the app.

## A.3 Install the Supabase CLI and create the functions

In the terminal, in the project folder:

    npx supabase login
    npx supabase link --project-ref YOUR-PROJECT-REF
    npx supabase functions new create-payment
    npx supabase functions new stripe-webhook

**`supabase/functions/create-payment/index.ts`** — creates the payment page with the total from the database:

> **✅ DON'T TRY TO MEMORISE THIS CODE**
>
> The goal isn't to learn it by heart. Focus on:
>
> - understanding what it does;
> - spotting the main parts;
> - explaining the logic to the AI.
>
> Nobody memorises all of this code.

```ts
import { createClient } from 'npm:@supabase/supabase-js@2'
import Stripe from 'npm:stripe'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!)
const URL = Deno.env.get('SUPABASE_URL')!
const PUBLISHABLE = JSON.parse(
  Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')!,
)['default']
const SECRET = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!)[
  'default'
]

Deno.serve(async req => {
  // 1. Who is asking? (reads the customer's session)
  const customer = createClient(URL, PUBLISHABLE, {
    global: {
      headers: {
        Authorization: req.headers.get('Authorization') ?? '',
      },
    },
  })
  const {
    data: { user },
  } = await customer.auth.getUser()
  if (!user) return new Response('Sign in first.', { status: 401 })

  // 2. Does the order belong to this customer? (RLS only lets them read
  // their own)
  const { order_id } = await req.json()
  const { data: order } = await customer
    .from('orders')
    .select('id, total, status, paid_at')
    .eq('id', order_id)
    .single()
  if (!order) return new Response('Order not found.', { status: 404 })
  if (order.paid_at)
    return new Response('This order is already paid.', { status: 409 })
  if (order.status === 'cancelled')
    return new Response('This order was cancelled.', { status: 409 })

  // 3. Payment page with the total calculated by the server
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'usd',
          // in cents
          unit_amount: Math.round(Number(order.total) * 100),
          product_data: {
            name: `Order #${order.id} — Grandma Leila's Boutique`,
          },
        },
      },
    ],
    metadata: { order_id: String(order.id) },
    success_url: `${req.headers.get('origin')}/?payment=ok`,
    cancel_url: `${req.headers.get('origin')}/?payment=cancelled`,
  })

  // 4. Store the latest session, for reference only (secret key, server
  // only)
  const admin = createClient(URL, SECRET)
  await admin
    .from('orders')
    .update({ stripe_session: session.id })
    .eq('id', order.id)

  return Response.json({ url: session.url })
})
```

**`supabase/functions/stripe-webhook/index.ts`** — receives Stripe's notice and marks the order as paid:

*✅ The same goes for the next block: don't memorise it; read it to understand what it does.*

```ts
import { createClient } from 'npm:@supabase/supabase-js@2'
import Stripe from 'npm:stripe'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!)
const crypto = Stripe.createSubtleCryptoProvider()
const admin = createClient(
  Deno.env.get('SUPABASE_URL')!,
  JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!)['default'],
)

Deno.serve(async req => {
  const signature = req.headers.get('Stripe-Signature')
  const body = await req.text()
  let event
  try {
    // Without a valid signature, the request is refused: it could be
    // fake.
    event = await stripe.webhooks.constructEventAsync(
      body,
      signature!,
      Deno.env.get('STRIPE_WEBHOOK_SIGNING_SECRET')!,
      undefined,
      crypto,
    )
  } catch (err) {
    return new Response(
      `Invalid signature: ${(err as Error).message}`,
      { status: 400 },
    )
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    if (session.payment_status === 'paid') {
      // 1. Find the order by the number we stored in the metadata
      const id = Number(session.metadata?.order_id)
      const { data: order } = await admin
        .from('orders')
        .select('id, total')
        .eq('id', id)
        .single()

      // 2. Check the amount and currency against the database, never
      // the app
      const expected = Math.round(Number(order?.total) * 100)
      if (
        !order ||
        session.amount_total !== expected ||
        session.currency !== 'usd'
      ) {
        console.error(
          'Payment does not match the order',
          id,
          session.id,
        )
        // log the problem; do not mark as paid
        return Response.json({ received: true })
      }

      // 3. Mark it paid; "is null" makes a repeated notice change
      // nothing
      await admin
        .from('orders')
        .update({ paid_at: new Date().toISOString() })
        .eq('id', order.id)
        .is('paid_at', null)
    }
  }
  return Response.json({ received: true })
})
```

## A.4 Secrets and deployment

    npx supabase secrets set STRIPE_SECRET_KEY=sk_test_xxxx
    npx supabase functions deploy create-payment
    npx supabase functions deploy stripe-webhook --no-verify-jwt

`--no-verify-jwt` goes only on the webhook function: Stripe has no session in your Supabase, so the protection is the **signature**.

In Stripe, under **Developers** → **Webhooks** → **Add endpoint** (the *endpoint* is the address of your function that will receive the notifications):

- Address: `https://YOUR-PROJECT-REF.supabase.co/functions/v1/stripe-webhook`
- Event: `checkout.session.completed`

Copy the **Signing secret** (`whsec_...`) and store it:

    npx supabase secrets set STRIPE_WEBHOOK_SIGNING_SECRET=whsec_xxxx

## A.5 "Pay" button in the app

After creating the order, the app calls the function and opens Stripe's page:

```js
const { data, error } = await supabase.functions.invoke(
  'create-payment',
  {
    body: { order_id: number },
  },
)
if (error) notify('Could not open the payment page.')
else window.location.href = data.url
```

## A.6 Test

1.  Place an order and tap **Pay**.
2.  On Stripe's page, use the test card `4242 4242 4242 4242`, any future date and any 3-digit code (official list: [docs.stripe.com/testing](https://docs.stripe.com/testing)).
3.  In Supabase, the order's `paid_at` column is filled in.
4.  In Stripe, under **Webhooks**, click **Resend** on the same event: `paid_at` doesn't change.
5.  Try calling the `stripe-webhook` function without a signature (for example, with `curl`): the response should be 400.
6.  Open the payment page twice (two tabs) and pay on the first one: the order must still end up paid.
7.  Cancel an order on Vozica's screen and try to pay for it: the function answers "This order was cancelled.".

## ✔ Check

- The app never sends the amount to pay.
- Only a webhook with a valid signature marks the order as paid.
- A repeated notice changes nothing.
- The amount and currency paid are compared with the total stored in the database.
- A cancelled order cannot be paid.
- The `sk_test_...` key and the `whsec_...` only exist in Supabase's secrets.

Official documentation: [Supabase — Stripe webhooks](https://supabase.com/docs/guides/functions/examples/stripe-webhooks), [Supabase — function secrets](https://supabase.com/docs/guides/functions/secrets), [Stripe Checkout](https://docs.stripe.com/payments/checkout).
