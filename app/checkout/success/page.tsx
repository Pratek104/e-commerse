"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useCartStore } from "@/lib/store/cart-store"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const { items, clearCart, getTotal } = useCartStore()
  const sessionId = searchParams.get("session_id")
  const [orderCreated, setOrderCreated] = useState(false)

  useEffect(() => {
    if (sessionId && items.length > 0 && !orderCreated) {
      createOrder()
    }
  }, [sessionId, items, orderCreated])

  const createOrder = async () => {
    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          total: getTotal(),
          stripeSessionId: sessionId
        })
      })
      await clearCart()
      setOrderCreated(true)
    } catch (error) {
      console.error("Failed to create order:", error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center bg-white border border-gray-200 p-12">
        <CheckCircle className="w-20 h-20 text-black mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4 text-black">Order Successful!</h1>
        <p className="text-gray-600 mb-10">
          Thank you for your purchase. Your order has been confirmed and will be processed soon.
        </p>
        <div className="space-y-4">
          <Link
            href="/orders"
            className="block bg-black text-white px-8 py-4 font-medium hover:bg-gray-800 transition"
          >
            View Orders
          </Link>
          <Link
            href="/products"
            className="block text-black hover:underline font-medium"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
