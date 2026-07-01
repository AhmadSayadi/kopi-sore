import type { Metadata } from "next"
import Link from "next/link"
import { Briefcase, MapPin, Clock, Heart, Users, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Karir - Kopi Sore",
  description:
    "Bergabunglah dengan tim Kopi Sore. Kami mencari individu berbakat untuk bergabung dengan misi kami dalam menghadirkan kopi berkualitas tinggi. Lihat lowongan kerja terbaru kami.",
  keywords: "karir, lowongan kerja, pekerjaan, kopi sore, coffee shop, indonesia",
  openGraph: {
    title: "Karir - Kopi Sore",
    description: "Bergabunglah dengan tim Kopi Sore dan jadilah bagian dari misi kami",
    type: "website",
  },
}

export default function KarirPage() {
  const jobs = [
    {
      id: 1,
      title: "Barista",
      location: "Jakarta, Bandung, Surabaya",
      type: "Full-time",
      description: "Kami mencari barista berpengalaman yang passionate dengan kopi dan customer service yang excellent.",
    },
    {
      id: 2,
      title: "Shift Manager",
      location: "Jakarta",
      type: "Full-time",
      description: "Kelola operasional toko, tim, dan kualitas layanan untuk mencapai target penjualan yang konsisten.",
    },
    {
      id: 3,
      title: "Kitchen Staff",
      location: "Bandung, Surabaya",
      type: "Full-time",
      description: "Siapkan makanan dan minuman sesuai standar Kopi Sore dengan perhatian pada detail dan kebersihan.",
    },
    {
      id: 4,
      title: "Customer Service",
      location: "Jakarta",
      type: "Full-time",
      description: "Berikan pengalaman pelanggan yang luar biasa dan tangani pertanyaan dengan profesional dan ramah.",
    },
    {
      id: 5,
      title: "Marketing Specialist",
      location: "Jakarta",
      type: "Full-time",
      description: "Kembangkan strategi marketing dan promosi untuk meningkatkan brand awareness Kopi Sore.",
    },
    {
      id: 6,
      title: "Finance & Accounting",
      location: "Jakarta",
      type: "Full-time",
      description: "Kelola administrasi keuangan dan laporan akuntansi untuk semua cabang Kopi Sore.",
    },
  ]

  const benefits = [
    { icon: Heart, title: "Asuransi Kesehatan", description: "Jaminan kesehatan komprehensif untuk Anda dan keluarga" },
    { icon: Users, title: "Tim yang Suportif", description: "Lingkungan kerja yang positif dan kolaboratif" },
    { icon: TrendingUp, title: "Pengembangan Karir", description: "Kesempatan untuk berkembang dan maju dalam organisasi" },
    { icon: Clock, title: "Jam Kerja Fleksibel", description: "Keseimbangan kerja dan kehidupan pribadi yang baik" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Bergabung dengan
              <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Tim Kopi Sore
              </span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              Kami mencari individu berbakat yang passionate tentang kopi dan customer service. Jadilah bagian dari misi
              kami untuk menghadirkan pengalaman kopi terbaik di Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Mengapa Bergabung dengan Kami?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon
              return (
                <div
                  key={benefit.title}
                  className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="inline-flex p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl mb-4">
                    <Icon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Lowongan Kerja Terbuka</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="p-8 border border-amber-200 dark:border-gray-700 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{job.title}</h3>
                    <div className="flex flex-col gap-2 text-gray-600 dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-amber-600" />
                        <span className="text-sm">{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-amber-600" />
                        <span className="text-sm">{job.type}</span>
                      </div>
                    </div>
                  </div>
                  <Briefcase className="h-6 w-6 text-amber-600" />
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{job.description}</p>
                <Button asChild className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl">
                  <Link href="/kontak">Lamar Sekarang</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Tidak Menemukan Posisi yang Tepat?</h2>
          <p className="text-xl text-amber-100 mb-8">Kirim CV dan portfolio Anda ke email kami dan kami akan menghubungi Anda jika ada lowongan yang sesuai.</p>
          <Button asChild size="lg" className="bg-white text-amber-900 hover:bg-amber-50 rounded-xl font-semibold px-8 py-4">
            <Link href="/kontak">Kirim CV Anda</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
