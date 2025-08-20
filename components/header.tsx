"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Menu, X, Tractor, Globe } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function Header() {
  const { language, setLanguage, t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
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
          <span className="text-xl font-bold text-green-800 font-comfortaa">AgriRent</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-medium text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-600 after:transition-all hover:after:w-full"
          >
            {t("nav.home")}
          </Link>
          <Link
            href="/equipment"
            className="text-sm font-medium text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-600 after:transition-all hover:after:w-full"
          >
            {t("equipment.search")}
          </Link>
          <Link
            href="/map"
            className="text-sm font-medium text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-600 after:transition-all hover:after:w-full"
          >
            {t("map.title")}
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-600 after:transition-all hover:after:w-full"
          >
            {t("nav.about")}
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-green-800 hover:text-green-600 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-600 after:transition-all hover:after:w-full"
          >
            {t("nav.contact")}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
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

          <div className="hidden md:flex items-center gap-2">
            <Link href="/login">
              <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 rounded-full px-5">
                {t("nav.login")}
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-green-600 text-white hover:bg-green-700 rounded-full px-5">
                {t("nav.register")}
              </Button>
            </Link>
          </div>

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

      {/* Mobile menu with animation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-green-100 bg-white/95 backdrop-blur-md"
          >
            <div className="container flex flex-col space-y-4 px-4 py-6">
              <Link
                href="/"
                className="flex items-center text-green-800 hover:text-green-600 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-green-600 mr-3">•</span>
                {t("nav.home")}
              </Link>
              <Link
                href="/equipment"
                className="flex items-center text-green-800 hover:text-green-600 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-green-600 mr-3">•</span>
                {t("equipment.search")}
              </Link>
              <Link
                href="/map"
                className="flex items-center text-green-800 hover:text-green-600 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-green-600 mr-3">•</span>
                {t("map.title")}
              </Link>
              <Link
                href="/about"
                className="flex items-center text-green-800 hover:text-green-600 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-green-600 mr-3">•</span>
                {t("nav.about")}
              </Link>
              <Link
                href="/contact"
                className="flex items-center text-green-800 hover:text-green-600 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-green-600 mr-3">•</span>
                {t("nav.contact")}
              </Link>
              <div className="flex flex-col space-y-3 pt-4 border-t border-green-100">
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full border-green-600 text-green-700 hover:bg-green-50 rounded-full"
                  >
                    {t("nav.login")}
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-green-600 text-white hover:bg-green-700 rounded-full">
                    {t("nav.register")}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
