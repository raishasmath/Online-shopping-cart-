"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ShoppingCart } from "lucide-react"

interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
}

interface ProductGridProps {
  products: Product[]
  onAddToCart: (product: Product) => void
}

export default function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case "Electronics":
        return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100"
      case "Clothing":
        return "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-100"
      case "Groceries":
        return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100"
      default:
        return "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100"
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
      {products.map((product) => (
        <Card
          key={product.id}
          className="overflow-hidden hover:shadow-lg transition-shadow dark:bg-slate-900 dark:border-slate-800"
        >
          <div className="relative w-full h-48 bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <CardContent className="pt-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-50 leading-tight">{product.name}</h3>
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${getCategoryBadgeColor(product.category)}`}
              >
                {product.category}
              </span>
            </div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </CardContent>
          <CardFooter className="pb-4">
            <Button
              onClick={() => onAddToCart(product)}
              className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
