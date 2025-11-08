"use client"

import { useState, useMemo } from "react"
import Navigation from "@/components/navigation"
import ProductListing from "@/components/product-listing"
import CartPage from "@/components/cart-page"
import WishlistPage from "@/components/wishlist-page"
import CheckoutPage from "@/components/checkout-page"
import LoginPage from "@/components/login-page"
import SignupPage from "@/components/signup-page"
import ProfilePage from "@/components/profile-page"
import { useAuth, AuthProvider } from "@/utils/auth-context"

export type Product = {
  id: number
  name: string
  price: number
  category: string
  image: string
  rating: number
  inStock: boolean
}

export type CartItem = Product & {
  quantity: number
}

type Page = "home" | "cart" | "wishlist" | "checkout" | "login" | "signup" | "profile"

function HomeContent() {
  const { isLoggedIn, logout } = useAuth()
  const [currentPage, setCurrentPage] = useState<Page>(isLoggedIn ? "home" : "login")
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [wishlistItems, setWishlistItems] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  const products: Product[] = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 8999,
      category: "Electronics",
      image: "/wireless-headphones.png",
      rating: 4.5,
      inStock: true,
    },
    {
      id: 2,
      name: "Premium Smartwatch",
      price: 15999,
      category: "Electronics",
      image: "/modern-smartwatch.png",
      rating: 4.8,
      inStock: true,
    },
    {
      id: 3,
      name: "Comfort T-Shirt",
      price: 799,
      category: "Fashion",
      image: "/plain-white-tshirt.png",
      rating: 4.2,
      inStock: true,
    },
    {
      id: 4,
      name: "Classic Denim Jeans",
      price: 2499,
      category: "Fashion",
      image: "/denim-jeans.png",
      rating: 4.6,
      inStock: true,
    },
    {
      id: 5,
      name: "4K Webcam",
      price: 12999,
      category: "Electronics",
      image: "/4k-webcam.png",
      rating: 4.7,
      inStock: true,
    },
    {
      id: 6,
      name: "Organic Coffee Beans",
      price: 599,
      category: "Groceries",
      image: "/pile-of-coffee-beans.png",
      rating: 4.4,
      inStock: true,
    },
    {
      id: 7,
      name: "Running Shoes",
      price: 4999,
      category: "Fashion",
      image: "/running-shoes.jpg",
      rating: 4.7,
      inStock: true,
    },
    {
      id: 8,
      name: "Mechanical Keyboard",
      price: 5999,
      category: "Electronics",
      image: "/mechanical-keyboard.png",
      rating: 4.9,
      inStock: true,
    },
    {
      id: 9,
      name: "Silk Pillowcase",
      price: 1499,
      category: "Fashion",
      image: "/silk-pillowcase.png",
      rating: 4.3,
      inStock: true,
    },
    {
      id: 10,
      name: "USB-C Cable Set",
      price: 599,
      category: "Electronics",
      image: "/usb-cable.png",
      rating: 4.1,
      inStock: true,
    },
    {
      id: 11,
      name: "Yoga Mat Premium",
      price: 1999,
      category: "Groceries",
      image: "/rolled-yoga-mat.png",
      rating: 4.6,
      inStock: true,
    },
    {
      id: 12,
      name: "Portable SSD 1TB",
      price: 9999,
      category: "Electronics",
      image: "/portable-ssd.jpg",
      rating: 4.8,
      inStock: true,
    },
    {
      id: 13,
      name: "Sunglasses Fashion",
      price: 1999,
      category: "Fashion",
      image: "/stylish-sunglasses.png",
      rating: 4.5,
      inStock: true,
    },
    {
      id: 14,
      name: "Water Bottle 1L",
      price: 799,
      category: "Groceries",
      image: "/reusable-water-bottle.png",
      rating: 4.4,
      inStock: true,
    },
    {
      id: 15,
      name: "Laptop Stand",
      price: 1299,
      category: "Electronics",
      image: "/laptop-stand.png",
      rating: 4.6,
      inStock: true,
    },
    {
      id: 16,
      name: "Winter Jacket",
      price: 3999,
      category: "Fashion",
      image: "/winter-jacket.png",
      rating: 4.7,
      inStock: true,
    },
  ]

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return products
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [searchTerm])

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const addToWishlist = (product: Product) => {
    setWishlistItems((prev) => (prev.find((item) => item.id === product.id) ? prev : [...prev, product]))
  }

  const removeFromWishlist = (id: number) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id))
  }

  const moveToCart = (product: Product) => {
    addToCart(product)
    removeFromWishlist(product.id)
  }

  const handleCheckoutComplete = () => {
    setCartItems([])
    setCurrentPage("home")
  }

  const handleLoginSuccess = () => {
    setCurrentPage("home")
  }

  const handleLogout = () => {
    logout()
    setCurrentPage("login")
    setCartItems([])
    setWishlistItems([])
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {(currentPage === "home" ||
        currentPage === "cart" ||
        currentPage === "wishlist" ||
        currentPage === "checkout" ||
        currentPage === "profile") && (
        <Navigation
          cartCount={cartItems.length}
          wishlistCount={wishlistItems.length}
          currentPage={
            currentPage === "profile" ? "home" : (currentPage as Exclude<Page, "login" | "signup" | "profile">)
          }
          onNavigate={(page) => setCurrentPage(page)}
          onSearchChange={setSearchTerm}
          onProfileClick={() => setCurrentPage("profile")}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}

      {currentPage === "login" && (
        <LoginPage onLoginSuccess={handleLoginSuccess} onNavigateToSignup={() => setCurrentPage("signup")} />
      )}

      {currentPage === "signup" && (
        <SignupPage onSignupSuccess={handleLoginSuccess} onNavigateToLogin={() => setCurrentPage("login")} />
      )}

      {currentPage === "profile" && <ProfilePage onLogout={handleLogout} />}

      {currentPage === "home" && (
        <ProductListing
          products={searchResults}
          onAddToCart={addToCart}
          onAddToWishlist={addToWishlist}
          wishlistItems={wishlistItems}
          onNavigateToCart={() => setCurrentPage("cart")}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      )}

      {currentPage === "cart" && (
        <CartPage
          cartItems={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onContinueShopping={() => setCurrentPage("home")}
          onProceedCheckout={() => setCurrentPage("checkout")}
        />
      )}

      {currentPage === "wishlist" && (
        <WishlistPage
          wishlistItems={wishlistItems}
          onRemove={removeFromWishlist}
          onMoveToCart={moveToCart}
          onContinueShopping={() => setCurrentPage("home")}
        />
      )}

      {currentPage === "checkout" && (
        <CheckoutPage cartItems={cartItems} onBack={() => setCurrentPage("cart")} onComplete={handleCheckoutComplete} />
      )}
    </main>
  )
}

export default function Home() {
  return (
    <AuthProvider>
      <HomeContent />
    </AuthProvider>
  )
}
