import CategoryPage from '../components/CategoryPage.jsx'

const FILTERS = [
  { key: 'all', label: 'All Products' },
  { key: 'formal', label: 'Formal Wear' },
  { key: 'casual', label: 'Casual Wear' },
  { key: 'kurta', label: 'Kurta Shalwar' },
  { key: 'outerwear', label: 'Outerwear' },
  { key: 'accessories', label: 'Accessories' },
  { key: 'sale', label: 'Sale' }
]

export default function Men() {
  return (
    <CategoryPage
      category="men"
      title="Men's Collection"
      subtitle="Refined Strength"
      heroImage="https://images.unsplash.com/photo-1488161628813-04466f872be2?w=1920&h=1080&fit=crop&q=80"
      filters={FILTERS}
    />
  )
}
