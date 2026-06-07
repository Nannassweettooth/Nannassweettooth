# 🍰 Nanna's Sweet Tooth — Homepage

> **Made with Love, Inspired by Legacy.**  
> A production-ready Next.js 14 e-commerce homepage for Nanna's Sweet Tooth bakery.

---

## ✨ Tech Stack

| Layer        | Technology                      |
|--------------|---------------------------------|
| Framework    | Next.js 14 (App Router)         |
| Styling      | Tailwind CSS v3                 |
| Database     | Supabase (PostgreSQL)           |
| Auth         | Supabase Auth (optional)        |
| Payments     | Stripe, PayPal, Revolut, Link   |
| State        | Zustand (cart)                  |
| Fonts        | Bebas Neue, Playfair Display, DM Sans, Pacifico |
| Hosting      | Vercel                          |
| Animations   | Framer Motion + CSS             |

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout — fonts, metadata, toaster
│   ├── page.tsx                # Homepage — section assembly
│   ├── globals.css             # Brand variables, animations, utilities
│   ├── api/
│   │   ├── checkout/           # Stripe checkout session creation
│   │   ├── webhooks/stripe/    # Stripe event fulfillment
│   │   ├── event-inquiry/      # Event form submission → Supabase
│   │   └── newsletter/         # Newsletter signup → Supabase
│   └── order/success/          # Post-checkout confirmation page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky nav with cart icon + mobile menu
│   │   ├── CartDrawer.tsx      # Slide-in cart with quantity controls
│   │   └── Footer.tsx          # Full footer with links and payment badges
│   └── sections/
│       ├── HeroSection.tsx     # Full-bleed hero with parallax + stats
│       ├── MarqueeBanner.tsx   # Scrolling brand ticker
│       ├── DifferenceSection.tsx  # 4 value prop grid
│       ├── ProductsSection.tsx    # Tabbed product grid
│       ├── EventsSection.tsx      # Event inquiry form + types
│       ├── ReviewsSection.tsx     # Masonry review cards
│       ├── MerchSection.tsx       # Apparel + digital items
│       ├── HowItWorks.tsx         # 3-step process
│       ├── FAQSection.tsx         # Accordion FAQ
│       ├── NewsletterSection.tsx  # Email capture
│       └── FinalCTA.tsx           # Closing CTA banner
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Browser client + data helpers
│   │   └── server.ts           # Server-side client (service role)
│   ├── stripe/
│   │   └── server.ts           # Checkout session + webhook helpers
│   ├── hooks/
│   │   └── useCart.ts          # Zustand cart store (persisted)
│   └── utils.ts                # cn(), formatPrice(), truncate()
│
└── types/index.ts              # Product, Order, Review, EventInquiry types

supabase/
└── schema.sql                  # Full schema with RLS + seed data
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
# or
yarn install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Stripe
NEXT_PUBLIC_STRIPE_PK=pk_live_...
STRIPE_SK=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID=...

# App
NEXT_PUBLIC_SITE_URL=https://nannassweettooth.com
```

### 3. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `supabase/schema.sql`
3. This creates all tables, RLS policies, triggers, and seed data

### 4. Set up Stripe

1. Get API keys from your [Stripe Dashboard](https://dashboard.stripe.com)
2. Set up a **webhook** pointing to `https://yourdomain.com/api/webhooks/stripe`
3. Subscribe to events: `checkout.session.completed`, `payment_intent.payment_failed`, `charge.refunded`

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🌍 Deployment (Vercel)

### One-click deploy

1. Push repository to GitHub
2. Import into [Vercel](https://vercel.com/new)
3. Add all environment variables in Vercel project settings
4. Vercel auto-detects Next.js — no extra config needed

### Manual CLI

```bash
npm i -g vercel
vercel --prod
```

---

## 💳 Payment Providers

### Stripe + Stripe Link
Stripe Link is enabled by default — users who've saved cards with Link get one-click checkout.
Set `NEXT_PUBLIC_STRIPE_PK` and `STRIPE_SK` from your Stripe dashboard.

### PayPal
To enable PayPal on the checkout page, integrate `@paypal/react-paypal-js`:
```tsx
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js"
```
Set `NEXT_PUBLIC_PAYPAL_CLIENT_ID` from [developer.paypal.com](https://developer.paypal.com).

### Revolut Pay
Revolut Pay uses their Merchant API. Install the Revolut SDK and integrate at checkout.
Documentation: [developer.revolut.com](https://developer.revolut.com/docs/merchant)

---

## 🎨 Brand Tokens

| Token          | Hex       | Usage                          |
|----------------|-----------|--------------------------------|
| `brand-purple` | `#AD30C2` | Primary CTA, icons, glows      |
| `brand-white`  | `#FFFFFF` | Body text, backgrounds         |
| `brand-black`  | `#000000` | Deep blacks                    |
| `brand-red`    | `#F20404` | Sale badges, accents           |
| `brand-gold`   | `#D9D909` | Prices, shimmer text, CTA      |
| `brand-lavender`| `#CEB5DD`| Secondary text, subtle fills   |
| `brand-night`  | `#0D0014` | Page background                |
| `brand-night-mid`| `#160B20`| Card/section backgrounds       |

**Fonts:**
- **Bebas Neue** — Display headings (`font-display`)
- **Playfair Display** — Editorial headings (`font-heading`)
- **DM Sans** — Body text (`font-body`)
- **Pacifico** — Script accents (`font-script`)

---

## ♿ Accessibility

- WCAG AA contrast ratios met across all text/background combinations
- All interactive elements have visible `:focus-visible` outlines (gold, 2px)
- ARIA roles: `banner`, `navigation`, `main`, `dialog`, `contentinfo`
- Screen reader labels on icon-only buttons
- `aria-live` regions for cart quantity updates
- Semantic HTML throughout (`<article>`, `<section>`, `<nav>`, `<aside>`)
- Mobile menu uses `aria-expanded` and `aria-controls`

---

## 📦 Next Steps

- [ ] `/shop` — full product catalogue with filtering + pagination
- [ ] `/shop/[slug]` — individual product pages with image galleries
- [ ] `/merch` — apparel + digital downloads page
- [ ] `/about` — Nanna's story page
- [ ] `/contact` — dedicated contact page
- [ ] Supabase Auth — account creation + order history
- [ ] Email notifications (Resend or SendGrid)
- [ ] SEO — sitemap.xml, structured data (JSON-LD)
- [ ] Analytics — Vercel Analytics or Plausible
- [ ] Revolut & PayPal integration on checkout page
