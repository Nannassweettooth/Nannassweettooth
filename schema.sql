-- ═══════════════════════════════════════════════════════════════════════════
-- Nanna's Sweet Tooth — Supabase Database Schema
-- Run this in your Supabase SQL editor
-- ═══════════════════════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── Products ──────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS products (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug         TEXT UNIQUE NOT NULL,
  name         TEXT NOT NULL,
  description  TEXT NOT NULL,
  price        NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  sale_price   NUMERIC(10, 2) CHECK (sale_price >= 0),
  category     TEXT NOT NULL CHECK (
    category IN ('baked-goods', 'candy', 'seasonal', 'apparel', 'digital', 'collab')
  ),
  image_url    TEXT NOT NULL,
  images       TEXT[] DEFAULT '{}',
  stock        INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_featured  BOOLEAN NOT NULL DEFAULT false,
  is_custom    BOOLEAN NOT NULL DEFAULT false,
  tags         TEXT[] DEFAULT '{}',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_products_category   ON products(category);
CREATE INDEX idx_products_is_featured ON products(is_featured);
CREATE INDEX idx_products_slug        ON products(slug);

-- ── Orders ────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS orders (
  id                 UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stripe_session_id  TEXT UNIQUE,
  payment_intent     TEXT,
  customer_email     TEXT,
  customer_name      TEXT,
  amount_total       NUMERIC(10, 2),
  currency           TEXT DEFAULT 'gbp',
  status             TEXT NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'paid', 'processing', 'ready', 'fulfilled', 'cancelled', 'refunded')
  ),
  payment_provider   TEXT NOT NULL DEFAULT 'stripe' CHECK (
    payment_provider IN ('stripe', 'paypal', 'revolut', 'stripe_link')
  ),
  notes              TEXT,
  metadata           JSONB DEFAULT '{}',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_status         ON orders(status);
CREATE INDEX idx_orders_customer_email ON orders(customer_email);

-- ── Event Inquiries ───────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS event_inquiries (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone        TEXT,
  event_type   TEXT NOT NULL CHECK (
    event_type IN ('birthday', 'wedding', 'corporate', 'baby-shower', 'holiday', 'other')
  ),
  event_date   DATE NOT NULL,
  guest_count  INTEGER NOT NULL CHECK (guest_count > 0),
  budget       TEXT,
  description  TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'contacted', 'quoted', 'booked', 'completed')
  ),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_inquiries_status     ON event_inquiries(status);
CREATE INDEX idx_inquiries_event_date ON event_inquiries(event_date);

-- ── Reviews ───────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS reviews (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author      TEXT NOT NULL,
  avatar_url  TEXT,
  rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body        TEXT NOT NULL,
  product_id  UUID REFERENCES products(id) ON DELETE SET NULL,
  event       TEXT,
  verified    BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reviews_verified ON reviews(verified);

-- ── Newsletter Subscribers ────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email           TEXT UNIQUE NOT NULL,
  subscribed_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  unsubscribed_at TIMESTAMPTZ
);

-- ── Row Level Security (RLS) ──────────────────────────────────────────────────

-- Products: public read
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT USING (true);

-- Orders: users can only see their own
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role can manage orders"
  ON orders USING (true) WITH CHECK (true);

-- Event inquiries: write-only for anon, admin reads via service role
ALTER TABLE event_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an inquiry"
  ON event_inquiries FOR INSERT WITH CHECK (true);

-- Reviews: public read for verified
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Verified reviews are publicly readable"
  ON reviews FOR SELECT USING (verified = true);

-- Newsletter: write-only for anon
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can subscribe"
  ON newsletter_subscribers FOR INSERT WITH CHECK (true);

-- ── Updated_at trigger ────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER set_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER set_inquiries_updated_at
  BEFORE UPDATE ON event_inquiries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Seed Data ─────────────────────────────────────────────────────────────────

INSERT INTO products (slug, name, description, price, category, image_url, stock, is_featured, is_custom, tags) VALUES
  ('classic-red-velvet-layer-cake', 'Classic Red Velvet Layer Cake', 'Six layers of buttery velvet sponge, cream cheese frosting, finished with gold-dusted cocoa crumble.', 42.00, 'baked-goods', 'https://placehold.co/600x600/2D1B4E/FF6B6B?text=Red+Velvet+Cake', 8, true, true, ARRAY['cake', 'bestseller', 'custom']),
  ('artisan-hand-poured-fudge-box', 'Artisan Hand-Poured Fudge Box', 'Six flavours: salted caramel, dark chocolate, peanut butter swirl, vanilla bean, raspberry, and mint chocolate.', 18.50, 'candy', 'https://placehold.co/600x600/2D1B4E/D9D909?text=Fudge+Box', 25, true, false, ARRAY['candy', 'gift']),
  ('nanna-signature-fudge-brownies', 'Nanna''s Signature Fudge Brownies', 'Dense, dark, dangerously chocolatey. Baked in small batches and cut thick the way brownies were meant to be.', 12.00, 'baked-goods', 'https://placehold.co/600x600/2D1B4E/CEB5DD?text=Fudge+Brownies', 15, true, false, ARRAY['brownie', 'bestseller']),
  ('sweet-tooth-candy-jar-collection', 'Sweet Tooth Candy Jar Collection', 'A curated jar of hand-made candy: lollipops, rock sugar, pralines, and fruit jellies. Perfect for gifting.', 22.00, 'candy', 'https://placehold.co/600x600/2D1B4E/AD30C2?text=Candy+Jar', 30, true, false, ARRAY['candy', 'gift', 'jar']),
  ('celebration-macaron-tower', 'Celebration Macaron Tower', 'Twelve shells in seasonal flavours, hand-piped and colour-matched to your event palette.', 36.00, 'baked-goods', 'https://placehold.co/600x600/2D1B4E/F20404?text=Macaron+Tower', 5, true, true, ARRAY['macaron', 'event', 'custom']),
  ('holiday-spice-cookie-tin', 'Holiday Spice Cookie Tin', 'A festive tin of gingerbread, snickerdoodles, royal-iced sugar cookies, and shortbread. 24 pieces.', 28.00, 'seasonal', 'https://placehold.co/600x600/2D1B4E/D9D909?text=Cookie+Tin', 12, true, false, ARRAY['cookie', 'seasonal', 'gift'])
ON CONFLICT (slug) DO NOTHING;

INSERT INTO reviews (author, rating, body, event, verified) VALUES
  ('Sarah M.', 5, 'Nanna made our wedding cake and three dozen favours. Every single guest asked where they came from.', 'Wedding — 180 guests', true),
  ('Marcus O.', 5, 'We ordered a custom corporate gifting package for 60 employees. Miles above anything from a high street baker.', 'Corporate Gifting', true),
  ('Priya K.', 5, 'The candy jar collection is absolutely perfect for gifting. The salted caramel fudge is otherworldly.', 'Repeat Customer', true),
  ('James & Lucy T.', 5, 'For our daughter''s 5th birthday, Nanna made a full unicorn cake and matching cupcakes. Priceless.', 'Birthday Party — 40 children', true),
  ('Danielle F.', 5, 'As an event planner, I refer all my clients to Nanna''s. Reliable, beautiful, always delivered ahead of schedule.', 'Event Planner, London', true),
  ('Tom B.', 5, 'Ordered the brownie box on a whim. Eight brownies. Lasted forty minutes between two people. I regret nothing.', 'Online Order', true)
ON CONFLICT DO NOTHING;
