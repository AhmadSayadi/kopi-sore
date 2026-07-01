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
import { Briefcase, Plus, Edit, Trash2, Search, MapPin, Clock } from "lucide-react"
import type { Career } from "@/types/admin"

const initialCareers: Career[] = [
  {
    id: "1",
    title: "Barista Senior",
    titleEn: "Senior Barista",
    department: "Operasional",
    departmentEn: "Operations",
    location: "Jakarta Pusat",
    locationEn: "Central Jakarta",
    type: "full-time",
    description: "Mencari barista berpengalaman untuk bergabung dengan tim kami",
    descriptionEn: "Looking for experienced barista to join our team",
    requirements: ["Pengalaman minimal 2 tahun", "Sertifikat barista", "Komunikasi yang baik"],
    requirementsEn: ["Minimum 2 years experience", "Barista certification", "Good communication"],
    benefits: ["Gaji kompetitif", "Asuransi kesehatan", "Pelatihan berkelanjutan"],
    benefitsEn: ["Competitive salary", "Health insurance", "Continuous training"],
    salary: "5000000-7000000",
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export function CareerManagement() {
  const { t, language } = useLanguage()
  const [careers, setCareers] = useLocalStorage<Career[]>("careers", initialCareers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Career | null>(null)
  const [formData, setFormData] = useState<Partial<Career>>({
    title: "",
    titleEn: "",
    department: "",
    departmentEn: "",
    location: "",
    locationEn: "",
    type: "full-time",
    description: "",
    descriptionEn: "",
    requirements: [],
    requirementsEn: [],
    benefits: [],
    benefitsEn: [],
    salary: "",
    status: "active",
  })

  const statusOptions = [
    { value: "all", label: language === "id" ? "Semua" : "All" },
    { value: "active", label: language === "id" ? "Aktif" : "Active" },
    { value: "inactive", label: language === "id" ? "Tidak Aktif" : "Inactive" },
  ]

  const typeOptions = [
    { value: "full-time", label: language === "id" ? "Penuh Waktu" : "Full Time" },
    { value: "part-time", label: language === "id" ? "Paruh Waktu" : "Part Time" },
    { value: "contract", label: language === "id" ? "Kontrak" : "Contract" },
  ]

  const filteredItems = careers.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingItem) {
      const updatedItems = careers.map((item) =>
        item.id === editingItem.id ? { ...item, ...formData, updatedAt: new Date().toISOString() } : item,
      )
      setCareers(updatedItems)
    } else {
      const newItem: Career = {
        id: Date.now().toString(),
        title: formData.title || "",
        titleEn: formData.titleEn || "",
        department: formData.department || "",
        departmentEn: formData.departmentEn || "",
        location: formData.location || "",
        locationEn: formData.locationEn || "",
        type: (formData.type as "full-time" | "part-time" | "contract") || "full-time",
        description: formData.description || "",
        descriptionEn: formData.descriptionEn || "",
        requirements: formData.requirements || [],
        requirementsEn: formData.requirementsEn || [],
        benefits: formData.benefits || [],
        benefitsEn: formData.benefitsEn || [],
        salary: formData.salary || "",
        status: (formData.status as "active" | "inactive") || "active",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setCareers([...careers, newItem])
    }

    resetForm()
  }

  const handleEdit = (item: Career) => {
    setEditingItem(item)
    setFormData(item)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (
      confirm(language === "id" ? "Yakin ingin menghapus lowongan ini?" : "Are you sure you want to delete this job?")
    ) {
      setCareers(careers.filter((item) => item.id !== id))
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      titleEn: "",
      department: "",
      departmentEn: "",
      location: "",
      locationEn: "",
      type: "full-time",
      description: "",
      descriptionEn: "",
      requirements: [],
      requirementsEn: [],
      benefits: [],
      benefitsEn: [],
      salary: "",
      status: "active",
    })
    setEditingItem(null)
    setIsDialogOpen(false)
  }

  const formatSalary = (salary: string) => {
    if (!salary) return ""
    const [min, max] = salary.split("-")
    const formatNumber = (num: string) => {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(Number.parseInt(num))
    }
    return max ? `${formatNumber(min)} - ${formatNumber(max)}` : formatNumber(min)
  }

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Briefcase className="h-5 w-5" />
            <span>{t("careerManagement")}</span>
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
                <DialogTitle>{editingItem ? t("edit") : t("addNew")} Career</DialogTitle>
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
                    <label className="text-sm font-medium">Departemen (ID)</label>
                    <Input
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Department (EN)</label>
                    <Input
                      value={formData.departmentEn}
                      onChange={(e) => setFormData({ ...formData, departmentEn: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Lokasi (ID)</label>
                    <Input
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Location (EN)</label>
                    <Input
                      value={formData.locationEn}
                      onChange={(e) => setFormData({ ...formData, locationEn: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Tipe Pekerjaan</label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => setFormData({ ...formData, type: value as any })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {typeOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Persyaratan (ID) - satu per baris</label>
                    <Textarea
                      value={formData.requirements?.join("\n")}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requirements: e.target.value.split("\n").filter(Boolean),
                        })
                      }
                      placeholder="Persyaratan 1&#10;Persyaratan 2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Requirements (EN) - one per line</label>
                    <Textarea
                      value={formData.requirementsEn?.join("\n")}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requirementsEn: e.target.value.split("\n").filter(Boolean),
                        })
                      }
                      placeholder="Requirement 1&#10;Requirement 2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Benefit (ID) - satu per baris</label>
                    <Textarea
                      value={formData.benefits?.join("\n")}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          benefits: e.target.value.split("\n").filter(Boolean),
                        })
                      }
                      placeholder="Benefit 1&#10;Benefit 2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Benefits (EN) - one per line</label>
                    <Textarea
                      value={formData.benefitsEn?.join("\n")}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          benefitsEn: e.target.value.split("\n").filter(Boolean),
                        })
                      }
                      placeholder="Benefit 1&#10;Benefit 2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Gaji (IDR) - format: min-max atau tunggal</label>
                    <Input
                      value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                      placeholder="5000000-7000000 atau 6000000"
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
              placeholder={language === "id" ? "Cari lowongan..." : "Search jobs..."}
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

        {/* Jobs List */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{language === "id" ? item.title : item.titleEn}</h3>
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
                      <Badge className="bg-blue-100 text-blue-800">
                        {typeOptions.find((t) => t.value === item.type)?.label}
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {language === "id" ? item.description : item.descriptionEn}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-amber-600" />
                        <span>{language === "id" ? item.department : item.departmentEn}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-amber-600" />
                        <span>{language === "id" ? item.location : item.locationEn}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-amber-600" />
                        <span>{formatSalary(item.salary)}</span>
                      </div>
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
            <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">{language === "id" ? "Tidak ada lowongan yang ditemukan" : "No jobs found"}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
