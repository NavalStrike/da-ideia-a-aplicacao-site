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
