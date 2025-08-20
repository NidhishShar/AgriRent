"use client"

import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Tractor, Calendar, Search, Star } from "lucide-react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const { t, language } = useLanguage()

  // Featured equipment data
  const featuredEquipment = [
    {
      id: 7,
      name: { en: "Kubota Rice Transplanter", hi: "कुबोटा धान रोपाई मशीन" },
      type: { en: "Transplanter", hi: "ट्रांसप्लांटर" },
      location: { en: "Indore, MP", hi: "इंदौर, एमपी" },
      price: { en: "₹1,800/day", hi: "₹1,800/दिन" },
      rating: 4.7,
      reviews: 22,
      image: "Transplanter.png?height=200&width=300",
      available: true,
      owner: { en: "Ramesh Verma", hi: "रमेश वर्मा" },
    },
    {
      id: 8,
      name: { en: "Fieldking Cultivator", hi: "फील्डकिंग कल्टीवेटर" },
      type: { en: "Cultivator", hi: "कल्टीवेटर" },
      location: { en: "Bhopal, MP", hi: "भोपाल, एमपी" },
      price: { en: "₹700/day", hi: "₹700/दिन" },
      rating: 4.4,
      reviews: 14,
      image: "cul.jpeg?height=200&width=300",
      available: true,
      owner: { en: "Geeta Devi", hi: "गीता देवी" },
    },
    {
      id: 9,
      name: { en: "John Deere Combine", hi: "जॉन डियर कंबाइन" },
      type: { en: "Combine Harvester", hi: "कंबाइन हार्वेस्टर" },
      location: { en: "Jabalpur, MP", hi: "जबलपुर, एमपी" },
      price: { en: "₹3,000/day", hi: "₹3,000/दिन" },
      rating: 4.9,
      reviews: 45,
      image: "/har.jpeg?height=200&width=300",
      available: false,
      owner: { en: "Suresh Patel", hi: "सुरेश पटेल" },
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-green-50 py-16 md:py-24">
        {/* Background video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
            poster="/placeholder.svg?height=1080&width=1920"
          >
            <source src="/placeholder.mp4" type="video/mp4" />
          </video>
          {/* Overlay to make video less prominent */}
          <div className="absolute inset-0 bg-green-50/80 backdrop-blur-sm"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 md:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="inline-block rounded-lg bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
                {language === "en" ? "Madhya Pradesh's First" : "मध्य प्रदेश का पहला"}
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-green-900 md:text-5xl lg:text-6xl">
                {t("hero.title")}
              </h1>
              <p className="max-w-[600px] text-lg text-green-700 md:text-xl">{t("hero.subtitle")}</p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/equipment">
                  <Button className="bg-green-600 text-white hover:bg-green-700 h-12 px-6 rounded-md">
                    {t("cta.browse")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-700 hover:bg-green-100 h-12 px-6 rounded-md"
                  >
                    {t("cta.list")}
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-[300px] md:h-[400px] w-full rounded-xl overflow-hidden">
              <Image
                src="main1.png"
                alt="Agricultural equipment"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-green-900 md:text-4xl">{t("section.how")}</h2>
            <div className="h-1 w-20 bg-green-500 rounded-full mt-4 mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-green-50 rounded-xl border border-green-100 shadow-sm">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <Search className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">{t("how.step1.title")}</h3>
              <p className="text-green-700">{t("how.step1.desc")}</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-green-50 rounded-xl border border-green-100 shadow-sm">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">{t("how.step2.title")}</h3>
              <p className="text-green-700">{t("how.step2.desc")}</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-green-50 rounded-xl border border-green-100 shadow-sm">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <Tractor className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">{t("how.step3.title")}</h3>
              <p className="text-green-700">{t("how.step3.desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Equipment Section */}
      <section className="py-12 md:py-16 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-green-900 md:text-4xl">{t("section.featured")}</h2>
            <div className="h-1 w-20 bg-green-500 rounded-full mt-4 mb-6"></div>
            <p className="max-w-2xl text-green-700">{t("featured.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEquipment.map((item) => (
              <Card key={item.id} className="overflow-hidden border-green-200 hover:shadow-md transition-shadow">
                <div className="relative h-48 w-full">
                  <Image
                    src={item.image || "Transplanter.png"}
                    alt={item.name[language === "en" ? "en" : "hi"]}
                    fill
                    className="object-cover"
                  />
                  {!item.available && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-white font-medium px-3 py-1 bg-red-500 rounded-full text-sm">
                        {language === "en" ? "Not Available" : "उपलब्ध नहीं है"}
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
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 mr-1"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {item.location[language === "en" ? "en" : "hi"]}
                  </div>
                  <div className="flex items-center text-sm text-green-700">
                    <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
                    <span>{item.rating}</span>
                    <span className="mx-1">•</span>
                    <span>
                      {item.reviews} {language === "en" ? "reviews" : "समीक्षाएँ"}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between">
                  <span className="text-sm text-green-700">
                    {language === "en" ? "Owner: " : "मालिक: "}
                    {item.owner[language === "en" ? "en" : "hi"]}
                  </span>
                  <Link href={`/equipment/${item.id}`}>
                    <Button size="sm" className="bg-green-600 text-white hover:bg-green-700" disabled={!item.available}>
                      {language === "en" ? "View Details" : "विवरण देखें"}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/equipment">
              <Button className="bg-green-600 text-white hover:bg-green-700">
                {language === "en" ? "View All Equipment" : "सभी उपकरण देखें"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Map Preview Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-green-900 md:text-4xl">{t("map.title")}</h2>
            <div className="h-1 w-20 bg-green-500 rounded-full mt-4 mb-6"></div>
            <p className="max-w-2xl text-green-700">{t("map.subtitle")}</p>
          </div>

          <div className="relative h-[400px] w-full rounded-xl overflow-hidden border-2 border-green-200 shadow-lg">
            <Image
              src="map.png"
              alt="Madhya Pradesh Map"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-4 right-4">
              <Link href="/map">
                <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full">
                  {language === "en" ? "Explore Map" : "मानचित्र का अन्वेषण करें"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-green-900 md:text-4xl">
              {t("section.testimonials")}
            </h2>
            <div className="h-1 w-20 bg-green-500 rounded-full mt-4 mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col p-6 bg-white rounded-xl border border-green-100 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-green-200">
                    <Image
                      src={`/placeholder.svg?height=100&width=100&text=User${i}`}
                      alt="User"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-green-800">{language === "en" ? `Farmer ${i}` : `किसान ${i}`}</h4>
                    <p className="text-sm text-green-600">{language === "en" ? `Location ${i}` : `स्थान ${i}`}</p>
                  </div>
                </div>
                <p className="text-green-700 mb-4 flex-1">
                  {language === "en"
                    ? "AgriRent has transformed how I manage my farm. I can now access equipment only when I need it, saving me thousands in upfront costs."
                    : "AgriRent ने मेरे खेत के प्रबंधन के तरीके को बदल दिया है। अब मैं केवल जब मुझे जरूरत होती है तभी उपकरण तक पहुंच सकता हूं, जिससे मुझे अग्रिम लागत में हजारों की बचत होती है।"}
                </p>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-green-600">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{t("cta.ready")}</h2>
            <p className="mt-4 max-w-2xl text-green-50">{t("cta.join")}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/auth/register">
                <Button className="bg-white text-green-700 hover:bg-green-50">{t("cta.signup")}</Button>
              </Link>
              <Link href="/support">
                <Button variant="outline" className="border-white text-white hover:bg-green-700">
                  {t("cta.contact")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
