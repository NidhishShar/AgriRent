"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock data for featured equipment listings
const featuredEquipmentData = [
  {
    id: 7,
    name: "Kubota Rice Transplanter",
    type: "Transplanter",
    location: "Indore, MP",
    price: "₹1,800/day",
    rating: 4.7,
    reviews: 22,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: "Ramesh Verma",
  },
  {
    id: 8,
    name: "Fieldking Cultivator",
    type: "Cultivator",
    location: "Bhopal, MP",
    price: "₹700/day",
    rating: 4.4,
    reviews: 14,
    image: "/placeholder.svg?height=200&width=300",
    available: true,
    owner: "Geeta Devi",
  },
  {
    id: 9,
    name: "John Deere Combine",
    type: "Combine Harvester",
    location: "Jabalpur, MP",
    price: "₹3,000/day",
    rating: 4.9,
    reviews: 45,
    image: "/placeholder.svg?height=200&width=300",
    available: false,
    owner: "Suresh Patel",
  },
]

export default function FeaturedEquipment() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredEquipmentData.map((item) => (
        <Card key={item.id} className="overflow-hidden border-green-200 hover:shadow-md transition-shadow">
          <div className="relative h-48 w-full">
            <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
            {!item.available && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-medium px-3 py-1 bg-red-500 rounded-full text-sm">Not Available</span>
              </div>
            )}
          </div>
          <CardHeader className="p-4">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-green-800 text-lg">{item.name}</CardTitle>
                <CardDescription className="text-green-600">{item.type}</CardDescription>
              </div>
              <div className="bg-green-100 text-green-800 px-2 py-1 rounded-md text-sm font-medium">{item.price}</div>
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="flex items-center text-sm text-green-700 mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              {item.location}
            </div>
            <div className="flex items-center text-sm text-green-700">
              <Star className="h-4 w-4 mr-1 text-yellow-500 fill-yellow-500" />
              <span>{item.rating}</span>
              <span className="mx-1">•</span>
              <span>{item.reviews} reviews</span>
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex justify-between">
            <span className="text-sm text-green-700">Owner: {item.owner}</span>
            <Link href={`/equipment/${item.id}`}>
              <Button size="sm" className="bg-green-600 text-white hover:bg-green-700" disabled={!item.available}>
                View Details
              </Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
