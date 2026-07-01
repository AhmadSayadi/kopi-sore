import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "./auth"

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export function createApiResponse<T>(success: boolean, data?: T, message?: string, error?: string): ApiResponse<T> {
  return {
    success,
    ...(data && { data }),
    ...(message && { message }),
    ...(error && { error }),
  }
}

export function createSuccessResponse<T>(data: T, message?: string): NextResponse {
  return NextResponse.json(createApiResponse(true, data, message))
}

export function createErrorResponse(error: string, status = 400): NextResponse {
  return NextResponse.json(createApiResponse(false, undefined, undefined, error), { status })
}

export async function withAuth(
  request: NextRequest,
  handler: (request: NextRequest, user: any) => Promise<NextResponse>,
): Promise<NextResponse> {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token) {
      return createErrorResponse("No token provided", 401)
    }

    const user = await verifyToken(token)
    if (!user) {
      return createErrorResponse("Invalid token", 401)
    }

    return handler(request, user)
  } catch (error) {
    return createErrorResponse("Authentication failed", 401)
  }
}

export async function handleApiError(error: any): Promise<NextResponse> {
  console.error("API Error:", error)

  if (error.code === "P2002") {
    return createErrorResponse("Data already exists", 409)
  }

  if (error.code === "P2025") {
    return createErrorResponse("Record not found", 404)
  }

  return createErrorResponse("Internal server error", 500)
}

export function validateRequiredFields(data: any, requiredFields: string[]): string | null {
  for (const field of requiredFields) {
    if (!data[field] || (typeof data[field] === "string" && data[field].trim() === "")) {
      return `Field '${field}' is required`
    }
  }
  return null
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, "")
}

export function parseQueryParams(url: string) {
  const { searchParams } = new URL(url)
  return {
    page: Number.parseInt(searchParams.get("page") || "1"),
    limit: Number.parseInt(searchParams.get("limit") || "10"),
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    status: searchParams.get("status") || "",
  }
}
