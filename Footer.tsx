import Link                from 'next/link'
import { Instagram, Facebook, Twitter } from 'lucide-react'

const SHOP_LINKS = [
  { label: 'Baked Goods',     href: '/shop/baked-goods' },
  { label: 'Candy & Sweets',  href: '/shop/candy' },
  { label: 'Seasonal Picks',  href: '/shop/seasonal' },
  { label: 'Merch & Apparel', href: '/merch' },
  { label: 'Digital Items',   href: '/shop/digital' },
]

const COMPANY_LINKS = [
  { label: 'About Nanna',  href: '/about' },
  { label: 'Our Story',    href: '/about#story' },
  { label: 'Events',       href: '/#events' },
  { label: 'Collabs',      href: '/collabs' },
  { label: 'Wholesale',    href: '/wholesale' },
]

const SUPPORT_LINKS = [
  { label: 'FAQ',              href: '/#faq' },
  { label: 'Shipping Policy',  href: '/shipping' },
  { label: 'Returns',          href: '/returns' },
  { label: 'Contact Us',       href: '/contact' },
  { label: 'Custom Orders',    href: '/events' },
]

export default function Footer() {
  return (
    <footer
      className="bg-brand-night border-t border-brand-purple/20 pt-16 pb-8"
      role="contentinfo"
    >
      <div className="container mx-auto px-6 lg:px-10">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

          {/* Brand column (spans 2 on lg) */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <span className="font-display text-4xl text-brand-purple tracking-wide block">
                NANNA'S
              </span>
              <span className="font-script text-xl text-brand-gold">
                Sweet Tooth
              </span>
            </div>
            <p className="font-body text-sm text-brand-lavender/70 max-w-xs leading-relaxed">
              Handcrafted baked goods, artisan candy, and custom event confections — made with love in
              every batch, inspired by generations of family recipes.
            </p>
            <p className="font-script text-brand-lavender/50 text-sm italic">
              "Made with Love, Inspired by Legacy."
            </p>

            {/* Social */}
            <div className="flex gap-4 pt-2">
              {[
                { Icon: Instagram, href: 'https://instagram.com', label: 'Follow us on Instagram' },
                { Icon: Facebook,  href: 'https://facebook.com',  label: 'Follow us on Facebook' },
                { Icon: Twitter,   href: 'https://twitter.com',   label: 'Follow us on Twitter' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-sm border border-brand-purple/30 flex items-center justify-center
                             text-brand-lavender hover:text-white hover:border-brand-purple
                             hover:bg-brand-purple/20 transition-all duration-200
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <FooterColumn title="Shop" links={SHOP_LINKS} />

          {/* Company links */}
          <FooterColumn title="Company" links={COMPANY_LINKS} />

          {/* Support links */}
          <FooterColumn title="Support" links={SUPPORT_LINKS} />
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-brand-lavender/40 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Nanna's Sweet Tooth. All rights reserved.
            <span className="mx-2">·</span>
            Made with 💜 and a whole lot of butter.
          </p>

          <div className="flex gap-6">
            {[
              { label: 'Privacy Policy',  href: '/privacy' },
              { label: 'Terms of Service', href: '/terms' },
              { label: 'Cookie Policy',   href: '/cookies' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="font-body text-xs text-brand-lavender/40 hover:text-brand-lavender
                           transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded-sm"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Payment icons row */}
        <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
          {['Visa', 'Mastercard', 'Amex', 'PayPal', 'Revolut', 'Apple Pay', 'Google Pay'].map((p) => (
            <span
              key={p}
              className="font-body text-[10px] uppercase tracking-widest
                         px-2.5 py-1 rounded-sm border border-white/10
                         text-brand-lavender/40"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <nav aria-label={`${title} links`}>
      <h3 className="font-display tracking-widest text-sm uppercase text-white mb-5">
        {title}
      </h3>
      <ul className="space-y-3" role="list">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="font-body text-sm text-brand-lavender/60 hover:text-brand-lavender
                         transition-colors focus-visible:outline-none focus-visible:ring-1
                         focus-visible:ring-brand-gold rounded-sm"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
