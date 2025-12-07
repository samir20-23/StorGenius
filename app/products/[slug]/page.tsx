import { notFound } from "next/navigation"
import { getWatchBySlug, watches } from "@/lib/watches-data"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { StarryBackground } from "@/components/ui/starry-background"
import { ProductDetail } from "@/components/products/product-detail"
import { RelatedProducts } from "@/components/products/related-products"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return watches.map((watch) => ({
    slug: watch.slug,
  }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const watch = getWatchBySlug(slug)
  if (!watch) return { title: "Watch Not Found | StorGenius" }

  return {
    title: `${watch.name} | StorGenius`,
    description: watch.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const watch = getWatchBySlug(slug)

  if (!watch) {
    notFound()
  }

  return (
    <main className="relative min-h-screen">
      <StarryBackground />
      <Navbar />
      <div className="relative z-10 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductDetail watch={watch} />
          <RelatedProducts currentId={watch.id} brand={watch.brand} />
        </div>
        <Footer />
      </div>
    </main>
  )
}
