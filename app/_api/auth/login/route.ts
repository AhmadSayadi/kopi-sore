import type { NextRequest } from "next/server"
import { authenticateUser, createToken } from "@/lib/auth"
import { createSuccessResponse, createErrorResponse, validateRequiredFields } from "@/lib/api-utils"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validationError = validateRequiredFields(body, ["username", "password"])
    if (validationError) {
      return createErrorResponse(validationError)
    }

    const { username, password } = body

    const user = await authenticateUser(username, password)
    if (!user) {
      return createErrorResponse("Invalid credentials", 401)
    }

    const token = await createToken({
      userId: user.id,
      username: user.username,
      role: user.role,
    })

    return createSuccessResponse(
      {
        user,
        token,
      },
      "Login successful",
    )
  } catch (error) {
    console.error("Login error:", error)
    return createErrorResponse("Login failed", 500)
  }
}
