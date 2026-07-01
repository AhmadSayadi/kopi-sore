import type { Metadata } from "next"
import { MapPin, Phone, Clock, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "Lokasi - Kopi Sore",
  description:
    "Temukan lokasi Kopi Sore di berbagai kota Indonesia. Lihat jam operasional, nomor telepon, dan alamat lengkap setiap cabang.",
  keywords: "lokasi, cabang, kopi sore, alamat, jam operasional",
  openGraph: {
    title: "Lokasi - Kopi Sore",
    description: "Kunjungi Kopi Sore di berbagai lokasi di Indonesia",
    type: "website",
  },
}

export default function LokasiBranch() {
  const branches = [
    {
      id: 1,
      name: "Kopi Sore - Jakarta Pusat",
      address: "Jl. Sudirman No. 123, Jakarta Pusat 12190",
      phone: "+62 21 1234 5678",
      hours: "07:00 - 21:00",
      region: "Jakarta",
    },
    {
      id: 2,
      name: "Kopi Sore - Bandung",
      address: "Jl. Braga No. 456, Bandung 40111",
      phone: "+62 22 7890 1234",
      hours: "08:00 - 22:00",
      region: "Bandung",
    },
    {
      id: 3,
      name: "Kopi Sore - Surabaya",
      address: "Jl. Pemuda No. 789, Surabaya 60138",
      phone: "+62 31 5678 9012",
      hours: "07:00 - 20:00",
      region: "Surabaya",
    },
    {
      id: 4,
      name: "Kopi Sore - Yogyakarta",
      address: "Jl. Malioboro No. 555, Yogyakarta 55271",
      phone: "+62 274 3456 7890",
      hours: "08:00 - 21:00",
      region: "Yogyakarta",
    },
    {
      id: 5,
      name: "Kopi Sore - Medan",
      address: "Jl. Gatot Subroto No. 234, Medan 20112",
      phone: "+62 61 4567 8901",
      hours: "07:00 - 20:00",
      region: "Medan",
    },
    {
      id: 6,
      name: "Kopi Sore - Makassar",
      address: "Jl. Ahmad Yani No. 678, Makassar 90144",
      phone: "+62 411 8901 2345",
      hours: "08:00 - 21:00",
      region: "Makassar",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Temukan Kopi
              <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Sore Terdekat
              </span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              Kunjungi salah satu cabang Kopi Sore kami di berbagai kota besar Indonesia. Nikmati kopi berkualitas tinggi dalam suasana yang hangat dan nyaman.
            </p>
          </div>
        </div>
      </section>

      {/* Branches Grid */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="p-6 border border-amber-200 dark:border-gray-700 rounded-2xl hover:shadow-lg transition-shadow bg-gradient-to-br from-white to-amber-50 dark:from-gray-900 dark:to-gray-800"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{branch.name}</h3>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{branch.address}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                    <a
                      href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                      className="text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 text-sm"
                    >
                      {branch.phone}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{branch.hours}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-amber-200 dark:border-gray-700">
                  <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wide">{branch.region}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <Globe className="h-6 w-6 text-amber-600" />
                <span>Ekspansi Kami</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Kopi Sore terus berkembang dan membuka cabang baru di berbagai kota besar Indonesia. Misi kami adalah membuat pengalaman minum kopi berkualitas tinggi dapat diakses oleh semua orang.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Jika Anda ingin mengajukan lokasi baru atau memiliki pertanyaan tentang franchise, silakan hubungi kami.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Hubungi Kami</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-1">Customer Service</p>
                  <p className="text-gray-600 dark:text-gray-400">1500-2024 (24/7)</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-1">Email</p>
                  <p className="text-gray-600 dark:text-gray-400">info@kopisore.id</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-1">Franchise Inquiry</p>
                  <p className="text-gray-600 dark:text-gray-400">franchise@kopisore.id</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
