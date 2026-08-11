import { FaShoppingBag, FaTag, FaTruck, FaShieldAlt } from "react-icons/fa"

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-muted/50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-20">
        {/* Copy */}
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <FaShieldAlt className="h-3.5 w-3.5" aria-hidden="true" />
            Trusted by 50,000+ customers
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            Your Health, <span className="text-primary">Our Priority</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            Order genuine medicines, vitamins, and health essentials online.
            Fast, reliable delivery to your doorstep with expert pharmacist
            support available around the clock.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#products"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
            >
              <FaShoppingBag className="h-4 w-4" aria-hidden="true" />
              Shop Medicines
            </a>
            <a
              href="#offers"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
            >
              <FaTag className="h-4 w-4" aria-hidden="true" />
              Explore Offers
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-sm text-muted-foreground lg:justify-start">
            <span className="flex items-center gap-2">
              <FaTruck className="h-4 w-4 text-primary" aria-hidden="true" />
              Free delivery over $30
            </span>
            <span className="flex items-center gap-2">
              <FaShieldAlt className="h-4 w-4 text-primary" aria-hidden="true" />
              100% Genuine
            </span>
          </div>
        </div>

        {/* Visual */}
        <div className="animate-fade-up relative">
          <div className="absolute -right-6 -top-6 hidden h-24 w-24 rounded-3xl bg-primary/10 lg:block" />
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <img
              src="/hero-pharmacy.png"
              alt="Friendly pharmacist in a modern pharmacy holding medicine"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-md sm:left-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FaTruck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="text-left">
              <p className="text-sm font-bold text-foreground">Fast Delivery</p>
              <p className="text-xs text-muted-foreground">In 2-4 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
