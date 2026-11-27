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
