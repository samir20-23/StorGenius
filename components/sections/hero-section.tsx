import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">New Collection 2025</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
              <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Timeless
              </span>
              <br />
              <span className="text-foreground">Elegance</span>
              <br />
              <span className="text-muted-foreground text-3xl md:text-4xl lg:text-5xl">Redefined</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Discover exceptional timepieces from the world&apos;s most prestigious brands. Each watch tells a story of
              craftsmanship and precision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/products">
                <Button size="lg" className="rounded-xl px-8 gap-2 group">
                  Explore Collection
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/products?filter=featured">
                <Button size="lg" variant="secondary" className="rounded-xl px-8">
                  Featured Watches
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex justify-center lg:justify-start gap-8 mt-12">
              <div>
                <div className="text-3xl font-bold text-foreground">50+</div>
                <div className="text-sm text-muted-foreground">Premium Brands</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
              <div className="w-px bg-border" />
              <div>
                <div className="text-3xl font-bold text-accent">100%</div>
                <div className="text-sm text-muted-foreground">Authentic</div>
              </div>
            </div>
          </div>

          {/* Right - Hero Image */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-3xl opacity-50" />

              {/* Main image container */}
              <div className="relative glass rounded-3xl p-8 overflow-hidden">
                <Image
                  src="/luxury-gold-rolex-submariner-watch.jpg"
                  alt="Featured Luxury Watch"
                  width={500}
                  height={500}
                  className="object-contain rounded-2xl"
                  priority
                />

                {/* Floating card */}
                <div className="absolute bottom-4 left-4 right-4 glass-strong rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Featured</p>
                      <p className="font-semibold text-foreground">Submariner Gold</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-accent">$12,500</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
