import { FaTag, FaArrowRight } from "react-icons/fa"

export default function Offers() {
  return (
    <section id="offers" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 sm:px-12 lg:py-16">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-foreground/10" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-primary-foreground/10" />

        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-semibold text-primary-foreground">
              <FaTag className="h-3.5 w-3.5" aria-hidden="true" />
              Limited Time Offer
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-balance text-primary-foreground sm:text-4xl lg:text-5xl">
              Get Up to 30% Off on Health Essentials
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-primary-foreground/85 lg:mx-0">
              Stock up on your favorite vitamins, supplements, and personal care
              products. Use code{" "}
              <span className="font-bold text-primary-foreground">HEALTH30</span>{" "}
              at checkout and save big this season.
            </p>
            <a
              href="#products"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-accent-foreground transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            >
              Shop the Sale
              <FaArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "30%", label: "Max Discount" },
              { value: "500+", label: "Products on Sale" },
              { value: "Free", label: "Delivery over $30" },
              { value: "24/7", label: "Pharmacist Support" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-primary-foreground/10 p-5 text-center backdrop-blur"
              >
                <p className="font-heading text-2xl font-extrabold text-primary-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-primary-foreground/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
