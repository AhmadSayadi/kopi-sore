import { PrismaClient } from "@prisma/client"
import { PrismaD1 } from "@prisma/adapter-d1"

// Definisikan tipe untuk global object
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Fungsi untuk membuat Prisma Client
function createPrismaClient(): PrismaClient {
  // Cek apakah berjalan di Cloudflare Workers (dengan binding D1)
  if (process.env.CF_PAGES === "1" || globalThis.process?.env?.CF_PAGES === "1") {
    // Di Cloudflare Pages, kita butuh access ke binding D1
    // Catatan: Ini membutuhkan setup di wrangler.toml dan environment
    console.warn("Running in Cloudflare Pages mode - D1 adapter needs to be configured properly in API routes")
    return new PrismaClient()
  }

  // Development/local: Pakai SQLite biasa
  return new PrismaClient()
}

// Ekspor prisma client
export const prisma = globalForPrisma.prisma ?? createPrismaClient()

// Simpan di global untuk development (agar tidak membuat koneksi baru setiap reload)
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

// Helper untuk mendapatkan prisma dengan D1 binding di API routes
export function getPrisma(d1Database: any) {
  const adapter = new PrismaD1(d1Database)
  return new PrismaClient({ adapter })
}
