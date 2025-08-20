"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tractor, Smartphone } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const { t, language } = useLanguage()
  const { login, loginWithOTP, requestOTP, loading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [otpSent, setOtpSent] = useState(false)

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(email, password)
  }

  const handleOTPRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    await requestOTP(phone)
    setOtpSent(true)
  }

  const handleOTPLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    await loginWithOTP(phone, otp)
  }

  return (
    <div className="container flex items-center justify-center min-h-[80vh] px-4 py-8 md:px-6 md:py-12">
      <Card className="w-full max-w-md border-green-200 shadow-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <Tractor className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-green-800">{t("auth.login")}</CardTitle>
          <CardDescription className="text-green-600">
            {language === "en" ? "Welcome back to AgriRent" : "AgriRent में आपका स्वागत है"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger
                value="email"
                className="data-[state=active]:bg-green-100 data-[state=active]:text-green-800"
              >
                Email
              </TabsTrigger>
              <TabsTrigger value="otp" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-800">
                {t("auth.otp")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="email">
              <form onSubmit={handleEmailLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-green-800">
                    {t("auth.email")}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="border-green-200"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-green-800">
                      {t("auth.password")}
                    </Label>
                    <Link href="/auth/forgot-password" className="text-sm text-green-600 hover:underline">
                      {t("auth.forgot")}
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="border-green-200"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {language === "en" ? "Logging in..." : "लॉग इन हो रहा है..."}
                    </span>
                  ) : (
                    t("nav.login")
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="otp">
              <form onSubmit={otpSent ? handleOTPLogin : handleOTPRequest} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-green-800">
                    {t("auth.phone")}
                  </Label>
                  <div className="flex">
                    <div className="bg-green-50 border border-green-200 rounded-l-md px-3 flex items-center text-green-800">
                      +91
                    </div>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="9876543210"
                      className="border-green-200 rounded-l-none"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      disabled={otpSent}
                    />
                  </div>
                </div>

                {otpSent && (
                  <div className="space-y-2">
                    <Label htmlFor="otp" className="text-green-800">
                      OTP
                    </Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="Enter OTP"
                      className="border-green-200"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                    />
                  </div>
                )}

                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {language === "en" ? "Processing..." : "प्रोसेसिंग..."}
                    </span>
                  ) : otpSent ? (
                    t("auth.verifyotp")
                  ) : (
                    t("auth.sendotp")
                  )}
                </Button>

                {otpSent && (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="text-sm text-green-600 hover:underline"
                    >
                      {language === "en" ? "Change phone number" : "फोन नंबर बदलें"}
                    </button>
                  </div>
                )}
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <p className="text-sm text-green-700 text-center">
            {t("auth.noaccount")}{" "}
            <Link href="/auth/register" className="text-green-600 hover:underline font-medium">
              {t("nav.register")}
            </Link>
          </p>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-green-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-green-600">{t("auth.or")}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Button variant="outline" className="border-green-200 text-green-700">
              <Smartphone className="mr-2 h-4 w-4" />
              {language === "en" ? "Call Agent for Help" : "सहायता के लिए एजेंट को कॉल करें"}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
