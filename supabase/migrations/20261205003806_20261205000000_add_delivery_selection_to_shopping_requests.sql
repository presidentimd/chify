/*
# Preserve the selected delivery date and time on errand requests

1. Modified Tables
- `shopping_requests`
- Add `delivery_selection` (text, nullable): the customer-facing formatted value such as `Today at 7:29 AM` or a scheduled date and time.

2. Data Safety
- This is an additive change only. Existing errand requests remain unchanged and keep their current delivery-time category.
- The column is nullable so all existing rows and older submissions remain valid.

3. Security
- Existing row-level security policies and grants on `shopping_requests` remain in place.
- The frontend only uses the existing public submission permission to save this additional request detail.

4. Important Notes
- New submissions include the exact selected delivery value for Admin review.
- Local storage remains a browser-side backup when a network request is unavailable.
*/

ALTER TABLE shopping_requests
ADD COLUMN IF NOT EXISTS delivery_selection text;