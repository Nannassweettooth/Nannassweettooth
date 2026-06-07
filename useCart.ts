'use client'

import { create }   from 'zustand'
import { persist }  from 'zustand/middleware'
import { CartItem, Product } from '@/types'

interface CartState {
  items:      CartItem[]
  isOpen:     boolean

  // Actions
  addItem:    (product: Product, quantity?: number, notes?: string) => void
  removeItem: (productId: string) => void
  updateQty:  (productId: string, quantity: number) => void
  clearCart:  () => void
  openCart:   () => void
  closeCart:  () => void
  toggleCart: () => void

  // Computed
  totalItems:   () => number
  subtotal:     () => number
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items:  [],
      isOpen: false,

      addItem: (product, quantity = 1, notes) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.product.id === product.id
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
              isOpen: true,
            }
          }
          return {
            items:  [...state.items, { product, quantity, notes }],
            isOpen: true,
          }
        })
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        }))
      },

      updateQty: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        }))
      },

      clearCart:  () => set({ items: [] }),
      openCart:   () => set({ isOpen: true }),
      closeCart:  () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      totalItems: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce(
          (sum, i) =>
            sum + (i.product.sale_price ?? i.product.price) * i.quantity,
          0
        ),
    }),
    {
      name: 'nannas-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
)
