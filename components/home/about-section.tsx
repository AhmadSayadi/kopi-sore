"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Heart, Users, Award } from "lucide-react"

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 animate-slide-up">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                {t("aboutTitle")}
                <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  {t("aboutSubtitle")}
                </span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{t("aboutDescription")}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white/60 dark:bg-gray-800/60 rounded-2xl backdrop-blur-sm">
                <div className="inline-flex p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl mb-3">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t("passion")}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t("passionDesc")}</p>
              </div>

              <div className="text-center p-4 bg-white/60 dark:bg-gray-800/60 rounded-2xl backdrop-blur-sm">
                <div className="inline-flex p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl mb-3">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t("community")}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t("communityDesc")}</p>
              </div>

              <div className="text-center p-4 bg-white/60 dark:bg-gray-800/60 rounded-2xl backdrop-blur-sm">
                <div className="inline-flex p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl mb-3">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t("quality")}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t("qualityDesc")}</p>
              </div>
            </div>

            <Button
              asChild
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/tentang-kami">{t("learnMore")}</Link>
            </Button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/placeholder.svg?height=600&width=500"
                alt={t("aboutTitle")}
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">15+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{t("activeBranches")}</div>
                </div>
                <div className="w-px h-12 bg-gray-200 dark:bg-gray-600"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">1000+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{t("loyalCustomers")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
