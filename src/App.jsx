import { useState } from "react"
import { CartProvider } from "./context/CartContext.jsx"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Categories from "./components/Categories.jsx"
import FeaturedProducts from "./components/FeaturedProducts.jsx"
import Offers from "./components/Offers.jsx"
import WhyChooseUs from "./components/WhyChooseUs.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"
import CartSidebar from "./components/CartSidebar.jsx"
import LoginModal from "./components/LoginModal.jsx"

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState("all")

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar onLoginClick={() => setIsLoginOpen(true)} />
        <main>
          <Hero />
          <Categories onSelectCategory={setCategoryFilter} />
          <FeaturedProducts
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
          />
          <Offers />
          <WhyChooseUs />
          <Contact />
        </main>
        <Footer />
        <CartSidebar />
        <LoginModal open={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      </div>
    </CartProvider>
  )
}
