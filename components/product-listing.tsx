"use client"

import { useState } from "react"
import { Star, Heart, ShoppingCart } from "lucide-react"
import type { Product } from "@/app/page"
import { useToast, ToastContainer } from "@/utils/toast"

interface ProductListingProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  onAddToWishlist: (product: Product) => void
  wishlistItems: Product[]
  onNavigateToCart: () => void
  searchTerm: string
  onSearchChange: (term: string) => void
}

export default function ProductListing({
  products,
  onAddToCart,
  onAddToWishlist,
  wishlistItems,
  onNavigateToCart,
  searchTerm,
  onSearchChange,
}: ProductListingProps) {
  const categories = ["All", "Electronics", "Fashion", "Groceries"]
  const [selectedCategory, setSelectedCategory] = useState("All")
  const { toasts, addToast } = useToast()

  const filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((p) => selectedCategory === "All" || p.category === selectedCategory)

  const handleAddToCart = (product: Product) => {
    onAddToCart(product)
    addToast(`${product.name} added to cart!`, "success")
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <ToastContainer toasts={toasts} />

      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-2">
          Discover Amazing Products
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Browse our curated collection of premium items</p>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-4 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex gap-3 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full font-medium transition ${
              selectedCategory === category
                ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-teal-500"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* No Results Message */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-slate-600 dark:text-slate-400">No products found matching your search.</p>
        </div>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => {
          const isInWishlist = wishlistItems.some((item) => item.id === product.id)

          return (
            <div
              key={product.id}
              className="group bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-2xl transition duration-300 overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-teal-400"
            >
              {/* Image Container */}
              <div className="relative h-64 bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                {product.inStock ? (
                  <span className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    In Stock
                  </span>
                ) : (
                  <span className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    Out of Stock
                  </span>
                )}

                {/* Wishlist Button */}
                <button
                  onClick={() => onAddToWishlist(product)}
                  className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center transition ${
                    isInWishlist
                      ? "bg-red-500 text-white"
                      : "bg-white dark:bg-slate-700 text-slate-400 hover:text-red-500"
                  }`}
                >
                  <Heart className="w-5 h-5" fill={isInWishlist ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Category Badge */}
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wide">
                  {product.category}
                </span>

                {/* Product Name */}
                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-teal-600 transition">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-2">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">({product.rating})</span>
                </div>

                {/* Price and Button */}
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => {
                      handleAddToCart(product)
                      onNavigateToCart()
                    }}
                    disabled={!product.inStock}
                    className="bg-gradient-to-r from-teal-500 to-blue-600 text-white p-2 rounded-lg hover:shadow-lg hover:scale-110 transition transform disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
