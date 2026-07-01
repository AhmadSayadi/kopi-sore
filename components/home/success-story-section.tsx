"use client"

import { useLanguage } from "@/contexts/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function SuccessStorySection() {
  const { t } = useLanguage()

  const stories = [
    {
      id: 1,
      name: "Sarah Wijaya",
      role: "Pelanggan Setia",
      story:
        "Sudah 3 tahun menjadi pelanggan Kopi Sore. Kualitas kopi yang konsisten dan pelayanan yang ramah membuat saya selalu kembali. Tempat favorit untuk meeting dan me-time.",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      id: 2,
      name: "Budi Santoso",
      role: "Mitra Franchise",
      story:
        "Bergabung sebagai mitra franchise Kopi Sore adalah keputusan terbaik. Support system yang kuat dan brand yang sudah dikenal membuat bisnis berkembang pesat.",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      id: 3,
      name: "Maya Putri",
      role: "Coffee Enthusiast",
      story:
        "Sebagai pecinta kopi, saya sangat menghargai komitmen Kopi Sore terhadap kualitas biji kopi lokal. Setiap varian memiliki karakter yang unik dan autentik.",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t("successTitle")}
            <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              {t("successSubtitle")}
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{t("successDescription")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <Card
              key={story.id}
              className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-amber-500 mb-4" />
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">"{story.story}"</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={story.image || "/placeholder.svg"}
                      alt={story.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{story.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{story.role}</p>
                    </div>
                  </div>

                  <div className="flex space-x-1">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Pelanggan Puas", value: "98%" },
            { label: t("activeBranches"), value: "15+" },
            { label: t("businessPartners"), value: "50+" },
            { label: t("yearsExperience"), value: "5+" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
