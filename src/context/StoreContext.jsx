import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react'

const StoreContext = createContext(null)
const CART_KEY = 'syedCollectionCart'

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, size, color, quantity } = action.payload
      const idx = state.findIndex(
        (i) => i.id === product.id && i.size === size && i.color === color
      )
      if (idx > -1) {
        const next = [...state]
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity }
        return next
      }
      return [
        ...state,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image_url,
          size,
          color,
          quantity
        }
      ]
    }
    case 'UPDATE_QTY': {
      const { index, delta } = action.payload
      const item = state[index]
      if (!item) return state
      const newQty = item.quantity + delta
      const next = [...state]
      if (newQty <= 0) {
        next.splice(index, 1)
        return next
      }
      next[index] = { ...item, quantity: newQty }
      return next
    }
    case 'REMOVE': {
      const next = [...state]
      next.splice(action.payload.index, 1)
      return next
    }
    case 'CLEAR':
      return []
    case 'HYDRATE':
      return Array.isArray(action.payload) ? action.payload : []
    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  // Hydrate cart from localStorage once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY)
      if (saved) dispatch({ type: 'HYDRATE', payload: JSON.parse(saved) })
    } catch {
      // corrupted cart data — ignore and start fresh
    }
  }, [])

  // Persist cart whenever it changes
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = useCallback((product, size, color, quantity = 1) => {
    dispatch({ type: 'ADD', payload: { product, size, color, quantity } })
    setIsCartOpen(true)
  }, [])

  const updateQuantity = useCallback((index, delta) => {
    dispatch({ type: 'UPDATE_QTY', payload: { index, delta } })
  }, [])

  const removeItem = useCallback((index) => {
    dispatch({ type: 'REMOVE', payload: { index } })
  }, [])

  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const toggleCart = useCallback(() => setIsCartOpen((v) => !v), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])
  const openQuickView = useCallback((product) => setQuickViewProduct(product), [])
  const closeQuickView = useCallback(() => setQuickViewProduct(null), [])

  const totals = useMemo(() => {
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
    return { totalItems, subtotal }
  }, [cart])

  const value = useMemo(
    () => ({
      cart,
      ...totals,
      isCartOpen,
      quickViewProduct,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      toggleCart,
      closeCart,
      openQuickView,
      closeQuickView
    }),
    [cart, totals, isCartOpen, quickViewProduct, addToCart, updateQuantity, removeItem, clearCart, toggleCart, closeCart, openQuickView, closeQuickView]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within a StoreProvider')
  return ctx
}
