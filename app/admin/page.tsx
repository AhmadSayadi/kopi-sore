import type { Metadata } from "next"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export const metadata: Metadata = {
  title: "Admin Dashboard - Kopi Sore",
  description: "Dashboard admin untuk mengelola konten website Kopi Sore",
}

export default function AdminPage() {
  return <AdminDashboard />
}
