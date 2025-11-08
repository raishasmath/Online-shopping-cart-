"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  name: string
  email: string
  profilePicture: string
}

interface AuthContextType {
  user: User | null
  isLoggedIn: boolean
  signup: (name: string, email: string, password: string) => boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  updateProfile: (name: string, profilePicture: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
        setIsLoggedIn(true)
      } catch (e) {
        console.log("[v0] Error parsing user data")
      }
    }
  }, [])

  const signup = (name: string, email: string, password: string): boolean => {
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.some((u: any) => u.email === email)) {
      return false
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    }

    const userWithPassword = { ...newUser, password }
    users.push(userWithPassword)

    localStorage.setItem("users", JSON.stringify(users))
    setUser(newUser)
    setIsLoggedIn(true)
    localStorage.setItem("currentUser", JSON.stringify(newUser))

    return true
  }

  const login = (email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const foundUser = users.find((u: any) => u.email === email && u.password === password)

    if (!foundUser) {
      return false
    }

    const { password: _, ...userWithoutPassword } = foundUser
    setUser(userWithoutPassword)
    setIsLoggedIn(true)
    localStorage.setItem("currentUser", JSON.stringify(userWithoutPassword))

    return true
  }

  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)
    localStorage.removeItem("currentUser")
  }

  const updateProfile = (name: string, profilePicture: string) => {
    if (!user) return

    const updatedUser = { ...user, name, profilePicture }
    setUser(updatedUser)
    localStorage.setItem("currentUser", JSON.stringify(updatedUser))

    // Update in users list
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const updatedUsers = users.map((u: any) => (u.id === user.id ? { ...u, name, profilePicture } : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, signup, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
