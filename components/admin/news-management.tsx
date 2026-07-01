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
import { Newspaper, Plus, Edit, Trash2, Search, Calendar, User } from "lucide-react"
import type { NewsArticle } from "@/types/admin"

const initialNews: NewsArticle[] = [
  {
    id: "1",
    title: "Pembukaan Cabang Baru di Bandung",
    titleEn: "New Branch Opening in Bandung",
    content: "Kopi Sore dengan bangga mengumumkan pembukaan cabang baru di Bandung...",
    contentEn: "Kopi Sore proudly announces the opening of a new branch in Bandung...",
    excerpt: "Kopi Sore membuka cabang baru di Bandung dengan konsep yang lebih modern",
    excerptEn: "Kopi Sore opens new branch in Bandung with a more modern concept",
    author: "Admin",
    category: "Berita Perusahaan",
    categoryEn: "Company News",
    image: "/placeholder.svg?height=300&width=400",
    status: "published",
    publishedAt: "2024-01-15T10:00:00Z",
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
]

export function NewsManagement() {
  const { t, language } = useLanguage()
  const [news, setNews] = useLocalStorage<NewsArticle[]>("news", initialNews)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<NewsArticle | null>(null)
  const [formData, setFormData] = useState<Partial<NewsArticle>>({
    title: "",
    titleEn: "",
    content: "",
    contentEn: "",
    excerpt: "",
    excerptEn: "",
    author: "",
    category: "",
    categoryEn: "",
    image: "",
    status: "draft",
  })

  const statusOptions = [
    { value: "all", label: language === "id" ? "Semua" : "All" },
    { value: "published", label: language === "id" ? "Dipublikasi" : "Published" },
    { value: "draft", label: language === "id" ? "Draft" : "Draft" },
  ]

  const filteredItems = news.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingItem) {
      const updatedItems = news.map((item) =>
        item.id === editingItem.id
          ? {
              ...item,
              ...formData,
              publishedAt:
                formData.status === "published" && !item.publishedAt ? new Date().toISOString() : item.publishedAt,
              updatedAt: new Date().toISOString(),
            }
          : item,
      )
      setNews(updatedItems)
    } else {
      const newItem: NewsArticle = {
        id: Date.now().toString(),
        title: formData.title || "",
        titleEn: formData.titleEn || "",
        content: formData.content || "",
        contentEn: formData.contentEn || "",
        excerpt: formData.excerpt || "",
        excerptEn: formData.excerptEn || "",
        author: formData.author || "",
        category: formData.category || "",
        categoryEn: formData.categoryEn || "",
        image: formData.image || "/placeholder.svg?height=300&width=400",
        status: (formData.status as "published" | "draft") || "draft",
        publishedAt: formData.status === "published" ? new Date().toISOString() : undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setNews([...news, newItem])
    }

    resetForm()
  }

  const handleEdit = (item: NewsArticle) => {
    setEditingItem(item)
    setFormData(item)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (
      confirm(
        language === "id" ? "Yakin ingin menghapus artikel ini?" : "Are you sure you want to delete this article?",
      )
    ) {
      setNews(news.filter((item) => item.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      titleEn: "",
      content: "",
      contentEn: "",
      excerpt: "",
      excerptEn: "",
      author: "",
      category: "",
      categoryEn: "",
      image: "",
      status: "draft",
    })
    setEditingItem(null)
    setIsDialogOpen(false)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(language === "id" ? "id-ID" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Newspaper className="h-5 w-5" />
            <span>{t("newsManagement")}</span>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white" onClick={() => resetForm()}>
                <Plus className="h-4 w-4 mr-2" />
                {t("addNew")}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingItem ? t("edit") : t("addNew")} News Article</DialogTitle>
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
                    <label className="text-sm font-medium">Ringkasan (ID)</label>
                    <Textarea
                      value={formData.excerpt}
                      onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Excerpt (EN)</label>
                    <Textarea
                      value={formData.excerptEn}
                      onChange={(e) => setFormData({ ...formData, excerptEn: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Konten (ID)</label>
                    <Textarea
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      rows={6}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Content (EN)</label>
                    <Textarea
                      value={formData.contentEn}
                      onChange={(e) => setFormData({ ...formData, contentEn: e.target.value })}
                      rows={6}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Penulis</label>
                    <Input
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">URL Gambar</label>
                    <Input
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="/placeholder.svg?height=300&width=400"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Status</label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => setFormData({ ...formData, status: value as any })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="draft">{language === "id" ? "Draft" : "Draft"}</SelectItem>
                        <SelectItem value="published">{language === "id" ? "Dipublikasi" : "Published"}</SelectItem>
                      </SelectContent>
                    </Select>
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
              placeholder={language === "id" ? "Cari artikel..." : "Search articles..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* News List */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={language === "id" ? item.title : item.titleEn}
                    className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{language === "id" ? item.title : item.titleEn}</h3>
                      <Badge
                        className={
                          item.status === "published" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {item.status === "published"
                          ? language === "id"
                            ? "Dipublikasi"
                            : "Published"
                          : language === "id"
                            ? "Draft"
                            : "Draft"}
                      </Badge>
                      <Badge className="bg-blue-100 text-blue-800">
                        {language === "id" ? item.category : item.categoryEn}
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                      {language === "id" ? item.excerpt : item.excerptEn}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{item.author}</span>
                      </div>
                      {item.publishedAt && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(item.publishedAt)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Newspaper className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {language === "id" ? "Tidak ada artikel yang ditemukan" : "No articles found"}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
