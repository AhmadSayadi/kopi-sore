import { SignJWT, jwtVerify } from "jose"
import bcrypt from "bcryptjs"
import { prisma as globalPrisma } from "./prisma"
import type { PrismaClient } from "@prisma/client"

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "fallback-secret")

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function createToken(payload: any): Promise<string> {
  return new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("24h").sign(secret)
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload
  } catch (error) {
    return null
  }
}

export async function authenticateUser(
  username: string,
  password: string,
  prisma?: PrismaClient
) {
  try {
    const db = prisma || globalPrisma
    const user = await db.user.findFirst({
      where: {
        OR: [{ username }, { email: username }],
      },
    })

    if (!user) {
      return null
    }

    const isValid = await verifyPassword(password, user.password)
    if (!isValid) {
      return null
    }

    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  } catch (error) {
    console.error("Authentication error:", error)
    return null
  }
}
