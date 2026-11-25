/*
# Create ChiFy shopping list requests and shopper applications

1. New Tables
- `shopping_requests`: customers send their shopping list to ChiFy.
  - id (uuid, primary key)
  - customer_name (text, not null)
  - phone (text, not null)
  - whatsapp (text, not null)
  - delivery_address (text, not null)
  - shopping_list (text, not null)
  - budget (text, nullable)
  - delivery_time (text: 'urgent' | 'today' | 'schedule')
  - status (text, default 'pending')
  - created_at (timestamp)
- `shopper_applications`: people applying to become ChiFy Shoppers.
  - id (uuid, primary key)
  - name (text, not null)
  - phone (text, not null)
  - area (text, not null)
  - transport (text: 'bike' | 'car' | 'keke' | 'foot')
  - status (text, default 'pending')
  - created_at (timestamp)
2. Security
- Enable RLS on both tables.
- Grant INSERT to anon + authenticated (public submission forms, no sign-in).
- Grant SELECT to authenticated service users only via policies; anon can only insert.
- These are intentionally public submission tables: anyone can submit, no one can read others' submissions via anon.
*/

CREATE TABLE IF NOT EXISTS shopping_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  phone text NOT NULL,
  whatsapp text NOT NULL,
  delivery_address text NOT NULL,
  shopping_list text NOT NULL,
  budget text,
  delivery_time text NOT NULL DEFAULT 'today',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE shopping_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON shopping_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_shopping_requests" ON shopping_requests;
CREATE POLICY "anon_insert_shopping_requests"
ON shopping_requests FOR INSERT
TO anon, authenticated WITH CHECK (true);

CREATE TABLE IF NOT EXISTS shopper_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  area text NOT NULL,
  transport text NOT NULL DEFAULT 'bike',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE shopper_applications ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON shopper_applications TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_shopper_applications" ON shopper_applications;
CREATE POLICY "anon_insert_shopper_applications"
ON shopper_applications FOR INSERT
TO anon, authenticated WITH CHECK (true);
