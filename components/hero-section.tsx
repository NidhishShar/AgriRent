"use client"

import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import AgriculturalHeroIllustration from "@/components/illustrations/agricultural-hero"

export default function HeroSection() {
  const { t, language } = useLanguage()

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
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

      {/* Decorative elements */}
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-green-200 opacity-30"></div>
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-green-200 opacity-30"></div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          <div className="flex flex-col justify-center space-y-6">
            <div className="inline-block rounded-lg bg-green-600 px-3 py-1 text-sm font-medium text-white">
              {language === "en" ? "Madhya Pradesh's First" : "मध्य प्रदेश का पहला"}
            </div>
            <h1 className="font-baloo-bhai text-4xl font-bold tracking-tight text-green-800 md:text-5xl lg:text-6xl">
              {t("hero.title")}
            </h1>
            <p className="max-w-[600px] text-lg text-green-700 md:text-xl">{t("hero.subtitle")}</p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/register?type=farmer">
                <Button className="bg-green-600 text-white hover:bg-green-700 h-12 px-8 rounded-full shadow-lg hover:shadow-xl transition-all">
                  {t("cta.farmer")}
                </Button>
              </Link>
              <Link href="/register?type=owner">
                <Button
                  variant="outline"
                  className="border-green-600 text-green-700 hover:bg-green-100 h-12 px-8 rounded-full shadow-sm hover:shadow-md transition-all"
                >
                  {t("cta.owner")}
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative h-[300px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-xl">
            <AgriculturalHeroIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}
