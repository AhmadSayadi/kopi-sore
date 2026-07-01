export interface MenuItem {
  id: string
  name: string
  nameEn: string
  description: string
  descriptionEn: string
  price: string
  category: string
  image: string
  isPopular: boolean
  createdAt: string
  updatedAt: string
}

export interface Location {
  id: string
  name: string
  nameEn: string
  address: string
  addressEn: string
  phone: string
  email: string
  operatingHours: string
  operatingHoursEn: string
  status: "active" | "inactive"
  latitude?: number
  longitude?: number
  createdAt: string
  updatedAt: string
}

export interface Career {
  id: string
  title: string
  titleEn: string
  department: string
  departmentEn: string
  location: string
  locationEn: string
  type: "full-time" | "part-time" | "contract"
  description: string
  descriptionEn: string
  requirements: string[]
  requirementsEn: string[]
  benefits: string[]
  benefitsEn: string[]
  salary: string
  status: "active" | "inactive"
  createdAt: string
  updatedAt: string
}

export interface NewsArticle {
  id: string
  title: string
  titleEn: string
  content: string
  contentEn: string
  excerpt: string
  excerptEn: string
  author: string
  category: string
  categoryEn: string
  image: string
  status: "published" | "draft"
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

export interface GalleryItem {
  id: string
  title: string
  titleEn: string
  description: string
  descriptionEn: string
  image: string
  category: string
  categoryEn: string
  createdAt: string
  updatedAt: string
}

export interface Story {
  id: string
  name: string
  role: string
  roleEn: string
  story: string
  storyEn: string
  image: string
  rating: number
  status: "active" | "inactive"
  createdAt: string
  updatedAt: string
}
