"use client"

import { useSearchParams } from "next/navigation"
import { watches } from "@/lib/watches-data"
import { WatchCard } from "@/components/watch-card"
import { useMemo } from "react"

export function ProductsGrid() {
  const searchParams = useSearchParams()

  const filteredWatches = useMemo(() => {
    let result = [...watches]

    // Filter by brand
    const brand = searchParams.get("brand")
    if (brand) {
      result = result.filter((w) => w.brand === brand)
    }

    // Filter by price range
    const minPrice = searchParams.get("minPrice")
    const maxPrice = searchParams.get("maxPrice")
    if (minPrice) {
      result = result.filter((w) => (w.salePrice || w.price) >= Number(minPrice))
    }
    if (maxPrice) {
      result = result.filter((w) => (w.salePrice || w.price) <= Number(maxPrice))
    }

    // Filter by featured
    const filter = searchParams.get("filter")
    if (filter === "featured") {
      result = result.filter((w) => w.featured)
    }

    // Sort
    const sort = searchParams.get("sort")
    switch (sort) {
      case "price-low":
        result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price))
        break
      case "price-high":
        result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price))
        break
      case "popular":
        result = result.filter((w) => w.popular).concat(result.filter((w) => !w.popular))
        break
      case "newest":
      default:
        // Keep original order (newest first in our case)
        break
    }

    return result
  }, [searchParams])

  if (filteredWatches.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <p className="text-muted-foreground">No watches found matching your criteria.</p>
      </div>
    )
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">
          Showing <span className="text-foreground font-medium">{filteredWatches.length}</span> watches
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredWatches.map((watch) => (
          <WatchCard key={watch.id} watch={watch} />
        ))}
      </div>
    </>
  )
}
