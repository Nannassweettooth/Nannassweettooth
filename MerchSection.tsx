import Image from 'next/image'
import Link  from 'next/link'
import { ArrowRight, Download, Shirt, Sparkles } from 'lucide-react'

const MERCH_ITEMS = [
  {
    id:       'm1',
    name:     "Nanna's Legacy Hoodie",
    subtitle: 'Unisex heavyweight fleece — Limited colourway',
    price:    '£45.00',
    tag:      'Apparel',
    icon:     Shirt,
    image:    'https://placehold.co/500x600/2D1B4E/AD30C2?text=Legacy+Hoodie',
    isNew:    true,
    href:     '/merch/legacy-hoodie',
  },
  {
    id:       'm2',
    name:     'Sweet Tooth Tee',
    subtitle: 'Organic cotton — Nanna x Local Artist Collab',
    price:    '£28.00',
    tag:      'Collab',
    icon:     Sparkles,
    image:    'https://placehold.co/500x600/160B20/D9D909?text=Sweet+Tooth+Tee',
    isNew:    false,
    href:     '/merch/sweet-tooth-tee',
  },
  {
    id:       'm3',
    name:     'Nanna\'s Recipe E-Book',
    subtitle: '24 signature recipes — Instant digital download',
    price:    '£9.99',
    tag:      'Digital',
    icon:     Download,
    image:    'https://placehold.co/500x600/0D0014/CEB5DD?text=Recipe+eBook',
    isNew:    true,
    href:     '/shop/recipe-ebook',
  },
]

export default function MerchSection() {
  return (
    <section
      className="section-pad bg-brand-night relative overflow-hidden"
      aria-labelledby="merch-heading"
    >
      {/* Gold glow top-right */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle at top right, #D9D909 0%, transparent 65%)' }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-script text-brand-gold/70 text-lg block mb-3">
              Wear The Love
            </span>
            <h2
              id="merch-heading"
              className="font-display text-display text-white leading-none"
            >
              THE MERCH
              <span className="block text-brand-gold" style={{ textShadow: '0 0 30px rgba(217,217,9,0.3)' }}>
                CORNER.
              </span>
            </h2>
          </div>
          <Link
            href="/merch"
            className="self-start font-display tracking-widest text-sm uppercase
                       text-brand-lavender hover:text-brand-gold border-b border-brand-lavender/30
                       hover:border-brand-gold transition-all duration-200 pb-0.5
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
          >
            View Full Collection →
          </Link>
        </div>

        {/* Grid — left big + two stacked right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Featured item — large */}
          <MerchCard item={MERCH_ITEMS[0]} large />

          {/* Two smaller items stacked */}
          <div className="flex flex-col gap-6">
            {MERCH_ITEMS.slice(1).map((item) => (
              <MerchCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Collab callout */}
        <div
          className="mt-12 p-8 border border-brand-gold/20 rounded-sm bg-brand-gold/5
                     flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-display text-xl tracking-wide text-white mb-1">
              Interested in a Collab?
            </h3>
            <p className="font-body text-sm text-brand-lavender/70 max-w-md">
              Nanna's is always open to partnering with local artists, designers, and brands
              that share our values. Let's make something beautiful together.
            </p>
          </div>
          <Link
            href="/contact?subject=collab"
            className="btn-primary inline-flex items-center gap-3 flex-shrink-0
                       bg-brand-gold text-brand-black font-display tracking-widest
                       text-sm uppercase px-8 py-4 rounded-sm hover:bg-brand-gold-bright
                       transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function MerchCard({
  item,
  large = false,
}: {
  item:   typeof MERCH_ITEMS[0]
  large?: boolean
}) {
  const { Icon } = { Icon: item.icon }

  return (
    <article
      className={`group relative bg-brand-night-mid border border-white/10 rounded-sm
                  overflow-hidden hover:border-brand-purple/40 transition-all duration-300
                  flex ${large ? 'flex-col' : 'flex-row'}`}
    >
      {/* Image */}
      <div className={`img-zoom relative flex-shrink-0 ${large ? 'aspect-[4/3]' : 'w-28 sm:w-36'}`}>
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes={large ? '(max-width: 768px) 100vw, 50vw' : '150px'}
        />
        {item.isNew && (
          <span
            className="absolute top-3 left-3 bg-brand-red text-white
                       font-display tracking-wide text-[10px] uppercase
                       px-2.5 py-1 rounded-sm z-10"
          >
            New
          </span>
        )}
      </div>

      {/* Info */}
      <div className={`flex flex-col justify-center ${large ? 'p-7' : 'p-5'}`}>
        {/* Tag */}
        <div className="flex items-center gap-1.5 mb-2">
          <Icon className="w-3 h-3 text-brand-lavender/50" aria-hidden="true" />
          <span className="font-body text-[10px] uppercase tracking-widest text-brand-lavender/50">
            {item.tag}
          </span>
        </div>

        <Link
          href={item.href}
          className={`font-display tracking-wide text-white hover:text-brand-gold
                     transition-colors leading-tight mb-1
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm
                     ${large ? 'text-2xl' : 'text-base'}`}
        >
          {item.name}
        </Link>

        <p className="font-body text-xs text-brand-lavender/60 mb-4">
          {item.subtitle}
        </p>

        <div className="flex items-center justify-between">
          <span className="font-display text-lg text-brand-gold">{item.price}</span>
          <Link
            href={item.href}
            className="font-display tracking-widest text-[10px] uppercase
                       text-brand-purple border border-brand-purple/40 px-4 py-1.5 rounded-sm
                       hover:bg-brand-purple hover:text-white transition-colors
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            Shop
          </Link>
        </div>
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(173,48,194,0.04) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
    </article>
  )
}
