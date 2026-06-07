import Link from 'next/link'
import { Search, Pen, Package } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    Icon:   Search,
    title:  'Browse & Choose',
    body:   'Explore our full range of baked goods, candy, seasonal treats, apparel, and digital downloads. Use filters to find exactly what you\'re after — or reach out if you need something bespoke.',
    cta:    { label: 'Browse Shop', href: '/shop' },
  },
  {
    number: '02',
    Icon:   Pen,
    title:  'Customise & Order',
    body:   'Add items to your cart, leave custom notes (allergies, themes, messages), and choose your payment method. We accept card, PayPal, Revolut, Link, and more. No account required.',
    cta:    null,
  },
  {
    number: '03',
    Icon:   Package,
    title:  'Delivered with Love',
    body:   'Every order is carefully prepared by hand and beautifully packaged before dispatch. Nationwide delivery available, or collect locally. Tracking provided on all orders.',
    cta:    { label: 'Our Delivery Info', href: '/shipping' },
  },
]

export default function HowItWorks() {
  return (
    <section
      className="section-pad bg-brand-night-mid relative overflow-hidden"
      aria-labelledby="how-heading"
    >
      {/* Decorative horizontal line */}
      <div
        className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px opacity-10"
        style={{ background: 'linear-gradient(90deg, transparent, #AD30C2, #D9D909, #AD30C2, transparent)' }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-script text-brand-gold/70 text-lg block mb-3">
            Simple as pie
          </span>
          <h2
            id="how-heading"
            className="font-display text-display text-white leading-none"
          >
            HOW IT{' '}
            <span className="text-brand-purple" style={{ textShadow: '0 0 30px rgba(173,48,194,0.4)' }}>
              WORKS.
            </span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {STEPS.map(({ number, Icon, title, body, cta }, i) => (
            <div
              key={number}
              className="relative bg-brand-night p-10 lg:p-12 group hover:bg-brand-night-mid transition-colors"
            >
              {/* Number watermark */}
              <span
                className="absolute top-6 right-6 font-display text-[6rem] leading-none
                           text-white/[0.03] select-none pointer-events-none"
                aria-hidden="true"
              >
                {number}
              </span>

              {/* Step indicator */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-sm border border-brand-purple/40 bg-brand-purple/10
                             flex items-center justify-center text-brand-purple
                             group-hover:bg-brand-purple/20 transition-colors"
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="font-display tracking-widest text-[10px] uppercase text-brand-lavender/40">
                  Step {number}
                </div>
              </div>

              <h3 className="font-display text-2xl tracking-wide text-white mb-4 leading-tight">
                {title}
              </h3>

              <p className="font-body text-sm text-brand-lavender/70 leading-relaxed mb-6">
                {body}
              </p>

              {cta && (
                <Link
                  href={cta.href}
                  className="inline-flex items-center gap-2 font-display tracking-widest
                             text-[11px] uppercase text-brand-gold
                             border-b border-brand-gold/30 hover:border-brand-gold
                             pb-0.5 transition-colors
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
                >
                  {cta.label} →
                </Link>
              )}

              {/* Connector arrow between steps (not after last) */}
              {i < STEPS.length - 1 && (
                <div
                  className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10
                             w-6 h-6 rounded-full bg-brand-night-mid border border-brand-purple/30
                             flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-brand-purple text-xs">›</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Custom order callout */}
        <div className="text-center mt-14">
          <p className="font-body text-brand-lavender/60 text-sm mb-4">
            Need something completely bespoke? Nanna loves a challenge.
          </p>
          <Link
            href="/#events"
            className="btn-primary inline-flex items-center gap-3
                       bg-brand-purple text-white font-display tracking-widest
                       text-sm uppercase px-10 py-4 rounded-sm
                       hover:bg-brand-purple-light transition-colors
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            Enquire About Custom Orders
          </Link>
        </div>
      </div>
    </section>
  )
}
