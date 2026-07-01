"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function MenuFilter() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filters = [
    { id: "all", label: "Semua Menu" },
    { id: "signature", label: "Signature" },
    { id: "coffee", label: "Kopi" },
    { id: "non-coffee", label: "Non-Kopi" },
    { id: "snack", label: "Snack" },
    { id: "dessert", label: "Dessert" },
  ]

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {filters.map((filter) => (
        <Button
          key={filter.id}
          variant={activeFilter === filter.id ? "default" : "outline"}
          onClick={() => setActiveFilter(filter.id)}
          className={`rounded-2xl px-6 py-2 font-medium transition-all duration-300 ${
            activeFilter === filter.id
              ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg"
              : "border-amber-200 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-800"
          }`}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  )
}
