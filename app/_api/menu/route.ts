import type { NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import {
  createSuccessResponse,
  createErrorResponse,
  withAuth,
  handleApiError,
  validateRequiredFields,
  parseQueryParams,
} from "@/lib/api-utils"
import { paginate, buildSearchFilter, buildCategoryFilter } from "@/lib/db-utils"

export async function GET(request: NextRequest) {
  try {
    const { page, limit, search, category } = parseQueryParams(request.url)

    const where = {
      ...buildSearchFilter(search, ["name", "nameEn", "description", "descriptionEn"]),
      ...buildCategoryFilter(category),
    }

    const result = await paginate(prisma.menuItem, { page, limit }, where)

    return createSuccessResponse(result)
  } catch (error) {
    return handleApiError(error)
  }
}

export async function POST(request: NextRequest) {
  return withAuth(request, async (req, user) => {
    try {
      const body = await req.json()

      const validationError = validateRequiredFields(body, [
        "name",
        "nameEn",
        "description",
        "descriptionEn",
        "price",
        "category",
      ])
      if (validationError) {
        return createErrorResponse(validationError)
      }

      const menuItem = await prisma.menuItem.create({
        data: {
          name: body.name,
          nameEn: body.nameEn,
          description: body.description,
          descriptionEn: body.descriptionEn,
          price: Number.parseInt(body.price),
          category: body.category,
          image: body.image || null,
          isPopular: body.isPopular || false,
        },
      })

      return createSuccessResponse(menuItem, "Menu item created successfully")
    } catch (error) {
      return handleApiError(error)
    }
  })
}
