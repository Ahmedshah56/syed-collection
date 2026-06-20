import { memo } from 'react'
import { useStore } from '../context/StoreContext.jsx'

function formatPKR(n) {
  return `PKR ${Number(n).toLocaleString()}`
}

function ProductCard({ product }) {
  const { openQuickView, addToCart } = useStore()

  const quickAdd = (e) => {
    e.stopPropagation()
    addToCart(product, product.sizes?.[0] ?? 'One Size', product.colors?.[0] ?? '#000000', 1)
  }

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image_url}
          alt={product.name}
          className="product-image"
          loading="lazy"
          decoding="async"
        />
        {product.badge && (
          <div className={`product-badge ${product.badge.toLowerCase()}`}>{product.badge}</div>
        )}
        <div className="product-overlay">
          <button className="overlay-btn" onClick={() => openQuickView(product)}>Quick View</button>
          <button className="overlay-btn" onClick={quickAdd}>Add to Cart</button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-category">{product.subcategory}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          <span className="price-current">{formatPKR(product.price)}</span>
          {product.old_price && <span className="price-old">{formatPKR(product.old_price)}</span>}
        </div>
      </div>
    </div>
  )
}

export default memo(ProductCard)
