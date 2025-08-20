"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, User } from "lucide-react"
import Image from "next/image"

// Mock data for villages and agents
const districts = [
  { id: 1, name: { en: "Indore", hi: "इंदौर" } },
  { id: 2, name: { en: "Bhopal", hi: "भोपाल" } },
  { id: 3, name: { en: "Jabalpur", hi: "जबलपुर" } },
  { id: 4, name: { en: "Gwalior", hi: "ग्वालियर" } },
]

const villages = [
  { id: 1, districtId: 1, name: { en: "Simrol", hi: "सिमरोल" } },
  { id: 2, districtId: 1, name: { en: "Mhow", hi: "महू" } },
  { id: 3, districtId: 2, name: { en: "Berasia", hi: "बैरसिया" } },
  { id: 4, districtId: 2, name: { en: "Misrod", hi: "मिसरोड" } },
  { id: 5, districtId: 3, name: { en: "Patan", hi: "पाटन" } },
  { id: 6, districtId: 3, name: { en: "Sihora", hi: "सिहोरा" } },
  { id: 7, districtId: 4, name: { en: "Dabra", hi: "डबरा" } },
  { id: 8, districtId: 4, name: { en: "Morar", hi: "मोरार" } },
]

const agents = [
  {
    id: 1,
    villageId: 1,
    name: { en: "Rajesh Sharma", hi: "राजेश शर्मा" },
    phone: "+91 9876543210",
    equipment: { en: "Tractors, Harvesters", hi: "ट्रैक्टर, हार्वेस्टर" },
  },
  {
    id: 2,
    villageId: 2,
    name: { en: "Anita Patel", hi: "अनीता पटेल" },
    phone: "+91 9876543211",
    equipment: { en: "Ploughs, Seeders", hi: "हल, सीडर" },
  },
  {
    id: 3,
    villageId: 3,
    name: { en: "Mohan Singh", hi: "मोहन सिंह" },
    phone: "+91 9876543212",
    equipment: { en: "Tractors, Water Pumps", hi: "ट्रैक्टर, वाटर पंप" },
  },
  {
    id: 4,
    villageId: 4,
    name: { en: "Priya Verma", hi: "प्रिया वर्मा" },
    phone: "+91 9876543213",
    equipment: { en: "Sprayers, Cultivators", hi: "स्प्रेयर, कल्टीवेटर" },
  },
  {
    id: 5,
    villageId: 5,
    name: { en: "Suresh Kumar", hi: "सुरेश कुमार" },
    phone: "+91 9876543214",
    equipment: { en: "Tractors, Threshers", hi: "ट्रैक्टर, थ्रेशर" },
  },
]

export default function MapPage() {
  const { t, language } = useLanguage()
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null)
  const [selectedVillage, setSelectedVillage] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredVillages = selectedDistrict
    ? villages.filter((village) => village.districtId === selectedDistrict)
    : villages

  const filteredAgents = selectedVillage ? agents.filter((agent) => agent.villageId === selectedVillage) : []

  const handleDistrictClick = (districtId: number) => {
    setSelectedDistrict(districtId)
    setSelectedVillage(null)
  }

  const handleVillageClick = (villageId: number) => {
    setSelectedVillage(villageId)
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-800 mb-4">{t("map.title")}</h1>
        <p className="text-green-700 max-w-3xl">{t("map.subtitle")}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left sidebar - Search and filters */}
        <div className="w-full md:w-1/4">
          <div className="bg-white rounded-xl border border-green-200 p-4 shadow-sm mb-6">
            <h2 className="font-semibold text-green-800 mb-4">{language === "en" ? "Search" : "खोज"}</h2>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-green-500" />
              <Input
                type="text"
                placeholder={t("map.search")}
                className="pl-8 border-green-200 focus:border-green-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-green-200 p-4 shadow-sm">
            <h2 className="font-semibold text-green-800 mb-4">{t("map.districts")}</h2>
            <div className="space-y-2">
              {districts.map((district) => (
                <Button
                  key={district.id}
                  variant={selectedDistrict === district.id ? "default" : "outline"}
                  className={`w-full justify-start ${
                    selectedDistrict === district.id
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "border-green-200 text-green-800 hover:bg-green-50"
                  }`}
                  onClick={() => handleDistrictClick(district.id)}
                >
                  {district.name[language === "en" ? "en" : "hi"]}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Main content - Map and villages */}
        <div className="w-full md:w-3/4">
          <div className="bg-white rounded-xl border border-green-200 p-4 shadow-sm mb-6">
            <div className="relative h-[400px] w-full rounded-lg overflow-hidden border border-green-300">
              <Image
                src="map.png"
                alt="Madhya Pradesh Map"
                fill
                className="object-cover"
              />

              {selectedDistrict && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/80 p-4 rounded-lg shadow-lg">
                    <h3 className="font-semibold text-green-800 mb-2">
                      {districts.find((d) => d.id === selectedDistrict)?.name[language === "en" ? "en" : "hi"]}
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {filteredVillages.map((village) => (
                        <Button
                          key={village.id}
                          variant="outline"
                          size="sm"
                          className={`border-green-300 ${
                            selectedVillage === village.id
                              ? "bg-green-200 text-green-800"
                              : "bg-white/50 text-green-700 hover:bg-green-100"
                          }`}
                          onClick={() => handleVillageClick(village.id)}
                        >
                          <MapPin className="mr-1 h-3 w-3" />
                          {village.name[language === "en" ? "en" : "hi"]}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Village agents section */}
            {selectedVillage && (
              <div className="mt-6">
                <h2 className="text-xl font-semibold text-green-800 mb-4">
                  {t("map.agents")}{" "}
                  {villages.find((v) => v.id === selectedVillage)?.name[language === "en" ? "en" : "hi"]}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredAgents.map((agent) => (
                    <div
                      key={agent.id}
                      className="bg-green-50 rounded-lg border border-green-200 p-4 flex items-start gap-4"
                    >
                      <div className="bg-green-200 rounded-full p-3">
                        <User className="h-6 w-6 text-green-700" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-green-800">{agent.name[language === "en" ? "en" : "hi"]}</h3>
                        <p className="text-sm text-green-700 mt-1">
                          {t("map.phone")}: {agent.phone}
                        </p>
                        <p className="text-sm text-green-700 mt-1">
                          {t("map.equipment")}: {agent.equipment[language === "en" ? "en" : "hi"]}
                        </p>
                        <Button size="sm" className="mt-2 bg-green-600 text-white hover:bg-green-700">
                          {t("map.contact")}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
