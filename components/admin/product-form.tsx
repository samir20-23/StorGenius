"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAdmin } from "@/context/admin-context"
import type { Watch } from "@/lib/watches-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { X, Upload, ImageIcon } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ProductFormProps {
  product: Watch | null
  onClose: () => void
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export function ProductForm({ product, onClose }: ProductFormProps) {
  const { addProduct, updateProduct } = useAdmin()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    salePrice: "",
    stock: "",
    description: "",
    sku: "",
    tags: "",
    featured: false,
    popular: false,
    images: [""],
  })

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        brand: product.brand,
        price: product.price.toString(),
        salePrice: product.salePrice?.toString() || "",
        stock: product.stock.toString(),
        description: product.description,
        sku: product.sku,
        tags: product.tags.join(", "),
        featured: product.featured || false,
        popular: product.popular || false,
        images: product.images.length > 0 ? product.images : [""],
      })
    }
  }, [product])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (index: number, value: string) => {
    setFormData((prev) => {
      const newImages = [...prev.images]
      newImages[index] = value
      return { ...prev, images: newImages }
    })
  }

  const addImageField = () => {
    setFormData((prev) => ({ ...prev, images: [...prev.images, ""] }))
  }

  const removeImageField = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const watchData: Watch = {
      id: product?.id || generateId(),
      slug: generateSlug(formData.name),
      name: formData.name,
      brand: formData.brand,
      price: Number(formData.price),
      salePrice: formData.salePrice ? Number(formData.salePrice) : undefined,
      stock: Number(formData.stock),
      description: formData.description,
      sku: formData.sku,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featured: formData.featured,
      popular: formData.popular,
      images: formData.images.filter((img) => img.trim() !== ""),
    }

    if (product) {
      updateProduct(product.id, watchData)
      toast({
        title: "Product updated",
        description: `${watchData.name} has been updated.`,
      })
    } else {
      addProduct(watchData)
      toast({
        title: "Product created",
        description: `${watchData.name} has been added.`,
      })
    }

    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="glass rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 glass-strong flex items-center justify-between p-6 border-b border-border/50">
          <h2 className="text-xl font-semibold text-foreground">{product ? "Edit Product" : "Add New Product"}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-lg">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Watch name"
                className="mt-1 rounded-xl bg-secondary/50"
                required
              />
            </div>
            <div>
              <Label htmlFor="brand">Brand *</Label>
              <Input
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Brand name"
                className="mt-1 rounded-xl bg-secondary/50"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <Label htmlFor="price">Price ($) *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                placeholder="0"
                className="mt-1 rounded-xl bg-secondary/50"
                required
              />
            </div>
            <div>
              <Label htmlFor="salePrice">Sale Price ($)</Label>
              <Input
                id="salePrice"
                name="salePrice"
                type="number"
                value={formData.salePrice}
                onChange={handleChange}
                placeholder="Optional"
                className="mt-1 rounded-xl bg-secondary/50"
              />
            </div>
            <div>
              <Label htmlFor="stock">Stock *</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
                className="mt-1 rounded-xl bg-secondary/50"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="sku">SKU *</Label>
              <Input
                id="sku"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="e.g., ROL-SUB-001"
                className="mt-1 rounded-xl bg-secondary/50"
                required
              />
            </div>
            <div>
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="luxury, gold, diving"
                className="mt-1 rounded-xl bg-secondary/50"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Product description..."
              className="mt-1 rounded-xl bg-secondary/50 min-h-[100px]"
              required
            />
          </div>

          {/* Images */}
          <div>
            <Label>Images</Label>
            <div className="mt-2 space-y-3">
              {formData.images.map((img, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      value={img}
                      onChange={(e) => handleImageChange(idx, e.target.value)}
                      placeholder="Image URL"
                      className="pl-9 rounded-xl bg-secondary/50"
                    />
                  </div>
                  {formData.images.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeImageField(idx)}
                      className="rounded-lg text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={addImageField}
                className="rounded-xl gap-2 bg-transparent"
              >
                <Upload className="w-4 h-4" />
                Add Image URL
              </Button>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-3">
              <Switch
                id="featured"
                checked={formData.featured}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, featured: checked }))}
              />
              <Label htmlFor="featured">Featured Product</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="popular"
                checked={formData.popular}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, popular: checked }))}
              />
              <Label htmlFor="popular">Popular Product</Label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
            <Button type="button" variant="ghost" onClick={onClose} className="rounded-xl">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl">
              {product ? "Update Product" : "Create Product"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
