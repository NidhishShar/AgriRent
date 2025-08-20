"use client"
import React from 'react';
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tractor, User } from "lucide-react"
import Link from "next/link"
import FarmerIllustration from "@/components/illustrations/farmer-illustration"
import TractorIllustration from "@/components/illustrations/tractor-illustration"

export default function RegisterPage() {
  const { t, language } = useLanguage()
  const searchParams = useSearchParams()
  const type = searchParams.get("type")
  const [defaultTab, setDefaultTab] = useState<string>(type === "owner" ? "owner" : "farmer")

  return (
    <div className="container flex items-center justify-center min-h-[80vh] px-4 py-8 md:px-6 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <div className="hidden md:block">
          {defaultTab === "farmer" ? (
            <div className="h-full w-full">
              <FarmerIllustration />
            </div>
          ) : (
            <div className="h-full w-full">
              <TractorIllustration />
            </div>
          )}
        </div>

        <Card className="w-full border-green-200 shadow-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-green-800">
              {language === "en" ? "Create an Account" : "खाता बनाएं"}
            </CardTitle>
            <CardDescription className="text-green-600">
              {language === "en"
                ? "Join KrishiRent to rent or list farming equipment"
                : "कृषि उपकरण किराए पर लेने या सूचीबद्ध करने के लिए कृषिरेंट से जुड़ें"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={defaultTab} className="w-full" onValueChange={setDefaultTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger
                  value="farmer"
                  className="data-[state=active]:bg-green-100 data-[state=active]:text-green-800"
                >
                  <User className="mr-2 h-4 w-4" />
                  {language === "en" ? "Farmer" : "किसान"}
                </TabsTrigger>
                <TabsTrigger
                  value="owner"
                  className="data-[state=active]:bg-green-100 data-[state=active]:text-green-800"
                >
                  <Tractor className="mr-2 h-4 w-4" />
                  {language === "en" ? "Equipment Owner" : "उपकरण मालिक"}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="farmer">
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name" className="text-green-800">
                        {language === "en" ? "First Name" : "पहला नाम"}
                      </Label>
                      <Input
                        id="first-name"
                        placeholder={language === "en" ? "Enter first name" : "पहला नाम दर्ज करें"}
                        className="border-green-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name" className="text-green-800">
                        {language === "en" ? "Last Name" : "उपनाम"}
                      </Label>
                      <Input
                        id="last-name"
                        placeholder={language === "en" ? "Enter last name" : "उपनाम दर्ज करें"}
                        className="border-green-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-green-800">
                      {language === "en" ? "Phone Number" : "फ़ोन नंबर"}
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder={language === "en" ? "Enter phone number" : "फ़ोन नंबर दर्ज करें"}
                      className="border-green-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="village" className="text-green-800">
                      {language === "en" ? "Village/Town" : "गांव/शहर"}
                    </Label>
                    <Input
                      id="village"
                      placeholder={language === "en" ? "Enter your village or town" : "अपना गांव या शहर दर्ज करें"}
                      className="border-green-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="district" className="text-green-800">
                      {language === "en" ? "District" : "जिला"}
                    </Label>
                    <Input
                      id="district"
                      placeholder={language === "en" ? "Enter your district" : "अपना जिला दर्ज करें"}
                      className="border-green-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-green-800">
                      {language === "en" ? "Password" : "पासवर्ड"}
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder={language === "en" ? "Create a password" : "एक पासवर्ड बनाएं"}
                      className="border-green-200"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                    {language === "en" ? "Register as Farmer" : "किसान के रूप में रजिस्टर करें"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="owner">
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="owner-first-name" className="text-green-800">
                        {language === "en" ? "First Name" : "पहला नाम"}
                      </Label>
                      <Input
                        id="owner-first-name"
                        placeholder={language === "en" ? "Enter first name" : "पहला नाम दर्ज करें"}
                        className="border-green-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="owner-last-name" className="text-green-800">
                        {language === "en" ? "Last Name" : "उपनाम"}
                      </Label>
                      <Input
                        id="owner-last-name"
                        placeholder={language === "en" ? "Enter last name" : "उपनाम दर्ज करें"}
                        className="border-green-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="owner-phone" className="text-green-800">
                      {language === "en" ? "Phone Number" : "फ़ोन नंबर"}
                    </Label>
                    <Input
                      id="owner-phone"
                      type="tel"
                      placeholder={language === "en" ? "Enter phone number" : "फ़ोन नंबर दर्ज करें"}
                      className="border-green-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="business-name" className="text-green-800">
                      {language === "en" ? "Business Name (Optional)" : "व्यापार का नाम (वैकल्पिक)"}
                    </Label>
                    <Input
                      id="business-name"
                      placeholder={language === "en" ? "Enter business name" : "व्यापार का नाम दर्ज करें"}
                      className="border-green-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="owner-village" className="text-green-800">
                      {language === "en" ? "Village/Town" : "गांव/शहर"}
                    </Label>
                    <Input
                      id="owner-village"
                      placeholder={language === "en" ? "Enter your village or town" : "अपना गांव या शहर दर्ज करें"}
                      className="border-green-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="owner-district" className="text-green-800">
                      {language === "en" ? "District" : "जिला"}
                    </Label>
                    <Input
                      id="owner-district"
                      placeholder={language === "en" ? "Enter your district" : "अपना जिला दर्ज करें"}
                      className="border-green-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="owner-password" className="text-green-800">
                      {language === "en" ? "Password" : "पासवर्ड"}
                    </Label>
                    <Input
                      id="owner-password"
                      type="password"
                      placeholder={language === "en" ? "Create a password" : "एक पासवर्ड बनाएं"}
                      className="border-green-200"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                    {language === "en" ? "Register as Equipment Owner" : "उपकरण मालिक के रूप में रजिस्टर करें"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-sm text-green-700">
              {language === "en" ? "Already have an account?" : "पहले से ही एक खाता है?"}{" "}
              <Link href="/login" className="text-green-600 hover:underline font-medium">
                {language === "en" ? "Login" : "लॉगिन करें"}
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
