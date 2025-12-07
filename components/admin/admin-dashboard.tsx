"use client"

import { useState } from "react"
import { useAdmin } from "@/context/admin-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ProductsTable } from "@/components/admin/products-table"
import { ProductForm } from "@/components/admin/product-form"
import type { Watch } from "@/lib/watches-data"
import { WatchIcon, LogOut, Plus, Search, LayoutDashboard } from "lucide-react"
import Link from "next/link"

export function AdminDashboard() {
  const { logout, products } = useAdmin()
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Watch | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleEdit = (product: Watch) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleClose = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass-strong sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <WatchIcon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-foreground">StorGenius Admin</h1>
                <p className="text-xs text-muted-foreground">Dashboard</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  <span className="hidden sm:inline">View Store</span>
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout} className="gap-2 text-destructive">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">Total Products</p>
            <p className="text-3xl font-bold text-foreground">{products.length}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">In Stock</p>
            <p className="text-3xl font-bold text-foreground">{products.filter((p) => p.stock > 0).length}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">On Sale</p>
            <p className="text-3xl font-bold text-accent">{products.filter((p) => p.salePrice).length}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">Featured</p>
            <p className="text-3xl font-bold text-primary">{products.filter((p) => p.featured).length}</p>
          </div>
        </div>

        {/* Products section */}
        <div className="glass rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-foreground">Products</h2>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 rounded-xl bg-secondary/50"
                />
              </div>
              <Button onClick={() => setShowForm(true)} className="rounded-xl gap-2 whitespace-nowrap">
                <Plus className="w-4 h-4" />
                Add Product
              </Button>
            </div>
          </div>

          <ProductsTable products={filteredProducts} onEdit={handleEdit} />
        </div>
      </main>

      {/* Product form modal */}
      {showForm && <ProductForm product={editingProduct} onClose={handleClose} />}
    </div>
  )
}
