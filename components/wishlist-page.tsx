"use client"

import { Heart, Trash2, ArrowLeft, ShoppingCart } from "lucide-react"
import type { Product } from "@/app/page"

interface WishlistPageProps {
  wishlistItems: Product[]
  onRemove: (id: number) => void
  onMoveToCart: (product: Product) => void
  onContinueShopping: () => void
}

export default function WishlistPage({ wishlistItems, onRemove, onMoveToCart, onContinueShopping }: WishlistPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onContinueShopping}
          className="flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Continue Shopping
        </button>
      </div>

      <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">My Wishlist</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">
        {wishlistItems.length} item{wishlistItems.length !== 1 ? "s" : ""} saved for later
      </p>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-4">Your wishlist is empty</p>
          <button
            onClick={onContinueShopping}
            className="inline-block bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition"
          >
            Explore Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-300"
                />
                <button
                  onClick={() => onRemove(product.id)}
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition"
                >
                  <Heart className="w-5 h-5 fill-current" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase">{product.category}</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 line-clamp-2">{product.name}</h3>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400 mt-3">
                  ₹{product.price.toLocaleString()}
                </p>

                {/* Buttons */}
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => onMoveToCart(product)}
                    className="flex-1 bg-gradient-to-r from-teal-500 to-blue-600 text-white py-2 rounded-lg font-bold hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Move to Cart
                  </button>
                  <button
                    onClick={() => onRemove(product.id)}
                    className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
