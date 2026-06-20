import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Home() {
  const { data: women } = useProducts({ category: 'women' })
  const { data: men } = useProducts({ category: 'men' })
  const [subscribed, setSubscribed] = useState(false)

  const bestSellers = useMemo(() => {
    const all = [...(women ?? []), ...(men ?? [])]
    return all.slice(0, 8)
  }, [women, men])

  return (
    <>
      <Helmet>
        <title>Syed Collection — Premium Fashion Boutique Pakistan</title>
      </Helmet>

      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-subtitle">Spring Collection 2026</div>
            <h1 className="hero-title">Redefine Your Style</h1>
            <p className="hero-description">
              Discover our exclusive collection of premium fashion designed for the modern Pakistani
              wardrobe. Elevate your style with timeless elegance.
            </p>
            <Link to="/women" className="btn-primary"><span>Explore Collection</span></Link>
          </div>
        </div>
        <div className="scroll-indicator"><span>Scroll</span></div>
      </section>

      <section className="collection-banner" id="collections">
        <div className="container">
          <div className="section-header">
            <div className="section-subtitle">Premium Collections</div>
            <h2 className="section-title">Curated Fashion for Every Occasion</h2>
            <p className="section-description">
              Explore our handpicked collections featuring the finest fabrics and contemporary designs
              that blend tradition with modernity.
            </p>
          </div>

          <div className="category-grid">
            <Link to="/women" className="category-item">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80"
                alt="Women's Collection"
                className="category-img"
                loading="lazy"
              />
              <div className="category-content">
                <h3 className="category-title">Women</h3>
                <p className="category-subtitle">Elegant Designs</p>
                <span className="category-link">Shop Now →</span>
              </div>
            </Link>
            <Link to="/men" className="category-item">
              <img
                src="https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&h=1000&fit=crop&q=80"
                alt="Men's Collection"
                className="category-img"
                loading="lazy"
              />
              <div className="category-content">
                <h3 className="category-title">Men</h3>
                <p className="category-subtitle">Premium Formal</p>
                <span className="category-link">Shop Now →</span>
              </div>
            </Link>
            <Link to="/women" className="category-item">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=1000&fit=crop&q=80"
                alt="Accessories"
                className="category-img"
                loading="lazy"
              />
              <div className="category-content">
                <h3 className="category-title">Accessories</h3>
                <p className="category-subtitle">Finishing Touch</p>
                <span className="category-link">Shop Now →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="container">
          <div className="section-header">
            <div className="section-subtitle">Featured Products</div>
            <h2 className="section-title">Our Best Sellers</h2>
          </div>

          <div className="products-grid">
            {bestSellers.length === 0 ? (
              <p className="empty-state">No products yet — add some from the admin dashboard.</p>
            ) : (
              bestSellers.map((p) => <ProductCard key={p.id} product={p} />)
            )}
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20,8h-3V4H3C1.89,4,1,4.89,1,6v12c0,1.1,0.89,2,2,2h1v2h2v-2h12v2h2v-2h1c1.1,0,2-0.9,2-2V10C23,8.89,22.1,8,21,8z M19,18H5V8h14V18z" />
                </svg>
              </div>
              <h3 className="feature-title">Free Shipping</h3>
              <p className="feature-description">Enjoy complimentary shipping on all orders above PKR 10,000 across Pakistan.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z M13,17h-2v-6h2V17z M13,9h-2V7h2V9z" />
                </svg>
              </div>
              <h3 className="feature-title">24/7 Support</h3>
              <p className="feature-description">Our dedicated customer service team is available round the clock to assist you.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="35" height="35" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9,11H7v2h2V11z M13,11h-2v2h2V11z M17,11h-2v2h2V11z M19,4h-1V2h-2v2H8V2H6v2H5C3.89,4,3,4.9,3,6v14c0,1.1,0.89,2,2,2h14c1.1,0,2-0.9,2-2V6C21,4.9,20.1,4,19,4z M19,20H5V9h14V20z" />
                </svg>
              </div>
              <h3 className="feature-title">Easy Returns</h3>
              <p className="feature-description">14-day return policy with hassle-free refunds and exchanges nationwide.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2 className="newsletter-title">Join Our Community</h2>
            <p className="newsletter-description">Subscribe to receive exclusive offers, style tips, and early access to new collections.</p>
            {subscribed ? (
              <p style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Thanks for subscribing!</p>
            ) : (
              <form
                className="newsletter-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubscribed(true)
                }}
              >
                <input type="email" className="newsletter-input" placeholder="Enter your email address" required />
                <button type="submit" className="newsletter-btn">Subscribe</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
