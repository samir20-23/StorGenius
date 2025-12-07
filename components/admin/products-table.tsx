"use client"

import Image from "next/image"
import { useAdmin } from "@/context/admin-context"
import type { Watch } from "@/lib/watches-data"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ProductsTableProps {
  products: Watch[]
  onEdit: (product: Watch) => void
}

export function ProductsTable({ products, onEdit }: ProductsTableProps) {
  const { deleteProduct } = useAdmin()
  const { toast } = useToast()

  const handleDelete = (product: Watch) => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      deleteProduct(product.id)
      toast({
        title: "Product deleted",
        description: `${product.name} has been removed.`,
      })
    }
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No products found.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/50">
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Product</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">SKU</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Price</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Stock</th>
            <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Featured</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-border/30 hover:bg-secondary/20">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0">
                    <Image
                      src={product.images[0] || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4">
                <span className="text-sm text-muted-foreground">{product.sku}</span>
              </td>
              <td className="py-3 px-4">
                <div>
                  <span className="font-medium text-foreground">
                    ${(product.salePrice || product.price).toLocaleString()}
                  </span>
                  {product.salePrice && (
                    <span className="text-xs text-muted-foreground line-through ml-2">
                      ${product.price.toLocaleString()}
                    </span>
                  )}
                </div>
              </td>
              <td className="py-3 px-4">
                <span className={`text-sm font-medium ${product.stock > 0 ? "text-green-500" : "text-destructive"}`}>
                  {product.stock}
                </span>
              </td>
              <td className="py-3 px-4 text-center">
                {product.featured ? (
                  <Star className="w-5 h-5 text-accent inline-block fill-accent" />
                ) : (
                  <span className="text-muted-foreground">-</span>
                )}
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="icon" onClick={() => onEdit(product)} className="rounded-lg">
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(product)}
                    className="rounded-lg text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
