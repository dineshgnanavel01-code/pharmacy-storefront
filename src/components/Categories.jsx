import { categories } from "../data/products.js"

export default function Categories({ onSelectCategory }) {
  const handleSelect = (id) => {
    onSelectCategory(id)
    const el = document.getElementById("products")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
          Shop by Category
        </h2>
        <p className="mt-3 text-pretty text-muted-foreground">
          Browse our wide range of health and wellness products organized just
          for you.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.id)}
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-5 text-center transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-sm font-bold text-foreground">
                {cat.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {cat.description}
              </p>
            </button>
          )
        })}
      </div>
    </section>
  )
}
