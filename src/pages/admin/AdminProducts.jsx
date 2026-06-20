import { useMemo, useState } from 'react'
import { useAllProductsAdmin, useSaveProduct, useDeleteProduct } from '../../hooks/useProducts.js'
import ProductFormModal from '../../components/ProductFormModal.jsx'

function formatPKR(n) {
  return `PKR ${Number(n).toLocaleString()}`
}

export default function AdminProducts() {
  const { data: products, isLoading } = useAllProductsAdmin()
  const saveProduct = useSaveProduct()
  const deleteProduct = useDeleteProduct()

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [editing, setEditing] = useState(null) // null = closed, {} = new, product = edit
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = useMemo(() => {
    if (!products) return []
    return products.filter((p) => {
      const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [products, search, categoryFilter])

  const handleSave = async (payload) => {
    await saveProduct.mutateAsync(payload)
    setEditing(null)
  }

  const handleDelete = async (id) => {
    await deleteProduct.mutateAsync(id)
    setConfirmDelete(null)
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Products</h1>
        <button className="checkout-btn" onClick={() => setEditing({})}>+ Add Product</button>
      </div>

      <div className="admin-toolbar">
        <input
          className="form-input"
          placeholder="Search by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 280 }}
        />
        <select className="form-input" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} style={{ maxWidth: 180 }}>
          <option value="all">All Categories</option>
          <option value="women">Women</option>
          <option value="men">Men</option>
        </select>
      </div>

      {isLoading ? (
        <p>Loading products…</p>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 30 }}>No products found.</td></tr>
              )}
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td><img src={p.image_url} alt={p.name} className="admin-table-thumb" /></td>
                  <td>{p.name}<div className="admin-table-sub">{p.subcategory}</div></td>
                  <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                  <td>
                    {formatPKR(p.price)}
                    {p.old_price && <div className="admin-table-sub price-old">{formatPKR(p.old_price)}</div>}
                  </td>
                  <td>{p.stock_quantity}</td>
                  <td>
                    <span className={`admin-status-pill ${p.is_active ? 'active' : 'inactive'}`}>
                      {p.is_active ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-row-actions">
                      <button className="admin-link-btn" onClick={() => setEditing(p)}>Edit</button>
                      <button className="admin-link-btn danger" onClick={() => setConfirmDelete(p)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing !== null && (
        <ProductFormModal
          product={editing.id ? editing : null}
          onClose={() => setEditing(null)}
          onSave={handleSave}
          saving={saveProduct.isPending}
        />
      )}

      {confirmDelete && (
        <div className="confirm-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="confirm-card" onClick={(e) => e.stopPropagation()}>
            <p>Delete <strong>{confirmDelete.name}</strong>? This can't be undone.</p>
            <div className="cart-actions">
              <button className="checkout-btn" style={{ background: '#C41E3A' }} onClick={() => handleDelete(confirmDelete.id)}>
                Delete
              </button>
              <button className="whatsapp-btn" style={{ background: '#444' }} onClick={() => setConfirmDelete(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
