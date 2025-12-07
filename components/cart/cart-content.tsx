"use client"

import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react"

export function CartContent() {
  const { items, removeFromCart, updateQty, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Discover our amazing collection of luxury watches.</p>
        <Link href="/products">
          <Button className="rounded-xl gap-2">
            Browse Collection
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Cart items */}
      <div className="space-y-4">
        {items.map((item) => {
          const itemPrice = item.salePrice || item.price
          return (
            <div key={item.id} className="glass rounded-2xl p-4 md:p-6 flex gap-4 md:gap-6">
              {/* Image */}
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden bg-secondary/30 flex-shrink-0">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.brand}</p>
                <h3 className="font-semibold text-foreground truncate">{item.name}</h3>

                {/* Price on mobile */}
                <div className="md:hidden mt-2">
                  <span className="font-bold text-foreground">${itemPrice.toLocaleString()}</span>
                </div>

                {/* Quantity controls */}
                <div className="flex items-center gap-3 mt-4">
                  <div className="flex items-center glass rounded-lg">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-secondary/50 rounded-l-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-secondary/50 rounded-r-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Price on desktop */}
              <div className="hidden md:flex flex-col items-end justify-between">
                <span className="text-lg font-bold text-foreground">${itemPrice.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground">
                  Subtotal: ${(itemPrice * item.qty).toLocaleString()}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground font-medium">${total.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground font-medium">{total >= 500 ? "Free" : "$25"}</span>
        </div>
        <div className="border-t border-border pt-4 flex items-center justify-between mb-6">
          <span className="text-lg font-semibold text-foreground">Total</span>
          <span className="text-2xl font-bold text-accent">
            ${(total >= 500 ? total : total + 25).toLocaleString()}
          </span>
        </div>

        <Link href="/checkout" className="block">
          <Button size="lg" className="w-full rounded-xl gap-2">
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>

        <Link href="/products" className="block mt-3">
          <Button variant="ghost" className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  )
}
