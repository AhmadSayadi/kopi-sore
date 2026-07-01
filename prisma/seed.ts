import { PrismaClient } from "@prisma/client"
import { hashPassword } from "../lib/auth"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Create admin user
  const hashedPassword = await hashPassword("admin123")

  await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      email: "admin@kopisore.com",
      password: hashedPassword,
      name: "Administrator",
      role: "SUPER_ADMIN",
    },
  })

  console.log("👤 Created admin user: admin")

  // Seed menu items
  const menuItems = [
    {
      name: "Kopi Sore Signature",
      nameEn: "Kopi Sore Signature",
      description: "Blend khas dengan aroma yang kuat dan rasa yang seimbang",
      descriptionEn: "Special blend with strong aroma and balanced taste",
      price: 25000,
      category: "signature",
      isPopular: true,
    },
    {
      name: "Cappuccino Premium",
      nameEn: "Premium Cappuccino",
      description: "Espresso dengan foam susu yang creamy dan lembut",
      descriptionEn: "Espresso with creamy and smooth milk foam",
      price: 30000,
      category: "coffee",
      isPopular: false,
    },
    {
      name: "Matcha Latte",
      nameEn: "Matcha Latte",
      description: "Teh hijau premium dengan susu yang creamy",
      descriptionEn: "Premium green tea with creamy milk",
      price: 28000,
      category: "non-coffee",
      isPopular: true,
    },
  ]

  for (const item of menuItems) {
    const existing = await prisma.menuItem.findFirst({
      where: { name: item.name },
    })
    if (!existing) {
      await prisma.menuItem.create({
        data: item,
      })
    }
  }

  console.log("☕ Created menu items")

  // Seed locations
  const locations = [
    {
      name: "Kopi Sore Sudirman",
      nameEn: "Kopi Sore Sudirman",
      address: "Jl. Sudirman No. 123, Jakarta Pusat",
      addressEn: "Jl. Sudirman No. 123, Central Jakarta",
      phone: "+62 21 1234 5678",
      email: "sudirman@kopisore.com",
      operatingHours: "Senin - Jumat: 07:00 - 22:00, Sabtu - Minggu: 08:00 - 23:00",
      operatingHoursEn: "Monday - Friday: 07:00 - 22:00, Saturday - Sunday: 08:00 - 23:00",
      status: "ACTIVE",
    },
    {
      name: "Kopi Sore Kemang",
      nameEn: "Kopi Sore Kemang",
      address: "Jl. Kemang Raya No. 45, Jakarta Selatan",
      addressEn: "Jl. Kemang Raya No. 45, South Jakarta",
      phone: "+62 21 2345 6789",
      email: "kemang@kopisore.com",
      operatingHours: "Senin - Jumat: 07:00 - 22:00, Sabtu - Minggu: 08:00 - 23:00",
      operatingHoursEn: "Monday - Friday: 07:00 - 22:00, Saturday - Sunday: 08:00 - 23:00",
      status: "ACTIVE",
    },
  ]

  for (const location of locations) {
    const existing = await prisma.location.findFirst({
      where: { name: location.name },
    })
    if (!existing) {
      await prisma.location.create({
        data: location,
      })
    }
  }

  console.log("📍 Created locations")

  console.log("✅ Seeding completed!")
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
