import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { dinheiro } from '../regras'

const ESTADOS = [
  'nova',
  'a preparar',
  'enviada',
  'entregue',
  'cancelada',
]

function buscarEncomendas() {
  return supabase
    .from('encomendas')
    .select(
      'id, morada, estado, total, criado_em, ' +
        'itens_encomenda(quantidade, produtos(nome))',
    )
    .order('criado_em', { ascending: false })
}

export default function Admin({ aviso }) {
  const [encomendas, setEncomendas] = useState([])

  async function carregar() {
    const { data, error } = await buscarEncomendas()
    if (error) return aviso('Erro a carregar as encomendas.')
    setEncomendas(data)
  }

  useEffect(() => {
    buscarEncomendas().then(({ data, error }) => {
      if (error) aviso('Erro a carregar as encomendas.')
      else setEncomendas(data)
    })
  }, [aviso])

  async function mudarEstado(id, estado) {
    const { error } = await supabase
      .from('encomendas')
      .update({ estado })
      .eq('id', id)
    if (error) {
      aviso(error.message || 'Não foi possível mudar o estado.')
      return carregar()
    }
    carregar()
  }

  return (
    <section>
      <h2>Encomendas</h2>
      {encomendas.length === 0 && <p>Ainda não há encomendas.</p>}
      {encomendas.map(e => (
        <article key={e.id} className="cartao">
          <h3>
            #{e.id} · {dinheiro(e.total)}
          </h3>
          <p>{e.morada}</p>
          <ul>
            {e.itens_encomenda.map((i, n) => (
              <li key={n}>
                {i.quantidade} × {i.produtos.nome}
              </li>
            ))}
          </ul>
          <select
            value={e.estado}
            onChange={ev => mudarEstado(e.id, ev.target.value)}
          >
            {ESTADOS.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </article>
      ))}
    </section>
  )
}
