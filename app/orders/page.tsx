"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Package } from "lucide-react"

interface Order {
  id: string
  total: number
  status: string
  createdAt: string
  items: {
    id: string
    quantity: number
    price: number
    product: {
      id: string
      name: string
      image: string
    }
  }[]
}

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/signin")
    } else if (user) {
      fetchOrders()
    }
  }, [user, authLoading])

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/orders")
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      console.error("Failed to fetch orders:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-20 text-center text-gray-500">Loading...</div>
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Package className="w-20 h-20 text-gray-300 mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4 text-black">No Orders Yet</h1>
        <p className="text-gray-600 mb-10">Start shopping to see your orders here!</p>
        <Link
          href="/products"
          className="bg-black text-white px-8 py-4 font-medium hover:bg-gray-800 transition inline-block"
        >
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-12 text-black">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white border border-gray-200 p-8">
            <div className="flex justify-between items-start mb-6 pb-6 border-b border-gray-200">
              <div>
                <h3 className="font-semibold text-xl text-black">Order #{order.id.slice(0, 8)}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(order.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-black">${order.total.toFixed(2)}</p>
                <span className={`inline-block px-4 py-1 text-xs font-medium mt-2 ${
                  order.status === 'completed' 
                    ? 'bg-black text-white' 
                    : 'bg-gray-200 text-black'
                }`}>
                  {order.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-6">
                  <div className="relative w-20 h-20 flex-shrink-0 bg-gray-50">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-semibold text-black">{item.product.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-black">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
