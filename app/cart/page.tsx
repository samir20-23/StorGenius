import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { StarryBackground } from "@/components/ui/starry-background"
import { CartContent } from "@/components/cart/cart-content"

export const metadata = {
  title: "Cart | StorGenius",
  description: "Review your cart items",
}

export default function CartPage() {
  return (
    <main className="relative min-h-screen">
      <StarryBackground />
      <Navbar />
      <div className="relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Your Cart</h1>
          <CartContent />
        </div>
        <Footer />
      </div>
    </main>
  )
}
