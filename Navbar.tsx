'use client'

import { useState, useEffect }    from 'react'
import Link                        from 'next/link'
import { usePathname }             from 'next/navigation'
import { ShoppingBag, Menu, X }   from 'lucide-react'
import { useCart }                 from '@/lib/hooks/useCart'
import { cn }                      from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Shop',    href: '/shop' },
  { label: 'Events',  href: '/#events' },
  { label: 'Merch',   href: '/merch' },
  { label: 'About',   href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const { toggleCart, totalItems }      = useCart()
  const pathname                        = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const itemCount = totalItems()

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-brand-night/95 backdrop-blur-md border-b border-brand-purple/20 py-3'
            : 'bg-transparent py-5'
        )}
        role="banner"
      >
        <div className="container mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">

          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
            aria-label="Nanna's Sweet Tooth — Home"
          >
            <span
              className="font-display text-2xl lg:text-3xl tracking-wide text-brand-purple
                         group-hover:text-brand-gold transition-colors duration-300"
            >
              NANNA'S
            </span>
            <span className="font-script text-sm lg:text-base text-brand-gold -mt-1">
              Sweet Tooth
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            role="navigation"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'font-display tracking-widest text-sm uppercase transition-colors duration-200 relative group',
                  pathname === href
                    ? 'text-brand-gold'
                    : 'text-brand-lavender hover:text-brand-white'
                )}
              >
                {label}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 h-px bg-brand-gold transition-all duration-300',
                    pathname === href ? 'w-full' : 'w-0 group-hover:w-full'
                  )}
                />
              </Link>
            ))}

            <Link
              href="/shop"
              className="btn-primary bg-brand-purple hover:bg-brand-purple-light text-white
                         font-display tracking-widest text-sm uppercase
                         px-6 py-2.5 rounded-sm transition-all duration-200
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              Order Now
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-brand-lavender hover:text-brand-gold transition-colors
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
              aria-label={`Shopping cart — ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 bg-brand-red text-white
                             text-[10px] font-bold font-body rounded-full
                             flex items-center justify-center leading-none animate-glow-pulse"
                  aria-hidden="true"
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 text-brand-lavender hover:text-brand-white
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen
                ? <X className="w-5 h-5" aria-hidden="true" />
                : <Menu className="w-5 h-5" aria-hidden="true" />
              }
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-brand-night/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Panel */}
        <nav
          className={cn(
            'absolute right-0 top-0 bottom-0 w-72 bg-brand-night-mid border-l border-brand-purple/30',
            'flex flex-col pt-24 pb-10 px-8 transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="mb-8">
            <span className="font-display text-3xl text-brand-purple tracking-wide">NANNA'S</span>
            <br />
            <span className="font-script text-brand-gold text-lg">Sweet Tooth</span>
          </div>

          <ul className="space-y-1 flex-1" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block font-display tracking-widest text-xl uppercase py-3',
                    'border-b border-white/5 transition-colors duration-200',
                    pathname === href
                      ? 'text-brand-gold'
                      : 'text-brand-lavender hover:text-brand-white'
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/shop"
            onClick={() => setMobileOpen(false)}
            className="btn-primary block text-center bg-brand-purple text-white
                       font-display tracking-widest text-lg uppercase
                       py-4 rounded-sm mt-6 hover:bg-brand-purple-light transition-colors"
          >
            Order Now
          </Link>

          <p className="mt-6 font-script text-brand-lavender/60 text-sm text-center">
            Made with Love, Inspired by Legacy.
          </p>
        </nav>
      </div>
    </>
  )
}
