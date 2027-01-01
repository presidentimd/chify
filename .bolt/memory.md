# Project memory

## Product intent & audience

- ChiFy Group — shopping & delivery service (chify.com.ng); customer sends a shopping list, a verified Shopper buys and delivers
- Two audiences: customers placing orders, shoppers earning per task
- Services: Market, Supermarket, Foodstuff, Pharmacy, Bulk, Office Shopping
- Pricing model: service charge by load size (NGN 1,500–3,500) + delivery fee by location (NGN 1,000–3,000), each with a full published price list

## Brand personality & voice

- Nigerian-friendly Lagos vibe; professional, trustworthy startup tone ("no market wahala")
- Positioning: Instacart/Jumia/Chowdeck/Glovo analog for shopping lists
- Playful regal touch in greeting: "Your Excellency 👑"
- Goal: instantly recognizable ChiFy brand identity (OPay-green-style association, but purple)

## Visual design & UX direction

- Brand color ChiFy Purple #6C2BD9 (buttons, prices, icons, links); hero bg #F4EFFF; body text #1A1A1A
- Typography: Poppins everywhere
- Header: light purple bg, single centered logo lockup (logo + name + bold caption "Welcome Home! Relax, ChiFy Has Got You."), ~15% smaller than original; menu icon right
- Footer: dark bg, white logo variant
- Product cards: white, rounded; #6C2BD9 price and Add to Cart button with white text
- Mobile-first single-page section layout; no stock photos — gradients, patterns, Lucide icons, illustrated cards
- Floating controls: WhatsApp + "Send Your List" bottom-LEFT; ONLY the platform's existing Netlify badge bottom-RIGHT — never render a project-created badge (duplicate black box bug fixed); single clean line, no overlap
- Greeting card: now slim/compact — small padding, smaller greeting font, ideally one line; light purple-to-white gradient card with purple text, soft shadow, small purple icon box (NOT black). Icon varies by condition/time (☀️/🌤️/🌙/🌧️)
- Greeting text (by Africa/Lagos time): "Good Morning/Afternoon/Evening, Your Excellency 👑" — "Welcome to ChiFy" removed; date + Asaba weather below in smaller grey text ("☀️ 32°C Sunny in Asaba")
- Smooth animations, hover micro-interactions; animated order-status card as hero centerpiece
- Tight vertical rhythm: hero ("Serving Asaba + Environs") sits close under greeting card — avoid stacked header-sized top paddings; only one section carries the header offset
- Rebrand handled via shared theme/header/footer only, no page rebuilds

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react, `@/` alias; `.bolt/prompt` authoritative for global instructions — do not restate here
- Supabase stores orders + shopper applications; forms also saved to localStorage for admin review
- Errand form Send flow (fixed for iPhone ERR_FAILED): Supabase save + silent background email to info@chify.com.ng (Formspree/EmailJS-style; no `mailto:`), always show "Request Sent Successfully". WhatsApp is a separate optional "Also send via WhatsApp" link, never auto-opened
- Shopper form flow: silent email attempt (failures hidden) → always open prefilled `wa.me` → always success message; saved to localStorage + Supabase (`wa.me` allowed there per explicit user request)
- WhatsApp number finalized: `wa.me/2348025029327`; never `api.whatsapp.com`, no extra query params
- Outgoing messages use "NGN" not `₦` (audited clean); "Copy My List" button uses iPhone-compatible clipboard fallback
- Weather: live Open-Meteo API (free, no key) at Asaba coords 6.20, 6.73; emoji weather display, not icon library
- Recent maintenance: fixed build break from pricing page referencing removed legacy price constants; fixed both forms calling `.catch` on a Supabase insert type that doesn't expose it (save silent, never blocks success screen); removed duplicate Netlify badge; slimmed greeting card; fixed double top-padding gap before hero
- Constraint: keep design and last working version; no rewrites when fixing build errors; change only what a task asks
- Test cases: shopper form John / 07031009172 / Asaba / Car; errand "Holland example" on iPhone Safari
- Build, typecheck, lint pass clean

## Open questions & assumptions

- Verify Formspree/EmailJS endpoint is configured in user's account; silent email delivery isn't confirmable client-side
- Location inconsistency: forms reference Asaba, contact says Lagos — clarify served city/areas
- Verify Supabase tables/env match submissions schema
- User must retest "Holland example" on iPhone Safari after Bolt Publish → Update
- Verify floating-button row alignment holds on narrow mobile screens after badge dedupe