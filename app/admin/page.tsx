"use client"

import { useAdmin } from "@/context/admin-context"
import { AdminLogin } from "@/components/admin/admin-login"
import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { StarryBackground } from "@/components/ui/starry-background"

export default function AdminPage() {
  const { isAuthenticated } = useAdmin()

  return (
    <main className="relative min-h-screen">
      <StarryBackground />
      <div className="relative z-10">{isAuthenticated ? <AdminDashboard /> : <AdminLogin />}</div>
    </main>
  )
}
