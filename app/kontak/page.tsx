import type { Metadata } from "next"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import ContactForm from "@/components/contact/contact-form"

export const metadata: Metadata = {
  title: "Kontak - Kopi Sore",
  description:
    "Hubungi Kopi Sore untuk pertanyaan, feedback, atau partnership. Kami siap membantu Anda dengan respon cepat dan profesional.",
  keywords: "kontak, hubungi, customer service, kopi sore",
  openGraph: {
    title: "Kontak - Kopi Sore",
    description: "Hubungi Kopi Sore - Customer Service 24/7",
    type: "website",
  },
}

export default function KontakPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Hubungi
              <span className="block bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Kopi Sore
              </span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              Ada pertanyaan atau saran? Tim customer service kami siap membantu Anda 24/7. Hubungi kami melalui berbagai saluran komunikasi yang tersedia.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Methods */}
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl">
                <div className="inline-flex p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl mb-4">
                  <Phone className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Telepon</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Customer Service: 24/7</p>
                <p className="text-amber-600 dark:text-amber-400 font-semibold">1500-2024</p>
              </div>

              <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl">
                <div className="inline-flex p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl mb-4">
                  <Mail className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Email</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Respon dalam 24 jam</p>
                <p className="text-amber-600 dark:text-amber-400 font-semibold break-all">info@kopisore.id</p>
              </div>

              <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl">
                <div className="inline-flex p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl mb-4">
                  <MapPin className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Kantor Pusat</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Jl. Sudirman No. 123<br />
                  Jakarta Pusat 12190
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl">
                <div className="inline-flex p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl mb-4">
                  <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Jam Operasional</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Senin - Minggu<br />
                  07:00 - 22:00 WIB
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Pertanyaan yang Sering Diajukan</h2>

          <div className="space-y-6">
            {[
              {
                q: "Apa jam operasional Kopi Sore?",
                a: "Kopi Sore dibuka dari jam 07:00 hingga 22:00 WIB setiap hari. Namun, jam operasional dapat berbeda di setiap cabang, jadi pastikan untuk mengecek lokasi terdekat Anda.",
              },
              {
                q: "Apakah Kopi Sore menerima pesanan online?",
                a: "Ya, kami menerima pesanan melalui aplikasi mobile kami dan berbagai platform delivery. Untuk informasi lebih lanjut, hubungi customer service kami.",
              },
              {
                q: "Bagaimana cara mengajukan feedback atau keluhan?",
                a: "Kami sangat menghargai feedback Anda. Silakan hubungi kami melalui email, telepon, atau form kontak di website kami.",
              },
              {
                q: "Apakah ada program loyalitas atau rewards?",
                a: "Ya, Kopi Sore memiliki program rewards yang memberikan poin setiap kali Anda berbelanja. Poin dapat ditukar dengan diskon atau minuman gratis.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-amber-200 dark:border-gray-700"
              >
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
