import { useState } from "react"
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaShoppingCart,
  FaUserCircle,
  FaPlus,
} from "react-icons/fa"
import { useCart } from "../context/CartContext.jsx"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Medicines", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "Offers", href: "#offers" },
  { label: "About Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar({ onLoginClick }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { totalItems, openCart } = useCart()

  const closeMobile = () => setMobileOpen(false)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const el = document.getElementById("products")
    if (el) el.scrollIntoView({ behavior: "smooth" })
    setSearchOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2 text-primary"
          aria-label="MediCare Pharmacy home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <FaPlus className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
            Medi<span className="text-primary">Care</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Toggle search"
            aria-expanded={searchOpen}
          >
            <FaSearch className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Open cart, ${totalItems} items`}
          >
            <FaShoppingCart className="h-4.5 w-4.5" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onLoginClick}
            className="ml-1 hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex"
          >
            <FaUserCircle className="h-4 w-4" aria-hidden="true" />
            Login
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <FaTimes className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FaBars className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-border bg-card px-4 py-3 sm:px-6 lg:px-8">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-7xl gap-2">
            <div className="relative flex-1">
              <FaSearch
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search for medicines, vitamins, devices..."
                className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                aria-label="Search products"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMobile}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="py-2">
              <button
                type="button"
                onClick={() => {
                  closeMobile()
                  onLoginClick()
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <FaUserCircle className="h-4 w-4" aria-hidden="true" />
                Login / Account
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
