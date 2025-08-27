import { useEffect, useState } from 'react'
import { getProducts } from './api'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getProducts()
      .then((data) => {
        const items = Array.isArray(data) ? data : data.results || []
        setProducts(items)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <div className="brand-mark" />
            <span>MediMart</span>
          </div>
          <nav className="row gap-16 muted">
            <a href="#">Products</a>
            <a href="#">Categories</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
          <button className="btn">Sign in</button>
        </div>
      </header>

      <main className="container" style={{padding: '40px 0'}}>
        <section className="hero">
          <h1>Medical, Hospital & Lab Supplies</h1>
          <p>Discover certified equipment and consumables for clinics and laboratories.</p>
          <div className="row gap-12 mt-24">
            <button className="btn" style={{background:'#fff', color:'#0ea5e9'}}>Shop now</button>
            <button className="btn outline">Learn more</button>
          </div>
        </section>

        <section>
          <div className="row mb-16">
            <h2 className="section-title">Featured products</h2>
            <a href="#" className="price">View all</a>
          </div>
          {loading && <div>Loading products…</div>}
          {error && <div style={{color:'#dc2626'}}>Failed to load: {error}</div>}
          {!loading && !error && (
            <div className="grid cols-1 cols-2 cols-3">
              {products.map((p) => (
                <div key={p.id} className="card">
                  <div className="thumb" />
                  <div className="mt-24">
                    <h3>{p.name}</h3>
                    <p className="muted">{p.category?.name || 'Uncategorized'}</p>
                    <div className="row mt-24">
                      <span className="price">${(p.price_cents / 100).toFixed(2)}</span>
                      <button className="btn outline">Add to cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          © {new Date().getFullYear()} MediMart. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
