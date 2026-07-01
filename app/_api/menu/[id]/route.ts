import type { NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import {
  createSuccessResponse,
  createErrorResponse,
  withAuth,
  handleApiError,
  validateRequiredFields,
} from "@/lib/api-utils"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: params.id },
    })

    if (!menuItem) {
      return createErrorResponse("Menu item not found", 404)
    }

    return createSuccessResponse(menuItem)
  } catch (error) {
    return handleApiError(error)
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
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

      const menuItem = await prisma.menuItem.update({
        where: { id: params.id },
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

      return createSuccessResponse(menuItem, "Menu item updated successfully")
    } catch (error) {
      return handleApiError(error)
    }
  })
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  return withAuth(request, async (req, user) => {
    try {
      await prisma.menuItem.delete({
        where: { id: params.id },
      })

      return createSuccessResponse(null, "Menu item deleted successfully")
    } catch (error) {
      return handleApiError(error)
    }
  })
}
