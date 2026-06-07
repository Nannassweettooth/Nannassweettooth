import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Browser/client-side singleton
export const supabase = createClient(supabaseUrl, supabaseAnon)

// ─── Products ─────────────────────────────────────────────────────────────────

export async function getFeaturedProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(6)

  if (error) throw error
  return data
}

export async function getProductsByCategory(category: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .gt('stock', 0)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getProductBySlug(slug: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) throw error
  return data
}

// ─── Reviews ──────────────────────────────────────────────────────────────────

export async function getReviews(limit = 6) {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('verified', true)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error
  return data
}

// ─── Event Inquiries ──────────────────────────────────────────────────────────

export async function submitEventInquiry(inquiry: {
  name:        string
  email:       string
  phone?:      string
  event_type:  string
  event_date:  string
  guest_count: number
  budget?:     string
  description: string
}) {
  const { data, error } = await supabase
    .from('event_inquiries')
    .insert([{ ...inquiry, status: 'new' }])
    .select()
    .single()

  if (error) throw error
  return data
}

// ─── Newsletter ───────────────────────────────────────────────────────────────

export async function subscribeNewsletter(email: string) {
  const { error } = await supabase
    .from('newsletter_subscribers')
    .upsert([{ email, subscribed_at: new Date().toISOString() }])

  if (error) throw error
  return true
}
