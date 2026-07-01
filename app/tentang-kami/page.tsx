import type { Metadata } from "next"
import { Heart, Users, Award, Coffee, Leaf, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "Tentang Kami - Kopi Sore",
  description:
    "Pelajari lebih lanjut tentang sejarah, visi, misi, dan nilai-nilai Kopi Sore. Perjalanan kami dalam menghadirkan kopi berkualitas tinggi untuk Indonesia.",
}

export default function TentangKamiPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Tentang
              <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Kopi Sore
              </span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              Perjalanan kami dimulai dari kecintaan sederhana terhadap kopi Indonesia yang berkualitas tinggi dan
              keinginan untuk berbagi kehangatan dalam setiap cangkir
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Cerita Kami Dimulai</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  Pada tahun 2019, Kopi Sore lahir dari mimpi sederhana untuk menghadirkan pengalaman minum kopi yang
                  tak terlupakan. Dimulai dari sebuah kedai kecil di Jakarta, kami berkomitmen untuk menyajikan kopi
                  berkualitas tinggi dengan cita rasa autentik Indonesia.
                </p>
                <p>
                  Nama "Kopi Sore" terinspirasi dari tradisi minum kopi di sore hari yang telah menjadi bagian dari
                  budaya Indonesia. Kami percaya bahwa secangkir kopi di sore hari bukan hanya tentang minuman, tetapi
                  tentang momen kebersamaan, refleksi, dan kehangatan.
                </p>
                <p>
                  Dengan dedikasi terhadap kualitas dan inovasi, kami telah berkembang menjadi jaringan coffee shop yang
                  dipercaya oleh ribuan pelanggan di seluruh Indonesia. Setiap cabang Kopi Sore dirancang untuk
                  memberikan suasana yang nyaman dan pelayanan yang ramah.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="Sejarah Kopi Sore"
                className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Nilai-Nilai Kami</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Prinsip-prinsip yang memandu setiap langkah perjalanan kami dalam menghadirkan pengalaman kopi terbaik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Coffee,
                title: "Kualitas Premium",
                description:
                  "Kami hanya menggunakan biji kopi pilihan terbaik dari petani lokal Indonesia dengan standar kualitas internasional.",
              },
              {
                icon: Heart,
                title: "Passion & Dedikasi",
                description:
                  "Setiap cangkir kopi yang kami sajikan dibuat dengan penuh cinta dan dedikasi untuk memberikan pengalaman terbaik.",
              },
              {
                icon: Users,
                title: "Komunitas",
                description:
                  "Kami membangun komunitas pecinta kopi yang saling mendukung dan berbagi pengalaman tentang dunia kopi.",
              },
              {
                icon: Leaf,
                title: "Sustainability",
                description:
                  "Berkomitmen pada praktik berkelanjutan dalam setiap aspek bisnis, dari sumber bahan hingga kemasan.",
              },
              {
                icon: Award,
                title: "Excellence",
                description:
                  "Selalu berusaha memberikan yang terbaik dalam produk, pelayanan, dan pengalaman pelanggan.",
              },
              {
                icon: Globe,
                title: "Inovasi",
                description:
                  "Terus berinovasi dalam menciptakan varian kopi baru dan meningkatkan pengalaman pelanggan.",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                <div className="inline-flex p-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Mission Section */}
      <section className="py-20 bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Visi Kami</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                Menjadi jaringan coffee shop terdepan di Indonesia yang dikenal karena kualitas kopi premium, pelayanan
                excellent, dan kontribusi positif terhadap komunitas dan lingkungan.
              </p>
            </div>

            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Misi Kami</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Menyajikan kopi berkualitas tinggi dengan cita rasa autentik Indonesia</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Memberikan pengalaman pelanggan yang luar biasa di setiap kunjungan</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Mendukung petani kopi lokal dan praktik perdagangan yang adil</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Membangun komunitas pecinta kopi yang solid dan berkelanjutan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Pencapaian Kami</h2>
            <p className="text-amber-100 text-lg">Angka-angka yang menunjukkan dedikasi kami</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "15+", label: "Cabang Aktif" },
              { number: "5000+", label: "Pelanggan Setia" },
              { number: "50+", label: "Mitra Bisnis" },
              { number: "5", label: "Tahun Pengalaman" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-amber-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
