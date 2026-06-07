import Stripe from 'stripe'
import { CartItem }    from '@/types'

export const stripe = new Stripe(process.env.STRIPE_SK!, {
  apiVersion: '2024-04-10',
  appInfo: {
    name:    "Nanna's Sweet Tooth",
    version: '1.0.0',
  },
})

// ─── Checkout Session ─────────────────────────────────────────────────────────

export async function createCheckoutSession({
  items,
  customerEmail,
  successUrl,
  cancelUrl,
  metadata = {},
}: {
  items:         CartItem[]
  customerEmail?: string
  successUrl:    string
  cancelUrl:     string
  metadata?:     Record<string, string>
}) {
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map(
    ({ product, quantity }) => ({
      quantity,
      price_data: {
        currency:     'gbp',
        unit_amount:  Math.round(
          (product.sale_price ?? product.price) * 100
        ),
        product_data: {
          name:        product.name,
          description: product.description,
          images:      [product.image_url],
          metadata: {
            product_id: product.id,
            category:   product.category,
          },
        },
      },
    })
  )

  const session = await stripe.checkout.sessions.create({
    mode:                'payment',
    line_items:          lineItems,
    customer_email:      customerEmail,
    payment_method_types: [
      'card',
      'link',  // Stripe Link
    ],
    billing_address_collection: 'auto',
    shipping_address_collection: {
      allowed_countries: ['GB', 'US', 'CA', 'AU', 'IE'],
    },
    success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url:  cancelUrl,
    metadata: {
      ...metadata,
      source: 'nannas_sweet_tooth_web',
    },
    custom_text: {
      submit: {
        message: 'Made with love by Nanna 💜 — your order will be handcrafted just for you.',
      },
    },
  })

  return session
}

// ─── Payment Intent (for embedded checkout) ───────────────────────────────────

export async function createPaymentIntent({
  amount,
  currency = 'gbp',
  metadata = {},
}: {
  amount:    number
  currency?: string
  metadata?: Record<string, string>
}) {
  const intent = await stripe.paymentIntents.create({
    amount:   Math.round(amount * 100),
    currency,
    automatic_payment_methods: { enabled: true },
    metadata,
  })

  return intent
}

// ─── Webhook Verification ─────────────────────────────────────────────────────

export function constructWebhookEvent(
  body:      string | Buffer,
  signature: string
) {
  return stripe.webhooks.constructEvent(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  )
}
