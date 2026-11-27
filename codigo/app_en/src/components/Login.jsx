import { useState } from 'react'
import { supabase } from '../supabase'

export default function Login({ notify }) {
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)

  async function requestLink(e) {
    e.preventDefault()
    setSending(true)
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    })
    setSending(false)
    notify(
      error
        ? 'Could not send the link. Try again in a little while.'
        : 'Open the link we sent to your email.',
    )
  }

  return (
    <form onSubmit={requestLink}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Your email"
        required
        autoComplete="email"
      />
      <button disabled={sending}>
        {sending ? 'Sending…' : 'Get sign-in link'}
      </button>
    </form>
  )
}
