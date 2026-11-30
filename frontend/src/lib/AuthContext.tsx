"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export interface User {
  user_id: string
  email: string
  name: string
  role: string
  tier: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  loading: boolean
  login: (credentials: { email: string; password?: string; name?: string; role?: string }) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  loading: true,
  login: async () => false,
  logout: () => {},
  isAuthenticated: false,
})

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("ise_auth_token")
      const storedUser = localStorage.getItem("ise_auth_user")

      if (storedToken && storedUser) {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      } else {
        // Default guest user preview state
        const defaultUser: User = {
          user_id: "user-vip-101",
          email: "alex.morgan@example.com",
          name: "Alex Morgan",
          role: "VIP Gold",
          tier: "VIP Gold",
        }
        setUser(defaultUser)
        setToken("token-vip-demo")
        localStorage.setItem("ise_auth_user", JSON.stringify(defaultUser))
        localStorage.setItem("ise_auth_token", "token-vip-demo")
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false)
    }
  }, [])

  const login = async (credentials: { email: string; password?: string; name?: string; role?: string }): Promise<boolean> => {
    try {
      setLoading(true)
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      })
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
        setToken(data.token)
        localStorage.setItem("ise_auth_token", data.token)
        localStorage.setItem("ise_auth_user", JSON.stringify(data.user))
        return true
      }
    } catch {
      // Fallback for offline client login
      const fallbackUser: User = {
        user_id: "user-" + Math.random().toString(36).slice(2, 8),
        email: credentials.email,
        name: credentials.name || credentials.email.split("@")[0] || "Alex Morgan",
        role: credentials.role || "VIP Gold",
        tier: credentials.role || "VIP Gold",
      }
      const fallbackToken = "token-client-" + Date.now()
      setUser(fallbackUser)
      setToken(fallbackToken)
      localStorage.setItem("ise_auth_token", fallbackToken)
      localStorage.setItem("ise_auth_user", JSON.stringify(fallbackUser))
      return true
    } finally {
      setLoading(false)
    }
    return false
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("ise_auth_token")
    localStorage.removeItem("ise_auth_user")
    fetch(`${API_BASE}/auth/logout`, { method: "POST" }).catch(() => {})
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

export function isStaffUser(user: User | null): boolean {
  if (!user) return false
  const role = (user.role || user.tier || "").toLowerCase()
  return (
    role.includes("support") ||
    role.includes("lead") ||
    role.includes("agent") ||
    role.includes("engineer") ||
    role.includes("admin") ||
    role.includes("staff")
  )
}

export function isAdminUser(user: User | null): boolean {
  if (!user) return false
  const role = (user.role || user.tier || "").toLowerCase()
  return role.includes("admin") || role.includes("administrator")
}

export function isTechLeadUser(user: User | null): boolean {
  return isAdminUser(user)
}

export function isCustomerUser(user: User | null): boolean {
  return !isStaffUser(user)
}

