"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string | null
}

interface CartStore {
  items: CartItem[]
  ready: boolean
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  total: () => number
  itemCount: () => number
  /** @internal */
  setReady: () => void
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      ready: false,
      setReady: () => set({ ready: true }),
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((cartItem) => cartItem.id === item.id)
          if (existing) {
            return {
              ready: true,
              items: state.items.map((cartItem) =>
                cartItem.id === item.id
                  ? { ...cartItem, quantity: Math.min(99, cartItem.quantity + item.quantity) }
                  : cartItem
              ),
            }
          }

          return { ready: true, items: [...state.items, { ...item, quantity: Math.max(1, item.quantity) }] }
        }),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((cartItem) => cartItem.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((cartItem) =>
            cartItem.id === id ? { ...cartItem, quantity: Math.max(1, Math.min(99, quantity)) } : cartItem
          ),
        })),
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      itemCount: () => get().items.reduce((total, item) => total + item.quantity, 0),
    }),
    {
      name: "bloom-cart",
      storage: createJSONStorage(() => {
        if (typeof window === "undefined") {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          }
        }

        return window.localStorage
      }),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        state?.setReady()
      },
    }
  )
)
