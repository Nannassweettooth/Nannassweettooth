'use client'

import { useState }     from 'react'
import Image            from 'next/image'
import { Calendar, Users, Cake, Building2, CheckCircle } from 'lucide-react'
import toast            from 'react-hot-toast'
import { cn }           from '@/lib/utils'

const EVENT_TYPES = [
  { Icon: Cake,      label: 'Birthday & Celebrations', count: '50–500 guests' },
  { Icon: Calendar,  label: 'Weddings & Anniversaries', count: 'Bespoke packages' },
  { Icon: Building2, label: 'Corporate Events',          count: 'Bulk & branding' },
  { Icon: Users,     label: 'Social Gatherings',         count: 'Any occasion' },
]

export default function EventsSection() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name:        '',
    email:       '',
    phone:       '',
    event_type:  '',
    event_date:  '',
    guest_count: '',
    budget:      '',
    description: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/event-inquiry', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ...form, guest_count: Number(form.guest_count) }),
      })
      if (!res.ok) throw new Error()
      setSubmitted(true)
      toast.success('Inquiry sent! Nanna will be in touch shortly 💜')
    } catch {
      toast.error('Something went wrong. Please email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="events"
      className="section-pad bg-brand-night relative overflow-hidden"
      aria-labelledby="events-heading"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="https://placehold.co/1600x900/0D0014/2D1B4E?text=Event+Backdrop"
          alt=""
          fill
          className="object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-night via-brand-night/95 to-brand-night/70" />
      </div>

      {/* Red accent glow */}
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F20404 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* Left — content */}
          <div>
            <span className="font-script text-brand-gold/70 text-lg block mb-3">
              Celebrate in Style
            </span>
            <h2
              id="events-heading"
              className="font-display text-display text-white leading-none mb-6"
            >
              YOUR SWEETEST
              <span className="block text-brand-red" style={{ textShadow: '0 0 30px rgba(242,4,4,0.4)' }}>
                MOMENTS.
              </span>
            </h2>

            <p className="font-body text-brand-lavender/80 text-base leading-relaxed max-w-lg mb-10">
              Whether you're planning an intimate birthday dinner, a 400-guest wedding reception,
              or a corporate gifting campaign — Nanna's handles every detail of your dessert table
              with the same love that goes into every single bite.
            </p>

            {/* Event types */}
            <ul className="space-y-4" role="list">
              {EVENT_TYPES.map(({ Icon, label, count }) => (
                <li
                  key={label}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 flex-shrink-0 rounded-sm bg-brand-purple/20 border border-brand-purple/30
                               flex items-center justify-center text-brand-purple
                               group-hover:bg-brand-purple/30 transition-colors"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-display tracking-wide text-sm text-white block">{label}</span>
                    <span className="font-body text-xs text-brand-lavender/50">{count}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Inquiry form */}
          <div
            className="bg-brand-night-mid border border-brand-purple/20 rounded-sm p-8 lg:p-10"
            style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.5), 0 0 40px rgba(173,48,194,0.05)' }}
          >
            {submitted ? (
              <div className="flex flex-col items-center text-center py-8 gap-4">
                <div
                  className="w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/30
                             flex items-center justify-center"
                >
                  <CheckCircle className="w-8 h-8 text-brand-gold" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl text-white tracking-wide">
                  We've Got It!
                </h3>
                <p className="font-body text-brand-lavender/70 text-sm leading-relaxed max-w-xs">
                  Nanna will review your inquiry and reach out within 24 hours with a personalised quote.
                </p>
                <p className="font-script text-brand-gold/60 text-sm mt-2">
                  Made with Love, Inspired by Legacy.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-display text-xl tracking-widest text-white uppercase mb-6">
                  Plan Your Event
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4" aria-label="Event inquiry form">

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      label="Your Name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Smith"
                    />
                    <FormField
                      label="Email Address"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="jane@email.com"
                    />
                  </div>

                  {/* Phone + Event Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      label="Phone (optional)"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+44 7700 000000"
                    />
                    <div>
                      <label className="block font-body text-xs uppercase tracking-widest text-brand-lavender/60 mb-2">
                        Event Type <span className="text-brand-red" aria-hidden="true">*</span>
                      </label>
                      <select
                        name="event_type"
                        value={form.event_type}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3
                                   font-body text-sm text-white placeholder:text-brand-lavender/40
                                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold
                                   hover:border-brand-purple/50 transition-colors"
                      >
                        <option value="" disabled>Select type…</option>
                        <option value="birthday">Birthday & Celebration</option>
                        <option value="wedding">Wedding & Anniversary</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="baby-shower">Baby Shower</option>
                        <option value="holiday">Holiday Party</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Date + Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      label="Event Date"
                      name="event_date"
                      type="date"
                      value={form.event_date}
                      onChange={handleChange}
                      required
                    />
                    <FormField
                      label="Number of Guests"
                      name="guest_count"
                      type="number"
                      value={form.guest_count}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 80"
                      min="1"
                    />
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block font-body text-xs uppercase tracking-widest text-brand-lavender/60 mb-2">
                      Approximate Budget
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3
                                 font-body text-sm text-white
                                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold
                                 hover:border-brand-purple/50 transition-colors"
                    >
                      <option value="">Prefer not to say</option>
                      <option value="under-200">Under £200</option>
                      <option value="200-500">£200 – £500</option>
                      <option value="500-1000">£500 – £1,000</option>
                      <option value="1000-2500">£1,000 – £2,500</option>
                      <option value="2500+">£2,500+</option>
                    </select>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block font-body text-xs uppercase tracking-widest text-brand-lavender/60 mb-2">
                      Tell Nanna About It <span className="text-brand-red" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Share your vision — flavours, theme, dietary needs, special requests…"
                      className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3
                                 font-body text-sm text-white placeholder:text-brand-lavender/40
                                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold
                                 hover:border-brand-purple/50 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={cn(
                      'btn-primary w-full bg-brand-purple text-white font-display tracking-widest',
                      'text-base uppercase py-4 rounded-sm transition-all duration-200',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                      loading
                        ? 'opacity-60 cursor-not-allowed'
                        : 'hover:bg-brand-purple-light'
                    )}
                  >
                    {loading ? 'Sending…' : 'Send Inquiry'}
                  </button>

                  <p className="font-body text-xs text-brand-lavender/40 text-center">
                    We reply within 24 hours. No commitment required.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Reusable form field ──────────────────────────────────────────────────────

function FormField({
  label,
  name,
  type,
  value,
  onChange,
  placeholder,
  required,
  min,
}: {
  label:       string
  name:        string
  type:        string
  value:       string
  onChange:    (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  required?:   boolean
  min?:        string
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block font-body text-xs uppercase tracking-widest text-brand-lavender/60 mb-2"
      >
        {label}
        {required && <span className="text-brand-red ml-1" aria-hidden="true">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3
                   font-body text-sm text-white placeholder:text-brand-lavender/40
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold
                   hover:border-brand-purple/50 transition-colors"
      />
    </div>
  )
}
