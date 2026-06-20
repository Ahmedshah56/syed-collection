import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useProducts } from '../hooks/useProducts.js'
import ProductCard from './ProductCard.jsx'

export default function CategoryPage({ category, title, subtitle, heroImage, filters }) {
  const { data: products, isLoading, isError } = useProducts({ category })
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = useMemo(() => {
    if (!products) return []
    if (activeFilter === 'all') return products
    if (activeFilter === 'sale') return products.filter((p) => p.old_price != null)
    return products.filter((p) => p.subcategory === activeFilter)
  }, [products, activeFilter])

  return (
    <>
      <Helmet>
        <title>{title} — Syed Collection</title>
      </Helmet>

      <section className="page-hero">
        <div className="hero-bg" style={{ backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 100%), url('${heroImage}')` }} />
        <div className="hero-overlay" />
        <div className="page-hero-content">
          <div className="breadcrumb"><a href="/">Home</a> / {title}</div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
      </section>

      <section className="category-filter-section">
        <div className="container">
          <div className="filter-header">
            <h2 className="filter-title">Shop by Category</h2>
            <p className="filter-subtitle">Discover our curated selection of premium fashion</p>
          </div>
          <div className="category-filters">
            {filters.map((f) => (
              <button
                key={f.key}
                className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="products-header">
            <div className="products-count">
              {isLoading ? 'Loading products…' : `Showing ${filtered.length} Products`}
            </div>
          </div>

          {isError && <p className="empty-state">Could not load products. Please refresh.</p>}

          <div className="products-grid">
            {!isLoading && filtered.length === 0 ? (
              <p className="empty-state">No products in this category yet.</p>
            ) : (
              filtered.map((p) => <ProductCard key={p.id} product={p} />)
            )}
          </div>
        </div>
      </section>
    </>
  )
}
