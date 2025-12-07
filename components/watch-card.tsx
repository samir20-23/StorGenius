"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import type { Watch } from "@/lib/watches-data"
import { useCart } from "@/context/cart-context"
import { ShoppingBag, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface WatchCardProps {
  watch: Watch
}

export function WatchCard({ watch }: WatchCardProps) {
  const { addToCart } = useCart()
  const { toast } = useToast()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart({
      id: watch.id,
      name: watch.name,
      price: watch.price,
      salePrice: watch.salePrice,
      image: watch.images[0],
      brand: watch.brand,
    })
    toast({
      title: "Added to cart",
      description: `${watch.name} has been added to your cart.`,
    })
  }

  return (
    <div className="group glass rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-secondary/30 to-muted/20">
        <Image
          src={watch.images[0] || "/placeholder.svg"}
          alt={watch.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Sale badge */}
        {watch.salePrice && (
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold">
            SALE
          </div>
        )}

        {/* Quick actions overlay */}
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link href={`/products/${watch.slug}`}>
            <Button size="icon" variant="secondary" className="rounded-xl">
              <Eye className="w-5 h-5" />
            </Button>
          </Link>
          <Button size="icon" className="rounded-xl" onClick={handleAddToCart}>
            <ShoppingBag className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{watch.brand}</p>
        <Link href={`/products/${watch.slug}`}>
          <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
            {watch.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mt-2">
          {watch.salePrice ? (
            <>
              <span className="text-lg font-bold text-accent">${watch.salePrice.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground line-through">${watch.price.toLocaleString()}</span>
            </>
          ) : (
            <span className="text-lg font-bold text-foreground">${watch.price.toLocaleString()}</span>
          )}
        </div>
      </div>
    </div>
  )
}
