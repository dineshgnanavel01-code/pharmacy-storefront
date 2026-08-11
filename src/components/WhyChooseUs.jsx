import { FaCertificate, FaShippingFast, FaLock, FaHeadset } from "react-icons/fa"

const features = [
  {
    icon: FaCertificate,
    title: "Genuine Products",
    description:
      "Every product is 100% authentic, sourced directly from licensed manufacturers.",
  },
  {
    icon: FaShippingFast,
    title: "Fast Delivery",
    description:
      "Same-day and express delivery options to get your essentials in hours.",
  },
  {
    icon: FaLock,
    title: "Secure Payments",
    description:
      "Encrypted, PCI-compliant checkout keeps your payment details safe.",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    description:
      "Certified pharmacists and support agents ready to help anytime.",
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-muted/40 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Why Choose MediCare
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            We are committed to your health and wellbeing at every step.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="flex flex-col items-start rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
