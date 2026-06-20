import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import CartSidebar from './CartSidebar.jsx'
import ProductModal from './ProductModal.jsx'
import WhatsAppFloat from './WhatsAppFloat.jsx'

export default function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CartSidebar />
      <ProductModal />
      <WhatsAppFloat />
    </>
  )
}
