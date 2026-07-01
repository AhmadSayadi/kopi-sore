export interface PaginationOptions {
  page: number
  limit: number
}

export interface PaginationResult<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export async function paginate<T>(
  model: any,
  options: PaginationOptions,
  where?: any,
  include?: any,
  orderBy?: any,
): Promise<PaginationResult<T>> {
  const { page, limit } = options
  const skip = (page - 1) * limit

  const [data, total] = await Promise.all([
    model.findMany({
      where,
      include,
      orderBy: orderBy || { createdAt: "desc" },
      skip,
      take: limit,
    }),
    model.count({ where }),
  ])

  const totalPages = Math.ceil(total / limit)

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  }
}

export function buildSearchFilter(search: string, fields: string[]) {
  if (!search) return {}

  return {
    OR: fields.map((field) => ({
      [field]: {
        contains: search,
        mode: "insensitive",
      },
    })),
  }
}

export function buildStatusFilter(status: string) {
  if (!status || status === "all") return {}
  return { status: status.toUpperCase() }
}

export function buildCategoryFilter(category: string, field = "category") {
  if (!category || category === "all") return {}
  return { [field]: category }
}
