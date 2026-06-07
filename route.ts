import { NextRequest, NextResponse } from 'next/server'
import { createCheckoutSession }    from '@/lib/stripe/server'
import { createServerClient }       from '@/lib/supabase/server'
import type { CartItem }            from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { items, customerEmail }: { items: CartItem[]; customerEmail?: string } = body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'No items provided' },
        { status: 400 }
      )
    }

    // Validate stock in Supabase before creating session
    const supabase = createServerClient()
    for (const { product, quantity } of items) {
      const { data } = await supabase
        .from('products')
        .select('stock, name')
        .eq('id', product.id)
        .single()

      if (!data || data.stock < quantity) {
        return NextResponse.json(
          { error: `Sorry, "${product.name}" doesn't have enough stock. Please adjust your cart.` },
          { status: 409 }
        )
      }
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

    const session = await createCheckoutSession({
      items,
      customerEmail,
      successUrl: `${siteUrl}/order/success`,
      cancelUrl:  `${siteUrl}/shop`,
      metadata: {
        item_count: String(items.length),
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('[CHECKOUT_ERROR]', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
