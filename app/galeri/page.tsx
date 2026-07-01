import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Galeri - Kopi Sore",
  description:
    "Lihat galeri foto Kopi Sore - interior toko, minuman kami, momen spesial pelanggan, dan event yang telah kami selenggarakan.",
  keywords: "galeri, foto, kopi sore, coffee shop, interior, event",
  openGraph: {
    title: "Galeri - Kopi Sore",
    description: "Galeri foto momen spesial Kopi Sore",
    type: "website",
  },
}

export default function GaleriPage() {
  const galleryItems = [
    {
      id: 1,
      title: "Interior Toko",
      description: "Desain interior modern dengan sentuhan tradisional Indonesia",
    },
    {
      id: 2,
      title: "Signature Drinks",
      description: "Koleksi minuman signature Kopi Sore yang menggugah selera",
    },
    {
      id: 3,
      title: "Latte Art",
      description: "Seni latte art yang indah dari barista profesional kami",
    },
    {
      id: 4,
      title: "Customer Moments",
      description: "Momen berharga pelanggan setia Kopi Sore",
    },
    {
      id: 5,
      title: "Event & Activities",
      description: "Event spesial dan aktivitas komunitas kami",
    },
    {
      id: 6,
      title: "Team & Culture",
      description: "Tim profesional dan budaya kerja yang positif",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Galeri Kopi
              <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Sore
              </span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              Jelajahi galeri foto kami yang menampilkan keindahan interior, kreativitas barista, dan momen spesial dari komunitas Kopi Sore.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 dark:from-gray-800 dark:to-gray-700 aspect-square cursor-pointer hover:shadow-xl transition-shadow"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-900/40 to-orange-900/60 group-hover:from-amber-900/60 group-hover:to-orange-900/70 transition-colors flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-amber-100 text-sm">{item.description}</p>
                  </div>
                </div>

                {/* Placeholder for image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📸</div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Galeri Foto</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Bagikan Momen Anda</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Kami ingin melihat momen spesial Anda di Kopi Sore! Tag kami di Instagram dengan hashtag #KopiSoreID dan foto Anda mungkin akan ditampilkan di galeri kami.
          </p>
          <div className="inline-flex p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">@kopisore.id</p>
          </div>
        </div>
      </section>
    </div>
  )
}
