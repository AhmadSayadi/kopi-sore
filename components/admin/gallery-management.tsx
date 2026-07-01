"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ImageIcon, Plus, Edit, Trash2, Search } from "lucide-react"
import type { GalleryItem } from "@/types/admin"

const initialGallery: GalleryItem[] = [
  {
    id: "1",
    title: "Interior Cabang Sudirman",
    titleEn: "Sudirman Branch Interior",
    description: "Suasana interior yang nyaman dan modern di cabang Sudirman",
    descriptionEn: "Comfortable and modern interior atmosphere at Sudirman branch",
    image: "/placeholder.svg?height=300&width=400",
    category: "Interior",
    categoryEn: "Interior",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    title: "Kopi Signature Blend",
    titleEn: "Signature Blend Coffee",
    description: "Foto produk kopi signature blend terbaru kami",
    descriptionEn: "Product photo of our latest signature blend coffee",
    image: "/placeholder.svg?height=300&width=400",
    category: "Produk",
    categoryEn: "Product",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export function GalleryManagement() {
  const { t, language } = useLanguage()
  const [gallery, setGallery] = useLocalStorage<GalleryItem[]>("gallery", initialGallery)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null)
  const [formData, setFormData] = useState<Partial<GalleryItem>>({
    title: "",
    titleEn: "",
    description: "",
    descriptionEn: "",
    image: "",
    category: "",
    categoryEn: "",
  })

  const categories = [
    { value: "all", label: language === "id" ? "Semua" : "All" },
    { value: "Interior", label: "Interior" },
    { value: "Produk", label: language === "id" ? "Produk" : "Product" },
    { value: "Event", label: "Event" },
    { value: "Tim", label: language === "id" ? "Tim" : "Team" },
  ]

  const filteredItems = gallery.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingItem) {
      const updatedItems = gallery.map((item) =>
        item.id === editingItem.id ? { ...item, ...formData, updatedAt: new Date().toISOString() } : item,
      )
      setGallery(updatedItems)
    } else {
      const newItem: GalleryItem = {
        id: Date.now().toString(),
        title: formData.title || "",
        titleEn: formData.titleEn || "",
        description: formData.description || "",
        descriptionEn: formData.descriptionEn || "",
        image: formData.image || "/placeholder.svg?height=300&width=400",
        category: formData.category || "",
        categoryEn: formData.categoryEn || "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setGallery([...gallery, newItem])
    }

    resetForm()
  }

  const handleEdit = (item: GalleryItem) => {
    setEditingItem(item)
    setFormData(item)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (
      confirm(language === "id" ? "Yakin ingin menghapus gambar ini?" : "Are you sure you want to delete this image?")
    ) {
      setGallery(gallery.filter((item) => item.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      titleEn: "",
      description: "",
      descriptionEn: "",
      image: "",
      category: "",
      categoryEn: "",
    })
    setEditingItem(null)
    setIsDialogOpen(false)
  }

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ImageIcon className="h-5 w-5" />
            <span>{t("galleryManagement")}</span>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white" onClick={() => resetForm()}>
                <Plus className="h-4 w-4 mr-2" />
                {t("addNew")}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingItem ? t("edit") : t("addNew")} Gallery Item</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Judul (ID)</label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Title (EN)</label>
                    <Input
                      value={formData.titleEn}
                      onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Deskripsi (ID)</label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description (EN)</label>
                    <Textarea
                      value={formData.descriptionEn}
                      onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Kategori (ID)</label>
                    <Input
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Category (EN)</label>
                    <Input
                      value={formData.categoryEn}
                      onChange={(e) => setFormData({ ...formData, categoryEn: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">URL Gambar</label>
                    <Input
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="/placeholder.svg?height=300&width=400"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={resetForm}>
                    {t("cancel")}
                  </Button>
                  <Button type="submit" className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
                    {t("save")}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder={language === "id" ? "Cari gambar..." : "Search images..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className="group overflow-hidden hover:shadow-lg transition-shadow"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={language === "id" ? item.title : item.titleEn}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-semibold">
                    {language === "id" ? item.category : item.categoryEn}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-1">
                  {language === "id" ? item.title : item.titleEn}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                  {language === "id" ? item.description : item.descriptionEn}
                </p>
                <div className="flex justify-end space-x-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">{language === "id" ? "Tidak ada gambar yang ditemukan" : "No images found"}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
