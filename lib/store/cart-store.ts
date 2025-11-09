import { create } from 'zustand'

export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

interface CartStore {
  items: CartItem[]
  setItems: (items: CartItem[]) => void
  addItem: (item: Omit<CartItem, 'quantity'>) => Promise<void>
  removeItem: (id: string) => Promise<void>
  updateQuantity: (id: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  loadCart: () => Promise<void>
  getTotal: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  
  setItems: (items) => set({ items }),
  
  loadCart: async () => {
    try {
      const response = await fetch('/api/cart')
      const data = await response.json()
      set({ items: data.items || [] })
    } catch (error) {
      console.error('Failed to load cart:', error)
      set({ items: [] })
    }
  },
  
  addItem: async (item) => {
    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: item.id, quantity: 1 })
      })
      
      const items = get().items
      const existingItem = items.find((i) => i.id === item.id)
      
      if (existingItem) {
        set({
          items: items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })
      } else {
        set({ items: [...items, { ...item, quantity: 1 }] })
      }
    } catch (error) {
      console.error('Failed to add item:', error)
    }
  },
  
  removeItem: async (id) => {
    try {
      await fetch(`/api/cart?productId=${id}`, { method: 'DELETE' })
      set({ items: get().items.filter((i) => i.id !== id) })
    } catch (error) {
      console.error('Failed to remove item:', error)
    }
  },
  
  updateQuantity: async (id, quantity) => {
    try {
      if (quantity <= 0) {
        await get().removeItem(id)
        return
      }
      
      await fetch('/api/cart', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, quantity })
      })
      
      set({
        items: get().items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        ),
      })
    } catch (error) {
      console.error('Failed to update quantity:', error)
    }
  },
  
  clearCart: async () => {
    try {
      await fetch('/api/cart', { method: 'DELETE' })
      set({ items: [] })
    } catch (error) {
      console.error('Failed to clear cart:', error)
    }
  },
  
  getTotal: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
  },
}))
