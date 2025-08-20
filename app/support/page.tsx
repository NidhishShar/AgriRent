"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle, Mail, Phone, MessageSquare } from "lucide-react"

export default function SupportPage() {
  const { t, language } = useLanguage()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setName("")
      setEmail("")
      setSubject("")
      setMessage("")
      alert(language === "en" ? "Message sent successfully!" : "संदेश सफलतापूर्वक भेजा गया!")
    }, 1500)
  }

  // FAQ data
  const faqItems = [
    {
      question: {
        en: "How do I rent equipment on AgriRent?",
        hi: "AgriRent पर उपकरण कैसे किराए पर लें?",
      },
      answer: {
        en: "To rent equipment, first create an account, then browse available equipment, select the dates you need, and make a booking request. Once the owner approves, you can make payment and arrange pickup.",
        hi: "उपकरण किराए पर लेने के लिए, पहले एक खाता बनाएं, फिर उपलब्ध उपकरण ब्राउज़ करें, आपको आवश्यक तिथियां चुनें, और बुकिंग अनुरोध करें। एक बार मालिक स्वीकृत करता है, तो आप भुगतान कर सकते हैं और पिकअप की व्यवस्था कर सकते हैं।",
      },
    },
    {
      question: {
        en: "How do I list my equipment for rent?",
        hi: "मैं अपना उपकरण किराए के लिए कैसे सूचीबद्ध करूं?",
      },
      answer: {
        en: "Register as an Equipment Owner, go to your dashboard, click on 'Add Equipment', fill in the details including photos, availability, and pricing, then submit for approval.",
        hi: "उपकरण मालिक के रूप में पंजीकरण करें, अपने डैशबोर्ड पर जाएं, 'उपकरण जोड़ें' पर क्लिक करें, फोटो, उपलब्धता और मूल्य निर्धारण सहित विवरण भरें, फिर अनुमोदन के लिए जमा करें।",
      },
    },
    {
      question: {
        en: "What happens if equipment is damaged during rental?",
        hi: "अगर किराए के दौरान उपकरण क्षतिग्रस्त हो जाता है तो क्या होता है?",
      },
      answer: {
        en: "We have a damage protection policy. Renters are responsible for any damage beyond normal wear and tear. We recommend inspecting equipment thoroughly before and after rental and documenting with photos.",
        hi: "हमारे पास एक क्षति सुरक्षा नीति है। किरायेदार सामान्य टूट-फूट से परे किसी भी नुकसान के लिए जिम्मेदार हैं। हम किराए से पहले और बाद में उपकरण की अच्छी तरह से जांच करने और फोटो के साथ दस्तावेज़ीकरण करने की सलाह देते हैं।",
      },
    },
    {
      question: {
        en: "How do payments work?",
        hi: "भुगतान कैसे काम करता है?",
      },
      answer: {
        en: "Payments are processed securely through our platform. We accept various payment methods including credit/debit cards and UPI. The owner receives payment after the rental period begins, minus our service fee.",
        hi: "भुगतान हमारे प्लेटफॉर्म के माध्यम से सुरक्षित रूप से संसाधित किए जाते हैं। हम क्रेडिट/डेबिट कार्ड और UPI सहित विभिन्न भुगतान विधियों को स्वीकार करते हैं। मालिक को किराये की अवधि शुरू होने के बाद हमारी सेवा शुल्क घटाकर भुगतान प्राप्त होता है।",
      },
    },
    {
      question: {
        en: "What is the role of a Village Agent?",
        hi: "गांव एजेंट की भूमिका क्या है?",
      },
      answer: {
        en: "Village Agents help connect farmers with equipment owners in their local area. They assist with bookings, equipment inspection, and can help resolve any issues that arise during the rental period.",
        hi: "गांव एजेंट किसानों को उनके स्थानीय क्षेत्र में उपकरण मालिकों से जोड़ने में मदद करते हैं। वे बुकिंग, उपकरण निरीक्षण में सहायता करते हैं, और किराये की अवधि के दौरान उत्पन्न होने वाली किसी भी समस्या को हल करने में मदद कर सकते हैं।",
      },
    },
  ]

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-green-800 mb-4">{t("support.title")}</h1>
        <p className="text-green-700 max-w-2xl mx-auto">{t("support.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Contact Form */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-xl text-green-800">{t("support.contact")}</CardTitle>
            <CardDescription className="text-green-600">
              {language === "en"
                ? "Fill out the form below and we'll get back to you as soon as possible."
                : "नीचे दिए गए फॉर्म को भरें और हम जल्द से जल्द आपसे संपर्क करेंगे।"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-green-800">
                  {t("support.name")}
                </Label>
                <Input
                  id="name"
                  placeholder={language === "en" ? "Enter your name" : "अपना नाम दर्ज करें"}
                  className="border-green-200"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-green-800">
                  {t("support.email")}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={language === "en" ? "Enter your email" : "अपना ईमेल दर्ज करें"}
                  className="border-green-200"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-green-800">
                  {t("support.subject")}
                </Label>
                <Input
                  id="subject"
                  placeholder={language === "en" ? "Enter subject" : "विषय दर्ज करें"}
                  className="border-green-200"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-green-800">
                  {t("support.message")}
                </Label>
                <Textarea
                  id="message"
                  placeholder={language === "en" ? "Enter your message" : "अपना संदेश दर्ज करें"}
                  className="border-green-200 min-h-[120px]"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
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
                    {language === "en" ? "Sending..." : "भेज रहा है..."}
                  </span>
                ) : (
                  t("support.send")
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-6">
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-xl text-green-800">
                {language === "en" ? "Contact Information" : "संपर्क जानकारी"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Phone className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800">
                      {language === "en" ? "Phone Support" : "फोन सपोर्ट"}
                    </h3>
                    <p className="text-green-700">+91 9876543210</p>
                    <p className="text-sm text-green-600 mt-1">
                      {language === "en" ? "Available Mon-Sat, 9AM-6PM" : "सोम-शनि, सुबह 9 बजे - शाम 6 बजे उपलब्ध"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Mail className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800">
                      {language === "en" ? "Email Support" : "ईमेल सपोर्ट"}
                    </h3>
                    <p className="text-green-700">support@agrirent.com</p>
                    <p className="text-sm text-green-600 mt-1">
                      {language === "en" ? "We respond within 24 hours" : "हम 24 घंटे के भीतर जवाब देते हैं"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <MessageSquare className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800">{language === "en" ? "Live Chat" : "लाइव चैट"}</h3>
                    <p className="text-green-700">
                      {language === "en" ? "Chat with our support team" : "हमारी सपोर्ट टीम से चैट करें"}
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      {language === "en" ? "Available Mon-Fri, 10AM-5PM" : "सोम-शुक्र, सुबह 10 बजे - शाम 5 बजे उपलब्ध"}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-xl text-green-800">
                {language === "en" ? "Visit Our Office" : "हमारे कार्यालय पर आएं"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-green-700">{language === "en" ? "AgriRent Headquarters" : "AgriRent मुख्यालय"}</p>
                <p className="text-green-700">
                  {language === "en" ? "123 Farming Street, Indore" : "123 फार्मिंग स्ट्रीट, इंदौर"}
                </p>
                <p className="text-green-700">{language === "en" ? "Madhya Pradesh, India" : "मध्य प्रदेश, भारत"}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">{t("support.faq")}</h2>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-green-800 hover:text-green-600">
                  <div className="flex items-center">
                    <HelpCircle className="h-5 w-5 mr-2 text-green-600 flex-shrink-0" />
                    <span>{item.question[language === "en" ? "en" : "hi"]}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-green-700">
                  {item.answer[language === "en" ? "en" : "hi"]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  )
}
