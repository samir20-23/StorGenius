"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { getAllBrands } from "@/lib/watches-data"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { useState, useCallback } from "react"
import { Filter, X } from "lucide-react"

export function ProductsFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const brands = getAllBrands()

  const [priceRange, setPriceRange] = useState([0, 40000])
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get("brand") || "")
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "")

  const updateFilters = useCallback(() => {
    const params = new URLSearchParams()
    if (selectedBrand) params.set("brand", selectedBrand)
    if (sortBy) params.set("sort", sortBy)
    if (priceRange[0] > 0) params.set("minPrice", priceRange[0].toString())
    if (priceRange[1] < 40000) params.set("maxPrice", priceRange[1].toString())
    router.push(`/products?${params.toString()}`)
  }, [selectedBrand, sortBy, priceRange, router])

  const clearFilters = () => {
    setSelectedBrand("")
    setSortBy("")
    setPriceRange([0, 40000])
    router.push("/products")
  }

  return (
    <div className="glass rounded-2xl p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Filters</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
          <X className="w-4 h-4 mr-1" />
          Clear
        </Button>
      </div>

      {/* Brand filter */}
      <div className="mb-6">
        <Label className="text-sm text-muted-foreground mb-3 block">Brand</Label>
        <div className="space-y-2">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => {
                setSelectedBrand(selectedBrand === brand ? "" : brand)
              }}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                selectedBrand === brand
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary/50 text-foreground/80"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div className="mb-6">
        <Label className="text-sm text-muted-foreground mb-3 block">
          Price Range: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
        </Label>
        <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={40000} step={500} className="mt-4" />
      </div>

      {/* Sort */}
      <div className="mb-6">
        <Label className="text-sm text-muted-foreground mb-3 block">Sort By</Label>
        <div className="space-y-2">
          {[
            { value: "newest", label: "Newest" },
            { value: "popular", label: "Popular" },
            { value: "price-low", label: "Price: Low to High" },
            { value: "price-high", label: "Price: High to Low" },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setSortBy(sortBy === option.value ? "" : option.value)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                sortBy === option.value
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary/50 text-foreground/80"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <Button onClick={updateFilters} className="w-full rounded-xl">
        Apply Filters
      </Button>
    </div>
  )
}
