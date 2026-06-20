import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export default function AdminLayout() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/admin/login', { replace: true })
  }

  const linkClass = ({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">Syed Collection</div>
        <nav className="admin-nav">
          <NavLink to="/admin/products" className={linkClass}>Products</NavLink>
          <NavLink to="/admin/orders" className={linkClass}>Orders</NavLink>
        </nav>
        <div className="admin-sidebar-footer">
          <div className="admin-user-email">{user?.email}</div>
          <button className="admin-signout-btn" onClick={handleSignOut}>Sign Out</button>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}
