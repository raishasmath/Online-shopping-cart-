"use client"

import { ShoppingCart, Heart, Search, Home, User } from "lucide-react"

type Page = "home" | "cart" | "wishlist" | "checkout"

interface NavigationProps {
  cartCount: number
  wishlistCount: number
  currentPage: Page
  onNavigate: (page: Page) => void
  onSearchChange: (term: string) => void
  onProfileClick: () => void
  isLoggedIn: boolean
  onLogout: () => void
}

export default function Navigation({
  cartCount,
  wishlistCount,
  currentPage,
  onNavigate,
  onSearchChange,
  onProfileClick,
  isLoggedIn,
  onLogout,
}: NavigationProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
            onClick={() => onNavigate("home")}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-600 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              ShopEase
            </span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate("home")}
              className={`flex items-center gap-2 font-medium transition ${
                currentPage === "home"
                  ? "text-teal-600 dark:text-teal-400"
                  : "text-slate-600 hover:text-teal-600 dark:text-slate-400"
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Home</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => onNavigate("wishlist")}
              className={`relative transition ${
                currentPage === "wishlist"
                  ? "text-teal-600 dark:text-teal-400"
                  : "text-slate-600 hover:text-teal-600 dark:text-slate-400"
              }`}
            >
              <Heart className="w-6 h-6" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => onNavigate("cart")}
              className={`relative transition ${
                currentPage === "cart"
                  ? "text-teal-600 dark:text-teal-400"
                  : "text-slate-600 hover:text-teal-600 dark:text-slate-400"
              }`}
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile */}
            {isLoggedIn && (
              <button
                onClick={onProfileClick}
                className="flex items-center gap-2 font-medium text-slate-600 hover:text-teal-600 dark:text-slate-400 transition"
              >
                <User className="w-6 h-6" />
                <span className="hidden sm:inline">Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
