/*
# Secure order tracking lookup function

1. New Functions
- `public.track_order(p_code text)` returns tracking_code, status, customer_name, location, created_at for the single order matching the given tracking code, or NULL.
2. Security
- SECURITY DEFINER so the lookup can read the row, but takes only the code as input — customers can never query other people's orders or other columns (phone, address, list, bank details stay hidden).
- REVOKE EXECUTE from PUBLIC/anon is intentionally NOT done: the function is the public tracking API, limited to these 5 columns and keyed on the secret-ish tracking code.
- Search path pinned for safety.
3. Notes
- Tracking stays safe to expose publicly; the code acts as the capability.
*/

CREATE OR REPLACE FUNCTION public.track_order(p_code text)
RETURNS TABLE (
  tracking_code text,
  status text,
  customer_name text,
  location text,
  created_at timestamptz
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT sr.tracking_code, sr.status, sr.customer_name, sr.location, sr.created_at
  FROM shopping_requests sr
  WHERE sr.tracking_code = upper(trim(p_code))
  LIMIT 1;
$$;

GRANT EXECUTE ON FUNCTION public.track_order(text) TO anon, authenticated;