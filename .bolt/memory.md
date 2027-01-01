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
- Header (premium style, fixed height — never increase height): purple gradient bg with soft glowing waves + sparkles, subtle floating animation on decoration only; rounded bottom corners
  - Center lockup: logo pill (unchanged asset, white/glass rounded, soft shadow) and "Welcome Home! Relax, ChiFy Has Got You." glass pill side by side in ONE horizontal centered line, logo pill first, small gap; pills/logo/text sized compact so nothing is cut off or wraps to another line on mobile or desktop; welcome text may wrap into 2 small lines inside its own pill
  - Mobile spacer balances layout so hamburger stays far left while brand remains centered
  - Hamburger in white glass circle button at far left; desktop nav stronger contrast against purple bg
  - "ChiFy" rendered as bold gradient purple text, bigger and centered
- Footer: dark bg, white logo variant
- Product cards: white, rounded; #6C2BD9 price and Add to Cart button with white text
- Mobile-first single-page section layout; no stock photos — gradients, patterns, Lucide icons, illustrated cards
- Floating controls: WhatsApp + "Send Your List" bottom-LEFT; ONLY the platform's existing Netlify badge bottom-RIGHT — never render a project-created badge; single clean line, no overlap
- Greeting card: slim/compact, light purple-to-white gradient with purple text, soft shadow, small purple icon box; icon varies by condition/time (☀️/🌤️/🌙/🌧️)
- Greeting text (Africa/Lagos time): "Good Morning/Afternoon/Evening, Your Excellency 👑"; date + Asaba weather below in smaller grey text ("☀️ 32°C Sunny in Asaba")
- Smooth animations, hover micro-interactions; animated order-status card as hero centerpiece
- Tight vertical rhythm: hero ("Serving Asaba + Environs") sits close under greeting card; only one section carries the header offset
- Rebrand handled via shared theme/header/footer only, no page rebuilds

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react, `@/` alias; `.bolt/prompt` authoritative for global instructions — do not restate here
- Supabase stores orders + shopper applications; forms also saved to localStorage for admin review
- Errand form Send flow (fixed for iPhone ERR_FAILED): Supabase save + silent background email to info@chify.com.ng (Formspree/EmailJS-style; no `mailto:`), always show "Request Sent Successfully". WhatsApp is a separate optional "Also send via WhatsApp" link, never auto-opened
- Shopper form flow: silent email attempt (failures hidden) → always open prefilled `wa.me` → always success message; saved to localStorage + Supabase
- WhatsApp number finalized: `wa.me/2348025029327`; never `api.whatsapp.com`, no extra query params
- Outgoing messages use "NGN" not `₦`; "Copy My List" button uses iPhone-compatible clipboard fallback
- Weather: live Open-Meteo API (free, no key) at Asaba coords 6.20, 6.73; emoji weather display
- Header layout update (latest): center lockup switched from stacked pills to a single horizontal side-by-side line; height unchanged; greeting card and content below header untouched — verify fit on narrow mobile after publish
- Maintenance history: fixed build break from pricing page referencing removed legacy price constants; fixed Supabase insert `.catch` type issue in both forms (save silent, never blocks success screen); removed duplicate Netlify badge; slimmed greeting card; fixed double top-padding gap before hero
- Constraint: keep design and last working version; no rewrites when fixing build errors; change only what a task asks
- Test cases: shopper form John / 07031009172 / Asaba / Car; errand "Holland example" on iPhone Safari
- Build, typecheck, lint pass clean

## Open questions & assumptions

- Verify Formspree/EmailJS endpoint is configured in user's account; silent email delivery isn't confirmable client-side
- Location inconsistency: forms reference Asaba, contact says Lagos — clarify served city/areas
- Verify Supabase tables/env match submissions schema
- User must retest "Holland example" on iPhone Safari after Bolt Publish → Update
- Verify floating-button row alignment holds on narrow mobile screens after badge dedupe
- Verify new single-line header lockup fits fully on narrow mobile (no cut-off/wrap) and doesn't clash with greeting-card/hero spacing