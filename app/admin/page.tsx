"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Plus, Edit, Trash2 } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  category: string
  stock: number
  featured: boolean
}

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "Electronics",
    stock: "",
    featured: false
  })

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/auth/signin")
      } else if (user.role !== "admin") {
        router.push("/")
      } else {
        fetchProducts()
      }
    }
  }, [user, authLoading])

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products")
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error("Failed to fetch products:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const productData = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      image: formData.image || `https://picsum.photos/seed/${formData.name}/400/400`,
      category: formData.category,
      stock: parseInt(formData.stock),
      featured: formData.featured
    }

    try {
      if (editingProduct) {
        await fetch(`/api/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productData)
        })
      } else {
        await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productData)
        })
      }
      
      setShowForm(false)
      setEditingProduct(null)
      setFormData({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "Electronics",
        stock: "",
        featured: false
      })
      fetchProducts()
    } catch (error) {
      console.error("Failed to save product:", error)
    }
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: "",
      price: product.price.toString(),
      image: "",
      category: product.category,
      stock: product.stock.toString(),
      featured: product.featured
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return

    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" })
      fetchProducts()
    } catch (error) {
      console.error("Failed to delete product:", error)
    }
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-20 text-center text-gray-500">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-5xl font-bold text-black">Admin Dashboard</h1>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingProduct(null)
            setFormData({
              name: "",
              description: "",
              price: "",
              image: "",
              category: "Electronics",
              stock: "",
              featured: false
            })
          }}
          className="bg-black text-white px-6 py-3 font-medium hover:bg-gray-800 transition flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Product</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-black">
            {editingProduct ? "Edit Product" : "Add New Product"}
          </h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-black">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-black">Price</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-black">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition text-black"
              >
                {['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Beauty', 'Food'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-black">Stock</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition text-black"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2 text-black">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition text-black"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2 text-black">Image URL (optional)</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition text-black"
                placeholder="Leave empty for auto-generated image"
              />
            </div>

            <div className="md:col-span-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm font-medium text-black">Featured Product</span>
              </label>
            </div>

            <div className="md:col-span-2 flex space-x-4">
              <button
                type="submit"
                className="bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition"
              >
                {editingProduct ? "Update" : "Create"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingProduct(null)
                }}
                className="bg-white border border-gray-300 text-black px-8 py-3 font-medium hover:border-black transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-black text-white">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Price</th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Stock</th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Featured</th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-black font-medium">{product.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{product.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-black font-semibold">${product.price.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{product.stock}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium ${
                    product.featured ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {product.featured ? "Yes" : "No"}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleEdit(product)}
                      className="text-gray-600 hover:text-black transition"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-gray-600 hover:text-black transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
