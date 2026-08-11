import { createContext, useContext, useMemo, useReducer, useState } from "react"

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.find((i) => i.id === action.product.id)
      if (existing) {
        return state.map((i) =>
          i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i,
        )
      }
      return [...state, { ...action.product, qty: 1 }]
    }
    case "REMOVE":
      return state.filter((i) => i.id !== action.id)
    case "INCREASE":
      return state.map((i) => (i.id === action.id ? { ...i, qty: i.qty + 1 } : i))
    case "DECREASE":
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    case "CLEAR":
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const value = useMemo(() => {
    const totalItems = items.reduce((sum, i) => sum + i.qty, 0)
    const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0)

    return {
      items,
      totalItems,
      totalPrice,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart: (product) => {
        dispatch({ type: "ADD", product })
        setIsCartOpen(true)
      },
      removeFromCart: (id) => dispatch({ type: "REMOVE", id }),
      increaseQty: (id) => dispatch({ type: "INCREASE", id }),
      decreaseQty: (id) => dispatch({ type: "DECREASE", id }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    }
  }, [items, isCartOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
