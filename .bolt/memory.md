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

- Brand color: ChiFy Purple #6C2BD9 for all buttons, prices, icons, links, highlights
- Hero background: light purple #F4EFFF; body text #1A1A1A
- Typography: Poppins everywhere
- Header: light purple background; one single large ChiFy logo lockup left (logo + name at 2x previous size, bold); bold caption "Welcome Home! Relax, ChiFy Has Got You." under the name; taller padding; larger bolder menu icon right; no duplicate small logo; must be full/premium on mobile without overflow
- Footer: dark background; ChiFy logo in white variant
- Product cards: white, rounded; price in #6C2BD9; Add to Cart button #6C2BD9 with white text
- Mobile-first, single-page section-based layout
- No stock photos; uses gradients, patterns, Lucide icons, illustrated cards
- Floating WhatsApp button on all screens; smooth animations and hover micro-interactions
- Animated order-status card in hero as visual centerpiece

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias to `src/`
- `.bolt/prompt` is authoritative for global instructions; not restated here
- Supabase integrated for form persistence: shopping-list orders and shopper applications both save to database
- Two interactive forms: customer order form and shopper join form (transport: Bike/Car/Keke/On foot)
- Join-as-Shopper form: no redirects to api.whatsapp.com or Gmail (api.whatsapp.com broke on iPhone Safari with ERR_FAILED). Send action stays in-page: sends details to info@chify.com.ng and shows "Request Sent Successfully! We will contact you soon." wa.me links allowed only as a secondary button, never the main send action. Must work on iPhone Safari, Bolt preview, and published site
- Branding rebrand applied without rebuilding pages, products, or features — only shared theme, header, and footer updated
- Build and typecheck pass clean
- Stock photos omitted due to image-service outage; design intentionally works without photos

## Open questions & assumptions

- Email delivery to info@chify.com.ng depends on a configured email backend (e.g., Supabase edge function / SMTP) — verify it actually sends from the published site
- WhatsApp number in code is a placeholder — needs real ChiFy number
- Location inconsistency: forms reference Asaba while contact says Lagos — clarify which city/areas are actually served
- Supabase schema/env config assumed configured; verify table names match form submissions
- Domain chify.com.ng referenced but not deployed/configured in this build; user must republish to apply header/form fixes live