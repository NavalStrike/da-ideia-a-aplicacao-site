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
