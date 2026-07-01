"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { Coffee, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-white/20 rounded-xl">
                <Coffee className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">Kopi Sore</span>
            </div>
            <p className="text-amber-100 text-sm leading-relaxed">{t("footerDescription")}</p>
            <div className="flex space-x-3">
              <Link href="#" className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                <Instagram className="h-4 w-4" />
              </Link>
              <Link href="#" className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link href="#" className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                <Twitter className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t("quickMenu")}</h3>
            <div className="space-y-2">
              {[
                { href: "/tentang-kami", label: t("about") },
                { href: "/menu", label: t("menu") },
                { href: "/karir", label: t("career") },
                { href: "/berita", label: t("news") },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-amber-100 hover:text-white transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t("contactInfo")}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-amber-300" />
                <span className="text-amber-100 text-sm">Jl. Sudirman No. 123, Jakarta</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-amber-300" />
                <span className="text-amber-100 text-sm">+62 21 1234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-amber-300" />
                <span className="text-amber-100 text-sm">hello@kopisore.com</span>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t("operatingHours")}</h3>
            <div className="space-y-2 text-sm text-amber-100">
              <div className="flex justify-between">
                <span>
                  {t("monday")} - {t("friday")}
                </span>
                <span>07:00 - 22:00</span>
              </div>
              <div className="flex justify-between">
                <span>
                  {t("saturday")} - {t("sunday")}
                </span>
                <span>08:00 - 23:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-amber-100 text-sm">
            © {new Date().getFullYear()} Kopi Sore. {t("allRightsReserved")}.
          </p>
        </div>
      </div>
    </footer>
  )
}
