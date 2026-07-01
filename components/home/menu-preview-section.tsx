"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export function MenuPreviewSection() {
  const { t } = useLanguage()

  const menuItems = [
    {
      id: 1,
      name: "Kopi Sore Signature",
      description: "Blend khas dengan aroma yang kuat dan rasa yang seimbang",
      price: "Rp 25.000",
      image: "/placeholder.svg?height=200&width=200",
      category: t("signature"),
    },
    {
      id: 2,
      name: "Cappuccino Premium",
      description: "Espresso dengan foam susu yang creamy dan lembut",
      price: "Rp 30.000",
      image: "/placeholder.svg?height=200&width=200",
      category: t("coffee"),
    },
    {
      id: 3,
      name: "Matcha Latte",
      description: "Teh hijau premium dengan susu yang creamy",
      price: "Rp 28.000",
      image: "/placeholder.svg?height=200&width=200",
      category: t("nonCoffee"),
    },
    {
      id: 4,
      name: "Croissant Butter",
      description: "Pastry renyah dengan butter premium",
      price: "Rp 18.000",
      image: "/placeholder.svg?height=200&width=200",
      category: t("snack"),
    },
    {
      id: 5,
      name: "Tiramisu Slice",
      description: "Dessert klasik Italia dengan kopi yang kuat",
      price: "Rp 35.000",
      image: "/placeholder.svg?height=200&width=200",
      category: t("dessert"),
    },
    {
      id: 6,
      name: "Iced Americano",
      description: "Espresso dengan air dingin, segar dan bold",
      price: "Rp 22.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Iced Coffee",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t("menuTitle")}
            <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              {t("menuSubtitle")}
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{t("menuDescription")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {menuItems.map((item, index) => (
            <Card
              key={item.id}
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-semibold rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-amber-600 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-lg font-bold text-amber-600">{item.price}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <Link href="/menu" className="flex items-center space-x-2">
              <span>{t("viewFullMenu")}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
