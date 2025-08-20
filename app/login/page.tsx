"use client"

import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tractor } from "lucide-react"
import Link from "next/link"
import FarmerIllustration from "@/components/illustrations/farmer-illustration"

export default function LoginPage() {
  const { t, language } = useLanguage()

  return (
    <div className="container flex items-center justify-center min-h-[80vh] px-4 py-8 md:px-6 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <div className="hidden md:block">
          <FarmerIllustration />
        </div>

        <Card className="w-full border-green-200 shadow-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Tractor className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-green-800">
              {language === "en" ? "Welcome Back" : "वापसी पर स्वागत है"}
            </CardTitle>
            <CardDescription className="text-green-600">
              {language === "en" ? "Login to your KrishiRent account" : "अपने कृषिरेंट खाते में लॉगिन करें"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-green-800">
                  {language === "en" ? "Phone Number" : "फ़ोन नंबर"}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={language === "en" ? "Enter your phone number" : "अपना फ़ोन नंबर दर्ज करें"}
                  className="border-green-200"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-green-800">
                    {language === "en" ? "Password" : "पासवर्ड"}
                  </Label>
                  <Link href="/forgot-password" className="text-sm text-green-600 hover:underline">
                    {language === "en" ? "Forgot Password?" : "पासवर्ड भूल गए?"}
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder={language === "en" ? "Enter your password" : "अपना पासवर्ड दर्ज करें"}
                  className="border-green-200"
                />
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                {language === "en" ? "Login" : "लॉगिन करें"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <p className="text-sm text-green-700 text-center">
              {language === "en" ? "Don't have an account?" : "खाता नहीं है?"}{" "}
              <Link href="/register" className="text-green-600 hover:underline font-medium">
                {language === "en" ? "Register" : "रजिस्टर करें"}
              </Link>
            </p>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-green-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-green-600">
                  {language === "en" ? "Or continue with" : "या जारी रखें"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="border-green-200 text-green-700">
                {language === "en" ? "OTP Login" : "ओटीपी लॉगिन"}
              </Button>
              <Button variant="outline" className="border-green-200 text-green-700">
                {language === "en" ? "Call Agent" : "एजेंट को कॉल करें"}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
