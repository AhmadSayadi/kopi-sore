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
import { MapPin, Plus, Edit, Trash2, Search, Phone, Mail } from "lucide-react"
import type { Location } from "@/types/admin"

const initialLocations: Location[] = [
  {
    id: "1",
    name: "Kopi Sore Sudirman",
    nameEn: "Kopi Sore Sudirman",
    address: "Jl. Sudirman No. 123, Jakarta Pusat",
    addressEn: "Jl. Sudirman No. 123, Central Jakarta",
    phone: "+62 21 1234 5678",
    email: "sudirman@kopisore.com",
    operatingHours: "Senin - Jumat: 07:00 - 22:00, Sabtu - Minggu: 08:00 - 23:00",
    operatingHoursEn: "Monday - Friday: 07:00 - 22:00, Saturday - Sunday: 08:00 - 23:00",
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "Kopi Sore Kemang",
    nameEn: "Kopi Sore Kemang",
    address: "Jl. Kemang Raya No. 45, Jakarta Selatan",
    addressEn: "Jl. Kemang Raya No. 45, South Jakarta",
    phone: "+62 21 2345 6789",
    email: "kemang@kopisore.com",
    operatingHours: "Senin - Jumat: 07:00 - 22:00, Sabtu - Minggu: 08:00 - 23:00",
    operatingHoursEn: "Monday - Friday: 07:00 - 22:00, Saturday - Sunday: 08:00 - 23:00",
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export function LocationManagement() {
  const { t, language } = useLanguage()
  const [locations, setLocations] = useLocalStorage<Location[]>("locations", initialLocations)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Location | null>(null)
  const [formData, setFormData] = useState<Partial<Location>>({
    name: "",
    nameEn: "",
    address: "",
    addressEn: "",
    phone: "",
    email: "",
    operatingHours: "",
    operatingHoursEn: "",
    status: "active",
  })

  const statusOptions = [
    { value: "all", label: language === "id" ? "Semua" : "All" },
    { value: "active", label: language === "id" ? "Aktif" : "Active" },
    { value: "inactive", label: language === "id" ? "Tidak Aktif" : "Inactive" },
  ]

  const filteredItems = locations.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingItem) {
      const updatedItems = locations.map((item) =>
        item.id === editingItem.id ? { ...item, ...formData, updatedAt: new Date().toISOString() } : item,
      )
      setLocations(updatedItems)
    } else {
      const newItem: Location = {
        id: Date.now().toString(),
        name: formData.name || "",
        nameEn: formData.nameEn || "",
        address: formData.address || "",
        addressEn: formData.addressEn || "",
        phone: formData.phone || "",
        email: formData.email || "",
        operatingHours: formData.operatingHours || "",
        operatingHoursEn: formData.operatingHoursEn || "",
        status: (formData.status as "active" | "inactive") || "active",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setLocations([...locations, newItem])
    }

    resetForm()
  }

  const handleEdit = (item: Location) => {
    setEditingItem(item)
    setFormData(item)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (
      confirm(
        language === "id" ? "Yakin ingin menghapus lokasi ini?" : "Are you sure you want to delete this location?",
      )
    ) {
      setLocations(locations.filter((item) => item.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      nameEn: "",
      address: "",
      addressEn: "",
      phone: "",
      email: "",
      operatingHours: "",
      operatingHoursEn: "",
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
            <MapPin className="h-5 w-5" />
            <span>{t("locationManagement")}</span>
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
                <DialogTitle>{editingItem ? t("edit") : t("addNew")} Location</DialogTitle>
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
                    <label className="text-sm font-medium">Alamat (ID)</label>
                    <Textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Address (EN)</label>
                    <Textarea
                      value={formData.addressEn}
                      onChange={(e) => setFormData({ ...formData, addressEn: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Telepon</label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Jam Operasional (ID)</label>
                    <Textarea
                      value={formData.operatingHours}
                      onChange={(e) => setFormData({ ...formData, operatingHours: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Operating Hours (EN)</label>
                    <Textarea
                      value={formData.operatingHoursEn}
                      onChange={(e) => setFormData({ ...formData, operatingHoursEn: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Status</label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as "active" | "inactive" })}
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
              placeholder={language === "id" ? "Cari lokasi..." : "Search locations..."}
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

        {/* Locations List */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{language === "id" ? item.name : item.nameEn}</h3>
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
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {language === "id" ? item.address : item.addressEn}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-amber-600" />
                        <span>{item.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-amber-600" />
                        <span>{item.email}</span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                      <strong>{t("operatingHours")}:</strong>{" "}
                      {language === "id" ? item.operatingHours : item.operatingHoursEn}
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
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
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {language === "id" ? "Tidak ada lokasi yang ditemukan" : "No locations found"}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
