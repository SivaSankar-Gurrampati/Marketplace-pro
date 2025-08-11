"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ShoppingCart, Heart, User, Search, Menu, Store, Settings, LogOut, Package } from "lucide-react"

export default function Header() {
  const [cartCount] = useState(3)
  const [wishlistCount] = useState(5)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const router = useRouter()
  const pathname = usePathname()

  // Check authentication status on component mount
  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const name = localStorage.getItem("userName")
    const email = localStorage.getItem("userEmail")

    if (role && name && email) {
      setIsLoggedIn(true)
      setUserRole(role)
      setUserName(name)
      setUserEmail(email)
    } else {
      setIsLoggedIn(false)
      setUserRole(null)
      setUserName("")
      setUserEmail("")
    }
  }, [pathname])

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("userName")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("businessName")
    setIsLoggedIn(false)
    setUserRole(null)
    setUserName("")
    setUserEmail("")
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Store className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">MarketPlace Pro</span>
          </Link>

          {/* Navigation */}
          {(pathname === "/" || userRole === "admin") && (
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link href="/products" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Products
              </Link>
              <Link href="/categories" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Categories
              </Link>
              <Link href="/vendors" className="text-sm font-medium hover:text-blue-600 transition-colors">
                Vendors
              </Link>
              <Link href="/deals" className="text-sm font-medium hover:text-blue-600 transition-colors">
                {/* Right side actions */}
              </Link>
            </nav>
          )}
          <div className="flex items-center space-x-4">
            {(pathname && (pathname.startsWith("/dashboard/customer") || pathname.startsWith("/auth/customer"))) && (
              <>
                {/* Search */}
                <Button variant="ghost" size="icon" className="hidden sm:flex">
                  <Search className="h-5 w-5" />
                </Button>

                {/* Wishlist */}
                <Link href="/wishlist">
                  <Button variant="ghost" size="icon" className="relative">
                    <Heart className="h-5 w-5" />
                    {wishlistCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                        {wishlistCount}
                      </Badge>
                    )}
                  </Button>
                </Link>

                {/* Cart */}
                <Link href="/cart">
                  <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {cartCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                        {cartCount}
                      </Badge>
                    )}
                  </Button>
                </Link>
              </>
            )}

            {/* Visible Logout Button for All Logged-in Users */}
            {isLoggedIn && (
              <Button variant="outline" onClick={handleLogout} className="flex items-center">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            )}

            {/* User Menu */}
            {isLoggedIn && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32&text=User" alt="User" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{userName}</p>
                      <p className="text-xs leading-none text-muted-foreground">{userEmail}</p>
                      <Badge variant="secondary" className="w-fit text-xs mt-1">
                        {userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : ""}
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  {/* Customer Menu Items */}
                  {userRole === "customer" && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/customer">
                          <User className="mr-2 h-4 w-4" />
                          My Account
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/orders">
                          <Package className="mr-2 h-4 w-4" />
                          My Orders
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}

                  {/* Vendor Menu Items */}
                  {userRole === "vendor" && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard/vendor">
                          <Store className="mr-2 h-4 w-4" />
                          Vendor Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/vendor/products">
                          <Package className="mr-2 h-4 w-4" />
                          My Products
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}

                  {/* Admin Menu Items */}
                  {userRole === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/admin">
                        <Settings className="mr-2 h-4 w-4" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator />
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Mobile menu */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
