import {
  FaPlus,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa"
import { categories } from "../data/products.js"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Medicines", href: "#products" },
  { label: "Offers", href: "#offers" },
  { label: "About Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
]

const socials = [
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaTwitter, label: "Twitter", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2" aria-label="MediCare Pharmacy home">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <FaPlus className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-heading text-xl font-extrabold tracking-tight text-foreground">
                Medi<span className="text-primary">Care</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Your trusted online pharmacy delivering genuine medicines and
              health essentials right to your doorstep, backed by expert care.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#products"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <FaMapMarkerAlt className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                123 Wellness Avenue, Health City, HC 45678
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <FaPhoneAlt className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                +1 (800) 123-4567
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <FaEnvelope className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                support@medicare-pharmacy.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} MediCare Pharmacy. All rights
          reserved.
        </div>
      </div>
    </footer>
  )
}
