import { Star, Quote } from 'lucide-react'

const REVIEWS = [
  {
    id:      'r1',
    author:  'Sarah M.',
    rating:   5,
    body:    'Nanna made our wedding cake and three dozen favours. Every single guest asked where they came from. The red velvet was the most emotional thing I\'ve eaten at my own wedding.',
    event:   'Wedding — 180 guests',
    avatar:  'SM',
    color:   'bg-brand-purple/20 text-brand-purple',
  },
  {
    id:      'r2',
    author:  'Marcus O.',
    rating:   5,
    body:    'We ordered a custom corporate gifting package for 60 employees. The branded boxes, the quality of the fudge, the presentation — it was miles above anything you\'d get from a high street baker.',
    event:   'Corporate Gifting',
    avatar:  'MO',
    color:   'bg-brand-gold/10 text-brand-gold',
  },
  {
    id:      'r3',
    author:  'Priya K.',
    rating:   5,
    body:    'The candy jar collection is absolutely perfect for gifting. I\'ve now ordered five times and every batch is just as good as the first. The salted caramel fudge is otherworldly.',
    event:   'Repeat Customer',
    avatar:  'PK',
    color:   'bg-brand-red/10 text-brand-red',
  },
  {
    id:      'r4',
    author:  'James & Lucy T.',
    rating:   5,
    body:    'For our daughter\'s 5th birthday, Nanna made a full unicorn cake and matching cupcakes. The look on her face was priceless. Tasted even better than it looked, which felt impossible.',
    event:   'Birthday Party — 40 children',
    avatar:  'JL',
    color:   'bg-brand-lavender/10 text-brand-lavender',
  },
  {
    id:      'r5',
    author:  'Danielle F.',
    rating:   5,
    body:    'As an event planner, I refer all my clients to Nanna\'s for dessert catering. Reliable, beautiful, and always delivered ahead of schedule. An absolute pleasure to work with.',
    event:   'Event Planner, London',
    avatar:  'DF',
    color:   'bg-brand-purple/20 text-brand-purple',
  },
  {
    id:      'r6',
    author:  'Tom B.',
    rating:   5,
    body:    'Ordered the brownie box on a whim. It arrived next day, beautifully packaged. There were eight brownies. They lasted forty minutes between two people. I regret nothing.',
    event:   'Online Order',
    avatar:  'TB',
    color:   'bg-brand-gold/10 text-brand-gold',
  },
]

export default function ReviewsSection() {
  return (
    <section
      className="section-pad bg-brand-night-mid relative overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      <div className="container mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-end">
          <div>
            <span className="font-script text-brand-gold/70 text-lg block mb-3">
              What People Are Saying
            </span>
            <h2
              id="reviews-heading"
              className="font-display text-display text-white leading-none"
            >
              SWEET WORDS
              <span className="block text-brand-lavender">FROM SWEETER</span>
              <span className="block text-brand-purple" style={{ textShadow: '0 0 30px rgba(173,48,194,0.4)' }}>
                PEOPLE.
              </span>
            </h2>
          </div>

          {/* Aggregate stats */}
          <div className="flex gap-8 lg:justify-end">
            {[
              { value: '2,400+', label: 'Happy Customers' },
              { value: '98%',    label: 'Would Reorder' },
              { value: '5.0★',   label: 'Average Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-display text-3xl text-brand-gold">{value}</div>
                <div className="font-body text-xs text-brand-lavender/50 uppercase tracking-widest mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review cards — irregular masonry-like grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {REVIEWS.map((review, i) => (
            <ReviewCard
              key={review.id}
              review={review}
              featured={i === 0}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

function ReviewCard({
  review,
  featured,
}: {
  review:   typeof REVIEWS[0]
  featured: boolean
}) {
  return (
    <article
      className={`break-inside-avoid bg-brand-night border border-white/10 rounded-sm p-7
                  hover:border-brand-purple/30 transition-colors duration-300 relative
                  ${featured ? 'border-brand-purple/30' : ''}`}
      aria-label={`Review by ${review.author}`}
    >
      {/* Quote icon */}
      <Quote
        className="absolute top-5 right-5 w-8 h-8 text-white/5"
        aria-hidden="true"
      />

      {/* Stars */}
      <div className="flex gap-1 mb-4" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star
            key={i}
            className="w-3.5 h-3.5 text-brand-gold fill-brand-gold"
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Body */}
      <p className="font-body text-sm text-brand-lavender/80 leading-relaxed mb-6">
        "{review.body}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className={`w-9 h-9 rounded-sm flex items-center justify-center
                      font-display text-xs tracking-wide flex-shrink-0 ${review.color}`}
          aria-hidden="true"
        >
          {review.avatar}
        </div>
        <div>
          <div className="font-display tracking-wide text-sm text-white">
            {review.author}
          </div>
          <div className="font-body text-xs text-brand-lavender/40">
            {review.event}
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      {featured && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple to-transparent" />
      )}
    </article>
  )
}
