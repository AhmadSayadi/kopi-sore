import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function MenuGrid() {
  const menuItems = [
    {
      id: 1,
      name: "Kopi Sore Signature",
      description: "Blend khas dengan aroma yang kuat dan rasa yang seimbang, dibuat dari biji kopi pilihan terbaik",
      price: "Rp 25.000",
      image: "https://images.pixabay.com/photos/coffee-cup-mug-hot-beverage-17386/640x640.jpg",
      category: "Signature",
      isPopular: true,
    },
    {
      id: 2,
      name: "Cappuccino Premium",
      description: "Espresso dengan foam susu yang creamy dan lembut, disajikan dengan latte art yang indah",
      price: "Rp 30.000",
      image: "https://images.pixabay.com/photos/cappuccino-coffee-cup-beverage-3624877/640x640.jpg",
      category: "Coffee",
    },
    {
      id: 3,
      name: "Americano",
      description: "Espresso murni dengan air panas, untuk pecinta kopi yang menyukai rasa bold",
      price: "Rp 20.000",
      image: "https://images.pixabay.com/photos/coffee-espresso-cup-coffee-beans-6026/640x640.jpg",
      category: "Coffee",
    },
    {
      id: 4,
      name: "Matcha Latte",
      description: "Teh hijau premium dari Jepang dengan susu yang creamy dan manis yang pas",
      price: "Rp 28.000",
      image: "https://images.pixabay.com/photos/matcha-latte-coffee-drink-beverage-5485646/640x640.jpg",
      category: "Non-Coffee",
      isPopular: true,
    },
    {
      id: 5,
      name: "Chocolate Frappe",
      description: "Minuman cokelat dingin yang creamy dengan whipped cream dan chocolate chips",
      price: "Rp 32.000",
      image: "https://images.pixabay.com/photos/chocolate-milkshake-dessert-frozen-6974486/640x640.jpg",
      category: "Non-Coffee",
    },
    {
      id: 6,
      name: "Croissant Butter",
      description: "Pastry renyah dengan butter premium, perfect untuk menemani kopi pagi Anda",
      price: "Rp 18.000",
      image: "https://images.pixabay.com/photos/croissant-pastry-bakery-bread-2639921/640x640.jpg",
      category: "Snack",
    },
    {
      id: 7,
      name: "Sandwich Club",
      description: "Sandwich dengan isian ayam, sayuran segar, dan saus special kami",
      price: "Rp 35.000",
      image: "https://images.pixabay.com/photos/sandwich-toast-bread-white-bread-1238615/640x640.jpg",
      category: "Snack",
    },
    {
      id: 8,
      name: "Tiramisu Slice",
      description: "Dessert klasik Italia dengan kopi yang kuat dan mascarpone yang lembut",
      price: "Rp 35.000",
      image: "https://images.pixabay.com/photos/tiramisu-dessert-food-italian-1362482/640x640.jpg",
      category: "Dessert",
      isPopular: true,
    },
    {
      id: 9,
      name: "Cheesecake Blueberry",
      description: "Cheesecake lembut dengan topping blueberry segar dan saus berry",
      price: "Rp 38.000",
      image: "https://images.pixabay.com/photos/cheesecake-blueberry-cake-dessert-1945791/640x640.jpg",
      category: "Dessert",
    },
    {
      id: 10,
      name: "Iced Americano",
      description: "Espresso dengan air dingin dan es batu, segar dan bold untuk hari yang panas",
      price: "Rp 22.000",
      image: "https://images.pixabay.com/photos/iced-coffee-cold-beverage-drink-3624883/640x640.jpg",
      category: "Coffee",
    },
    {
      id: 11,
      name: "Caramel Macchiato",
      description: "Espresso dengan steamed milk dan caramel sauce yang manis",
      price: "Rp 33.000",
      image: "https://images.pixabay.com/photos/macchiato-coffee-cup-beverage-3624878/640x640.jpg",
      category: "Coffee",
    },
    {
      id: 12,
      name: "Green Tea Latte",
      description: "Teh hijau dengan susu hangat, minuman yang menenangkan dan sehat",
      price: "Rp 26.000",
      image: "https://images.pixabay.com/photos/green-tea-matcha-tea-healthy-5473829/640x640.jpg",
      category: "Non-Coffee",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {menuItems.map((item, index) => (
        <Card
          key={item.id}
          className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="relative overflow-hidden">
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.name}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-semibold">
                {item.category}
              </Badge>
              {item.isPopular && (
                <Badge className="bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-semibold">
                  Popular
                </Badge>
              )}
            </div>
          </div>

          <CardContent className="p-5">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-amber-600 transition-colors line-clamp-1">
                {item.name}
              </h3>
              <span className="text-lg font-bold text-amber-600 ml-2">{item.price}</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
