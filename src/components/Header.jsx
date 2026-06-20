import { NavLink, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useStore } from '../context/StoreContext.jsx'

export default function Header() {
  const { totalItems, toggleCart } = useStore()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navClass = ({ isActive }) => (isActive ? 'active' : undefined)

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="announcement-bar">
        Free Shipping on Orders Over PKR 10,000 | COD Available Nationwide
      </div>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">Syed Collection</Link>
          <nav>
            <ul>
              <li><NavLink to="/" className={navClass} end>Home</NavLink></li>
              <li><NavLink to="/women" className={navClass}>Women</NavLink></li>
              <li><NavLink to="/men" className={navClass}>Men</NavLink></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="header-actions">
            <button className="cart-btn" onClick={toggleCart} aria-label="Open cart">
              Cart
              <span className="cart-count">{totalItems}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
