"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useCartStore } from "@/lib/store/cart-store"
import { ShoppingCart } from "lucide-react"

interface ProductCardProps {
  product: {
    id: string
    name: string
    description: string
    price: number
    image: string
    category: string
    stock: number
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const { user } = useAuth()
  const router = useRouter()
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    
    if (!user) {
      router.push("/auth/signin?callbackUrl=/products")
      return
    }
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    })
  }

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-black hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-1">
        <div className="relative h-64 w-full bg-gray-50 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="p-6">
          <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">{product.category}</div>
          <h3 className="font-semibold text-lg mb-2 line-clamp-1 text-black group-hover:text-gray-700 transition-colors">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-black">${product.price.toFixed(2)}</span>
            <button
              onClick={handleAddToCart}
              className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-all duration-200 flex items-center space-x-2 hover:scale-105 transform"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
          {product.stock < 10 && (
            <div className="mt-3 text-xs text-red-600 font-medium animate-pulse">Only {product.stock} left in stock</div>
          )}
        </div>
      </div>
    </Link>
  )
}
