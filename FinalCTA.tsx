import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section
      className="relative py-32 overflow-hidden bg-brand-night"
      aria-labelledby="cta-heading"
    >
      {/* Atmospheric background */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Gold top glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 opacity-15"
          style={{ background: 'radial-gradient(ellipse at top, #D9D909 0%, transparent 70%)' }}
        />
        {/* Purple bottom glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 opacity-20"
          style={{ background: 'radial-gradient(ellipse at bottom, #AD30C2 0%, transparent 70%)' }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10 text-center">

        {/* Mission micro-text */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-12 bg-brand-gold/30" aria-hidden="true" />
          <span className="font-script text-brand-gold/70 text-lg">
            Made with Love, Inspired by Legacy.
          </span>
          <div className="h-px w-12 bg-brand-gold/30" aria-hidden="true" />
        </div>

        {/* Heading */}
        <h2
          id="cta-heading"
          className="font-display text-hero text-white leading-none mb-8"
        >
          READY TO
          <span className="block text-gold-shimmer">SATISFY</span>
          <span
            className="block text-brand-purple"
            style={{ textShadow: '0 0 60px rgba(173,48,194,0.7)' }}
          >
            YOUR SWEET TOOTH?
          </span>
        </h2>

        <p className="font-body text-brand-lavender/70 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          Whether you're treating yourself, planning a celebration, or ordering for hundreds —
          Nanna's has something handmade and heartfelt waiting for you.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="btn-primary inline-flex items-center justify-center gap-3
                       bg-brand-purple hover:bg-brand-purple-light text-white
                       font-display tracking-widest text-lg uppercase
                       px-12 py-5 rounded-sm transition-all duration-200 animate-glow-pulse
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            Shop Now
          </Link>
          <Link
            href="/#events"
            className="btn-primary inline-flex items-center justify-center gap-3
                       border-2 border-brand-gold/60 text-brand-gold
                       hover:border-brand-gold hover:bg-brand-gold/10
                       font-display tracking-widest text-lg uppercase
                       px-12 py-5 rounded-sm transition-all duration-200
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            Plan My Event
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>

        {/* Payment methods */}
        <div className="flex items-center justify-center gap-3 mt-10 flex-wrap">
          <span className="font-body text-xs text-brand-lavender/30 uppercase tracking-widest">
            Accepted:
          </span>
          {['Visa', 'Mastercard', 'PayPal', 'Revolut', 'Apple Pay', 'Google Pay', 'Stripe Link'].map((p) => (
            <span
              key={p}
              className="font-body text-[10px] uppercase tracking-widest
                         px-2.5 py-1 rounded-sm border border-white/10
                         text-brand-lavender/30"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
