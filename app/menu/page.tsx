import type { Metadata } from "next"
import { MenuFilter } from "@/components/menu/menu-filter"
import { MenuGrid } from "@/components/menu/menu-grid"

export const metadata: Metadata = {
  title: "Menu Lengkap - Kopi Sore | Kopi Premium, Pastry & Dessert",
  description:
    "Jelajahi menu lengkap Kopi Sore dengan berbagai pilihan kopi specialty, minuman premium, pastry, dan dessert lezat. Dari Cappuccino Premium, Matcha Latte, hingga Tiramisu - semua tersedia dengan harga terjangkau dan kualitas terbaik.",
  keywords: "menu kopi sore, menu cafe, kopi premium, cappuccino, matcha latte, dessert, pastry, tiramisu, cheesecake",
  openGraph: {
    title: "Menu Lengkap - Kopi Sore",
    description: "Pilihan menu kopi premium dan dessert lezat dari Kopi Sore. Kualitas terbaik dengan harga terjangkau.",
    type: "website",
    url: "https://kopisore.id/menu",
  },
}

export default function MenuPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Menu
              <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Kopi Sore
              </span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              Nikmati pilihan menu terbaik kami yang dibuat dengan bahan berkualitas tinggi dan cita rasa autentik
              Indonesia
            </p>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MenuFilter />
          <MenuGrid />
        </div>
      </section>
    </div>
  )
}
