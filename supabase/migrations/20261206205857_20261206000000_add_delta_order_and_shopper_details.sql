/*
# Add Delta State order pricing and shopper application details

1. Modified Tables
- `shopping_requests`
  - `location` (text, nullable): the selected Delta State town or typed custom town.
  - `location_zone` (text, nullable): the pricing zone selected by the customer.
  - `weight` (text, nullable): the selected load-size option.
  - `service_charge` (integer, nullable): the locked service charge in NGN.
  - `delivery_fee` (integer, nullable): the locked delivery fee in NGN.
  - `total_fees` (integer, nullable): the locked total of service charge plus delivery fee in NGN.
- `shopper_applications`
  - `whatsapp` (text, nullable): the applicant's WhatsApp number.
  - `age` (text, nullable): the applicant's age.
  - `available_days` (text, nullable): the days the applicant can work.
  - `bank_name` (text, nullable): the applicant's bank name.
  - `account_number` (text, nullable): the applicant's bank account number.
  - `account_name` (text, nullable): the applicant's bank account name.

2. Data Safety
- This migration only adds columns and does not remove, rename, or change existing data.
- New columns are nullable so all existing submissions remain valid.

3. Security
- Existing row-level security policies and anon INSERT grants remain in place.
- No new public read access is added.

4. Important Notes
- New errand submissions save the same Delta location and locked fee values shown to the customer.
- New shopper submissions save all application details used to create the WhatsApp message.
*/

ALTER TABLE shopping_requests
  ADD COLUMN IF NOT EXISTS location text,
  ADD COLUMN IF NOT EXISTS location_zone text,
  ADD COLUMN IF NOT EXISTS weight text,
  ADD COLUMN IF NOT EXISTS service_charge integer,
  ADD COLUMN IF NOT EXISTS delivery_fee integer,
  ADD COLUMN IF NOT EXISTS total_fees integer;

ALTER TABLE shopper_applications
  ADD COLUMN IF NOT EXISTS whatsapp text,
  ADD COLUMN IF NOT EXISTS age text,
  ADD COLUMN IF NOT EXISTS available_days text,
  ADD COLUMN IF NOT EXISTS bank_name text,
  ADD COLUMN IF NOT EXISTS account_number text,
  ADD COLUMN IF NOT EXISTS account_name text;