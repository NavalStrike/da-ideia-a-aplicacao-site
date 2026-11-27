import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { useOnline } from './useOnline'
import Catalogo from './componentes/Catalogo'
import Cesto from './componentes/Cesto'
import Entrar from './componentes/Entrar'
import Admin from './componentes/Admin'

export default function App() {
  const [sessao, setSessao] = useState(null)
  const [papel, setPapel] = useState('cliente')
  const [verAdmin, setVerAdmin] = useState(false)
  const [produtos, setProdutos] = useState([])
  const [cesto, setCesto] = useState({})
  const [mensagem, setMensagem] = useState('')
  const online = useOnline()

  function carregarProdutos() {
    supabase
      .from('produtos')
      .select('id, nome, preco, stock')
      .eq('ativo', true)
      .order('nome')
      .then(({ data, error }) =>
        error
          ? setMensagem('Erro a carregar as peças.')
          : setProdutos(data),
      )
  }

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setSessao(data.session))
    const { data: escuta } = supabase.auth.onAuthStateChange(
      (_evento, s) => setSessao(s),
    )
    carregarProdutos()
    return () => escuta.subscription.unsubscribe()
  }, [])

  // O papel vem da base de dados; o ecrã só o usa para mostrar o botão.
  // Quem protege os dados é a RLS, não este botão.
  useEffect(() => {
    if (!sessao) return
    supabase
      .from('perfis')
      .select('papel')
      .eq('id', sessao.user.id)
      .single()
      .then(({ data }) => setPapel(data?.papel ?? 'cliente'))
  }, [sessao])
  const admin = Boolean(sessao) && papel === 'admin'

  function adicionar(p) {
    setCesto(c => ({
      ...c,
      [p.id]: Math.min((c[p.id] || 0) + 1, p.stock),
    }))
  }

  return (
    <main>
      <h1>Boutique da Avó Leila</h1>
      {!online && (
        <p className="aviso">
          Sem ligação à internet. Podes ver as peças, mas só podes
          encomendar quando a ligação voltar.
        </p>
      )}
      {mensagem && (
        <p className="aviso" role="status">
          {mensagem}
        </p>
      )}

      {admin && (
        <button
          className="secundario"
          onClick={() => setVerAdmin(v => !v)}
        >
          {verAdmin ? 'Ver a loja' : 'Gerir encomendas'}
        </button>
      )}

      {admin && verAdmin ? (
        <Admin aviso={setMensagem} />
      ) : (
        <>
          <Catalogo
            produtos={produtos}
            cesto={cesto}
            adicionar={adicionar}
          />
          {sessao ? (
            <>
              <Cesto
                produtos={produtos}
                cesto={cesto}
                online={online}
                esvaziar={() => {
                  setCesto({})
                  carregarProdutos()
                }}
                aviso={setMensagem}
              />
              <button
                className="secundario"
                onClick={() => supabase.auth.signOut()}
              >
                Sair
              </button>
            </>
          ) : (
            <Entrar aviso={setMensagem} />
          )}
        </>
      )}
    </main>
  )
}
