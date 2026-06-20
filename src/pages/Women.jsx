import CategoryPage from '../components/CategoryPage.jsx'

const FILTERS = [
  { key: 'all', label: 'All Products' },
  { key: 'kurtas', label: 'Kurtas & Kurtis' },
  { key: 'formal', label: 'Formal Wear' },
  { key: 'casual', label: 'Casual Wear' },
  { key: 'unstitched', label: 'Unstitched' },
  { key: 'accessories', label: 'Accessories' },
  { key: 'sale', label: 'Sale' }
]

export default function Women() {
  return (
    <CategoryPage
      category="women"
      title="Women's Collection"
      subtitle="Elegance Redefined"
      heroImage="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&h=1080&fit=crop&q=80"
      filters={FILTERS}
    />
  )
}
