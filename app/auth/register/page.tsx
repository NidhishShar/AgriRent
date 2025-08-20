"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tractor, User, Users, MapPin } from "lucide-react"
import Link from "next/link"

// Mock data for districts and villages
const districts = [
  { id: 1, name: { en: "Indore", hi: "इंदौर" } },
  { id: 2, name: { en: "Bhopal", hi: "भोपाल" } },
  { id: 3, name: { en: "Jabalpur", hi: "जबलपुर" } },
  { id: 4, name: { en: "Gwalior", hi: "ग्वालियर" } },
]

const villages = {
  1: [
    { id: 1, name: { en: "Simrol", hi: "सिमरोल" } },
    { id: 2, name: { en: "Mhow", hi: "महू" } },
  ],
  2: [
    { id: 3, name: { en: "Berasia", hi: "बैरसिया" } },
    { id: 4, name: { en: "Misrod", hi: "मिसरोड" } },
  ],
  3: [
    { id: 5, name: { en: "Patan", hi: "पाटन" } },
    { id: 6, name: { en: "Sihora", hi: "सिहोरा" } },
  ],
  4: [
    { id: 7, name: { en: "Dabra", hi: "डबरा" } },
    { id: 8, name: { en: "Morar", hi: "मोरार" } },
  ],
}

export default function RegisterPage() {
  const { t, language } = useLanguage()
  const { register, loading } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [accountType, setAccountType] = useState("farmer")
  const [district, setDistrict] = useState("")
  const [village, setVillage] = useState("")
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [passwordError, setPasswordError] = useState("")

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      setPasswordError(language === "en" ? "Passwords do not match" : "पासवर्ड मेल नहीं खाते")
      return
    }

    if (!agreeTerms) {
      return
    }

    await register(name, email, password, phone)
  }

  return (
    <div className="container flex items-center justify-center min-h-[80vh] px-4 py-8 md:px-6 md:py-12">
      <Card className="w-full max-w-2xl border-green-200 shadow-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <Tractor className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-green-800">{t("auth.register")}</CardTitle>
          <CardDescription className="text-green-600">
            {language === "en"
              ? "Join AgriRent to rent or list farming equipment"
              : "कृषि उपकरण किराए पर लेने या सूचीबद्ध करने के लिए AgriRent से जुड़ें"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-green-800">
                  {t("auth.name")}
                </Label>
                <Input
                  id="name"
                  placeholder={language === "en" ? "Enter your full name" : "अपना पूरा नाम दर्ज करें"}
                  className="border-green-200"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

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
                  />
                </div>
              </div>
            </div>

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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-green-800">
                  {t("auth.password")}
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="border-green-200"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordError("")
                  }}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password" className="text-green-800">
                  {t("auth.confirmpass")}
                </Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                  className={`border-green-200 ${passwordError ? "border-red-500" : ""}`}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value)
                    setPasswordError("")
                  }}
                  required
                />
                {passwordError && <p className="text-xs text-red-500 mt-1">{passwordError}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-green-800">{t("auth.accounttype")}</Label>
              <RadioGroup
                defaultValue="farmer"
                value={accountType}
                onValueChange={setAccountType}
                className="grid grid-cols-1 md:grid-cols-2 gap-2"
              >
                <div className="flex items-center space-x-2 border border-green-200 rounded-md p-3 cursor-pointer hover:bg-green-50">
                  <RadioGroupItem value="farmer" id="farmer" />
                  <Label htmlFor="farmer" className="flex items-center cursor-pointer">
                    <User className="h-4 w-4 mr-2 text-green-600" />
                    {t("auth.farmer")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-green-200 rounded-md p-3 cursor-pointer hover:bg-green-50">
                  <RadioGroupItem value="owner" id="owner" />
                  <Label htmlFor="owner" className="flex items-center cursor-pointer">
                    <Tractor className="h-4 w-4 mr-2 text-green-600" />
                    {t("auth.owner")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-green-200 rounded-md p-3 cursor-pointer hover:bg-green-50">
                  <RadioGroupItem value="agent" id="agent" />
                  <Label htmlFor="agent" className="flex items-center cursor-pointer">
                    <MapPin className="h-4 w-4 mr-2 text-green-600" />
                    {t("auth.agent")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-green-200 rounded-md p-3 cursor-pointer hover:bg-green-50">
                  <RadioGroupItem value="both" id="both" />
                  <Label htmlFor="both" className="flex items-center cursor-pointer">
                    <Users className="h-4 w-4 mr-2 text-green-600" />
                    {t("auth.both")}
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="district" className="text-green-800">
                  {t("auth.district")}
                </Label>
                <Select
                  value={district}
                  onValueChange={(value) => {
                    setDistrict(value)
                    setVillage("")
                  }}
                >
                  <SelectTrigger className="border-green-200">
                    <SelectValue placeholder={language === "en" ? "Select district" : "जिला चुनें"} />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((d) => (
                      <SelectItem key={d.id} value={d.id.toString()}>
                        {d.name[language === "en" ? "en" : "hi"]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="village" className="text-green-800">
                  {t("auth.village")}
                </Label>
                <Select value={village} onValueChange={setVillage} disabled={!district}>
                  <SelectTrigger className="border-green-200">
                    <SelectValue placeholder={language === "en" ? "Select village" : "गांव चुनें"} />
                  </SelectTrigger>
                  <SelectContent>
                    {district &&
                      villages[district as keyof typeof villages]?.map((v) => (
                        <SelectItem key={v.id} value={v.id.toString()}>
                          {v.name[language === "en" ? "en" : "hi"]}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="terms"
                checked={agreeTerms}
                onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
              />
              <Label htmlFor="terms" className="text-sm text-green-700">
                {t("auth.agree")}{" "}
                <Link href="/terms" className="text-green-600 hover:underline">
                  {t("auth.terms")}
                </Link>{" "}
                {t("auth.and")}{" "}
                <Link href="/privacy" className="text-green-600 hover:underline">
                  {t("auth.privacy")}
                </Link>
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white mt-6"
              disabled={loading || !agreeTerms}
            >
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
                  {language === "en" ? "Registering..." : "पंजीकरण हो रहा है..."}
                </span>
              ) : (
                t("nav.register")
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-green-700">
            {t("auth.hasaccount")}{" "}
            <Link href="/auth/login" className="text-green-600 hover:underline font-medium">
              {t("nav.login")}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
