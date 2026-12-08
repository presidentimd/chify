/*
# Add order tracking to shopping requests

1. Modified Tables
- `shopping_requests`: add nullable columns
  - `tracking_code` (text) — short public code (e.g. CHF-XXXXXX) shown to the customer after submitting a list; unique when present.
  - `status` (text, default 'received') — order tracking status: 'received', 'shopping', 'on_the_way', 'delivered'.
2. Security
- No RLS changes: existing anon INSERT policy stays; a new anon SELECT policy scoped by tracking_code lets customers track their own order with the code, without exposing other rows.
- Grant SELECT (needed for tracking lookups) to anon and authenticated; grants for other verbs already exist.
3. Notes
- Columns are nullable with defaults so existing orders and current inserts keep working unchanged.
- Index on tracking_code for fast tracking lookups.
*/

ALTER TABLE shopping_requests ADD COLUMN IF NOT EXISTS tracking_code text;
ALTER TABLE shopping_requests ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'received';

CREATE UNIQUE INDEX IF NOT EXISTS shopping_requests_tracking_code_key
ON shopping_requests (tracking_code)
WHERE tracking_code IS NOT NULL;

CREATE INDEX IF NOT EXISTS shopping_requests_tracking_code_idx
ON shopping_requests (tracking_code);

DROP POLICY IF EXISTS "anon_track_own_order" ON shopping_requests;
CREATE POLICY "anon_track_own_order"
ON shopping_requests FOR SELECT
TO anon, authenticated
USING (tracking_code IS NOT NULL AND tracking_code = (current_setting('request.headers', true)::json->>'x-tracking-code'));

GRANT SELECT ON shopping_requests TO anon, authenticated;