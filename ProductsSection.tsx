'use client'

import { useState }       from 'react'
import Image              from 'next/image'
import Link               from 'next/link'
import { ShoppingBag, Tag, Star } from 'lucide-react'
import toast              from 'react-hot-toast'
import { useCart }        from '@/lib/hooks/useCart'
import { formatPrice, cn } from '@/lib/utils'
import type { Product }   from '@/types'

// ─── Static seed data (replace with Supabase fetch in production) ─────────────

const FEATURED_PRODUCTS: Product[] = [
  {
    id:          'p1',
    slug:        'classic-velvet-cake',
    name:        'Classic Red Velvet Layer Cake',
    description: 'Six layers of buttery velvet sponge, cream cheese frosting, finished with gold-dusted cocoa crumble.',
    price:       42.00,
    category:    'baked-goods',
    image_url:   'https://placehold.co/600x600/2D1B4E/FF6B6B?text=Red+Velvet+Cake',
    stock:       8,
    is_featured: true,
    is_custom:   true,
    tags:        ['cake', 'bestseller', 'custom'],
    created_at:  '2024-01-01',
  },
  {
    id:          'p2',
    slug:        'hand-poured-artisan-fudge',
    name:        'Artisan Hand-Poured Fudge Box',
    description: 'Six flavours: salted caramel, dark chocolate, peanut butter swirl, vanilla bean, raspberry, and mint chocolate.',
    price:       18.50,
    sale_price:  14.99,
    category:    'candy',
    image_url:   'https://placehold.co/600x600/2D1B4E/D9D909?text=Fudge+Box',
    stock:       25,
    is_featured: true,
    is_custom:   false,
    tags:        ['candy', 'gift', 'sale'],
    created_at:  '2024-01-01',
  },
  {
    id:          'p3',
    slug:        'nanna-signature-brownies',
    name:        "Nanna's Signature Fudge Brownies",
    description: 'Dense, dark, dangerously chocolatey. Baked in small batches and cut thick the way brownies were meant to be.',
    price:       12.00,
    category:    'baked-goods',
    image_url:   'https://placehold.co/600x600/2D1B4E/CEB5DD?text=Fudge+Brownies',
    stock:       15,
    is_featured: true,
    is_custom:   false,
    tags:        ['brownie', 'bestseller'],
    created_at:  '2024-01-01',
  },
  {
    id:          'p4',
    slug:        'sweet-tooth-candy-jars',
    name:        'Sweet Tooth Candy Jar Collection',
    description: 'A curated jar of hand-made candy: lollipops, rock sugar, pralines, and fruit jellies. Perfect for gifting.',
    price:       22.00,
    category:    'candy',
    image_url:   'https://placehold.co/600x600/2D1B4E/AD30C2?text=Candy+Jar',
    stock:       30,
    is_featured: true,
    is_custom:   false,
    tags:        ['candy', 'gift', 'jar'],
    created_at:  '2024-01-01',
  },
  {
    id:          'p5',
    slug:        'celebration-macaron-tower',
    name:        'Celebration Macaron Tower',
    description: 'Twelve shells in seasonal flavours, hand-piped and colour-matched to your event palette. Call ahead to customise.',
    price:       36.00,
    category:    'baked-goods',
    image_url:   'https://placehold.co/600x600/2D1B4E/F20404?text=Macaron+Tower',
    stock:       5,
    is_featured: true,
    is_custom:   true,
    tags:        ['macaron', 'event', 'custom'],
    created_at:  '2024-01-01',
  },
  {
    id:          'p6',
    slug:        'holiday-spice-cookie-tin',
    name:        'Holiday Spice Cookie Tin',
    description: 'A festive tin of gingerbread, snickerdoodles, royal-iced sugar cookies, and shortbread. 24 pieces.',
    price:       28.00,
    category:    'seasonal',
    image_url:   'https://placehold.co/600x600/2D1B4E/D9D909?text=Cookie+Tin',
    stock:       12,
    is_featured: true,
    is_custom:   false,
    tags:        ['cookie', 'seasonal', 'gift'],
    created_at:  '2024-01-01',
  },
]

const CATEGORIES = [
  { key: 'all',         label: 'All Treats' },
  { key: 'baked-goods', label: 'Baked Goods' },
  { key: 'candy',       label: 'Candy' },
  { key: 'seasonal',    label: 'Seasonal' },
]

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState('all')
  const { addItem }               = useCart()

  const filtered =
    activeTab === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === activeTab)

  return (
    <section
      className="section-pad bg-brand-night-mid relative overflow-hidden"
      aria-labelledby="products-heading"
    >
      {/* Background detail */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 40% at 100% 50%, rgba(173,48,194,0.08) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-script text-brand-gold/70 text-lg block mb-3">
              Fresh From The Kitchen
            </span>
            <h2
              id="products-heading"
              className="font-display text-display text-white leading-none"
            >
              SIGNATURE
              <span className="block text-brand-gold" style={{ textShadow: '0 0 30px rgba(217,217,9,0.3)' }}>
                CREATIONS.
              </span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="self-start md:self-auto font-display tracking-widest text-sm uppercase
                       text-brand-lavender hover:text-brand-gold border-b border-brand-lavender/30
                       hover:border-brand-gold transition-all duration-200 pb-0.5
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
          >
            View All Products →
          </Link>
        </div>

        {/* Category tabs */}
        <div
          className="flex gap-1 mb-10 bg-white/5 p-1 rounded-sm w-fit"
          role="tablist"
          aria-label="Product categories"
        >
          {CATEGORIES.map(({ key, label }) => (
            <button
              key={key}
              role="tab"
              aria-selected={activeTab === key}
              onClick={() => setActiveTab(key)}
              className={cn(
                'font-display tracking-widest text-xs uppercase px-5 py-2.5 rounded-sm transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                activeTab === key
                  ? 'bg-brand-purple text-white shadow-neon-purple'
                  : 'text-brand-lavender/60 hover:text-brand-lavender'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="tabpanel"
          aria-label={`${CATEGORIES.find((c) => c.key === activeTab)?.label} products`}
        >
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => {
                addItem(product)
                toast.success(`${product.name} added to cart 🍬`)
              }}
            />
          ))}
        </div>

        {/* View more CTA */}
        <div className="text-center mt-14">
          <Link
            href="/shop"
            className="btn-primary inline-flex items-center gap-3
                       border border-brand-purple text-brand-purple
                       hover:bg-brand-purple hover:text-white
                       font-display tracking-widest text-sm uppercase
                       px-10 py-4 rounded-sm transition-all duration-200
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            Explore Full Shop
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({
  product,
  onAddToCart,
}: {
  product:     Product
  onAddToCart: () => void
}) {
  const price    = product.sale_price ?? product.price
  const onSale   = !!product.sale_price
  const isCustom = product.is_custom

  return (
    <article
      className="product-card group bg-[#160B20] border border-white/10 rounded-sm overflow-hidden
                 hover:border-brand-purple/50 flex flex-col"
      aria-label={product.name}
    >
      {/* Image */}
      <div className="relative img-zoom aspect-square bg-brand-night overflow-hidden">
        <Image
          src={product.image_url}
          alt={`${product.name} — ${product.description}`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {onSale && (
            <span className="bg-brand-red text-white font-display tracking-wide text-[10px] uppercase px-2.5 py-1 rounded-sm">
              Sale
            </span>
          )}
          {isCustom && (
            <span className="bg-brand-purple text-white font-display tracking-wide text-[10px] uppercase px-2.5 py-1 rounded-sm">
              Customisable
            </span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="bg-brand-gold/20 border border-brand-gold/50 text-brand-gold font-body text-[10px] px-2.5 py-1 rounded-sm">
              Only {product.stock} left
            </span>
          )}
        </div>

        {/* Quick add overlay */}
        <div
          className="absolute inset-0 bg-brand-night/80 flex items-center justify-center
                     opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        >
          <button
            onClick={onAddToCart}
            className="btn-primary bg-brand-purple text-white font-display tracking-widest
                       text-sm uppercase px-8 py-3 rounded-sm hover:bg-brand-purple-light
                       transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">
        {/* Tags */}
        {product.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 font-body text-[10px] uppercase tracking-widest
                       text-brand-lavender/50 mb-2"
          >
            <Tag className="w-2.5 h-2.5" aria-hidden="true" />
            {tag}
          </span>
        ))}

        <Link
          href={`/shop/${product.slug}`}
          className="font-display text-lg tracking-wide text-white hover:text-brand-gold
                     transition-colors leading-tight mb-2
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
        >
          {product.name}
        </Link>

        <p className="font-body text-sm text-brand-lavender/60 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl text-brand-gold">
              {formatPrice(price)}
            </span>
            {onSale && (
              <s className="font-body text-sm text-brand-lavender/40">
                {formatPrice(product.price)}
              </s>
            )}
          </div>

          <button
            onClick={onAddToCart}
            className="p-2.5 rounded-sm border border-brand-purple/40 text-brand-purple
                       hover:bg-brand-purple hover:text-white hover:border-brand-purple
                       transition-all duration-200
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
