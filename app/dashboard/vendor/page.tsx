"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Package,
  DollarSign,
  TrendingUp,
  Users,
  Plus,
  Edit,
  Eye,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

const stats = [
  {
    title: "Total Products",
    value: "48",
    change: "+12%",
    icon: Package,
    color: "text-blue-600",
  },
  {
    title: "Total Revenue",
    value: "$12,847",
    change: "+23%",
    icon: DollarSign,
    color: "text-green-600",
  },
  {
    title: "Orders This Month",
    value: "156",
    change: "+8%",
    icon: TrendingUp,
    color: "text-purple-600",
  },
  {
    title: "Active Customers",
    value: "89",
    change: "+15%",
    icon: Users,
    color: "text-orange-600",
  },
]

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299.99,
    stock: 24,
    status: "active",
    orders: 45,
    image: "/placeholder.svg?height=50&width=50&text=Product",
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199.99,
    stock: 0,
    status: "out_of_stock",
    orders: 23,
    image: "/placeholder.svg?height=50&width=50&text=Product",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 89.99,
    stock: 12,
    status: "low_stock",
    orders: 67,
    image: "/placeholder.svg?height=50&width=50&text=Product",
  },
]

const recentOrders = [
  {
    id: "ORD-001",
    customer: "John Doe",
    product: "Premium Headphones",
    amount: 299.99,
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "ORD-002",
    customer: "Jane Smith",
    product: "Fitness Watch",
    amount: 199.99,
    status: "shipped",
    date: "2024-01-14",
  },
  {
    id: "ORD-003",
    customer: "Mike Johnson",
    product: "Bluetooth Speaker",
    amount: 89.99,
    status: "delivered",
    date: "2024-01-13",
  },
]

export default function VendorDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [businessName, setBusinessName] = useState("")
  const [productsState, setProductsState] = useState(() => {
    const saved = localStorage.getItem("vendorProducts")
    return saved ? JSON.parse(saved) : products
  })
  const [ordersState, setOrdersState] = useState(() => {
    const saved = localStorage.getItem("vendorOrders")
    return saved ? JSON.parse(saved) : recentOrders
  })

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const business = localStorage.getItem("businessName")

    if (role !== "vendor") {
      router.push("/")
      return
    }

    if (business) {
      setBusinessName(business)
    }

    setIsLoading(false)
  }, [router])

  useEffect(() => {
    localStorage.setItem("vendorProducts", JSON.stringify(productsState))
  }, [productsState])

  useEffect(() => {
    localStorage.setItem("vendorOrders", JSON.stringify(ordersState))
  }, [ordersState])

  if (isLoading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "out_of_stock":
        return <Badge className="bg-red-100 text-red-800">Out of Stock</Badge>
      case "low_stock":
        return <Badge className="bg-yellow-100 text-yellow-800">Low Stock</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getOrderStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case "shipped":
        return <Badge className="bg-blue-100 text-blue-800">Shipped</Badge>
      case "delivered":
        return <Badge className="bg-green-100 text-green-800">Delivered</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "shipped":
        return <AlertCircle className="h-4 w-4 text-blue-500" />
      case "delivered":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return null
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
          <p className="text-gray-600">Welcome back, {businessName}</p>
        </div>
        <Button
          onClick={() => {
            const newProduct = {
              id: productsState.length + 1,
              name: `New Product ${productsState.length + 1}`,
              price: 0,
              stock: 0,
              status: "active",
              orders: 0,
              image: "/placeholder.svg?height=50&width=50&text=Product",
            }
            setProductsState((prev) => [...prev, newProduct])
            alert("New product added")
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Product
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-green-600">{stat.change} from last month</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs defaultValue="products" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="products">My Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Product Management</CardTitle>
                  <CardDescription>Manage your product inventory and listings</CardDescription>
                </div>
                <Button
                  onClick={() => {
                    const newProduct = {
                      id: productsState.length + 1,
                      name: `New Product ${productsState.length + 1}`,
                      price: 0,
                      stock: 0,
                      status: "active",
                      orders: 0,
                      image: "/placeholder.svg?height=50&width=50&text=Product",
                    }
                    setProductsState((prev) => [...prev, newProduct])
                    alert("New product added")
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            width={50}
                            height={50}
                            className="rounded-lg"
                          />
                          <span className="font-medium">{product.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">${product.price}</TableCell>
                      <TableCell>
                        <span
                          className={product.stock === 0 ? "text-red-600" : product.stock < 10 ? "text-yellow-600" : ""}
                        >
                          {product.stock}
                        </span>
                      </TableCell>
                      <TableCell>{getStatusBadge(product.status)}</TableCell>
                      <TableCell>{product.orders}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => alert(`View product ${product.name} functionality coming soon`)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const newName = prompt("Enter new product name", product.name)
                    if (newName) {
                      setProductsState((prev) =>
                        prev.map((p) => (p.id === product.id ? { ...p, name: newName } : p))
                      )
                    }
                  }}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (confirm(`Are you sure you want to delete product ${product.name}?`)) {
                      setProductsState((prev) => prev.filter((p) => p.id !== product.id))
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Manage incoming orders and fulfillment</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>{order.product}</TableCell>
                      <TableCell>${order.amount}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(order.status)}
                          {getOrderStatusBadge(order.status)}
                        </div>
                      </TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => alert(`View order ${order.id} functionality coming soon`)}
                          >
                            View
                          </Button>
                          {order.status === "pending" && (
                            <Button
                              size="sm"
                              onClick={() => {
                                setOrdersState((prev) =>
                                  prev.map((o) =>
                                    o.id === order.id ? { ...o, status: "shipped" } : o
                                  )
                                )
                                alert(`Order ${order.id} accepted`)
                              }}
                            >
                              Accept
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sales Overview</CardTitle>
                <CardDescription>Your sales performance this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Total Sales</span>
                    <span className="font-bold">$12,847</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Orders Completed</span>
                    <span className="font-bold">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Order Value</span>
                    <span className="font-bold">$82.35</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Return Rate</span>
                    <span className="font-bold text-green-600">2.1%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Products</CardTitle>
                <CardDescription>Your best-selling products this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.slice(0, 3).map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={40}
                          height={40}
                          className="rounded"
                        />
                        <span className="font-medium">{product.name}</span>
                      </div>
                      <span className="font-bold">{product.orders} orders</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
