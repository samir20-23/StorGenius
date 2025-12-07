"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Watch } from "@/lib/watches-data"
import { watches as initialWatches } from "@/lib/watches-data"

interface AdminContextType {
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  products: Watch[]
  addProduct: (product: Watch) => void
  updateProduct: (id: string, product: Watch) => void
  deleteProduct: (id: string) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

const ADMIN_EMAIL = "adminsamir@gmail.com"
const ADMIN_PASSWORD = "samiradmin"

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [products, setProducts] = useState<Watch[]>(initialWatches)

  useEffect(() => {
    const auth = localStorage.getItem("storgenius-admin-auth")
    if (auth === "true") {
      setIsAuthenticated(true)
    }

    const savedProducts = localStorage.getItem("storgenius-products")
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("storgenius-products", JSON.stringify(products))
  }, [products])

  const login = (email: string, password: string): boolean => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      localStorage.setItem("storgenius-admin-auth", "true")
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("storgenius-admin-auth")
  }

  const addProduct = (product: Watch) => {
    setProducts((prev) => [...prev, product])
  }

  const updateProduct = (id: string, product: Watch) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? product : p)))
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}
