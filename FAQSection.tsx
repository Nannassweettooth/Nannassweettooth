'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

const FAQS = [
  {
    question: 'Can I place a custom order with specific flavours, colours, or dietary requirements?',
    answer:   'Absolutely — custom orders are Nanna\'s speciality. Whether you need a vegan sponge, nut-free candy, a colour-matched dessert table, or a specific flavour combination, we\'ll work with you to get it exactly right. Just use the Event Inquiry form or contact us directly.',
  },
  {
    question: 'How far in advance should I place my event order?',
    answer:   'For large events (50+ guests), we recommend at least 3–4 weeks notice. For standard orders and smaller celebrations, 1–2 weeks is usually sufficient. During peak periods (Christmas, Valentine\'s Day, summer), we recommend booking earlier. We\'ll always tell you honestly whether we can accommodate a last-minute request.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:   'We accept all major debit and credit cards via Stripe, PayPal, Revolut Pay, and Stripe Link (for Apple Pay and Google Pay). All transactions are fully encrypted and secure. For large event orders, we can also arrange bank transfer — just ask.',
  },
  {
    question: 'Do you offer nationwide delivery? What are the shipping times?',
    answer:   'Yes! We ship across the UK with next-day and 2–3 day standard options. All orders are carefully packaged in insulated boxes to ensure they arrive in perfect condition. Local collection is also available. Exact delivery costs are calculated at checkout based on your order size and location.',
  },
  {
    question: 'Are your products suitable for allergies and dietary restrictions?',
    answer:   'Many of our products contain common allergens (gluten, dairy, eggs, nuts). However, we do offer specific allergen-free options — please always check product listings or contact us directly before ordering. We take allergen management seriously and follow strict kitchen protocols.',
  },
  {
    question: 'Do you do corporate or bulk orders? Can we add our company branding?',
    answer:   'Yes — corporate gifting is one of our most popular services. We can produce branded boxes, custom flavour selections, and bulk orders for teams of any size. Get in touch via the Event Inquiry form with your requirements and we\'ll put together a tailored quote.',
  },
  {
    question: 'What\'s your returns or refund policy?',
    answer:   'Because our products are handmade and perishable, we cannot accept general returns. However, if anything arrives damaged or not as described, we will always make it right — either with a replacement or a full refund. Just contact us within 24 hours of delivery with photos.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i))

  return (
    <section
      id="faq"
      className="section-pad bg-brand-night relative overflow-hidden"
      aria-labelledby="faq-heading"
    >
      <div className="container mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">

          {/* Left — heading */}
          <div className="lg:col-span-2 lg:sticky lg:top-28 lg:self-start">
            <span className="font-script text-brand-gold/70 text-lg block mb-3">
              Got Questions?
            </span>
            <h2
              id="faq-heading"
              className="font-display text-display text-white leading-none mb-6"
            >
              WE'VE GOT
              <span className="block text-brand-purple" style={{ textShadow: '0 0 30px rgba(173,48,194,0.4)' }}>
                ANSWERS.
              </span>
            </h2>
            <p className="font-body text-sm text-brand-lavender/60 leading-relaxed mb-8">
              Can't find what you're looking for? Nanna's always happy to have a chat.
            </p>
            <a
              href="mailto:hello@nannassweettooth.com"
              className="btn-primary inline-flex items-center gap-2
                         border border-brand-purple text-brand-purple
                         hover:bg-brand-purple hover:text-white
                         font-display tracking-widest text-xs uppercase
                         px-6 py-3 rounded-sm transition-colors
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              Email Nanna Directly
            </a>
          </div>

          {/* Right — accordion */}
          <div
            className="lg:col-span-3 divide-y divide-white/10"
            role="list"
            aria-label="Frequently asked questions"
          >
            {FAQS.map(({ question, answer }, i) => {
              const isOpen = openIndex === i

              return (
                <div key={i} role="listitem">
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    className={cn(
                      'w-full flex items-start justify-between gap-4 py-6 text-left',
                      'font-body text-sm leading-relaxed transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm',
                      isOpen ? 'text-white' : 'text-brand-lavender/80 hover:text-white'
                    )}
                  >
                    <span className="font-display tracking-wide text-base flex-1">{question}</span>
                    <span
                      className={cn(
                        'flex-shrink-0 mt-0.5 transition-colors',
                        isOpen ? 'text-brand-purple' : 'text-brand-lavender/40'
                      )}
                      aria-hidden="true"
                    >
                      {isOpen
                        ? <Minus className="w-4 h-4" />
                        : <Plus className="w-4 h-4" />
                      }
                    </span>
                  </button>

                  {/* Answer — animated */}
                  <div
                    className={cn(
                      'overflow-hidden transition-all duration-300',
                      isOpen ? 'max-h-96 pb-6' : 'max-h-0'
                    )}
                    aria-hidden={!isOpen}
                  >
                    <p className="font-body text-sm text-brand-lavender/70 leading-relaxed">
                      {answer}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
