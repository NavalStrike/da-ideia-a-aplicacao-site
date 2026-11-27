import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { useOnline } from './useOnline'
import Catalog from './components/Catalog'
import Basket from './components/Basket'
import Login from './components/Login'
import Admin from './components/Admin'

export default function App() {
  const [session, setSession] = useState(null)
  const [role, setRole] = useState('customer')
  const [showAdmin, setShowAdmin] = useState(false)
  const [products, setProducts] = useState([])
  const [basket, setBasket] = useState({})
  const [message, setMessage] = useState('')
  const online = useOnline()

  function loadProducts() {
    supabase
      .from('products')
      .select('id, name, price, stock')
      .eq('active', true)
      .order('name')
      .then(({ data, error }) =>
        error
          ? setMessage('Could not load the items.')
          : setProducts(data),
      )
  }

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, s) => setSession(s),
    )
    loadProducts()
    return () => listener.subscription.unsubscribe()
  }, [])

  // The role comes from the database; the screen only uses it to show
  // the button.
  // RLS protects the data, not this button.
  useEffect(() => {
    if (!session) return
    supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()
      .then(({ data }) => setRole(data?.role ?? 'customer'))
  }, [session])
  const admin = Boolean(session) && role === 'admin'

  function add(p) {
    setBasket(b => ({
      ...b,
      [p.id]: Math.min((b[p.id] || 0) + 1, p.stock),
    }))
  }

  return (
    <main>
      <h1>Grandma Leila's Boutique</h1>
      {!online && (
        <p className="notice">
          No internet connection. You can browse the items, but you can
          only order once you are back online.
        </p>
      )}
      {message && (
        <p className="notice" role="status">
          {message}
        </p>
      )}

      {admin && (
        <button
          className="secondary"
          onClick={() => setShowAdmin(v => !v)}
        >
          {showAdmin ? 'View the shop' : 'Manage orders'}
        </button>
      )}

      {admin && showAdmin ? (
        <Admin notify={setMessage} />
      ) : (
        <>
          <Catalog products={products} basket={basket} add={add} />
          {session ? (
            <>
              <Basket
                products={products}
                basket={basket}
                online={online}
                clear={() => {
                  setBasket({})
                  loadProducts()
                }}
                notify={setMessage}
              />
              <button
                className="secondary"
                onClick={() => supabase.auth.signOut()}
              >
                Sign out
              </button>
            </>
          ) : (
            <Login notify={setMessage} />
          )}
        </>
      )}
    </main>
  )
}
