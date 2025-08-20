"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Filter, Grid3X3, List, MapPin, Calendar, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

// Mock data for equipment listings
const equipmentData = [
  {
    id: 1,
    name: { en: "John Deere Tractor", hi: "जॉन डियर ट्रैक्टर" },
    type: { en: "Tractor", hi: "ट्रैक्टर" },
    category: { en: "Tillage Equipment", hi: "जुताई उपकरण" },
    location: { en: "Indore, MP", hi: "इंदौर, एमपी" },
    price: { en: "₹1,200/day", hi: "₹1,200/दिन" },
    rating: 4.5,
    reviews: 28,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: { en: "Rajesh Sharma", hi: "राजेश शर्मा" },
  },
  {
    id: 2,
    name: { en: "Mahindra Rotavator", hi: "महिंद्रा रोटावेटर" },
    type: { en: "Rotavator", hi: "रोटावेटर" },
    category: { en: "Tillage Equipment", hi: "जुताई उपकरण" },
    location: { en: "Bhopal, MP", hi: "भोपाल, एमपी" },
    price: { en: "₹800/day", hi: "₹800/दिन" },
    rating: 4.2,
    reviews: 15,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: { en: "Anita Patel", hi: "अनीता पटेल" },
  },
  {
    id: 3,
    name: { en: "Sonalika Harvester", hi: "सोनालिका हार्वेस्टर" },
    type: { en: "Harvester", hi: "हार्वेस्टर" },
    category: { en: "Harvesting Equipment", hi: "कटाई उपकरण" },
    location: { en: "Jabalpur, MP", hi: "जबलपुर, एमपी" },
    price: { en: "₹2,500/day", hi: "₹2,500/दिन" },
    rating: 4.8,
    reviews: 32,
    image: "/placeholder.svg?height=200&width=300",
    available: false,
    owner: { en: "Mohan Singh", hi: "मोहन सिंह" },
  },
  {
    id: 4,
    name: { en: "Swaraj Seed Drill", hi: "स्वराज सीड ड्रिल" },
    type: { en: "Seeder", hi: "सीडर" },
    category: { en: "Planting Equipment", hi: "रोपण उपकरण" },
    location: { en: "Gwalior, MP", hi: "ग्वालियर, एमपी" },
    price: { en: "₹600/day", hi: "₹600/दिन" },
    rating: 4.0,
    reviews: 12,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: { en: "Priya Verma", hi: "प्रिया वर्मा" },
  },
  {
    id: 5,
    name: { en: "HMT Plough", hi: "एचएमटी हल" },
    type: { en: "Plough", hi: "हल" },
    category: { en: "Tillage Equipment", hi: "जुताई उपकरण" },
    location: { en: "Indore, MP", hi: "इंदौर, एमपी" },
    price: { en: "₹400/day", hi: "₹400/दिन" },
    rating: 4.3,
    reviews: 18,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: { en: "Suresh Kumar", hi: "सुरेश कुमार" },
  },
  {
    id: 6,
    name: { en: "Escorts Water Pump", hi: "एस्कॉर्ट्स वाटर पंप" },
    type: { en: "Water Pump", hi: "वाटर पंप" },
    category: { en: "Irrigation Equipment", hi: "सिंचाई उपकरण" },
    location: { en: "Bhopal, MP", hi: "भोपाल, एमपी" },
    price: { en: "₹350/day", hi: "₹350/दिन" },
    rating: 4.1,
    reviews: 9,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: { en: "Vijay Singh", hi: "विजय सिंह" },
  },
  {
    id: 7,
    name: { en: "Kubota Rice Transplanter", hi: "कुबोटा धान रोपाई मशीन" },
    type: { en: "Transplanter", hi: "ट्रांसप्लांटर" },
    category: { en: "Planting Equipment", hi: "रोपण उपकरण" },
    location: { en: "Indore, MP", hi: "इंदौर, एमपी" },
    price: { en: "₹1,800/day", hi: "₹1,800/दिन" },
    rating: 4.7,
    reviews: 22,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: { en: "Ramesh Verma", hi: "रमेश वर्मा" },
  },
  {
    id: 8,
    name: { en: "Fieldking Cultivator", hi: "फील्डकिंग कल्टीवेटर" },
    type: { en: "Cultivator", hi: "कल्टीवेटर" },
    category: { en: "Tillage Equipment", hi: "जुताई उपकरण" },
    location: { en: "Bhopal, MP", hi: "भोपाल, एमपी" },
    price: { en: "₹700/day", hi: "₹700/दिन" },
    rating: 4.4,
    reviews: 14,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: { en: "Geeta Devi", hi: "गीता देवी" },
  },
]

// Categories for filtering
const categories = [
  { id: "all", name: { en: "All Categories", hi: "सभी श्रेणियां" } },
  { id: "tillage", name: { en: "Tillage Equipment", hi: "जुताई उपकरण" } },
  { id: "planting", name: { en: "Planting Equipment", hi: "रोपण उपकरण" } },
  { id: "harvesting", name: { en: "Harvesting Equipment", hi: "कटाई उपकरण" } },
  { id: "irrigation", name: { en: "Irrigation Equipment", hi: "सिंचाई उपकरण" } },
  { id: "crop-protection", name: { en: "Crop Protection", hi: "फसल संरक्षण" } },
]

// Locations for filtering
const locations = [
  { id: "all", name: { en: "All Locations", hi: "सभी स्थान" } },
  { id: "indore", name: { en: "Indore", hi: "इंदौर" } },
  { id: "bhopal", name: { en: "Bhopal", hi: "भोपाल" } },
  { id: "jabalpur", name: { en: "Jabalpur", hi: "जबलपुर" } },
  { id: "gwalior", name: { en: "Gwalior", hi: "ग्वालियर" } },
]

export default function EquipmentPage() {
  const { t, language } = useLanguage()
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") || ""

  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [priceRange, setPriceRange] = useState([0, 3000])
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLocation, setSelectedLocation] = useState("all")
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false)

  // Filter equipment based on all filters
  const filteredEquipment = equipmentData.filter((item) => {
    // Search filter
    const searchLower = searchQuery.toLowerCase()
    const nameLower = item.name[language === "en" ? "en" : "hi"].toLowerCase()
    const typeLower = item.type[language === "en" ? "en" : "hi"].toLowerCase()
    const locationLower = item.location[language === "en" ? "en" : "hi"].toLowerCase()
    const searchMatch =
      nameLower.includes(searchLower) || typeLower.includes(searchLower) || locationLower.includes(searchLower)

    // Category filter
    const categoryMatch =
      selectedCategory === "all" ||
      item.category[language === "en" ? "en" : "hi"]
        .toLowerCase()
        .includes(
          categories.find((cat) => cat.id === selectedCategory)?.name[language === "en" ? "en" : "hi"].toLowerCase() ||
            "",
        )

    // Location filter
    const locationMatch =
      selectedLocation === "all" ||
      item.location[language === "en" ? "en" : "hi"]
        .toLowerCase()
        .includes(
          locations.find((loc) => loc.id === selectedLocation)?.name[language === "en" ? "en" : "hi"].toLowerCase() ||
            "",
        )

    // Price filter
    const price = Number.parseInt(item.price[language === "en" ? "en" : "hi"].replace(/[^\d]/g, ""))
    const priceMatch = price >= priceRange[0] && price <= priceRange[1]

    // Availability filter
    const availabilityMatch = !showOnlyAvailable || item.available

    return searchMatch && categoryMatch && locationMatch && priceMatch && availabilityMatch
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implement search functionality
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-800 mb-4">{t("equipment.title")}</h1>
        <p className="text-green-700 max-w-3xl">{t("equipment.subtitle")}</p>
      </div>

      {/* Search and filter bar */}
      <div className="bg-white rounded-xl border border-green-200 p-4 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-5 w-5 text-green-500" />
            <Input
              type="text"
              placeholder={t("equipment.search")}
              className="pl-9 border-green-200 focus:border-green-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-green-200 text-green-700"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="mr-2 h-4 w-4" />
              {t("equipment.filters")}
            </Button>

            <div className="flex border border-green-200 rounded-md">
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-r-none ${viewMode === "grid" ? "bg-green-100" : ""}`}
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-l-none ${viewMode === "list" ? "bg-green-100" : ""}`}
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Expandable filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-green-200 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-green-800 mb-1 block">{t("equipment.category")}</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="border-green-200">
                  <SelectValue placeholder={t("equipment.allcategories")} />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name[language === "en" ? "en" : "hi"]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-green-800 mb-1 block">{t("equipment.location")}</label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="border-green-200">
                  <SelectValue placeholder={t("equipment.alllocations")} />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location.id} value={location.id}>
                      {location.name[language === "en" ? "en" : "hi"]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-green-800 mb-1 block">{t("equipment.price")} (₹/day)</label>
              <div className="px-2">
                <Slider
                  defaultValue={[0, 3000]}
                  max={3000}
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="my-4"
                />
                <div className="flex justify-between text-sm text-green-700">
                  <span>₹{priceRange[0]}</span>
                  <span>₹{priceRange[1]}</span>
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-green-800 mb-1 block">{t("equipment.availability")}</label>
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox
                  id="available"
                  checked={showOnlyAvailable}
                  onCheckedChange={(checked) => setShowOnlyAvailable(checked as boolean)}
                />
                <label
                  htmlFor="available"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-green-700"
                >
                  {language === "en" ? "Show only available equipment" : "केवल उपलब्ध उपकरण दिखाएं"}
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Equipment listings */}
      <div className="mb-8">
        {filteredEquipment.length === 0 ? (
          <div className="text-center py-12 bg-green-50 rounded-xl border border-green-200">
            <p className="text-green-800 font-medium">
              {language === "en"
                ? "No equipment found matching your search."
                : "आपकी खोज से मेल खाने वाला कोई उपकरण नहीं मिला।"}
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEquipment.map((item) => (
              <Card key={item.id} className="overflow-hidden border-green-200 hover:shadow-md transition-shadow">
                <div className="relative h-48 w-full">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name[language === "en" ? "en" : "hi"]}
                    fill
                    className="object-cover"
                  />
                  {!item.available && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-white font-medium px-3 py-1 bg-red-500 rounded-full text-sm">
                        {t("equipment.notavailable")}
                      </span>
                    </div>
                  )}
                </div>
                <CardHeader className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-green-800 text-lg">
                        {item.name[language === "en" ? "en" : "hi"]}
                      </CardTitle>
                      <CardDescription className="text-green-600">
                        {item.type[language === "en" ? "en" : "hi"]}
                      </CardDescription>
                    </div>
                    <div className="bg-green-100 text-green-800 px-2 py-1 rounded-md text-sm font-medium">
                      {item.price[language === "en" ? "en" : "hi"]}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="flex items-center text-sm text-green-700 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {item.location[language === "en" ? "en" : "hi"]}
                  </div>
                  <div className="flex items-center text-sm text-green-700">
                    <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
                    <span>{item.rating}</span>
                    <span className="mx-1">•</span>
                    <span>
                      {item.reviews} {t("equipment.reviews")}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between">
                  <span className="text-sm text-green-700">
                    {t("equipment.owner")}: {item.owner[language === "en" ? "en" : "hi"]}
                  </span>
                  <Link href={`/equipment/${item.id}`}>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700" disabled={!item.available}>
                      {t("equipment.viewdetails")}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEquipment.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row bg-white rounded-xl border border-green-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative h-48 md:h-auto md:w-1/4">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name[language === "en" ? "en" : "hi"]}
                    fill
                    className="object-cover"
                  />
                  {!item.available && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-white font-medium px-3 py-1 bg-red-500 rounded-full text-sm">
                        {t("equipment.notavailable")}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 md:w-3/4 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-semibold text-green-800">
                        {item.name[language === "en" ? "en" : "hi"]}
                      </h3>
                      <p className="text-green-600">{item.type[language === "en" ? "en" : "hi"]}</p>
                    </div>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-md text-sm font-medium">
                      {item.price[language === "en" ? "en" : "hi"]}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center text-sm text-green-700">
                      <MapPin className="h-4 w-4 mr-1" />
                      {item.location[language === "en" ? "en" : "hi"]}
                    </div>
                    <div className="flex items-center text-sm text-green-700">
                      <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
                      <span>{item.rating}</span>
                      <span className="mx-1">•</span>
                      <span>
                        {item.reviews} {t("equipment.reviews")}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-green-700">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{item.available ? t("equipment.available") : t("equipment.notavailable")}</span>
                    </div>
                  </div>

                  <div className="mt-auto flex justify-between items-center">
                    <span className="text-sm text-green-700">
                      {t("equipment.owner")}: {item.owner[language === "en" ? "en" : "hi"]}
                    </span>
                    <Link href={`/equipment/${item.id}`}>
                      <Button className="bg-green-600 text-white hover:bg-green-700" disabled={!item.available}>
                        {t("equipment.viewdetails")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8">
        <nav className="flex items-center space-x-2">
          <Button variant="outline" className="border-green-200 text-green-700" disabled>
            Previous
          </Button>
          <Button variant="outline" className="border-green-200 bg-green-100 text-green-800">
            1
          </Button>
          <Button variant="outline" className="border-green-200 text-green-700">
            2
          </Button>
          <Button variant="outline" className="border-green-200 text-green-700">
            3
          </Button>
          <Button variant="outline" className="border-green-200 text-green-700">
            Next
          </Button>
        </nav>
      </div>
    </div>
  )
}
