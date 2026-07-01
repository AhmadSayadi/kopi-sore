import type { Metadata } from "next"
import Link from "next/link"
import { Calendar, User, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Berita - Kopi Sore",
  description:
    "Baca berita terbaru dari Kopi Sore. Update tentang produk baru, event, dan informasi menarik seputar kopi dan coffee shop kami.",
  keywords: "berita, news, update, kopi sore, coffee shop, event",
  openGraph: {
    title: "Berita - Kopi Sore",
    description: "Baca berita dan update terbaru dari Kopi Sore",
    type: "website",
  },
}

export default function BeritaPage() {
  const news = [
    {
      id: 1,
      title: "Kopi Sore Membuka Cabang Baru di Yogyakarta",
      excerpt:
        "Kami dengan bangga mengumumkan pembukaan cabang terbaru Kopi Sore di pusat kota Yogyakarta dengan desain yang lebih modern dan nyaman.",
      date: "Januari 15, 2024",
      author: "Kopi Sore Team",
      content:
        "Lokasi baru kami berlokasi di Jalan Malioboro, jantung Yogyakarta. Dengan interior yang dirancang khusus mengadopsi budaya lokal Yogyakarta, kami berharap dapat memberikan pengalaman unik bagi setiap pengunjung.",
    },
    {
      id: 2,
      title: "Peluncuran Menu Musiman: Seasonal Special Drinks",
      excerpt:
        "Musim ini, kami meluncurkan koleksi minuman spesial yang terinspirasi dari keindahan dan kelezatan musim liburan. Coba rasa uniknya sekarang!",
      date: "Januari 10, 2024",
      author: "Barista Team",
      content:
        "Koleksi musiman kami menampilkan berbagai varian rasa yang tidak akan Anda temukan di waktu lain. Setiap minuman dirancang dengan cermat untuk memberikan pengalaman yang tak terlupakan.",
    },
    {
      id: 3,
      title: "Komitmen Sustainability: Kemasan Ramah Lingkungan",
      excerpt:
        "Kopi Sore berkomitmen untuk mengurangi dampak lingkungan dengan menggunakan kemasan yang 100% dapat didaur ulang.",
      date: "Januari 5, 2024",
      author: "Sustainability Team",
      content:
        "Mulai bulan ini, semua kemasan Kopi Sore menggunakan bahan yang ramah lingkungan dan dapat didaur ulang. Ini adalah bagian dari misi kami untuk menjaga planet ini untuk generasi mendatang.",
    },
    {
      id: 4,
      title: "Program Loyalitas Kopi Sore Rewards Diluncurkan",
      excerpt:
        "Dapatkan poin setiap kali Anda membeli kopi favorit Anda dan tukarkan dengan reward eksklusif.",
      date: "Desember 28, 2023",
      author: "Marketing Team",
      content:
        "Program rewards kami dirancang untuk menghargai kesetiaan pelanggan. Setiap pembelian memberikan poin yang dapat ditukar dengan diskon, minuman gratis, atau merchandise eksklusif.",
    },
    {
      id: 5,
      title: "Kopi Sore Sponsori Event Seni Lokal",
      excerpt:
        "Kami bangga menjadi sponsor untuk festival seni lokal yang menampilkan karya-karya dari seniman muda berbakat Indonesia.",
      date: "Desember 20, 2023",
      author: "Corporate Social Responsibility",
      content:
        "Sebagai brand yang peduli dengan komunitas, kami percaya dalam mendukung talenta lokal dan seni tradisional Indonesia.",
    },
    {
      id: 6,
      title: "Barista Kopi Sore Raih Juara Regional Latte Art Competition",
      excerpt:
        "Selamat kepada tim barista kami yang berhasil menjadi juara dalam kompetisi latte art se-Asia Tenggara tahun ini!",
      date: "Desember 15, 2023",
      author: "Kopi Sore Team",
      content:
        "Prestasi ini membuktikan komitmen kami terhadap keunggulan dan kualitas dalam setiap cangkir kopi yang kami sajikan.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Berita &
              <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Update Terbaru
              </span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              Tetap terhubung dengan perkembangan terbaru Kopi Sore, peluncuran produk baru, event eksklusif, dan cerita-cerita inspiratif dari komunitas kami.
            </p>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article) => (
              <div
                key={article.id}
                className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">{article.title}</h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 flex-grow">{article.excerpt}</p>

                  <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400 mb-4 border-t border-amber-200 dark:border-gray-700 pt-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  <Button asChild variant="outline" className="w-full border-amber-200 text-amber-600 hover:bg-amber-50 dark:border-gray-700 dark:text-amber-400 dark:hover:bg-gray-800 rounded-xl">
                    <Link href="#" className="flex items-center justify-center space-x-2">
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Berlangganan Newsletter</h2>
          <p className="text-xl text-amber-100 mb-8">
            Dapatkan update berita dan penawaran eksklusif langsung ke email Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email Anda"
              className="flex-1 px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:border-white/60"
            />
            <Button className="bg-white text-amber-900 hover:bg-amber-50 rounded-xl font-semibold px-6 py-3">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
