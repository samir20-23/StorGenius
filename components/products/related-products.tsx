import { watches } from "@/lib/watches-data"
import { WatchCard } from "@/components/watch-card"

interface RelatedProductsProps {
  currentId: string
  brand: string
}

export function RelatedProducts({ currentId, brand }: RelatedProductsProps) {
  const related = watches.filter((w) => w.id !== currentId && (w.brand === brand || w.popular)).slice(0, 4)

  if (related.length === 0) return null

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold text-foreground mb-8">You May Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {related.map((watch) => (
          <WatchCard key={watch.id} watch={watch} />
        ))}
      </div>
    </section>
  )
}
