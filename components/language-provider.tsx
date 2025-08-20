"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "hi"

type Translations = {
  [key: string]: {
    en: string
    hi: string
  }
}

// Common translations used throughout the app
const translations: Translations = {
  "nav.home": {
    en: "Home",
    hi: "होम",
  },
  "nav.equipment": {
    en: "Equipment",
    hi: "उपकरण",
  },
  "nav.how": {
    en: "How It Works",
    hi: "यह कैसे काम करता है",
  },
  "nav.support": {
    en: "Support",
    hi: "सहायता",
  },
  "nav.login": {
    en: "Log In",
    hi: "लॉग इन",
  },
  "nav.register": {
    en: "Sign Up",
    hi: "साइन अप",
  },
  "hero.title": {
    en: "Rent Agricultural Equipment When You Need It",
    hi: "जब आपको जरूरत हो तब कृषि उपकरण किराए पर लें",
  },
  "hero.subtitle": {
    en: "Access affordable farming tools and equipment for your seasonal needs without the high cost of ownership.",
    hi: "स्वामित्व की उच्च लागत के बिना अपनी मौसमी जरूरतों के लिए किफायती कृषि उपकरण और उपकरण तक पहुंचें।",
  },
  "cta.browse": {
    en: "Browse Equipment",
    hi: "उपकरण ब्राउज़ करें",
  },
  "cta.list": {
    en: "List Your Equipment",
    hi: "अपना उपकरण सूचीबद्ध करें",
  },
  "section.how": {
    en: "How AgriRent Works",
    hi: "AgriRent कैसे काम करता है",
  },
  "how.step1.title": {
    en: "Find Equipment",
    hi: "उपकरण खोजें",
  },
  "how.step1.desc": {
    en: "Search and filter through a wide range of agricultural equipment available in your area.",
    hi: "अपने क्षेत्र में उपलब्ध कृषि उपकरणों की एक विस्तृत श्रृंखला के माध्यम से खोजें और फ़िल्टर करें।",
  },
  "how.step2.title": {
    en: "Book & Pay",
    hi: "बुक करें और भुगतान करें",
  },
  "how.step2.desc": {
    en: "Reserve equipment for your needed dates and make secure payments through our platform.",
    hi: "अपनी आवश्यक तिथियों के लिए उपकरण आरक्षित करें और हमारे प्लेटफॉर्म के माध्यम से सुरक्षित भुगतान करें।",
  },
  "how.step3.title": {
    en: "Use & Return",
    hi: "उपयोग करें और वापस करें",
  },
  "how.step3.desc": {
    en: "Pick up the equipment, use it for your farming needs, and return it when you're done.",
    hi: "उपकरण उठाएं, इसे अपनी खेती की जरूरतों के लिए उपयोग करें, और जब आप पूरा कर लें तो इसे वापस कर दें।",
  },
  "section.featured": {
    en: "Featured Equipment",
    hi: "विशेष उपकरण",
  },
  "featured.subtitle": {
    en: "Discover our most popular agricultural equipment available for rent",
    hi: "किराए पर उपलब्ध हमारे सबसे लोकप्रिय कृषि उपकरण खोजें",
  },
  "section.testimonials": {
    en: "What Farmers Say",
    hi: "किसान क्या कहते हैं",
  },
  "cta.ready": {
    en: "Ready to transform your farming experience?",
    hi: "अपने खेती के अनुभव को बदलने के लिए तैयार हैं?",
  },
  "cta.join": {
    en: "Join thousands of farmers who are saving money and improving productivity with AgriRent.",
    hi: "हजारों किसानों से जुड़ें जो AgriRent के साथ पैसे बचा रहे हैं और उत्पादकता में सुधार कर रहे हैं।",
  },
  "cta.signup": {
    en: "Sign Up Now",
    hi: "अभी साइन अप करें",
  },
  "cta.contact": {
    en: "Contact Support",
    hi: "सहायता से संपर्क करें",
  },
  "footer.about": {
    en: "Connecting farmers with the equipment they need, when they need it.",
    hi: "किसानों को उनके जरूरत के उपकरणों से जोड़ना, जब उन्हें इसकी जरूरत हो।",
  },
  "footer.quicklinks": {
    en: "Quick Links",
    hi: "त्वरित लिंक",
  },
  "footer.help": {
    en: "Help & Support",
    hi: "सहायता और समर्थन",
  },
  "footer.contact": {
    en: "Contact Us",
    hi: "संपर्क करें",
  },
  "footer.rights": {
    en: "All rights reserved",
    hi: "सर्वाधिकार सुरक्षित",
  },
  "auth.login": {
    en: "Log In to Your Account",
    hi: "अपने खाते में लॉग इन करें",
  },
  "auth.email": {
    en: "Email",
    hi: "ईमेल",
  },
  "auth.password": {
    en: "Password",
    hi: "पासवर्ड",
  },
  "auth.forgot": {
    en: "Forgot Password?",
    hi: "पासवर्ड भूल गए?",
  },
  "auth.noaccount": {
    en: "Don't have an account?",
    hi: "खाता नहीं है?",
  },
  "auth.or": {
    en: "Or continue with",
    hi: "या जारी रखें",
  },
  "auth.phone": {
    en: "Phone Number",
    hi: "फोन नंबर",
  },
  "auth.otp": {
    en: "Login with OTP",
    hi: "OTP के साथ लॉगिन करें",
  },
  "auth.sendotp": {
    en: "Send OTP",
    hi: "OTP भेजें",
  },
  "auth.verifyotp": {
    en: "Verify OTP",
    hi: "OTP सत्यापित करें",
  },
  "auth.register": {
    en: "Create Your Account",
    hi: "अपना खाता बनाएं",
  },
  "auth.name": {
    en: "Full Name",
    hi: "पूरा नाम",
  },
  "auth.confirmpass": {
    en: "Confirm Password",
    hi: "पासवर्ड की पुष्टि करें",
  },
  "auth.accounttype": {
    en: "Account Type",
    hi: "खाता प्रकार",
  },
  "auth.farmer": {
    en: "Farmer (Rent Equipment)",
    hi: "किसान (उपकरण किराए पर लें)",
  },
  "auth.owner": {
    en: "Equipment Owner (List Equipment)",
    hi: "उपकरण मालिक (उपकरण सूचीबद्ध करें)",
  },
  "auth.agent": {
    en: "Village Agent",
    hi: "गांव एजेंट",
  },
  "auth.both": {
    en: "Both Farmer & Owner",
    hi: "किसान और मालिक दोनों",
  },
  "auth.village": {
    en: "Village/Town",
    hi: "गांव/शहर",
  },
  "auth.district": {
    en: "District",
    hi: "जिला",
  },
  "auth.hasaccount": {
    en: "Already have an account?",
    hi: "पहले से ही एक खाता है?",
  },
  "auth.agree": {
    en: "I agree to the",
    hi: "मैं सहमत हूँ",
  },
  "auth.terms": {
    en: "Terms of Service",
    hi: "सेवा की शर्तें",
  },
  "auth.and": {
    en: "and",
    hi: "और",
  },
  "auth.privacy": {
    en: "Privacy Policy",
    hi: "गोपनीयता नीति",
  },
  "equipment.title": {
    en: "Agricultural Equipment",
    hi: "कृषि उपकरण",
  },
  "equipment.subtitle": {
    en: "Browse and rent farming equipment from local owners across Madhya Pradesh",
    hi: "मध्य प्रदेश भर में स्थानीय मालिकों से कृषि उपकरण ब्राउज़ करें और किराए पर लें",
  },
  "equipment.search": {
    en: "Search equipment...",
    hi: "उपकरण खोजें...",
  },
  "equipment.filters": {
    en: "Filters",
    hi: "फिल्टर",
  },
  "equipment.category": {
    en: "Category",
    hi: "श्रेणी",
  },
  "equipment.allcategories": {
    en: "All Categories",
    hi: "सभी श्रेणियां",
  },
  "equipment.location": {
    en: "Location",
    hi: "स्थान",
  },
  "equipment.alllocations": {
    en: "All Locations",
    hi: "सभी स्थान",
  },
  "equipment.price": {
    en: "Price Range",
    hi: "मूल्य सीमा",
  },
  "equipment.availability": {
    en: "Availability",
    hi: "उपलब्धता",
  },
  "equipment.available": {
    en: "Available Now",
    hi: "अभी उपलब्ध है",
  },
  "equipment.notavailable": {
    en: "Not Available",
    hi: "उपलब्ध नहीं है",
  },
  "equipment.viewdetails": {
    en: "View Details",
    hi: "विवरण देखें",
  },
  "equipment.owner": {
    en: "Owner",
    hi: "मालिक",
  },
  "equipment.reviews": {
    en: "reviews",
    hi: "समीक्षाएँ",
  },
  "map.title": {
    en: "Find Agents in Your Village",
    hi: "अपने गांव में एजेंट खोजें",
  },
  "map.subtitle": {
    en: "Find local agents in villages across Madhya Pradesh who can help you rent equipment",
    hi: "मध्य प्रदेश के गांवों में स्थानीय एजेंट खोजें जो आपको उपकरण किराए पर लेने में मदद कर सकते हैं",
  },
  "map.search": {
    en: "Search villages...",
    hi: "गांव खोजें...",
  },
  "map.districts": {
    en: "Districts",
    hi: "जिले",
  },
  "map.agents": {
    en: "Agents in",
    hi: "एजेंट्स इन",
  },
  "map.contact": {
    en: "Contact Agent",
    hi: "एजेंट से संपर्क करें",
  },
  "map.phone": {
    en: "Phone",
    hi: "फोन",
  },
  "map.equipment": {
    en: "Equipment",
    hi: "उपकरण",
  },
  "support.title": {
    en: "Support Center",
    hi: "सहायता केंद्र",
  },
  "support.subtitle": {
    en: "We're here to help you with any questions or issues you may have",
    hi: "हम आपके किसी भी प्रश्न या समस्या में आपकी सहायता करने के लिए यहां हैं",
  },
  "support.contact": {
    en: "Contact Us",
    hi: "संपर्क करें",
  },
  "support.faq": {
    en: "Frequently Asked Questions",
    hi: "अक्सर पूछे जाने वाले प्रश्न",
  },
  "support.name": {
    en: "Your Name",
    hi: "आपका नाम",
  },
  "support.email": {
    en: "Your Email",
    hi: "आपका ईमेल",
  },
  "support.subject": {
    en: "Subject",
    hi: "विषय",
  },
  "support.message": {
    en: "Your Message",
    hi: "आपका संदेश",
  },
  "support.send": {
    en: "Send Message",
    hi: "संदेश भेजें",
  },
}

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  // Load language preference from localStorage on client side
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }
  }, [])

  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem("language", language)
  }, [language])

  // Translation function
  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language]
    }
    return key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
