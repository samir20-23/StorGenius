import type React from "react"
import { AdminProvider } from "@/context/admin-context"

export const metadata = {
  title: "Admin | StorGenius",
  description: "Admin dashboard for StorGenius",
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminProvider>{children}</AdminProvider>
}
