import Image from "next/image"
import { Star } from "lucide-react"

interface TestimonialCardProps {
  name: string
  location: string
  image: string
  quote: string
  rating: number
}

export default function TestimonialCard({ name, location, image, quote, rating }: TestimonialCardProps) {
  return (
    <div className="flex flex-col p-6 bg-white rounded-2xl border border-green-100 shadow-sm hover:shadow-md transition-all h-full">
      <div className="flex items-center mb-4">
        <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-green-200">
          <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
        </div>
        <div className="ml-4">
          <h4 className="font-semibold text-green-800">{name}</h4>
          <p className="text-sm text-green-600">{location}</p>
        </div>
      </div>

      <p className="text-green-700 mb-4 flex-1 italic">"{quote}"</p>

      <div className="flex mt-auto">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-5 w-5 ${i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`} />
        ))}
      </div>
    </div>
  )
}
