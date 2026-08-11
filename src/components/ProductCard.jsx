import { useState } from "react"
import { FaStar, FaStarHalfAlt, FaRegStar, FaHeart, FaRegHeart, FaCartPlus } from "react-icons/fa"
import { useCart } from "../context/CartContext.jsx"
import { categories } from "../data/products.js"

function Stars({ rating }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<FaStar key={i} className="h-3.5 w-3.5 text-star" />)
    else if (rating >= i - 0.5)
      stars.push(<FaStarHalfAlt key={i} className="h-3.5 w-3.5 text-star" />)
    else stars.push(<FaRegStar key={i} className="h-3.5 w-3.5 text-star" />)
  }
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {stars}
      <span className="ml-1 text-xs font-medium text-muted-foreground">{rating}</span>
    </div>
  )
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [wishlisted, setWishlisted] = useState(false)

  const categoryName =
    categories.find((c) => c.id === product.category)?.name ?? product.category
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  )

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">
            -{discount}%
          </span>
        )}
        <button
          type="button"
          onClick={() => setWishlisted((v) => !v)}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 text-accent shadow-sm transition-colors hover:bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
        >
          {wishlisted ? (
            <FaHeart className="h-4 w-4" aria-hidden="true" />
          ) : (
            <FaRegHeart className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-primary">
          {categoryName}
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-foreground">
          {product.name}
        </h3>
        <div className="mt-2">
          <Stars rating={product.rating} />
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <FaCartPlus className="h-4 w-4" aria-hidden="true" />
          Add to Cart
        </button>
      </div>
    </article>
  )
}
