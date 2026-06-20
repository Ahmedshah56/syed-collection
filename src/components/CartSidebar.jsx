import { useState } from 'react'
import { useStore } from '../context/StoreContext.jsx'
import { useCreateOrder } from '../hooks/useOrders.js'
import { WHATSAPP_NUMBER } from '../lib/supabaseClient'

function formatPKR(n) {
  return `PKR ${Number(n).toLocaleString()}`
}

export default function CartSidebar() {
  const { cart, subtotal, isCartOpen, closeCart, updateQuantity, removeItem, clearCart } = useStore()
  const createOrder = useCreateOrder()
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmitOrder = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Name and phone number are required.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      const orderItems = cart.map((item) => ({
        product_id: item.id,
        name: item.name,
        price: item.price,
        size: item.size,
        color: item.color,
        quantity: item.quantity
      }))

      const order = await createOrder.mutateAsync({
        customer_name: form.name.trim(),
        customer_phone: form.phone.trim(),
        customer_address: form.address.trim() || null,
        items: orderItems,
        subtotal,
        total: subtotal,
        status: 'pending'
      })

      let message = `*New Order — Syed Collection*\n\n`
      message += `Order ID: ${order.id.slice(0, 8).toUpperCase()}\n`
      message += `Name: ${form.name.trim()}\n`
      message += `Phone: ${form.phone.trim()}\n`
      if (form.address.trim()) message += `Address: ${form.address.trim()}\n`
      message += `\n`
      cart.forEach((item, i) => {
        message += `${i + 1}. *${item.name}*\n   Size: ${item.size} | Qty: ${item.quantity}\n   ${formatPKR(item.price * item.quantity)}\n\n`
      })
      message += `*Total: ${formatPKR(subtotal)}*\n\nPlease confirm my order. Thank you!`

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank')

      clearCart()
      setForm({ name: '', phone: '', address: '' })
      setCheckoutOpen(false)
      closeCart()
    } catch (err) {
      setError(err.message || 'Could not place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className={`cart-overlay ${isCartOpen ? 'active' : ''}`} onClick={closeCart} />
      <div className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
        <div className="cart-header">
          <h2 className="cart-title">Your Cart</h2>
          <button className="close-cart" onClick={closeCart} aria-label="Close cart">×</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p className="empty-cart-text">Your cart is empty</p>
              <button className="btn-primary" onClick={closeCart}><span>Continue Shopping</span></button>
            </div>
          ) : checkoutOpen ? (
            <form className="checkout-form" onSubmit={handleSubmitOrder}>
              <h3 className="checkout-form-title">Delivery Details</h3>
              <label className="form-label">Full Name *</label>
              <input
                className="form-input"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Your name"
              />
              <label className="form-label">Phone Number *</label>
              <input
                className="form-input"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="03XX-XXXXXXX"
              />
              <label className="form-label">Delivery Address</label>
              <textarea
                className="form-input"
                rows={3}
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                placeholder="House #, street, city"
              />
              {error && <p className="form-error">{error}</p>}
              <div className="cart-actions">
                <button type="submit" className="checkout-btn" disabled={submitting}>
                  {submitting ? 'Placing Order…' : 'Confirm & Send via WhatsApp'}
                </button>
                <button type="button" className="whatsapp-btn" style={{ background: '#444' }} onClick={() => setCheckoutOpen(false)}>
                  Back to Cart
                </button>
              </div>
            </form>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={`${item.id}-${item.size}-${item.color}-${index}`}>
                <img src={item.image} alt={item.name} className="cart-item-image" loading="lazy" />
                <div className="cart-item-details">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <p className="cart-item-meta">
                    Size: {item.size} | <span style={{ display: 'inline-block', width: 15, height: 15, background: item.color, border: '1px solid #ddd', verticalAlign: 'middle' }} />
                  </p>
                  <div className="cart-item-price">{formatPKR(item.price)}</div>
                  <div className="cart-item-actions">
                    <div className="quantity-selector">
                      <button className="quantity-btn" onClick={() => updateQuantity(index, -1)}>-</button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button className="quantity-btn" onClick={() => updateQuantity(index, 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeItem(index)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && !checkoutOpen && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <div className="cart-total">
              <span className="cart-total-label">Total</span>
              <span className="cart-total-amount">{formatPKR(subtotal)}</span>
            </div>
            <div className="cart-actions">
              <button className="checkout-btn" onClick={() => setCheckoutOpen(true)}>Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
