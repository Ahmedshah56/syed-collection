import { Fragment, useState } from 'react'
import { useOrders, useUpdateOrderStatus } from '../../hooks/useOrders.js'

function formatPKR(n) {
  return `PKR ${Number(n).toLocaleString()}`
}

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']

export default function AdminOrders() {
  const { data: orders, isLoading } = useOrders()
  const updateStatus = useUpdateOrderStatus()
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Orders</h1>
      </div>

      {isLoading ? (
        <p>Loading orders…</p>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {(!orders || orders.length === 0) && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 30 }}>No orders yet.</td></tr>
              )}
              {orders?.map((order) => (
                <Fragment key={order.id}>
                  <tr>
                    <td>#{order.id.slice(0, 8).toUpperCase()}</td>
                    <td>{order.customer_name}<div className="admin-table-sub">{order.customer_phone}</div></td>
                    <td>{formatPKR(order.total)}</td>
                    <td>
                      <select
                        className="form-input admin-status-select"
                        value={order.status}
                        onChange={(e) => updateStatus.mutate({ id: order.id, status: e.target.value })}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
                        ))}
                      </select>
                    </td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="admin-link-btn"
                        onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                      >
                        {expanded === order.id ? 'Hide' : 'View'}
                      </button>
                    </td>
                  </tr>
                  {expanded === order.id && (
                    <tr key={`${order.id}-detail`}>
                      <td colSpan={6}>
                        <div className="admin-order-detail">
                          {order.customer_address && <p><strong>Address:</strong> {order.customer_address}</p>}
                          <table className="admin-table admin-table-nested">
                            <thead>
                              <tr><th>Item</th><th>Size</th><th>Qty</th><th>Price</th></tr>
                            </thead>
                            <tbody>
                              {order.items.map((item, i) => (
                                <tr key={i}>
                                  <td>{item.name}</td>
                                  <td>{item.size}</td>
                                  <td>{item.quantity}</td>
                                  <td>{formatPKR(item.price * item.quantity)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
