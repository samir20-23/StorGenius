import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { StarryBackground } from "@/components/ui/starry-background"
import { CheckoutForm } from "@/components/checkout/checkout-form"

export const metadata = {
  title: "Checkout | StorGenius",
  description: "Complete your order",
}

export default function CheckoutPage() {
  return (
    <main className="relative min-h-screen">
      <StarryBackground />
      <Navbar />
      <div className="relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Checkout</h1>
          <CheckoutForm />
        </div>
        <Footer />
      </div>
    </main>
  )
}
