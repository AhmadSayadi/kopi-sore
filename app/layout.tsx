import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/contexts/language-context"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kopi Sore - Coffee Shop Terbaik Jakarta | Kopi Indonesia Berkualitas",
  description:
    "Kopi Sore adalah coffee shop modern terkemuka di Indonesia yang menyajikan kopi berkualitas tinggi dengan cita rasa autentik. Nikmati minuman kopi premium, pastry, dan suasana hangat yang sempurna untuk bekerja atau bersantai.",
  keywords: "kopi, coffee shop, kopi sore, cafe, jakarta, kopi premium, kopi specialty, kedai kopi, minuman kopi, tiramisu",
  authors: [{ name: "Kopi Sore" }],
  creator: "Kopi Sore",
  metadataBase: new URL("https://kopisore.id"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Kopi Sore - Coffee Shop Terbaik Jakarta",
    description: "Kopi premium dengan cita rasa autentik Indonesia. Kunjungi Kopi Sore dan nikmati pengalaman kopi terbaik.",
    type: "website",
    locale: "id_ID",
    url: "https://kopisore.id",
    siteName: "Kopi Sore",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kopi Sore - Coffee Shop Terbaik Jakarta",
    description: "Kopi premium dengan cita rasa autentik Indonesia",
  },
  alternates: {
    canonical: "https://kopisore.id",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <LanguageProvider>
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
              <Navigation />
              <main className="pt-16">{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
