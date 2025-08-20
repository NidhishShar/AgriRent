"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { Tractor, Facebook, Twitter, Instagram, Mail, Phone } from "lucide-react"

export default function Footer() {
  const { t, language } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-green-200 bg-white">
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-green-600 text-white p-1.5 rounded-lg">
                <Tractor className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold text-green-800">AgriRent</span>
            </Link>
            <p className="mt-4 text-sm text-green-700">{t("footer.about")}</p>
            <div className="mt-4 flex space-x-4">
              <Link href="#" className="text-green-600 hover:text-green-800 transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-green-600 hover:text-green-800 transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-green-600 hover:text-green-800 transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-green-800 mb-4">{t("footer.quicklinks")}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  {t("nav.equipment")}
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  {t("nav.how")}
                </Link>
              </li>
              <li>
                <Link href="/map" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  {t("map.title")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-green-800 mb-4">{t("footer.help")}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/faq" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  {t("auth.terms")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  {t("auth.privacy")}
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-sm text-green-700 hover:text-green-600 transition-colors">
                  {t("nav.support")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-green-800 mb-4">{t("footer.contact")}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-green-700">
                <div className="bg-green-100 p-2 rounded-full">
                  <Phone className="h-4 w-4 text-green-600" />
                </div>
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-green-700">
                <div className="bg-green-100 p-2 rounded-full">
                  <Mail className="h-4 w-4 text-green-600" />
                </div>
                <span>support@agrirent.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-green-200 pt-6 text-center">
          <p className="text-sm text-green-700">
            &copy; {currentYear} AgriRent. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  )
}
