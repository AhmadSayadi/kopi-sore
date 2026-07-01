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
import { Star, Plus, Edit, Trash2, Search } from "lucide-react"
import type { Story } from "@/types/admin"

const initialStories: Story[] = [
  {
    id: "1",
    name: "Sarah Wijaya",
    role: "Pelanggan Setia",
    roleEn: "Loyal Customer",
    story:
      "Sudah 3 tahun menjadi pelanggan Kopi Sore. Kualitas kopi yang konsisten dan pelayanan yang ramah membuat saya selalu kembali.",
    storyEn:
      "I've been a Kopi Sore customer for 3 years. The consistent coffee quality and friendly service always bring me back.",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Budi Santoso",
    role: "Mitra Franchise",
    roleEn: "Franchise Partner",
    story:
      "Bergabung sebagai mitra franchise Kopi Sore adalah keputusan terbaik. Support system yang kuat dan brand yang sudah dikenal.",
    storyEn:
      "Joining as a Kopi Sore franchise partner was the best decision. Strong support system and well-known brand.",
    image: "/placeholder.svg?height=80&width=80",
    rating: 5,
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export function StoryManagement() {
  const { t, language } = useLanguage()
  const [stories, setStories] = useLocalStorage<Story[]>("stories", initialStories)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Story | null>(null)
  const [formData, setFormData] = useState<Partial<Story>>({
    name: "",
    role: "",
    roleEn: "",
    story: "",
    storyEn: "",
    image: "",
    rating: 5,
    status: "active",
  })

  const statusOptions = [
    { value: "all", label: language === "id" ? "Semua" : "All" },
    { value: "active", label: language === "id" ? "Aktif" : "Active" },
    { value: "inactive", label: language === "id" ? "Tidak Aktif" : "Inactive" },
  ]

  const filteredItems = stories.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.story.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingItem) {
      const updatedItems = stories.map((item) =>
        item.id === editingItem.id ? { ...item, ...formData, updatedAt: new Date().toISOString() } : item,
      )
      setStories(updatedItems)
    } else {
      const newItem: Story = {
        id: Date.now().toString(),
        name: formData.name || "",
        role: formData.role || "",
        roleEn: formData.roleEn || "",
        story: formData.story || "",
        storyEn: formData.storyEn || "",
        image: formData.image || "/placeholder.svg?height=80&width=80",
        rating: formData.rating || 5,
        status: (formData.status as "active" | "inactive") || "active",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setStories([...stories, newItem])
    }

    resetForm()
  }

  const handleEdit = (item: Story) => {
    setEditingItem(item)
    setFormData(item)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (
      confirm(language === "id" ? "Yakin ingin menghapus cerita ini?" : "Are you sure you want to delete this story?")
    ) {
      setStories(stories.filter((item) => item.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      role: "",
      roleEn: "",
      story: "",
      storyEn: "",
      image: "",
      rating: 5,
      status: "active",
    })
    setEditingItem(null)
    setIsDialogOpen(false)
  }

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Star className="h-5 w-5" />
            <span>{t("storyManagement")}</span>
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
                <DialogTitle>{editingItem ? t("edit") : t("addNew")} Success Story</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Nama</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Peran (ID)</label>
                    <Input
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Role (EN)</label>
                    <Input
                      value={formData.roleEn}
                      onChange={(e) => setFormData({ ...formData, roleEn: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Cerita (ID)</label>
                    <Textarea
                      value={formData.story}
                      onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Story (EN)</label>
                    <Textarea
                      value={formData.storyEn}
                      onChange={(e) => setFormData({ ...formData, storyEn: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">URL Gambar</label>
                    <Input
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="/placeholder.svg?height=80&width=80"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Rating</label>
                    <Select
                      value={formData.rating?.toString()}
                      onValueChange={(value) => setFormData({ ...formData, rating: Number.parseInt(value) })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <SelectItem key={rating} value={rating.toString()}>
                            {rating} ⭐
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
                        <SelectItem value="active">{language === "id" ? "Aktif" : "Active"}</SelectItem>
                        <SelectItem value="inactive">{language === "id" ? "Tidak Aktif" : "Inactive"}</SelectItem>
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
              placeholder={language === "id" ? "Cari cerita..." : "Search stories..."}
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

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className="hover:shadow-lg transition-shadow"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {language === "id" ? item.role : item.roleEn}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      className={item.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                    >
                      {item.status === "active"
                        ? language === "id"
                          ? "Aktif"
                          : "Active"
                        : language === "id"
                          ? "Tidak Aktif"
                          : "Inactive"}
                    </Badge>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                  "{language === "id" ? item.story : item.storyEn}"
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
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
            <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {language === "id" ? "Tidak ada cerita yang ditemukan" : "No stories found"}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
