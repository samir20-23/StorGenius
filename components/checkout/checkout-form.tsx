"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, ShoppingBag, ArrowLeft } from "lucide-react"

const WHATSAPP_NUMBER = "212708104761"

export function CheckoutForm() {
  const { items, total, clearCart } = useCart()
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    note: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required"
    if (!formData.city.trim()) newErrors.city = "City is required"
    if (!formData.address.trim()) newErrors.address = "Address is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const generateWhatsAppLink = () => {
    const productLines = items
      .map((item) => {
        const price = item.salePrice || item.price
        return `- ${item.name} x${item.qty} = $${(price * item.qty).toLocaleString()}`
      })
      .join("\n")

    const shipping = total >= 500 ? 0 : 25
    const grandTotal = total + shipping

    const message = `🛍️ *New Order from StorGenius*

📋 *Customer Details:*
Name: ${formData.name}
Phone: ${formData.phone}
City: ${formData.city}
Address: ${formData.address}
${formData.note ? `Note: ${formData.note}` : ""}

📦 *Order Items:*
${productLines}

💰 *Order Summary:*
Subtotal: $${total.toLocaleString()}
Shipping: ${shipping === 0 ? "Free" : `$${shipping}`}
*Total: $${grandTotal.toLocaleString()}*`

    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const whatsappLink = generateWhatsAppLink()
    clearCart()
    window.open(whatsappLink, "_blank")
  }

  if (items.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Add some watches to your cart before checkout.</p>
        <Link href="/products">
          <Button className="rounded-xl">Browse Collection</Button>
        </Link>
      </div>
    )
  }

  const shipping = total >= 500 ? 0 : 25
  const grandTotal = total + shipping

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Form */}
      <div className="glass rounded-2xl p-6 md:p-8">
        <h2 className="text-xl font-semibold text-foreground mb-6">Delivery Information</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="mt-1 rounded-xl bg-secondary/50"
            />
            {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+212 600 000 000"
              className="mt-1 rounded-xl bg-secondary/50"
            />
            {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
          </div>

          <div>
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter your city"
              className="mt-1 rounded-xl bg-secondary/50"
            />
            {errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
          </div>

          <div>
            <Label htmlFor="address">Full Address *</Label>
            <Textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your complete address"
              className="mt-1 rounded-xl bg-secondary/50 min-h-[80px]"
            />
            {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
          </div>

          <div>
            <Label htmlFor="note">Order Note (Optional)</Label>
            <Textarea
              id="note"
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Any special instructions..."
              className="mt-1 rounded-xl bg-secondary/50 min-h-[80px]"
            />
          </div>

          <Button type="submit" size="lg" className="w-full rounded-xl gap-2 mt-6">
            <MessageCircle className="w-5 h-5" />
            Confirm Order via WhatsApp
          </Button>

          <Link href="/cart">
            <Button variant="ghost" className="w-full gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Cart
            </Button>
          </Link>
        </form>
      </div>

      {/* Order summary */}
      <div className="glass rounded-2xl p-6 md:p-8 h-fit lg:sticky lg:top-24">
        <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>

        <div className="space-y-4 mb-6">
          {items.map((item) => {
            const itemPrice = item.salePrice || item.price
            return (
              <div key={item.id} className="flex gap-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">{item.brand}</p>
                  <p className="font-medium text-foreground truncate">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    ${itemPrice.toLocaleString()} x {item.qty}
                  </p>
                </div>
                <span className="font-medium text-foreground">${(itemPrice * item.qty).toLocaleString()}</span>
              </div>
            )
          })}
        </div>

        <div className="border-t border-border pt-4 space-y-3">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span className="text-foreground">${total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Shipping</span>
            <span className="text-foreground">{shipping === 0 ? "Free" : `$${shipping}`}</span>
          </div>
          <div className="flex justify-between text-lg font-bold pt-3 border-t border-border">
            <span className="text-foreground">Total</span>
            <span className="text-accent">${grandTotal.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-6 p-4 rounded-xl bg-secondary/30">
          <p className="text-sm text-muted-foreground text-center">
            Orders are confirmed via WhatsApp. No online payment required.
          </p>
        </div>
      </div>
    </div>
  )
}
