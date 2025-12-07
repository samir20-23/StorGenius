import { Suspense } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { StarryBackground } from "@/components/ui/starry-background"
import { ProductsGrid } from "@/components/products/products-grid"
import { ProductsFilters } from "@/components/products/products-filters"

export const metadata = {
  title: "Collection | StorGenius",
  description: "Browse our complete collection of luxury timepieces",
}

export default function ProductsPage() {
  return (
    <main className="relative min-h-screen">
      <StarryBackground />
      <Navbar />
      <div className="relative z-10 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Collection</h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Explore our curated selection of luxury watches from the world&apos;s finest brands.
            </p>
          </div>

          <Suspense fallback={<ProductsLoadingSkeleton />}>
            <ProductsContent />
          </Suspense>
        </div>
        <Footer />
      </div>
    </main>
  )
}

function ProductsContent() {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Filters sidebar */}
      <aside className="lg:w-64 flex-shrink-0">
        <ProductsFilters />
      </aside>

      {/* Products grid */}
      <div className="flex-1">
        <ProductsGrid />
      </div>
    </div>
  )
}

function ProductsLoadingSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="glass rounded-2xl overflow-hidden animate-pulse">
          <div className="aspect-square bg-secondary/30" />
          <div className="p-4 space-y-2">
            <div className="h-3 bg-secondary/30 rounded w-1/2" />
            <div className="h-4 bg-secondary/30 rounded w-3/4" />
            <div className="h-5 bg-secondary/30 rounded w-1/3" />
          </div>
        </div>
      ))}
    </div>
  )
}
