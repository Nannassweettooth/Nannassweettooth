'use client'

import { useEffect, useRef }     from 'react'
import Image                      from 'next/image'
import Link                       from 'next/link'
import { X, Plus, Minus, Trash2, ShoppingBag, Lock } from 'lucide-react'
import toast                      from 'react-hot-toast'
import { useCart }                from '@/lib/hooks/useCart'
import { formatPrice, cn }        from '@/lib/utils'

export default function CartDrawer() {
  const {
    items, isOpen, closeCart,
    updateQty, removeItem, subtotal,
  } = useCart()

  const drawerRef = useRef<HTMLDivElement>(null)

  // Trap focus and handle Escape
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const handleCheckout = async () => {
    try {
      const res = await fetch('/api/checkout', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ items }),
      })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch {
      toast.error('Something went wrong. Please try again.')
    }
  }

  const total = subtotal()

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={closeCart}
        className={cn(
          'fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={cn(
          'fixed right-0 top-0 bottom-0 z-50 w-full max-w-md',
          'bg-brand-night-mid border-l border-brand-purple/30',
          'flex flex-col transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-brand-purple" aria-hidden="true" />
            <span className="font-display text-xl tracking-widest text-white uppercase">
              Your Order
            </span>
            {items.length > 0 && (
              <span className="text-xs font-body text-brand-lavender">
                ({items.length} item{items.length !== 1 ? 's' : ''})
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-brand-lavender hover:text-white transition-colors
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center pb-20">
              <div
                className="w-20 h-20 rounded-full bg-brand-purple/10 border border-brand-purple/30
                           flex items-center justify-center"
              >
                <ShoppingBag className="w-8 h-8 text-brand-purple/50" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-xl tracking-wide text-white">Nothing here yet</p>
                <p className="font-body text-sm text-brand-lavender/60 mt-1">
                  Add something sweet to get started
                </p>
              </div>
              <button
                onClick={closeCart}
                className="btn-primary bg-brand-purple text-white font-display tracking-widest
                           text-sm uppercase px-8 py-3 rounded-sm hover:bg-brand-purple-light transition-colors"
              >
                Browse Shop
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <article
                key={product.id}
                className="flex gap-4 bg-white/5 rounded-sm p-3 border border-white/10
                           hover:border-brand-purple/30 transition-colors"
              >
                {/* Image */}
                <div className="w-16 h-16 flex-shrink-0 rounded-sm overflow-hidden bg-brand-night">
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-display tracking-wide text-sm text-white truncate">
                    {product.name}
                  </h3>
                  <p className="font-body text-xs text-brand-lavender/70 mt-0.5">
                    {product.sale_price
                      ? <><s className="opacity-50">{formatPrice(product.price)}</s> {formatPrice(product.sale_price)}</>
                      : formatPrice(product.price)
                    }
                  </p>

                  {/* Qty + Remove */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(product.id, quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-sm
                                   border border-white/20 text-brand-lavender hover:border-brand-purple
                                   hover:text-brand-purple transition-colors text-xs
                                   focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span className="font-body text-sm text-white w-6 text-center" aria-live="polite">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQty(product.id, quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-sm
                                   border border-white/20 text-brand-lavender hover:border-brand-purple
                                   hover:text-brand-purple transition-colors text-xs
                                   focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm text-brand-gold">
                        {formatPrice((product.sale_price ?? product.price) * quantity)}
                      </span>
                      <button
                        onClick={() => {
                          removeItem(product.id)
                          toast.success(`${product.name} removed`)
                        }}
                        className="text-brand-lavender/40 hover:text-brand-red transition-colors
                                   focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded-sm"
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Footer — Totals & Checkout */}
        {items.length > 0 && (
          <div className="border-t border-white/10 px-6 py-6 space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between items-center">
              <span className="font-body text-brand-lavender text-sm">Subtotal</span>
              <span className="font-display text-xl text-white tracking-wide">
                {formatPrice(total)}
              </span>
            </div>
            <p className="font-body text-xs text-brand-lavender/50">
              Shipping & taxes calculated at checkout
            </p>

            {/* Checkout CTA */}
            <button
              onClick={handleCheckout}
              className="btn-primary w-full bg-brand-purple hover:bg-brand-purple-light text-white
                         font-display tracking-widest text-base uppercase
                         py-4 rounded-sm transition-all duration-200
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              Checkout — {formatPrice(total)}
            </button>

            {/* Payment methods */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <Lock className="w-3 h-3 text-brand-lavender/40" aria-hidden="true" />
              <span className="font-body text-xs text-brand-lavender/40">
                Stripe · PayPal · Revolut · Apple Pay
              </span>
            </div>

            {/* Continue shopping */}
            <button
              onClick={closeCart}
              className="w-full text-center font-body text-xs text-brand-lavender/60
                         hover:text-brand-lavender transition-colors underline underline-offset-2
                         focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded-sm"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
