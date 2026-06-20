import { useEffect, useState } from 'react'
import { useStore } from '../context/StoreContext.jsx'

function formatPKR(n) {
  return `PKR ${Number(n).toLocaleString()}`
}

export default function ProductModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useStore()
  const [size, setSize] = useState(null)
  const [color, setColor] = useState(null)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (quickViewProduct) {
      setSize(quickViewProduct.sizes?.[0] ?? 'One Size')
      setColor(quickViewProduct.colors?.[0] ?? '#000000')
      setQty(1)
    }
  }, [quickViewProduct])

  if (!quickViewProduct) return null
  const product = quickViewProduct

  const handleAdd = () => {
    addToCart(product, size, color, qty)
    closeQuickView()
  }

  return (
    <div className="product-modal active" onClick={(e) => e.target === e.currentTarget && closeQuickView()}>
      <div className="modal-content">
        <button className="close-modal" onClick={closeQuickView} aria-label="Close">×</button>
        <div className="modal-body">
          <img src={product.image_url} alt={product.name} className="modal-image" />
          <div className="modal-details">
            <div className="modal-product-category">{product.subcategory}</div>
            <h2 className="modal-product-name">{product.name}</h2>
            <div className="modal-price">
              {formatPKR(product.price)}{' '}
              {product.old_price && <span className="price-old">{formatPKR(product.old_price)}</span>}
            </div>
            <p className="modal-description">{product.description}</p>

            <div className="size-selector">
              <label className="selector-label">Select Size</label>
              <div className="size-options">
                {(product.sizes ?? ['One Size']).map((s) => (
                  <div
                    key={s}
                    className={`size-option ${s === size ? 'selected' : ''}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div className="color-selector">
              <label className="selector-label">Select Color</label>
              <div className="color-options">
                {(product.colors ?? ['#000000']).map((c) => (
                  <div
                    key={c}
                    className={`color-option ${c === color ? 'selected' : ''}`}
                    style={{ background: c }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>

            <div className="quantity-selector-modal">
              <label className="selector-label">Quantity</label>
              <div className="quantity-selector">
                <button className="quantity-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
                <span className="quantity-value">{qty}</span>
                <button className="quantity-btn" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
            </div>

            <button className="add-to-cart-modal" onClick={handleAdd}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
