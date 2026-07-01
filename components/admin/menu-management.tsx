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
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Coffee, Plus, Edit, Trash2, Search } from "lucide-react"
import type { MenuItem } from "@/types/admin"

const initialMenuItems: MenuItem[] = [
  {
    id: "1",
    name: "Kopi Sore Signature",
    nameEn: "Kopi Sore Signature",
    description: "Blend khas dengan aroma yang kuat dan rasa yang seimbang",
    descriptionEn: "Special blend with strong aroma and balanced taste",
    price: "25000",
    category: "signature",
    image: "/placeholder.svg?height=200&width=200",
    isPopular: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Cappuccino Premium",
    nameEn: "Premium Cappuccino",
    description: "Espresso dengan foam susu yang creamy dan lembut",
    descriptionEn: "Espresso with creamy and smooth milk foam",
    price: "30000",
    category: "coffee",
    image: "/placeholder.svg?height=200&width=200",
    isPopular: false,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export function MenuManagement() {
  const { t, language } = useLanguage()
  const [menuItems, setMenuItems] = useLocalStorage<MenuItem[]>("menuItems", initialMenuItems)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [formData, setFormData] = useState<Partial<MenuItem>>({
    name: "",
    nameEn: "",
    description: "",
    descriptionEn: "",
    price: "",
    category: "coffee",
    image: "",
    isPopular: false,
  })

  const categories = [
    { value: "all", label: language === "id" ? "Semua" : "All" },
    { value: "signature", label: language === "id" ? "Signature" : "Signature" },
    { value: "coffee", label: language === "id" ? "Kopi" : "Coffee" },
    { value: "non-coffee", label: language === "id" ? "Non-Kopi" : "Non-Coffee" },
    { value: "snack", label: language === "id" ? "Snack" : "Snack" },
    { value: "dessert", label: language === "id" ? "Dessert" : "Dessert" },
  ]

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingItem) {
      // Update existing item
      const updatedItems = menuItems.map((item) =>
        item.id === editingItem.id ? { ...item, ...formData, updatedAt: new Date().toISOString() } : item,
      )
      setMenuItems(updatedItems)
    } else {
      // Create new item
      const newItem: MenuItem = {
        id: Date.now().toString(),
        name: formData.name || "",
        nameEn: formData.nameEn || "",
        description: formData.description || "",
        descriptionEn: formData.descriptionEn || "",
        price: formData.price || "",
        category: formData.category || "coffee",
        image: formData.image || "/placeholder.svg?height=200&width=200",
        isPopular: formData.isPopular || false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setMenuItems([...menuItems, newItem])
    }

    resetForm()
  }

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item)
    setFormData(item)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm(language === "id" ? "Yakin ingin menghapus item ini?" : "Are you sure you want to delete this item?")) {
      setMenuItems(menuItems.filter((item) => item.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      nameEn: "",
      description: "",
      descriptionEn: "",
      price: "",
      category: "coffee",
      image: "",
      isPopular: false,
    })
    setEditingItem(null)
    setIsDialogOpen(false)
  }

  const formatPrice = (price: string) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(Number.parseInt(price))
  }

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Coffee className="h-5 w-5" />
            <span>{t("menuManagement")}</span>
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
                <DialogTitle>{editingItem ? t("edit") : t("addNew")} Menu Item</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Nama (ID)</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Name (EN)</label>
                    <Input
                      value={formData.nameEn}
                      onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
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
                    <label className="text-sm font-medium">Harga (IDR)</label>
                    <Input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Kategori</label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.slice(1).map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">URL Gambar</label>
                    <Input
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="/placeholder.svg?height=200&width=200"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={formData.isPopular}
                    onCheckedChange={(checked) => setFormData({ ...formData, isPopular: checked })}
                  />
                  <label className="text-sm font-medium">Item Popular</label>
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
              placeholder={language === "id" ? "Cari menu..." : "Search menu..."}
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

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={language === "id" ? item.name : item.nameEn}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 left-2 flex gap-2">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
                    {categories.find((c) => c.value === item.category)?.label}
                  </Badge>
                  {item.isPopular && (
                    <Badge className="bg-gradient-to-r from-red-500 to-pink-600 text-white">{t("popular")}</Badge>
                  )}
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{language === "id" ? item.name : item.nameEn}</h3>
                  <span className="text-lg font-bold text-amber-600">{formatPrice(item.price)}</span>
                </div>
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
            <Coffee className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {language === "id" ? "Tidak ada menu yang ditemukan" : "No menu items found"}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
