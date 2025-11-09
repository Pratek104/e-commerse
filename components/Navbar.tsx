"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useCartStore } from "@/lib/store/cart-store"
import { ShoppingCart, LogOut } from "lucide-react"

export default function Navbar() {
  const { user, logout } = useAuth()
  const items = useCartStore((state) => state.items)
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  return (
    <nav className="bg-black text-white sticky top-0 z-50 border-b border-gray-800 backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold tracking-tight hover:scale-105 transition-transform duration-200">
            HamroPasal
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-gray-300 transition-colors duration-200 text-sm font-medium relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/products" className="hover:text-gray-300 transition-colors duration-200 text-sm font-medium relative group">
              Products
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            {user && (
              <Link href="/orders" className="hover:text-gray-300 transition-colors duration-200 text-sm font-medium relative group">
                Orders
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
            )}
            {user?.role === "admin" && (
              <Link href="/admin" className="hover:text-gray-300 transition-colors duration-200 text-sm font-medium relative group">
                Admin
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/cart" className="relative hover:scale-110 transition-transform duration-200">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm hidden md:block text-gray-300">{user.name}</span>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 hover:text-red-400 transition-colors duration-200 hover:scale-110 transform"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/signin"
                className="bg-white text-black px-6 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition-all duration-200 hover:scale-105 transform"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
