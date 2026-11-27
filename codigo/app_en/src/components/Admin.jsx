import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { money } from '../rules'

const STATUSES = [
  'new',
  'preparing',
  'shipped',
  'delivered',
  'cancelled',
]

function fetchOrders() {
  return supabase
    .from('orders')
    .select(
      'id, address, status, total, created_at, ' +
        'order_items(quantity, products(name))',
    )
    .order('created_at', { ascending: false })
}

export default function Admin({ notify }) {
  const [orders, setOrders] = useState([])

  async function load() {
    const { data, error } = await fetchOrders()
    if (error) return notify('Could not load the orders.')
    setOrders(data)
  }

  useEffect(() => {
    fetchOrders().then(({ data, error }) => {
      if (error) notify('Could not load the orders.')
      else setOrders(data)
    })
  }, [notify])

  async function changeStatus(id, status) {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
    if (error) {
      notify(error.message || 'Could not change the status.')
      return load()
    }
    load()
  }

  return (
    <section>
      <h2>Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      {orders.map(o => (
        <article key={o.id} className="card">
          <h3>
            #{o.id} · {money(o.total)}
          </h3>
          <p>{o.address}</p>
          <ul>
            {o.order_items.map((i, n) => (
              <li key={n}>
                {i.quantity} × {i.products.name}
              </li>
            ))}
          </ul>
          <select
            value={o.status}
            onChange={ev => changeStatus(o.id, ev.target.value)}
          >
            {STATUSES.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </article>
      ))}
    </section>
  )
}
