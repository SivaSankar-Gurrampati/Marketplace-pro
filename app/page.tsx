"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Store, Users, ShoppingBag, Shield } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-8">
            <Store className="h-20 w-20 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">MarketPlace Pro</h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Your comprehensive e-commerce platform connecting customers, vendors, and administrators in one seamless
            experience.
          </p>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Role</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Customer Login */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit group-hover:bg-blue-200 transition-colors">
                  <ShoppingBag className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Customer</CardTitle>
                <CardDescription>
                  Shop from thousands of products, track orders, and manage your account
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-3 mb-6">
                  <p className="text-sm text-gray-600">✓ Browse & Purchase Products</p>
                  <p className="text-sm text-gray-600">✓ Track Orders & Wishlist</p>
                  <p className="text-sm text-gray-600">✓ Manage Profile & Addresses</p>
                </div>
                <Button asChild className="w-full">
                  <Link href="/auth/customer/login">Login as Customer</Link>
                </Button>
                <p className="text-sm text-gray-500 mt-3">
                  New customer?{" "}
                  <Link href="/auth/customer/register" className="text-blue-600 hover:underline">
                    Sign up here
                  </Link>
                </p>
              </CardContent>
            </Card>

            {/* Vendor Login */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full w-fit group-hover:bg-green-200 transition-colors">
                  <Store className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">Vendor</CardTitle>
                <CardDescription>Sell your products, manage inventory, and grow your business</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-3 mb-6">
                  <p className="text-sm text-gray-600">✓ Manage Products & Inventory</p>
                  <p className="text-sm text-gray-600">✓ Process Orders & Payments</p>
                  <p className="text-sm text-gray-600">✓ View Sales Analytics</p>
                </div>
                <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                  <Link href="/auth/vendor/login">Login as Vendor</Link>
                </Button>
                <p className="text-sm text-gray-500 mt-3">
                  Want to sell?{" "}
                  <Link href="/auth/vendor/register" className="text-green-600 hover:underline">
                    Apply now
                  </Link>
                </p>
              </CardContent>
            </Card>

            {/* Admin Login */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-purple-100 rounded-full w-fit group-hover:bg-purple-200 transition-colors">
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Administrator</CardTitle>
                <CardDescription>Manage platform operations, users, and system settings</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-3 mb-6">
                  <p className="text-sm text-gray-600">✓ User & Vendor Management</p>
                  <p className="text-sm text-gray-600">✓ Platform Analytics</p>
                  <p className="text-sm text-gray-600">✓ System Configuration</p>
                </div>
                <Button asChild className="w-full bg-purple-600 hover:bg-purple-700">
                  <Link href="/auth/admin/login">Admin Access</Link>
                </Button>
                <p className="text-sm text-gray-500 mt-3">Authorized personnel only</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Multi-Role System</h3>
              <p className="text-gray-600">
                Separate interfaces and permissions for customers, vendors, and administrators.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Complete E-commerce</h3>
              <p className="text-gray-600">
                Full-featured shopping experience with cart, wishlist, and order management.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Scalable</h3>
              <p className="text-gray-600">
                Built with modern security practices and designed to scale with your business.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
