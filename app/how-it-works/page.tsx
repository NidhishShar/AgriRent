"use client"
import React from 'react';
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Calendar, Tractor, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HowItWorksPage() {
  const { t, language } = useLanguage()

  const steps = [
    {
      icon: <Search className="h-12 w-12 text-green-600" />,
      title: { en: "Find Equipment", hi: "उपकरण खोजें" },
      description: {
        en: "Browse through our extensive catalog of agricultural equipment available for rent in your area. Use filters to narrow down your search based on type, location, and availability.",
        hi: "अपने क्षेत्र में किराए के लिए उपलब्ध कृषि उपकरणों के हमारे विस्तृत कैटलॉग को ब्राउज़ करें। प्रकार, स्थान और उपलब्धता के आधार पर अपनी खोज को संकुचित करने के लिए फ़िल्टर का उपयोग करें।",
      },
    },
    {
      icon: <Calendar className="h-12 w-12 text-green-600" />,
      title: { en: "Book & Pay", hi: "बुक करें और भुगतान करें" },
      description: {
        en: "Select your rental dates and submit a booking request. Once approved by the owner, make a secure payment through our platform to confirm your reservation.",
        hi: "अपनी किराये की तारीखें चुनें और बुकिंग अनुरोध जमा करें। मालिक द्वारा अनुमोदित होने के बाद, अपने आरक्षण की पुष्टि करने के लिए हमारे प्लेटफॉर्म के माध्यम से सुरक्षित भुगतान करें।",
      },
    },
    {
      icon: <Tractor className="h-12 w-12 text-green-600" />,
      title: { en: "Use & Return", hi: "उपयोग करें और वापस करें" },
      description: {
        en: "Pick up the equipment from the owner or arrange for delivery. Use it for your farming needs and return it in good condition at the end of your rental period.",
        hi: "मालिक से उपकरण लें या डिलीवरी की व्यवस्था करें। इसे अपनी खेती की जरूरतों के लिए उपयोग करें और अपनी किराये की अवधि के अंत में इसे अच्छी स्थिति में वापस करें।",
      },
    },
  ]

  const benefits = [
    {
      title: { en: "Cost Savings", hi: "लागत बचत" },
      description: {
        en: "Rent equipment only when you need it instead of making expensive purchases.",
        hi: "महंगी खरीदारी करने के बजाय केवल जब आपको आवश्यकता हो तभी उपकरण किराए पर लें।",
      },
    },
    {
      title: { en: "Wide Selection", hi: "विस्तृत चयन" },
      description: {
        en: "Access to a variety of modern farming equipment that might be otherwise unaffordable.",
        hi: "आधुनिक कृषि उपकरणों की विविधता तक पहुंच जो अन्यथा अवहनीय हो सकती है।",
      },
    },
    {
      title: { en: "Local Support", hi: "स्थानीय समर्थन" },
      description: {
        en: "Village agents to help you find the right equipment and assist with any issues.",
        hi: "आपको सही उपकरण खोजने और किसी भी समस्या में सहायता करने के लिए गांव के एजेंट।",
      },
    },
    {
      title: { en: "Flexible Durations", hi: "लचीली अवधि" },
      description: {
        en: "Rent by hour, day, or week according to your specific farming needs.",
        hi: "अपनी विशिष्ट खेती की जरूरतों के अनुसार घंटे, दिन या सप्ताह के हिसाब से किराए पर लें।",
      },
    },
  ]

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-green-800 mb-4">{t("section.how")}</h1>
        <p className="text-green-700 max-w-2xl mx-auto">
          {language === "en"
            ? "AgriRent makes it easy to rent agricultural equipment when you need it. Here's how our platform works."
            : "AgriRent कृषि उपकरणों को जब आपको जरूरत हो तब किराए पर लेना आसान बनाता है। यहां बताया गया है कि हमारा प्लेटफॉर्म कैसे काम करता है।"}
        </p>
      </div>

      {/* How It Works Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="bg-green-100 p-6 rounded-full mb-4">{step.icon}</div>
            <h2 className="text-xl font-semibold text-green-800 mb-2">{step.title[language]}</h2>
            <p className="text-green-700">{step.description[language]}</p>
            <div className="mt-4 text-green-600 font-semibold">
              {language === "en" ? `Step ${index + 1}` : `चरण ${index + 1}`}
            </div>
          </div>
        ))}
      </div>

      {/* Process Visualization */}
      <div className="bg-green-50 rounded-xl p-6 mb-16">
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
          {language === "en" ? "The Rental Process" : "किराये की प्रक्रिया"}
        </h2>
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-green-300 -translate-y-1/2 z-0"></div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {["Register", "Search", "Book", "Use", "Return"].map((step, i) => (
              <div key={i} className="bg-white rounded-lg p-4 text-center relative z-10">
                <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-green-800">
                  {language === "en"
                    ? step
                    : ["पंजीकरण करें", "खोज", "बुक करें", "उपयोग करें", "वापस करें"][i]}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">
          {language === "en" ? "Benefits of Renting" : "किराए पर लेने के लाभ"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-green-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800 mb-1">
                      {benefit.title[language]}
                    </h3>
                    <p className="text-green-700">{benefit.description[language]}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Equipment Owners Section */}
      <div className="bg-green-600 rounded-xl p-8 mb-16 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4">
              {language === "en" ? "For Equipment Owners" : "उपकरण मालिकों के लिए"}
            </h2>
            <p className="mb-4">
              {language === "en"
                ? "Do you have agricultural equipment that sits idle during off-seasons? List it on AgriRent and earn extra income while helping farmers in your community."
                : "क्या आपके पास कृषि उपकरण हैं जो ऑफ-सीजन के दौरान बेकार पड़े रहते हैं? इसे AgriRent पर सूचीबद्ध करें और अपने समुदाय के किसानों की मदद करते हुए अतिरिक्त आय अर्जित करें।"}
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>{language === "en" ? "Generate income from your idle equipment" : "अपने निष्क्रिय उपकरणों से आय उत्पन्न करें"}</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>{language === "en" ? "Set your own availability and pricing" : "अपनी उपलब्धता और मूल्य निर्धारित करें"}</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>{language === "en" ? "Secure payment processing through our platform" : "हमारे प्लेटफॉर्म के माध्यम से सुरक्षित भुगतान प्रसंस्करण"}</span>
              </li>
            </ul>
            <Link href="/auth/register">
              <Button className="bg-white text-green-700 hover:bg-green-100">
                {language === "en" ? "List Your Equipment" : "अपना उपकरण सूचीबद्ध करें"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden">
            <Image
              src="equipmentowner.png"
              alt="Equipment Owner"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Village Agent Section */}
      <div className="bg-green-50 rounded-xl p-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 relative h-[500px] rounded-lg overflow-hidden">
            <Image
              src="service agent.png"
              alt="Village Agent"
              fill
              className="object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-2xl font-bold text-green-800 mb-4">
              {language === "en" ? "For Village Agents" : "गांव एजेंटों के लिए"}
            </h2>
            <p className="text-green-700 mb-4">
              {language === "en"
                ? "Become a Village Agent and help connect farmers with equipment owners in your area. Earn commission while supporting agricultural development in your community."
                : "एक गांव एजेंट बनें और अपने क्षेत्र में किसानों को उपकरण मालिकों से जोड़ने में मदद करें। अपने समुदाय में कृषि विकास का समर्थन करते हुए कमीशन अर्जित करें।"}
            </p>
            <ul className="space-y-2 mb-6 text-green-700">
              <li className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-600 flex-shrink-0" />
                <span>{language === "en" ? "Facilitate equipment rentals in your village" : "अपने गांव में उपकरण किराए की सुविधा प्रदान करें"}</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-600 flex-shrink-0" />
                <span>{language === "en" ? "Earn commission on successful bookings" : "सफल बुकिंग पर कमीशन अर्जित करें"}</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-600 flex-shrink-0" />
                <span>{language === "en" ? "Support farmers with limited digital access" : "सीमित डिजिटल पहुंच वाले किसानों का समर्थन करें"}</span>
              </li>
            </ul>
            <Link href="/auth/register">
              <Button className="bg-green-600 text-white hover:bg-green-700">
                {language === "en" ? "Become an Agent" : "एजेंट बनें"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="text-center mb-16">
        <h2 className="text-2xl font-bold text-green-800 mb-4">{language === "en" ? "Have Questions?" : "सवाल हैं?"}</h2>
        <p className="text-green-700 mb-6">
          {language === "en"
            ? "Visit our Support Center for answers to frequently asked questions and more information."
            : "अक्सर पूछे जाने वाले प्रश्नों के उत्तर और अधिक जानकारी के लिए हमारे सहायता केंद्र पर जाएं।"}
        </p>
        <Link href="/support">
          <Button className="bg-green-600 text-white hover:bg-green-700">
            {language === "en" ? "Visit Support Center" : "सहायता केंद्र पर जाएं"}
          </Button>
        </Link>
      </div>
    </div>
  )
}
