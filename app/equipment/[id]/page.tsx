"use client"

import { SelectItem } from "@/components/ui/select"

import { SelectContent } from "@/components/ui/select"

import { SelectValue } from "@/components/ui/select"

import { SelectTrigger } from "@/components/ui/select"

import { Select } from "@/components/ui/select"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, CalendarIcon, Star, Phone, Mail, ChevronLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { format } from "date-fns"

// Mock data for a single equipment
const equipmentData = {
  id: 1,
  name: { en: "John Deere Tractor", hi: "जॉन डियर ट्रैक्टर" },
  type: { en: "Tractor", hi: "ट्रैक्टर" },
  model: { en: "5310 MFWD", hi: "5310 एमएफडब्ल्यूडी" },
  description: {
    en: "A powerful 55 HP tractor perfect for ploughing, tilling, and transportation. Well-maintained and fuel efficient.",
    hi: "जुताई, जुताई और परिवहन के लिए एकदम सही एक शक्तिशाली 55 एचपी ट्रैक्टर। अच्छी तरह से बनाए रखा और ईंधन कुशल।",
  },
  location: { en: "Indore, MP", hi: "इंदौर, एमपी" },
  price: { en: "₹1,200/day", hi: "₹1,200/दिन" },
  hourlyPrice: { en: "₹200/hour", hi: "₹200/घंटा" },
  weeklyPrice: { en: "₹6,000/week", hi: "₹6,000/सप्ताह" },
  rating: 4.5,
  reviews: 28,
  images: [
    "/placeholder.svg?height=300&width=500",
    "/placeholder.svg?height=300&width=500",
    "/placeholder.svg?height=300&width=500",
  ],
  features: {
    en: ["55 HP Engine", "4-Wheel Drive", "Power Steering", "Hydraulic System", "Diesel Engine"],
    hi: ["55 एचपी इंजन", "4-व्हील ड्राइव", "पावर स्टीयरिंग", "हाइड्रोलिक सिस्टम", "डीजल इंजन"],
  },
  owner: {
    name: { en: "Rajesh Sharma", hi: "राजेश शर्मा" },
    phone: "+91 9876543210",
    rating: 4.8,
    reviews: 42,
    image: "/placeholder.svg?height=100&width=100",
  },
  availability: {
    available: true,
    nextAvailable: "2023-06-15",
  },
}

export default function EquipmentDetailPage({ params }: { params: { id: string } }) {
  const { t, language } = useLanguage()
  const [selectedImage, setSelectedImage] = useState(0)
  const [date, setDate] = useState<Date | undefined>(new Date())

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <Link href="/equipment" className="inline-flex items-center text-green-700 hover:text-green-600 mb-6">
        <ChevronLeft className="h-4 w-4 mr-1" />
        {language === "en" ? "Back to Equipment" : "उपकरण पर वापस जाएं"}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Images and details */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-green-200 overflow-hidden shadow-sm mb-6">
            <div className="relative h-[300px] md:h-[400px] w-full">
              <Image
                src={equipmentData.images[selectedImage] || "/placeholder.svg"}
                alt={equipmentData.name[language === "en" ? "en" : "hi"]}
                fill
                className="object-contain"
              />
            </div>

            <div className="p-4 flex gap-2 overflow-x-auto">
              {equipmentData.images.map((image, index) => (
                <button
                  key={index}
                  className={`relative h-16 w-24 rounded-md overflow-hidden border-2 ${
                    selectedImage === index ? "border-green-600" : "border-transparent"
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${equipmentData.name[language === "en" ? "en" : "hi"]} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-green-200 shadow-sm mb-6">
            <Tabs defaultValue="details">
              <TabsList className="w-full bg-green-50 border-b border-green-200 rounded-t-xl">
                <TabsTrigger value="details" className="flex-1 data-[state=active]:bg-white rounded-tl-xl">
                  {language === "en" ? "Details" : "विवरण"}
                </TabsTrigger>
                <TabsTrigger value="features" className="flex-1 data-[state=active]:bg-white">
                  {language === "en" ? "Features" : "विशेषताएं"}
                </TabsTrigger>
                <TabsTrigger value="reviews" className="flex-1 data-[state=active]:bg-white rounded-tr-xl">
                  {language === "en" ? "Reviews" : "समीक्षाएँ"}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="p-6">
                <h1 className="text-2xl font-bold text-green-800 mb-2">
                  {equipmentData.name[language === "en" ? "en" : "hi"]}
                </h1>
                <div className="flex items-center text-green-700 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  {equipmentData.location[language === "en" ? "en" : "hi"]}
                  <span className="mx-2">•</span>
                  <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
                  <span>{equipmentData.rating}</span>
                  <span className="mx-1">•</span>
                  <span>
                    {equipmentData.reviews} {language === "en" ? "reviews" : "समीक्षाएँ"}
                  </span>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-green-800 mb-2">
                    {language === "en" ? "Description" : "विवरण"}
                  </h2>
                  <p className="text-green-700">{equipmentData.description[language === "en" ? "en" : "hi"]}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-green-800 mb-2">
                    {language === "en" ? "Specifications" : "विनिर्देश"}
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-green-600">{language === "en" ? "Type" : "प्रकार"}</span>
                      <span className="text-green-800">{equipmentData.type[language === "en" ? "en" : "hi"]}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm text-green-600">{language === "en" ? "Model" : "मॉडल"}</span>
                      <span className="text-green-800">{equipmentData.model[language === "en" ? "en" : "hi"]}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-green-800 mb-2">
                    {language === "en" ? "Pricing" : "मूल्य निर्धारण"}
                  </h2>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-green-50 p-3 rounded-lg text-center">
                      <span className="block text-sm text-green-600">{language === "en" ? "Hourly" : "प्रति घंटा"}</span>
                      <span className="block font-semibold text-green-800">
                        {equipmentData.hourlyPrice[language === "en" ? "en" : "hi"]}
                      </span>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg text-center">
                      <span className="block text-sm text-green-600">{language === "en" ? "Daily" : "दैनिक"}</span>
                      <span className="block font-semibold text-green-800">
                        {equipmentData.price[language === "en" ? "en" : "hi"]}
                      </span>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg text-center">
                      <span className="block text-sm text-green-600">{language === "en" ? "Weekly" : "साप्ताहिक"}</span>
                      <span className="block font-semibold text-green-800">
                        {equipmentData.weeklyPrice[language === "en" ? "en" : "hi"]}
                      </span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="features" className="p-6">
                <h2 className="text-lg font-semibold text-green-800 mb-4">
                  {language === "en" ? "Equipment Features" : "उपकरण विशेषताएं"}
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {equipmentData.features[language === "en" ? "en" : "hi"].map((feature, index) => (
                    <li key={index} className="flex items-center text-green-700">
                      <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </TabsContent>

              <TabsContent value="reviews" className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-800">{equipmentData.rating}</div>
                    <div className="text-sm text-green-600">
                      {equipmentData.reviews} {language === "en" ? "reviews" : "समीक्षाएँ"}
                    </div>
                  </div>
                </div>

                {/* Sample reviews would go here */}
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      </div>
                      <span className="ml-2 text-sm font-medium text-green-800">
                        {language === "en" ? "Mohan Singh" : "मोहन सिंह"}
                      </span>
                      <span className="ml-auto text-xs text-green-600">
                        {language === "en" ? "2 weeks ago" : "2 सप्ताह पहले"}
                      </span>
                    </div>
                    <p className="text-green-700">
                      {language === "en"
                        ? "Great tractor! Very powerful and fuel efficient. The owner was very helpful and explained how to use it properly."
                        : "बढ़िया ट्रैक्टर! बहुत शक्तिशाली और ईंधन कुशल। मालिक बहुत मददगार था और उसने समझाया कि इसका उपयोग ठीक से कैसे करें।"}
                    </p>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <Star className="h-4 w-4 text-gray-300" />
                      </div>
                      <span className="ml-2 text-sm font-medium text-green-800">
                        {language === "en" ? "Priya Verma" : "प्रिया वर्मा"}
                      </span>
                      <span className="ml-auto text-xs text-green-600">
                        {language === "en" ? "1 month ago" : "1 महीने पहले"}
                      </span>
                    </div>
                    <p className="text-green-700">
                      {language === "en"
                        ? "The tractor worked well for my needs. Delivery was on time and the pickup was smooth."
                        : "ट्रैक्टर मेरी जरूरतों के लिए अच्छी तरह से काम किया। डिलीवरी समय पर थी और पिकअप आसान था।"}
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Right column - Booking and owner info */}
        <div className="lg:col-span-1">
          <Card className="border-green-200 shadow-sm mb-6">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl text-green-800">
                {language === "en" ? "Book This Equipment" : "इस उपकरण को बुक करें"}
              </CardTitle>
              <CardDescription className="text-green-600">
                {language === "en" ? "Select dates and duration" : "तिथियां और अवधि चुनें"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-green-800 mb-1 block">
                    {language === "en" ? "Start Date" : "प्रारंभ तिथि"}
                  </label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal border-green-200">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>{language === "en" ? "Pick a date" : "एक तारीख चुनें"}</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <label className="text-sm font-medium text-green-800 mb-1 block">
                    {language === "en" ? "Duration" : "अवधि"}
                  </label>
                  <Select>
                    <SelectTrigger className="border-green-200">
                      <SelectValue placeholder={language === "en" ? "Select duration" : "अवधि चुनें"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hours">{language === "en" ? "Hours" : "घंटे"}</SelectItem>
                      <SelectItem value="day">{language === "en" ? "1 Day" : "1 दिन"}</SelectItem>
                      <SelectItem value="days3">{language === "en" ? "3 Days" : "3 दिन"}</SelectItem>
                      <SelectItem value="week">{language === "en" ? "1 Week" : "1 सप्ताह"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4 border-t border-green-200">
                  <div className="flex justify-between mb-2">
                    <span className="text-green-700">{language === "en" ? "Equipment Rental" : "उपकरण किराया"}</span>
                    <span className="text-green-800 font-medium">₹1,200</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-green-700">{language === "en" ? "Service Fee" : "सेवा शुल्क"}</span>
                    <span className="text-green-800 font-medium">₹100</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-2 border-t border-green-200">
                    <span className="text-green-800">{language === "en" ? "Total" : "कुल"}</span>
                    <span className="text-green-800">₹1,300</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                {language === "en" ? "Book Now" : "अभी बुक करें"}
              </Button>
            </CardFooter>
          </Card>

          <Card className="border-green-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl text-green-800">
                {language === "en" ? "Equipment Owner" : "उपकरण मालिक"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center mb-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-green-200 mr-3">
                  <Image
                    src={equipmentData.owner.image || "/placeholder.svg"}
                    alt={equipmentData.owner.name[language === "en" ? "en" : "hi"]}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-green-800">
                    {equipmentData.owner.name[language === "en" ? "en" : "hi"]}
                  </h4>
                  <div className="flex items-center text-sm text-green-600">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 mr-1" />
                    <span>{equipmentData.owner.rating}</span>
                    <span className="mx-1">•</span>
                    <span>
                      {equipmentData.owner.reviews} {language === "en" ? "reviews" : "समीक्षाएँ"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Button variant="outline" className="w-full border-green-200 text-green-700">
                  <Phone className="mr-2 h-4 w-4" />
                  {language === "en" ? "Call Owner" : "मालिक को कॉल करें"}
                </Button>
                <Button variant="outline" className="w-full border-green-200 text-green-700">
                  <Mail className="mr-2 h-4 w-4" />
                  {language === "en" ? "Message Owner" : "मालिक को संदेश भेजें"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
