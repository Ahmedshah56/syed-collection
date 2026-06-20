import { useEffect, useState } from 'react'

const BLANK = {
  id: null,
  name: '',
  category: 'women',
  subcategory: '',
  price: '',
  old_price: '',
  image_url: '',
  badge: '',
  description: '',
  sizes: 'Small, Medium, Large',
  colors: '#000000, #FFFFFF',
  stock_quantity: 100,
  is_active: true
}

export default function ProductFormModal({ product, onClose, onSave, saving }) {
  const [form, setForm] = useState(BLANK)
  const [error, setError] = useState('')

  useEffect(() => {
    if (product) {
      setForm({
        ...BLANK,
        ...product,
        price: product.price ?? '',
        old_price: product.old_price ?? '',
        badge: product.badge ?? '',
        sizes: (product.sizes ?? []).join(', '),
        colors: (product.colors ?? []).join(', ')
      })
    } else {
      setForm(BLANK)
    }
  }, [product])

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.price || !form.image_url.trim()) {
      setError('Name, price and image URL are required.')
      return
    }
    setError('')

    const payload = {
      id: form.id || undefined,
      name: form.name.trim(),
      category: form.category,
      subcategory: form.subcategory.trim(),
      price: Number(form.price),
      old_price: form.old_price ? Number(form.old_price) : null,
      image_url: form.image_url.trim(),
      badge: form.badge || null,
      description: form.description.trim(),
      sizes: form.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      colors: form.colors.split(',').map((c) => c.trim()).filter(Boolean),
      stock_quantity: Number(form.stock_quantity) || 0,
      is_active: !!form.is_active
    }
    onSave(payload)
  }

  return (
    <div className="product-modal active" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content admin-form-modal">
        <button className="close-modal" onClick={onClose} aria-label="Close">×</button>
        <form className="admin-product-form" onSubmit={handleSubmit}>
          <h2 className="modal-product-name" style={{ fontSize: 28, marginBottom: 20 }}>
            {form.id ? 'Edit Product' : 'Add New Product'}
          </h2>

          <div className="admin-form-grid">
            <div>
              <label className="form-label">Product Name *</label>
              <input className="form-input" value={form.name} onChange={(e) => update('name', e.target.value)} />
            </div>

            <div>
              <label className="form-label">Category *</label>
              <select className="form-input" value={form.category} onChange={(e) => update('category', e.target.value)}>
                <option value="women">Women</option>
                <option value="men">Men</option>
              </select>
            </div>

            <div>
              <label className="form-label">Subcategory (e.g. kurtas, formal, casual)</label>
              <input className="form-input" value={form.subcategory} onChange={(e) => update('subcategory', e.target.value)} />
            </div>

            <div>
              <label className="form-label">Badge</label>
              <select className="form-input" value={form.badge ?? ''} onChange={(e) => update('badge', e.target.value)}>
                <option value="">None</option>
                <option value="New">New</option>
                <option value="Sale">Sale</option>
              </select>
            </div>

            <div>
              <label className="form-label">Price (PKR) *</label>
              <input className="form-input" type="number" min="0" value={form.price} onChange={(e) => update('price', e.target.value)} />
            </div>

            <div>
              <label className="form-label">Old / Sale Price (optional)</label>
              <input className="form-input" type="number" min="0" value={form.old_price} onChange={(e) => update('old_price', e.target.value)} />
            </div>

            <div>
              <label className="form-label">Stock Quantity</label>
              <input className="form-input" type="number" min="0" value={form.stock_quantity} onChange={(e) => update('stock_quantity', e.target.value)} />
            </div>

            <div>
              <label className="form-label">Active (visible on storefront)</label>
              <select className="form-input" value={form.is_active ? 'yes' : 'no'} onChange={(e) => update('is_active', e.target.value === 'yes')}>
                <option value="yes">Yes</option>
                <option value="no">No (hidden)</option>
              </select>
            </div>
          </div>

          <label className="form-label">Image URL *</label>
          <input className="form-input" value={form.image_url} onChange={(e) => update('image_url', e.target.value)} placeholder="https://..." />

          <label className="form-label">Sizes (comma separated)</label>
          <input className="form-input" value={form.sizes} onChange={(e) => update('sizes', e.target.value)} placeholder="Small, Medium, Large" />

          <label className="form-label">Colors (comma separated hex codes)</label>
          <input className="form-input" value={form.colors} onChange={(e) => update('colors', e.target.value)} placeholder="#000000, #FFFFFF" />

          <label className="form-label">Description</label>
          <textarea className="form-input" rows={3} value={form.description} onChange={(e) => update('description', e.target.value)} />

          {error && <p className="form-error">{error}</p>}

          <div className="cart-actions" style={{ marginTop: 20 }}>
            <button type="submit" className="checkout-btn" disabled={saving}>
              {saving ? 'Saving…' : form.id ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
