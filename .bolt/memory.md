# Project memory

## Product intent & audience

- ChiFy Group — shopping & delivery service for Lagos, Nigeria (chify.com.ng)
- Customer sends a shopping list (groceries, foodstuff, household, pharmacy, etc.); ChiFy assigns a verified Shopper who buys and delivers items
- Two audiences: customers placing orders, and shoppers earning per task (up to ₦1,000/task)
- Services offered: Market, Supermarket, Foodstuff, Pharmacy, Bulk, Office Shopping
- Delivery fee starting from ₦1,000, location-dependent; customer pays items + delivery

## Brand personality & voice

- Nigerian-friendly language with Lagos vibe; professional, trustworthy startup tone
- Positioned like Instacart/Jumia/Chowdeck/Glovo but for shopping lists
- Emphasis on transparency, speed, verified shoppers, no "market wahala"
- Brand identity goal: instantly recognizable as ChiFy (analogous to OPay's green association)

## Visual design & UX direction

- Brand color: ChiFy Purple #6C2BD9 for buttons, prices, icons, links, highlights
- Hero background: light purple #F4EFFF; body text #1A1A1A
- Typography: Poppins everywhere
- Header: light purple background; single centered ChiFy logo lockup (logo + name + bold caption "Welcome Home! Relax, ChiFy Has Got You."), sized ~15% smaller than original; menu icon right; balanced on mobile/desktop, no overflow
- Footer: dark background; white ChiFy logo variant
- Product cards: white, rounded; price in #6C2BD9; Add to Cart button #6C2BD9 with white text
- Mobile-first, single-page section-based layout
- No stock photos; gradients, patterns, Lucide icons, illustrated cards
- Floating WhatsApp button on all screens; smooth animations and hover micro-interactions
- Animated order-status card in hero as visual centerpiece

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias to `src/`; `.bolt/prompt` authoritative for global instructions
- Supabase integrated for form persistence (orders + shopper applications)
- Errand form Send flow (fixed for iPhone ERR_FAILED): save to Supabase + silent background email to info@chify.com.ng (Formspree/EmailJS-style; no `mailto:`), always show "Request Sent Successfully". WhatsApp is now a separate optional "Also send via WhatsApp" link, never auto-opened
- WhatsApp number finalized: use `wa.me/2348025029327` (08025029327). Never `api.whatsapp.com`, no extra query params (`&type=phone_number&app_absent=0`)
- Outgoing messages use "NGN" instead of `₦` (project-wide audit passed; no `₦`, `mailto:`, or legacy WhatsApp API host in source or build bundle)
- New "Copy My List" button copies the errand message with iPhone-compatible clipboard fallback
- Shopper form flow unchanged: silent email attempt (failures hidden) → always open prefilled `wa.me` → always success message; saved to localStorage + Supabase. `wa.me` allowed as fallback there per explicit user request
- Every shopper request also saved to localStorage and Supabase so admin can review submissions
- Test cases: shopper form John / 07031009172 / Asaba / Car; errand list "Holland example" on iPhone Safari
- Branding rebrand applied without rebuilding pages — shared theme, header, footer only
- Build, typecheck, lint pass clean; stock photos omitted due to image-service outage — design works without photos

## Open questions & assumptions

- Verify Formspree/EmailJS key/endpoint is configured with the user's account; silent background email means delivery isn't confirmable from the client
- Location inconsistency: forms reference Asaba while contact says Lagos — clarify served city/areas
- Supabase schema/env assumed configured; verify table names match submissions
- Confirm iPhone Safari behavior after user republishes via Bolt Publish → Update (user must retest "Holland example")