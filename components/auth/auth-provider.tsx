"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

type User = {
  id: string
  name?: string
  email?: string
  phone?: string
  image?: string
  accountType?: "farmer" | "owner" | "agent" | "both"
}

type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  loginWithOTP: (phone: string, otp: string) => Promise<void>
  register: (name: string, email: string, password: string, phone: string, accountType?: string) => Promise<void>
  logout: () => void
  loading: boolean
  requestOTP: (phone: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { toast } = useToast()

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // In a real app, we would verify the token with the server
        const token = localStorage.getItem("token")
        if (token) {
          // Mock user data - in a real app, we would fetch this from the server
          setUser({
            id: "1",
            name: "Demo User",
            email: "user@example.com",
            phone: "+91 9876543210",
            accountType: "farmer",
          })
        }
      } catch (error) {
        console.error("Authentication error:", error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      // In a real app, we would make an API call to authenticate
      // Mock successful login
      const mockResponse = {
        user: {
          id: "1",
          name: "Demo User",
          email: email,
          phone: "+91 9876543210",
          accountType: "farmer",
        },
        token: "mock-jwt-token",
      }

      // Store token in localStorage
      localStorage.setItem("token", mockResponse.token)

      // Set user in state
      setUser(mockResponse.user)

      toast({
        title: "Login successful",
        description: "Welcome back to AgriRent!",
      })

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Login failed",
        description: "Please check your credentials and try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const loginWithOTP = async (phone: string, otp: string) => {
    setLoading(true)
    try {
      // In a real app, we would verify the OTP with the server
      // Mock successful OTP verification
      const mockResponse = {
        user: {
          id: "1",
          name: "Demo User",
          phone: phone,
          accountType: "farmer",
        },
        token: "mock-jwt-token",
      }

      // Store token in localStorage
      localStorage.setItem("token", mockResponse.token)

      // Set user in state
      setUser(mockResponse.user)

      toast({
        title: "Login successful",
        description: "Welcome back to AgriRent!",
      })

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (error) {
      console.error("OTP login error:", error)
      toast({
        title: "Login failed",
        description: "Invalid OTP. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const register = async (name: string, email: string, password: string, phone: string, accountType = "farmer") => {
    setLoading(true)
    try {
      // In a real app, we would make an API call to register the user
      // Mock successful registration
      const mockResponse = {
        user: {
          id: "1",
          name: name,
          email: email,
          phone: phone,
          accountType: accountType as "farmer" | "owner" | "agent" | "both",
        },
        token: "mock-jwt-token",
      }

      // Store token in localStorage
      localStorage.setItem("token", mockResponse.token)

      // Set user in state
      setUser(mockResponse.user)

      toast({
        title: "Registration successful",
        description: "Welcome to AgriRent!",
      })

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (error) {
      console.error("Registration error:", error)
      toast({
        title: "Registration failed",
        description: "Please check your information and try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const requestOTP = async (phone: string) => {
    setLoading(true)
    try {
      // In a real app, we would make an API call to request an OTP
      // Mock successful OTP request
      toast({
        title: "OTP sent",
        description: `A verification code has been sent to ${phone}`,
      })
    } catch (error) {
      console.error("OTP request error:", error)
      toast({
        title: "Failed to send OTP",
        description: "Please check your phone number and try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    // Remove token from localStorage
    localStorage.removeItem("token")

    // Clear user from state
    setUser(null)

    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    })

    // Redirect to home page
    router.push("/")
  }

  return (
    <AuthContext.Provider value={{ user, login, loginWithOTP, register, logout, loading, requestOTP }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
