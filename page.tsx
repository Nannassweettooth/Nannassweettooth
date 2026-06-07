import { Suspense }       from 'react'
import Navbar            from '@/components/layout/Navbar'
import CartDrawer        from '@/components/layout/CartDrawer'
import Footer            from '@/components/layout/Footer'
import HeroSection       from '@/components/sections/HeroSection'
import MarqueeBanner     from '@/components/sections/MarqueeBanner'
import DifferenceSection from '@/components/sections/DifferenceSection'
import ProductsSection   from '@/components/sections/ProductsSection'
import EventsSection     from '@/components/sections/EventsSection'
import ReviewsSection    from '@/components/sections/ReviewsSection'
import MerchSection      from '@/components/sections/MerchSection'
import HowItWorks        from '@/components/sections/HowItWorks'
import FAQSection        from '@/components/sections/FAQSection'
import FinalCTA          from '@/components/sections/FinalCTA'
import NewsletterSection from '@/components/sections/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <CartDrawer />

      <main>
        {/* 1 — Hero */}
        <HeroSection />

        {/* 2 — Marquee ticker */}
        <MarqueeBanner />

        {/* 3 — The Nanna Difference */}
        <DifferenceSection />

        {/* 4 — Signature Products */}
        <Suspense fallback={<div className="h-96 bg-brand-night-mid animate-pulse" />}>
          <ProductsSection />
        </Suspense>

        {/* 5 — Events */}
        <EventsSection />

        {/* 6 — Social Proof / Reviews */}
        <Suspense fallback={null}>
          <ReviewsSection />
        </Suspense>

        {/* 7 — Merch Corner */}
        <MerchSection />

        {/* 8 — How It Works */}
        <HowItWorks />

        {/* 9 — FAQ */}
        <FAQSection />

        {/* 10 — Newsletter */}
        <NewsletterSection />

        {/* 11 — Final CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}
