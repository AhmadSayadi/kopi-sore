import type { Metadata } from "next"
import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { SuccessStorySection } from "@/components/home/success-story-section"
import { MenuPreviewSection } from "@/components/home/menu-preview-section"
import { CTASection } from "@/components/home/cta-section"

export const metadata: Metadata = {
  title: "Beranda - Kopi Sore | Coffee Shop Premium Jakarta",
  description: "Selamat datang di Kopi Sore, coffee shop modern terbaik di Jakarta dengan kopi specialty berkualitas tinggi, pastry segar, dan suasana yang nyaman. Buka setiap hari dari jam 07:00 hingga 22:00 WIB.",
  keywords: "kopi sore beranda, coffee shop jakarta, kopi premium, kedai kopi terbaik, suasana nyaman",
  openGraph: {
    title: "Beranda - Kopi Sore | Coffee Shop Premium Jakarta",
    description: "Kopi Sore menawarkan pengalaman minum kopi terbaik dengan kualitas premium dan suasana yang sempurna.",
    type: "website",
    url: "https://kopisore.id",
  },
}

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <AboutSection />
      <SuccessStorySection />
      <MenuPreviewSection />
      <CTASection />
    </div>
  )
}
