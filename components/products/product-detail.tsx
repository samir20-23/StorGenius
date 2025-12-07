"use client"

import Image from "next/image"
import Link from "next/link"
import type { Watch } from "@/lib/watches-data"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { ShoppingBag, ChevronLeft, Shield, Truck, RotateCcw, Check } from "lucide-react"
import { useState } from "react"

interface ProductDetailProps {
  watch: Watch
}

export function ProductDetail({ watch }: ProductDetailProps) {
  const { addToCart } = useCart()
  const { toast } = useToast()
  const [qty, setQty] = useState(1)

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart({
        id: watch.id,
        name: watch.name,
        price: watch.price,
        salePrice: watch.salePrice,
        image: watch.images[0],
        brand: watch.brand,
      })
    }
    toast({
      title: "Added to cart",
      description: `${qty}x ${watch.name} added to your cart.`,
    })
  }

  return (
    <div>
      {/* Back button */}
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Collection
      </Link>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Image */}
        <div className="glass rounded-3xl p-8 overflow-hidden">
          <div className="relative aspect-square">
            <Image
              src={watch.images[0] || "/placeholder.svg"}
              alt={watch.name}
              fill
              className="object-contain rounded-2xl"
              priority
            />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {watch.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-secondary/50 text-xs text-muted-foreground uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{watch.brand}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{watch.name}</h1>

          {/* Price */}
          <div className="flex items-center gap-4 mb-6">
            {watch.salePrice ? (
              <>
                <span className="text-3xl font-bold text-accent">${watch.salePrice.toLocaleString()}</span>
                <span className="text-xl text-muted-foreground line-through">${watch.price.toLocaleString()}</span>
                <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                  Save ${(watch.price - watch.salePrice).toLocaleString()}
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-foreground">${watch.price.toLocaleString()}</span>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            {watch.stock > 0 ? (
              <>
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-green-500 font-medium">In Stock</span>
                <span className="text-muted-foreground">({watch.stock} available)</span>
              </>
            ) : (
              <span className="text-destructive font-medium">Out of Stock</span>
            )}
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed mb-8">{watch.description}</p>

          {/* Quantity & Add to cart */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center glass rounded-xl">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-12 h-12 flex items-center justify-center hover:bg-secondary/50 rounded-l-xl transition-colors"
              >
                -
              </button>
              <span className="w-12 text-center font-medium">{qty}</span>
              <button
                onClick={() => setQty(Math.min(watch.stock, qty + 1))}
                className="w-12 h-12 flex items-center justify-center hover:bg-secondary/50 rounded-r-xl transition-colors"
              >
                +
              </button>
            </div>

            <Button
              onClick={handleAddToCart}
              disabled={watch.stock === 0}
              size="lg"
              className="flex-1 rounded-xl gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </Button>
          </div>

          {/* Trust badges */}
          <div className="glass rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm text-foreground">100% Authentic Guaranteed</span>
            </div>
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-primary" />
              <span className="text-sm text-foreground">Free Shipping on orders over $500</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="w-5 h-5 text-primary" />
              <span className="text-sm text-foreground">30-Day Returns</span>
            </div>
          </div>

          {/* SKU */}
          <p className="text-xs text-muted-foreground mt-6">SKU: {watch.sku}</p>
        </div>
      </div>
    </div>
  )
}
