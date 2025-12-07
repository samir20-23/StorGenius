import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { StarryBackground } from "@/components/ui/starry-background"
import { HeroSection } from "@/components/sections/hero-section"
import { FeaturedSection } from "@/components/sections/featured-section"
import { BrandsSection } from "@/components/sections/brands-section"
import { TrustBadges } from "@/components/sections/trust-badges"
import { Newsletter } from "@/components/sections/newsletter"

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <StarryBackground />
      <Navbar />
      <div className="relative z-10">
        <HeroSection />
        <FeaturedSection />
        <BrandsSection />
        <TrustBadges />
        <Newsletter />
        <Footer />
      </div>
    </main>
  )
}
