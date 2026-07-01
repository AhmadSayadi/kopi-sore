"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "id" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  id: {
    // Navigation
    home: "Beranda",
    about: "Tentang Kami",
    menu: "Menu",
    career: "Karir",
    news: "Berita",
    gallery: "Galeri",
    location: "Lokasi",
    contact: "Kontak",

    // Hero Section
    heroTitle: "Secangkir Hangat",
    heroSubtitle: "di Sore Hari",
    heroDescription:
      "Nikmati kopi berkualitas tinggi dengan cita rasa autentik Indonesia dalam suasana yang hangat dan nyaman",
    viewMenu: "Lihat Menu",
    findBranch: "Temukan Cabang",

    // About Section
    aboutTitle: "Cerita di Balik",
    aboutSubtitle: "Kopi Sore",
    aboutDescription:
      "Dimulai dari kecintaan terhadap kopi Indonesia, Kopi Sore hadir untuk menghadirkan pengalaman minum kopi yang tak terlupakan. Setiap cangkir yang kami sajikan adalah hasil dari dedikasi untuk kualitas dan kehangatan pelayanan.",
    passion: "Passion",
    passionDesc: "Cinta pada kopi berkualitas",
    community: "Community",
    communityDesc: "Membangun komunitas kopi",
    quality: "Quality",
    qualityDesc: "Standar kualitas tinggi",
    learnMore: "Pelajari Lebih Lanjut",

    // Success Stories
    successTitle: "Cerita Sukses",
    successSubtitle: "Bersama Kami",
    successDescription: "Dengarkan pengalaman nyata dari pelanggan setia, mitra bisnis, dan komunitas Kopi Sore",

    // Menu Preview
    menuTitle: "Menu",
    menuSubtitle: "Favorit Kami",
    menuDescription:
      "Nikmati pilihan menu terbaik kami yang dibuat dengan bahan berkualitas tinggi dan cita rasa autentik",
    viewFullMenu: "Lihat Menu Lengkap",

    // CTA Section
    ctaTitle: "Bergabunglah dengan",
    ctaSubtitle: "Komunitas Kopi Sore",
    ctaDescription: "Jadilah bagian dari keluarga besar Kopi Sore dan rasakan pengalaman yang tak terlupakan",
    visitStore: "Kunjungi Cabang Kami",
    visitStoreDesc: "Temukan cabang terdekat dan nikmati pengalaman kopi yang autentik dengan suasana yang nyaman",
    findLocation: "Temukan Lokasi",
    careerWithUs: "Berkarir Bersama Kami",
    careerDesc: "Bergabunglah dengan tim yang passionate dan kembangkan karir Anda di industri kopi yang dinamis",
    viewJobs: "Lihat Lowongan",
    followInstagram: "Follow Instagram Kami",
    instagramDesc: "Dapatkan update terbaru, promo menarik, dan konten inspiratif seputar dunia kopi",
    orderNow: "Pesan Sekarang",
    contactUs: "Hubungi Kami",

    // Footer
    footerDescription:
      "Secangkir hangat di sore hari. Nikmati kopi berkualitas tinggi dengan suasana yang nyaman dan pelayanan terbaik.",
    quickMenu: "Menu Cepat",
    contactInfo: "Kontak",
    operatingHours: "Jam Operasional",
    monday: "Senin",
    friday: "Jumat",
    saturday: "Sabtu",
    sunday: "Minggu",
    allRightsReserved: "All rights reserved",

    // About Page
    aboutPageTitle: "Tentang",
    aboutPageSubtitle: "Kopi Sore",
    aboutPageDescription:
      "Perjalanan kami dimulai dari kecintaan sederhana terhadap kopi Indonesia yang berkualitas tinggi dan keinginan untuk berbagi kehangatan dalam setiap cangkir",
    ourStoryTitle: "Cerita Kami Dimulai",
    ourStoryP1:
      "Pada tahun 2019, Kopi Sore lahir dari mimpi sederhana untuk menghadirkan pengalaman minum kopi yang tak terlupakan. Dimulai dari sebuah kedai kecil di Jakarta, kami berkomitmen untuk menyajikan kopi berkualitas tinggi dengan cita rasa autentik Indonesia.",
    ourStoryP2:
      'Nama "Kopi Sore" terinspirasi dari tradisi minum kopi di sore hari yang telah menjadi bagian dari budaya Indonesia. Kami percaya bahwa secangkir kopi di sore hari bukan hanya tentang minuman, tetapi tentang momen kebersamaan, refleksi, dan kehangatan.',
    ourStoryP3:
      "Dengan dedikasi terhadap kualitas dan inovasi, kami telah berkembang menjadi jaringan coffee shop yang dipercaya oleh ribuan pelanggan di seluruh Indonesia. Setiap cabang Kopi Sore dirancang untuk memberikan suasana yang nyaman dan pelayanan yang ramah.",
    ourValues: "Nilai-Nilai Kami",
    valuesDescription:
      "Prinsip-prinsip yang memandu setiap langkah perjalanan kami dalam menghadirkan pengalaman kopi terbaik",
    premiumQuality: "Kualitas Premium",
    premiumQualityDesc:
      "Kami hanya menggunakan biji kopi pilihan terbaik dari petani lokal Indonesia dengan standar kualitas internasional.",
    passionDedication: "Passion & Dedikasi",
    passionDedicationDesc:
      "Setiap cangkir kopi yang kami sajikan dibuat dengan penuh cinta dan dedikasi untuk memberikan pengalaman terbaik.",
    communityValue: "Komunitas",
    communityValueDesc:
      "Kami membangun komunitas pecinta kopi yang saling mendukung dan berbagi pengalaman tentang dunia kopi.",
    sustainability: "Sustainability",
    sustainabilityDesc:
      "Berkomitmen pada praktik berkelanjutan dalam setiap aspek bisnis, dari sumber bahan hingga kemasan.",
    excellence: "Excellence",
    excellenceDesc: "Selalu berusaha memberikan yang terbaik dalam produk, pelayanan, dan pengalaman pelanggan.",
    innovation: "Inovasi",
    innovationDesc: "Terus berinovasi dalam menciptakan varian kopi baru dan meningkatkan pengalaman pelanggan.",
    ourVision: "Visi Kami",
    visionText:
      "Menjadi jaringan coffee shop terdepan di Indonesia yang dikenal karena kualitas kopi premium, pelayanan excellent, dan kontribusi positif terhadap komunitas dan lingkungan.",
    ourMission: "Misi Kami",
    achievements: "Pencapaian Kami",
    achievementsDesc: "Angka-angka yang menunjukkan dedikasi kami",
    activeBranches: "Cabang Aktif",
    loyalCustomers: "Pelanggan Setia",
    businessPartners: "Mitra Bisnis",
    yearsExperience: "Tahun Pengalaman",

    // Menu Page
    menuPageTitle: "Menu",
    menuPageSubtitle: "Kopi Sore",
    menuPageDescription:
      "Nikmati pilihan menu terbaik kami yang dibuat dengan bahan berkualitas tinggi dan cita rasa autentik Indonesia",
    allMenu: "Semua Menu",
    signature: "Signature",
    coffee: "Kopi",
    nonCoffee: "Non-Kopi",
    snack: "Snack",
    dessert: "Dessert",
    popular: "Popular",

    // Contact Page
    contactPageTitle: "Kontak",
    contactPageDescription: "Hubungi kami untuk informasi lebih lanjut atau sampaikan saran dan masukan Anda",
    getInTouch: "Hubungi Kami",
    contactFormTitle: "Kirim Pesan",
    contactFormName: "Nama Lengkap",
    contactFormEmail: "Email",
    contactFormSubject: "Subjek",
    contactFormMessage: "Pesan",
    contactFormSubmit: "Kirim Pesan",

    // Admin
    adminDashboard: "Dashboard Admin",
    adminManagement: "Kopi Sore Management",
    login: "Masuk",
    logout: "Keluar",
    username: "Username",
    password: "Password",
    totalMenu: "Total Menu",
    activeLocations: "Lokasi Aktif",
    jobOpenings: "Lowongan Kerja",
    newsArticles: "Artikel Berita",
    menuManagement: "Manajemen Menu",
    locationManagement: "Manajemen Lokasi",
    careerManagement: "Manajemen Karir",
    newsManagement: "Manajemen Berita",
    galleryManagement: "Manajemen Galeri",
    storyManagement: "Manajemen Cerita",
    addNew: "Tambah Baru",
    edit: "Edit",
    delete: "Hapus",
    save: "Simpan",
    cancel: "Batal",
  },
  en: {
    // Navigation
    home: "Home",
    about: "About Us",
    menu: "Menu",
    career: "Career",
    news: "News",
    gallery: "Gallery",
    location: "Location",
    contact: "Contact",

    // Hero Section
    heroTitle: "A Warm Cup",
    heroSubtitle: "in the Afternoon",
    heroDescription: "Enjoy high-quality coffee with authentic Indonesian flavors in a warm and comfortable atmosphere",
    viewMenu: "View Menu",
    findBranch: "Find Branch",

    // About Section
    aboutTitle: "The Story Behind",
    aboutSubtitle: "Kopi Sore",
    aboutDescription:
      "Starting from a love for Indonesian coffee, Kopi Sore is here to provide an unforgettable coffee drinking experience. Every cup we serve is the result of dedication to quality and warm service.",
    passion: "Passion",
    passionDesc: "Love for quality coffee",
    community: "Community",
    communityDesc: "Building coffee community",
    quality: "Quality",
    qualityDesc: "High quality standards",
    learnMore: "Learn More",

    // Success Stories
    successTitle: "Success Stories",
    successSubtitle: "With Us",
    successDescription:
      "Listen to real experiences from loyal customers, business partners, and the Kopi Sore community",

    // Menu Preview
    menuTitle: "Our Favorite",
    menuSubtitle: "Menu",
    menuDescription: "Enjoy our best menu selections made with high-quality ingredients and authentic flavors",
    viewFullMenu: "View Full Menu",

    // CTA Section
    ctaTitle: "Join the",
    ctaSubtitle: "Kopi Sore Community",
    ctaDescription: "Be part of the big Kopi Sore family and experience unforgettable moments",
    visitStore: "Visit Our Branches",
    visitStoreDesc: "Find the nearest branch and enjoy an authentic coffee experience with a comfortable atmosphere",
    findLocation: "Find Location",
    careerWithUs: "Career With Us",
    careerDesc: "Join our passionate team and develop your career in the dynamic coffee industry",
    viewJobs: "View Jobs",
    followInstagram: "Follow Our Instagram",
    instagramDesc: "Get the latest updates, exciting promos, and inspiring content about the coffee world",
    orderNow: "Order Now",
    contactUs: "Contact Us",

    // Footer
    footerDescription:
      "A warm cup in the afternoon. Enjoy high-quality coffee with a comfortable atmosphere and the best service.",
    quickMenu: "Quick Menu",
    contactInfo: "Contact",
    operatingHours: "Operating Hours",
    monday: "Monday",
    friday: "Friday",
    saturday: "Saturday",
    sunday: "Sunday",
    allRightsReserved: "All rights reserved",

    // About Page
    aboutPageTitle: "About",
    aboutPageSubtitle: "Kopi Sore",
    aboutPageDescription:
      "Our journey began from a simple love for high-quality Indonesian coffee and the desire to share warmth in every cup",
    ourStoryTitle: "Our Story Begins",
    ourStoryP1:
      "In 2019, Kopi Sore was born from a simple dream to provide an unforgettable coffee drinking experience. Starting from a small shop in Jakarta, we are committed to serving high-quality coffee with authentic Indonesian flavors.",
    ourStoryP2:
      'The name "Kopi Sore" is inspired by the tradition of drinking coffee in the afternoon which has become part of Indonesian culture. We believe that a cup of coffee in the afternoon is not just about drinks, but about moments of togetherness, reflection, and warmth.',
    ourStoryP3:
      "With dedication to quality and innovation, we have grown into a coffee shop network trusted by thousands of customers throughout Indonesia. Every Kopi Sore branch is designed to provide a comfortable atmosphere and friendly service.",
    ourValues: "Our Values",
    valuesDescription: "The principles that guide every step of our journey in providing the best coffee experience",
    premiumQuality: "Premium Quality",
    premiumQualityDesc:
      "We only use the best selected coffee beans from local Indonesian farmers with international quality standards.",
    passionDedication: "Passion & Dedication",
    passionDedicationDesc:
      "Every cup of coffee we serve is made with love and dedication to provide the best experience.",
    communityValue: "Community",
    communityValueDesc:
      "We build a community of coffee lovers who support each other and share experiences about the coffee world.",
    sustainability: "Sustainability",
    sustainabilityDesc:
      "Committed to sustainable practices in every aspect of business, from sourcing materials to packaging.",
    excellence: "Excellence",
    excellenceDesc: "Always striving to provide the best in products, services, and customer experience.",
    innovation: "Innovation",
    innovationDesc: "Continuously innovating in creating new coffee variants and improving customer experience.",
    ourVision: "Our Vision",
    visionText:
      "To become the leading coffee shop network in Indonesia known for premium coffee quality, excellent service, and positive contribution to the community and environment.",
    ourMission: "Our Mission",
    achievements: "Our Achievements",
    achievementsDesc: "Numbers that show our dedication",
    activeBranches: "Active Branches",
    loyalCustomers: "Loyal Customers",
    businessPartners: "Business Partners",
    yearsExperience: "Years Experience",

    // Menu Page
    menuPageTitle: "Menu",
    menuPageSubtitle: "Kopi Sore",
    menuPageDescription:
      "Enjoy our best menu selections made with high-quality ingredients and authentic Indonesian flavors",
    allMenu: "All Menu",
    signature: "Signature",
    coffee: "Coffee",
    nonCoffee: "Non-Coffee",
    snack: "Snack",
    dessert: "Dessert",
    popular: "Popular",

    // Contact Page
    contactPageTitle: "Contact",
    contactPageDescription: "Contact us for more information or share your suggestions and feedback",
    getInTouch: "Get In Touch",
    contactFormTitle: "Send Message",
    contactFormName: "Full Name",
    contactFormEmail: "Email",
    contactFormSubject: "Subject",
    contactFormMessage: "Message",
    contactFormSubmit: "Send Message",

    // Admin
    adminDashboard: "Admin Dashboard",
    adminManagement: "Kopi Sore Management",
    login: "Login",
    logout: "Logout",
    username: "Username",
    password: "Password",
    totalMenu: "Total Menu",
    activeLocations: "Active Locations",
    jobOpenings: "Job Openings",
    newsArticles: "News Articles",
    menuManagement: "Menu Management",
    locationManagement: "Location Management",
    careerManagement: "Career Management",
    newsManagement: "News Management",
    galleryManagement: "Gallery Management",
    storyManagement: "Story Management",
    addNew: "Add New",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
  },
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("id")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "id" || savedLanguage === "en")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const changeLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
    document.documentElement.lang = lang
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
