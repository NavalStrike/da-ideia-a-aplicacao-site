import { useState } from 'react'
import { supabase } from '../supabase'
import {
  dinheiro,
  itensParaEnviar,
  totalDoCesto,
  validarEncomenda,
} from '../regras'

export default function Cesto({
  produtos,
  cesto,
  esvaziar,
  aviso,
  online,
}) {
  const [morada, setMorada] = useState('')
  const [aEnviar, setAEnviar] = useState(false)
  // Uma chave por encomenda: se o pedido for repetido, a base de dados
  // não duplica.
  const [chave, setChave] = useState(() => crypto.randomUUID())

  async function encomendar() {
    const erro = validarEncomenda(cesto, morada)
    if (erro) return aviso(erro)
    setAEnviar(true)
    const { data: numero, error } = await supabase.rpc(
      'criar_encomenda',
      {
        p_morada: morada.trim(),
        p_itens: itensParaEnviar(cesto),
        p_chave: chave,
      },
    )
    setAEnviar(false)
    if (error)
      return aviso(error.message || 'Não foi possível encomendar.')
    esvaziar()
    setMorada('')
    setChave(crypto.randomUUID())
    aviso(`Encomenda #${numero} enviada à avó Leila!`)
  }

  return (
    <section className="cesto">
      <h2>Cesto: {dinheiro(totalDoCesto(cesto, produtos))}</h2>
      <input
        value={morada}
        onChange={e => setMorada(e.target.value)}
        placeholder="Morada de entrega"
        autoComplete="street-address"
      />
      <button onClick={encomendar} disabled={aEnviar || !online}>
        {aEnviar ? 'A enviar…' : 'Encomendar'}
      </button>
    </section>
  )
}
