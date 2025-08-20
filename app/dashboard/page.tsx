"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Calendar,
  Tractor,
  Clock,
  User,
  MapPin,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="container flex items-center justify-center min-h-[80vh]">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600 mb-4"></div>
          <p className="text-green-800">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-800 mb-2">Dashboard</h1>
        <p className="text-green-700">Welcome back, {user.name}!</p>
      </div>

      <Tabs defaultValue="overview" className="mb-8">
        <TabsList className="bg-green-100 text-green-800">
          <TabsTrigger value="overview" className="data-[state=active]:bg-white">
            Overview
          </TabsTrigger>
          <TabsTrigger value="bookings" className="data-[state=active]:bg-white">
            My Bookings
          </TabsTrigger>
          <TabsTrigger value="listings" className="data-[state=active]:bg-white">
            My Listings
          </TabsTrigger>
          <TabsTrigger value="profile" className="data-[state=active]:bg-white">
            Profile
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-green-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-green-800">Active Bookings</CardTitle>
                <CardDescription className="text-green-600">Your current equipment rentals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-800">2</div>
              </CardContent>
              <CardFooter>
                <Link href="/bookings">
                  <Button variant="outline" className="w-full border-green-200 text-green-700">
                    <Calendar className="mr-2 h-4 w-4" />
                    View Bookings
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            <Card className="border-green-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-green-800">Active Listings</CardTitle>
                <CardDescription className="text-green-600">Your equipment for rent</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-800">3</div>
              </CardContent>
              <CardFooter>
                <Link href="/listings">
                  <Button variant="outline" className="w-full border-green-200 text-green-700">
                    <Tractor className="mr-2 h-4 w-4" />
                    Manage Listings
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            <Card className="border-green-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-green-800">Upcoming Pickup</CardTitle>
                <CardDescription className="text-green-600">Your next equipment pickup</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-green-800">Tomorrow, 10:00 AM</div>
                <div className="text-green-700">John Deere Tractor</div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full border-green-200 text-green-700">
                  <Clock className="mr-2 h-4 w-4" />
                  View Details
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg text-green-800">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Tractor className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-green-800 font-medium">Equipment Booked</p>
                      <p className="text-sm text-green-700">You booked a Mahindra Rotavator</p>
                      <p className="text-xs text-green-600">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-2 rounded-full">
                      <MapPin className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-green-800 font-medium">Equipment Returned</p>
                      <p className="text-sm text-green-700">You returned the HMT Plough</p>
                      <p className="text-xs text-green-600">5 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-2 rounded-full">
                      <User className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-green-800 font-medium">Profile Updated</p>
                      <p className="text-sm text-green-700">You updated your profile information</p>
                      <p className="text-xs text-green-600">1 week ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg text-green-800">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Link href="/equipment">
                    <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                      Rent Equipment
                    </Button>
                  </Link>
                  <Link href="/listings/new">
                    <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                      List Equipment
                    </Button>
                  </Link>
                  <Link href="/map">
                    <Button variant="outline" className="w-full border-green-200 text-green-700">
                      <MapPin className="mr-2 h-4 w-4" />
                      View Nearby
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
