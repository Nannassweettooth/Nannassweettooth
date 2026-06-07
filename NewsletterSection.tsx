'use client'

import { useState } from 'react'
import { Mail, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'

export default function NewsletterSection() {
  const [email,     setEmail]     = useState('')
  const [loading,   setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    try {
      await fetch('/api/newsletter', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email }),
      })
      setSubmitted(true)
      toast.success('You\'re on the list! Sweet things incoming 💜')
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className="relative py-24 overflow-hidden bg-brand-purple"
      aria-labelledby="newsletter-heading"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      {/* Decorative circles */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -right-32 w-96 h-96 rounded-full
                   border border-white/10 opacity-30"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 -left-16 w-64 h-64 rounded-full
                   border border-white/10 opacity-20"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="max-w-2xl mx-auto text-center">

          <Mail className="w-8 h-8 text-brand-gold mx-auto mb-5 opacity-80" aria-hidden="true" />

          <h2
            id="newsletter-heading"
            className="font-display text-display text-white leading-none mb-5"
          >
            STAY IN THE
            <span className="block text-brand-gold" style={{ textShadow: '0 0 30px rgba(217,217,9,0.4)' }}>
              SWEET LOOP.
            </span>
          </h2>

          <p className="font-body text-white/75 text-base leading-relaxed mb-10">
            Join the Nanna's mailing list for early access to seasonal drops, exclusive discounts,
            new collab announcements, and the occasional very good recipe.
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-3 text-brand-gold">
              <CheckCircle className="w-6 h-6" aria-hidden="true" />
              <span className="font-display text-xl tracking-wide">You're In! Welcome to the family.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              aria-label="Newsletter signup"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-white/15 border border-white/30 rounded-sm px-5 py-3.5
                           font-body text-sm text-white placeholder:text-white/50
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold
                           hover:border-white/50 transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className={cn(
                  'btn-primary bg-brand-gold text-black font-display tracking-widest',
                  'text-sm uppercase px-8 py-3.5 rounded-sm whitespace-nowrap',
                  'transition-all duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                  loading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-brand-gold-bright'
                )}
              >
                {loading ? 'Joining…' : 'Join the List'}
              </button>
            </form>
          )}

          <p className="font-body text-xs text-white/40 mt-4">
            No spam. Unsubscribe any time. We hate junk as much as you do.
          </p>
        </div>
      </div>
    </section>
  )
}
