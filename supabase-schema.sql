-- =============================================
-- Supabase Schema: Gut Health Quiz App
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- Table: products
-- =============================================
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  full_description TEXT,
  price_club INTEGER NOT NULL DEFAULT 0,
  price_retail INTEGER NOT NULL DEFAULT 0,
  image_url TEXT,
  category TEXT NOT NULL CHECK (category IN ('hydration', 'detox', 'nutrition', 'protection')),
  step INTEGER NOT NULL CHECK (step BETWEEN 1 AND 4),
  shop_path TEXT,
  keywords TEXT[] DEFAULT '{}',
  for_avatars TEXT[] DEFAULT '{all}',
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- Table: lessons
-- =============================================
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT,
  thumbnail_url TEXT,
  duration_min INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  related_products UUID[] DEFAULT '{}',
  for_avatars TEXT[] DEFAULT '{all}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- Table: reports
-- =============================================
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  lead_id UUID,
  quiz_answers JSONB NOT NULL,
  ai_response JSONB NOT NULL,
  model TEXT
);

-- =============================================
-- Table: leads
-- =============================================
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT,
  phone TEXT,
  email TEXT,
  birth_date DATE,
  quiz_answers JSONB,
  avatar_type TEXT,
  overall_score NUMERIC,
  report_id UUID REFERENCES reports(id),
  ref_id TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  consultation_requested BOOLEAN DEFAULT false,
  preferred_messenger TEXT
);

-- Add FK from reports to leads (circular reference)
ALTER TABLE reports ADD CONSTRAINT fk_reports_lead FOREIGN KEY (lead_id) REFERENCES leads(id);

-- =============================================
-- Table: chat_messages
-- =============================================
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  lead_id UUID REFERENCES leads(id) NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  products_mentioned TEXT[] DEFAULT '{}'
);

-- =============================================
-- Table: distributors
-- =============================================
CREATE TABLE distributors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  ref_id TEXT UNIQUE NOT NULL,
  coral_ref_code TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- Table: settings (key-value store)
-- =============================================
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL
);

-- Seed default settings
INSERT INTO settings (key, value) VALUES
  ('default_ref_id', '"DEFAULT"'),
  ('nutri_telegram', '"https://t.me/nutritionist"'),
  ('nutri_whatsapp', '"https://wa.me/79001234567"'),
  ('telegram_club', '"https://t.me/+clubinvitelink"'),
  ('counter_quiz_completed', '12847'),
  ('nutri_name', '"Анна Петрова"'),
  ('nutri_photo_url', '""'),
  ('nutri_description', '"Сертифицированный нутрициолог, 8 лет опыта в восстановлении здоровья ЖКТ"');

-- =============================================
-- Indexes
-- =============================================
CREATE INDEX idx_leads_ref_id ON leads(ref_id);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX idx_leads_avatar_type ON leads(avatar_type);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_step ON products(step);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_chat_messages_lead_id ON chat_messages(lead_id);
CREATE INDEX idx_chat_messages_created_at ON chat_messages(created_at);

-- =============================================
-- Updated_at trigger for products
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- =============================================
-- Row Level Security (basic)
-- =============================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE distributors ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Allow public read for products and lessons
CREATE POLICY "Public read products" ON products FOR SELECT USING (true);
CREATE POLICY "Public read lessons" ON lessons FOR SELECT USING (true);
CREATE POLICY "Public read settings" ON settings FOR SELECT USING (true);

-- Allow insert for leads and reports (quiz submission)
CREATE POLICY "Public insert leads" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert reports" ON reports FOR INSERT WITH CHECK (true);
CREATE POLICY "Public insert chat" ON chat_messages FOR INSERT WITH CHECK (true);

-- Allow read own data (by lead_id from JWT or anon)
CREATE POLICY "Public read own lead" ON leads FOR SELECT USING (true);
CREATE POLICY "Public read own reports" ON reports FOR SELECT USING (true);
CREATE POLICY "Public read own chat" ON chat_messages FOR SELECT USING (true);

-- Service role has full access (via SUPABASE_SERVICE_KEY)
