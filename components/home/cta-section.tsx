"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { MapPin, Briefcase, Instagram } from "lucide-react"

export function CTASection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-8 h-8 border border-white/20 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t("ctaTitle")}
            <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              {t("ctaSubtitle")}
            </span>
          </h2>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">{t("ctaDescription")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Visit Store */}
          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-3xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <div className="inline-flex p-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl mb-6">
              <MapPin className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">{t("visitStore")}</h3>
            <p className="text-amber-100 mb-6 leading-relaxed">{t("visitStoreDesc")}</p>
            <Button
              asChild
              variant="outline"
              className="border-2 border-amber-300 text-amber-300 hover:bg-amber-300/10 rounded-2xl font-semibold"
            >
              <Link href="/lokasi">{t("findLocation")}</Link>
            </Button>
          </div>

          {/* Career */}
          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-3xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <div className="inline-flex p-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl mb-6">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">{t("careerWithUs")}</h3>
            <p className="text-amber-100 mb-6 leading-relaxed">{t("careerDesc")}</p>
            <Button
              asChild
              variant="outline"
              className="border-2 border-amber-300 text-amber-300 hover:bg-amber-300/10 rounded-2xl font-semibold"
            >
              <Link href="/karir">{t("viewJobs")}</Link>
            </Button>
          </div>

          {/* Social Media */}
          <div className="text-center p-8 bg-white/10 backdrop-blur-sm rounded-3xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <div className="inline-flex p-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl mb-6">
              <Instagram className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">{t("followInstagram")}</h3>
            <p className="text-amber-100 mb-6 leading-relaxed">{t("instagramDesc")}</p>
            <Button
              asChild
              variant="outline"
              className="border-2 border-amber-300 text-amber-300 hover:bg-amber-300/10 rounded-2xl font-semibold"
            >
              <Link href="#" target="_blank">
                @kopisore.id
              </Link>
            </Button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-amber-900 hover:bg-amber-50 px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Link href="/menu">{t("orderNow")}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-amber-300 text-amber-300 hover:bg-amber-300/10 px-8 py-4 rounded-2xl text-lg font-semibold"
            >
              <Link href="/kontak">{t("contactUs")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
