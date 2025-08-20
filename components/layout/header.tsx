"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth/auth-provider"
import { useLanguage } from "@/components/language-provider"
import { Menu, X, Tractor, Search, User, LogOut, MessageCircle, Calendar, HelpCircle, Globe } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"

export default function Header() {
  const { user, logout } = useAuth()
  const { language, setLanguage, t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [scrolled, setScrolled] = useState(false)

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "hi" : "en")
  }

  // Add scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implement search functionality
    window.location.href = `/equipment?search=${encodeURIComponent(searchQuery)}`
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-green-100"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-green-600 text-white p-1.5 rounded-lg">
            <Tractor className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold text-green-800">AgriRent</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/equipment" className="text-sm font-medium text-green-700 hover:text-green-600">
            {t("nav.equipment")}
          </Link>
          <Link href="/how-it-works" className="text-sm font-medium text-green-700 hover:text-green-600">
            {t("nav.how")}
          </Link>
          <Link href="/map" className="text-sm font-medium text-green-700 hover:text-green-600">
            {t("map.title")}
          </Link>
          <Link href="/support" className="text-sm font-medium text-green-700 hover:text-green-600">
            {t("nav.support")}
          </Link>
        </nav>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex items-center relative max-w-sm">
          <Input
            type="search"
            placeholder={t("equipment.search")}
            className="w-full pl-9 border-green-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-green-500" />
        </form>

        {/* User Menu or Auth Buttons */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="rounded-full border-green-300 bg-white/80 hover:bg-green-50"
            aria-label="Toggle language"
          >
            <Globe className="h-4 w-4 mr-2 text-green-600" />
            <span className="font-medium">{language === "en" ? "हिंदी" : "English"}</span>
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.image || ""} alt={user.name || "User"} />
                    <AvatarFallback className="bg-green-100 text-green-800">
                      {user.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex flex-col space-y-1 p-2">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="cursor-pointer flex w-full items-center">
                    <User className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/bookings" className="cursor-pointer flex w-full items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>My Bookings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/messages" className="cursor-pointer flex w-full items-center">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    <span>Messages</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/support" className="cursor-pointer flex w-full items-center">
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Support</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer flex items-center text-red-500 focus:text-red-500"
                  onClick={() => logout()}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link href="/auth/login">
                <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                  {t("nav.login")}
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button className="bg-green-600 text-white hover:bg-green-700">{t("nav.register")}</Button>
              </Link>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-green-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-green-100 bg-white/95 backdrop-blur-md">
          <div className="container flex flex-col space-y-3 px-4 py-4">
            <form onSubmit={handleSearch} className="relative mb-2">
              <Input
                type="search"
                placeholder={t("equipment.search")}
                className="w-full pl-9 border-green-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-green-500" />
            </form>

            <Link
              href="/equipment"
              className="text-sm font-medium text-green-800 hover:text-green-600 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.equipment")}
            </Link>
            <Link
              href="/how-it-works"
              className="text-sm font-medium text-green-800 hover:text-green-600 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.how")}
            </Link>
            <Link
              href="/map"
              className="text-sm font-medium text-green-800 hover:text-green-600 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("map.title")}
            </Link>
            <Link
              href="/support"
              className="text-sm font-medium text-green-800 hover:text-green-600 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("nav.support")}
            </Link>

            {user ? (
              <>
                <div className="border-t border-green-100 pt-2"></div>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-green-800 hover:text-green-600 py-2 flex items-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="mr-2 h-4 w-4" />
                  Dashboard
                </Link>
                <Link
                  href="/bookings"
                  className="text-sm font-medium text-green-800 hover:text-green-600 py-2 flex items-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  My Bookings
                </Link>
                <Link
                  href="/messages"
                  className="text-sm font-medium text-green-800 hover:text-green-600 py-2 flex items-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Messages
                </Link>
                <button
                  className="text-sm font-medium text-red-500 hover:text-red-600 py-2 flex items-center"
                  onClick={() => {
                    logout()
                    setIsMenuOpen(false)
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-3 pt-2 border-t border-green-100">
                <Link href="/auth/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full border-green-600 text-green-700 hover:bg-green-50">
                    {t("nav.login")}
                  </Button>
                </Link>
                <Link href="/auth/register" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-green-600 text-white hover:bg-green-700">{t("nav.register")}</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
