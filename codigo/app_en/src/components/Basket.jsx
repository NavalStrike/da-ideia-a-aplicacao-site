import { useState } from 'react'
import { supabase } from '../supabase'
import {
  money,
  itemsToSend,
  basketTotal,
  validateOrder,
} from '../rules'

export default function Basket({
  products,
  basket,
  clear,
  notify,
  online,
}) {
  const [address, setAddress] = useState('')
  const [sending, setSending] = useState(false)
  // One key per order: if the request is repeated, the database does
  // not duplicate it.
  const [key, setKey] = useState(() => crypto.randomUUID())

  async function placeOrder() {
    const problem = validateOrder(basket, address)
    if (problem) return notify(problem)
    setSending(true)
    const { data: number, error } = await supabase.rpc('create_order', {
      p_address: address.trim(),
      p_items: itemsToSend(basket),
      p_key: key,
    })
    setSending(false)
    if (error)
      return notify(error.message || 'Could not place the order.')
    clear()
    setAddress('')
    setKey(crypto.randomUUID())
    notify(`Order #${number} sent to Grandma Leila!`)
  }

  return (
    <section className="basket">
      <h2>Basket: {money(basketTotal(basket, products))}</h2>
      <input
        value={address}
        onChange={e => setAddress(e.target.value)}
        placeholder="Delivery address"
        autoComplete="street-address"
      />
      <button onClick={placeOrder} disabled={sending || !online}>
        {sending ? 'Sending…' : 'Place order'}
      </button>
    </section>
  )
}
