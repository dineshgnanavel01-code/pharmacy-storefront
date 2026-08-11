import { FaTimes, FaPlus, FaMinus, FaTrashAlt, FaShoppingCart } from "react-icons/fa"
import { useCart } from "../context/CartContext.jsx"

export default function CartSidebar() {
  const {
    items,
    isCartOpen,
    closeCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart()

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-50 bg-foreground/40 transition-opacity ${
          isCartOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-xl transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
            <FaShoppingCart className="h-4 w-4 text-primary" aria-hidden="true" />
            Your Cart ({totalItems})
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close cart"
          >
            <FaTimes className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <FaShoppingCart className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="text-base font-semibold text-foreground">
              Your cart is empty
            </p>
            <p className="text-sm text-muted-foreground">
              Add some products to get started.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="mt-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 py-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 border-b border-border py-4 last:border-0"
                >
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="h-16 w-16 flex-shrink-0 rounded-lg border border-border object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold leading-snug text-foreground">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="flex-shrink-0 text-muted-foreground transition-colors hover:text-accent focus:outline-none"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <FaTrashAlt className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-bold text-primary">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decreaseQty(item.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <FaMinus className="h-2.5 w-2.5" aria-hidden="true" />
                      </button>
                      <span
                        className="w-8 text-center text-sm font-semibold text-foreground"
                        aria-label={`Quantity ${item.qty}`}
                      >
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => increaseQty(item.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <FaPlus className="h-2.5 w-2.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-5 py-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-base font-bold text-foreground">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-xl bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Proceed to Checkout
              </button>
              <button
                type="button"
                onClick={clearCart}
                className="mt-2 w-full rounded-xl px-6 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
