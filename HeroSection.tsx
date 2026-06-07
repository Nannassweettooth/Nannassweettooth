'use client'

import { useEffect, useRef } from 'react'
import Link                   from 'next/link'
import Image                  from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null)

  // Subtle parallax on scroll
  useEffect(() => {
    const el = bgRef.current
    if (!el) return
    const onScroll = () => {
      el.style.transform = `translateY(${window.scrollY * 0.3}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-brand-night noise-overlay"
      aria-label="Hero — Nanna's Sweet Tooth"
    >
      {/* ── Background atmosphere ────────────────────────────── */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Deep space base */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-night via-[#160B20] to-[#1A0A2E]" />

        {/* Purple radial glow — top centre */}
        <div
          className="absolute inset-x-0 top-0 h-[70%] opacity-40"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 0%, #AD30C2 0%, transparent 70%)',
          }}
        />

        {/* Red glow — bottom left */}
        <div
          className="absolute bottom-0 left-0 w-96 h-96 opacity-20"
          style={{
            background: 'radial-gradient(circle at center, #F20404 0%, transparent 60%)',
          }}
        />

        {/* Gold sparkle — right */}
        <div
          className="absolute top-1/4 right-0 w-80 h-80 opacity-10"
          style={{
            background: 'radial-gradient(circle at center, #D9D909 0%, transparent 60%)',
          }}
        />

        {/* Orbiting decorative rings */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px]
                     border border-brand-purple/10 rounded-full opacity-30 animate-spin-slow"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]
                     border border-brand-gold/10 rounded-full opacity-20"
          style={{ animation: 'orbit 30s linear infinite reverse' }}
        />
      </div>

      {/* ── Hero image (right column) ─────────────────────────── */}
      <div
        ref={bgRef}
        className="absolute right-0 top-0 bottom-0 w-full md:w-[55%] lg:w-[50%]"
        aria-hidden="true"
      >
        {/* Fade mask over image — left edge */}
        <div className="absolute inset-y-0 left-0 w-2/3 z-10 bg-gradient-to-r from-brand-night via-brand-night/80 to-transparent" />
        {/* Fade mask — bottom */}
        <div className="absolute inset-x-0 bottom-0 h-60 z-10 bg-gradient-to-t from-brand-night to-transparent" />

        <Image
          src="https://placehold.co/900x1080/1A0A2E/AD30C2?text=Nanna's+Creations"
          alt="An exquisite spread of Nanna's handmade baked goods and candy, beautifully lit"
          fill
          className="object-cover object-center opacity-70"
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
        />
      </div>

      {/* ── Content ───────────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-6 lg:px-10 pb-16 md:pb-20 pt-36">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6 animate-[fadeInUp_0.6s_ease_both]">
            <Sparkles className="w-4 h-4 text-brand-gold animate-pulse-slow" aria-hidden="true" />
            <span
              className="font-script text-brand-gold text-lg tracking-wide"
              style={{ textShadow: '0 0 20px rgba(217,217,9,0.5)' }}
            >
              Made with Love, Inspired by Legacy.
            </span>
          </div>

          {/* Main headline — Bebas Neue display */}
          <h1
            className="font-display text-hero text-white leading-[0.88] mb-6
                       animate-[fadeInUp_0.7s_0.1s_ease_both] opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            THE SWEETEST
            <br />
            <span className="text-gold-shimmer" aria-label="thing you ever tasted">
              THING YOU
            </span>
            <br />
            <span className="text-brand-purple" style={{ textShadow: '0 0 40px rgba(173,48,194,0.6)' }}>
              EVER TASTED.
            </span>
          </h1>

          {/* Sub-headline */}
          <p
            className="font-body text-brand-lavender text-lg md:text-xl leading-relaxed max-w-xl
                       animate-[fadeInUp_0.7s_0.25s_ease_both] opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            Handcrafted baked goods and artisan candy for every occasion — from intimate family
            gatherings to grand corporate celebrations. Every bite tells a story.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-10
                       animate-[fadeInUp_0.7s_0.4s_ease_both] opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            <Link
              href="/shop"
              className="btn-primary inline-flex items-center justify-center gap-3
                         bg-brand-purple hover:bg-brand-purple-light text-white
                         font-display tracking-widest text-lg uppercase
                         px-10 py-4 rounded-sm transition-all duration-200
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold
                         animate-glow-pulse"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>

            <Link
              href="/#events"
              className="btn-primary inline-flex items-center justify-center gap-3
                         border-2 border-brand-gold/60 text-brand-gold
                         hover:border-brand-gold hover:bg-brand-gold/10
                         font-display tracking-widest text-lg uppercase
                         px-10 py-4 rounded-sm transition-all duration-200
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              Plan Your Event
            </Link>
          </div>

          {/* Social proof micro-stats */}
          <div
            className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/10
                       animate-[fadeInUp_0.7s_0.55s_ease_both] opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            {[
              { value: '2,400+',   label: 'Happy Customers' },
              { value: '150+',     label: 'Custom Events' },
              { value: '5★',       label: 'Average Rating' },
              { value: 'All Hand', label: 'Made, Always' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className="font-display text-2xl text-brand-gold tracking-wide">{value}</span>
                <span className="font-body text-xs text-brand-lavender/60 uppercase tracking-widest mt-1">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1
                   animate-bounce opacity-50"
        aria-hidden="true"
      >
        <span className="font-body text-[9px] uppercase tracking-[0.3em] text-brand-lavender/50">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-brand-purple/60 to-transparent" />
      </div>

      {/* Inline animation keyframes */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity:   0;
            transform: translateY(24px);
          }
          to {
            opacity:   1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
