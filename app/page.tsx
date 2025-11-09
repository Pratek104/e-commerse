import Link from "next/link"
import ProductCard from "@/components/ProductCard"
import { prisma } from "@/lib/prisma"
import { ArrowRight } from "lucide-react"

async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { featured: true },
    take: 8,
    orderBy: { createdAt: "desc" }
  })
  return products
}

export default async function Home() {
  const featuredProducts = await getFeaturedProducts()

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-black text-white py-24 border-b border-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 opacity-50"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl font-bold mb-6 tracking-tight animate-fade-in">Welcome to HamroPasal</h1>
          <p className="text-xl mb-10 text-gray-300 max-w-2xl mx-auto animate-fade-in-delay">Discover amazing products at unbeatable prices</p>
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 bg-white text-black px-8 py-4 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-all duration-300 hover:scale-105 transform hover:shadow-xl"
          >
            <span>Shop Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-12 text-black">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 text-black hover:text-gray-600 font-medium transition"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 py-20 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center text-black">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Beauty', 'Food'].map((category, index) => (
              <Link
                key={category}
                href={`/products?category=${category}`}
                className="bg-white border border-gray-200 rounded-lg p-8 text-center hover:border-black hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <h3 className="font-semibold text-black">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
