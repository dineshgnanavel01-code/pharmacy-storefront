import { useState } from "react"
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
} from "react-icons/fa"

const initialForm = { name: "", email: "", phone: "", message: "" }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (values) => {
    const next = {}
    if (!values.name.trim()) next.name = "Please enter your name."
    if (!values.email.trim()) {
      next.email = "Please enter your email."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email address."
    }
    if (!values.phone.trim()) {
      next.phone = "Please enter your phone number."
    } else if (!/^[+\d][\d\s()-]{6,}$/.test(values.phone)) {
      next.phone = "Please enter a valid phone number."
    }
    if (!values.message.trim()) {
      next.message = "Please enter a message."
    } else if (values.message.trim().length < 10) {
      next.message = "Message must be at least 10 characters."
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate(form)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSubmitted(true)
      setForm(initialForm)
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  const fieldClass = (field) =>
    `w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-ring ${
      errors[field] ? "border-accent" : "border-border focus:border-primary"
    }`

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Info */}
        <div>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-3 max-w-md text-pretty text-muted-foreground">
            Have a question about a product or your order? Our team is here to
            help you every step of the way.
          </p>

          <ul className="mt-8 space-y-5">
            {[
              {
                icon: FaMapMarkerAlt,
                title: "Visit Us",
                text: "123 Wellness Avenue, Health City, HC 45678",
              },
              {
                icon: FaPhoneAlt,
                title: "Call Us",
                text: "+1 (800) 123-4567",
              },
              {
                icon: FaEnvelope,
                title: "Email Us",
                text: "support@medicare-pharmacy.com",
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          {submitted && (
            <div className="mb-5 flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary">
              <FaCheckCircle className="h-4 w-4" aria-hidden="true" />
              Thank you! Your message has been sent.
            </div>
          )}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                className={fieldClass("name")}
                aria-invalid={!!errors.name}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-accent">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={fieldClass("email")}
                aria-invalid={!!errors.email}
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-accent">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className={fieldClass("phone")}
                aria-invalid={!!errors.phone}
                placeholder="+1 (800) 123-4567"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-accent">{errors.phone}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className={`${fieldClass("message")} resize-none`}
                aria-invalid={!!errors.message}
                placeholder="How can we help you?"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-accent">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
