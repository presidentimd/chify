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
- Typography: Poppins everywhere (replaced Plus Jakarta Sans + Sora)
- Header: white background; uploaded ChiFy logo at top-left next to ChiFy name; logo is circular, clean, clear on mobile and desktop
- Footer: dark background; same ChiFy logo in white variant
- Product cards: white, rounded; price in #6C2BD9; Add to Cart button #6C2BD9 with white text
- Removed all old blue/green/black/orange button colors from branding
- Mobile-first, single-page section-based layout
- No stock photos; uses gradients, patterns, Lucide icons, illustrated cards
- Floating WhatsApp button on all screens
- Smooth animations and hover micro-interactions
- Animated order-status card in hero as visual centerpiece

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias to `src/`
- `.bolt/prompt` is authoritative for global instructions; not restated here
- Branding rebrand applied without rebuilding pages, products, or features — only shared theme, header, and footer updated
- Uploaded logo asset wired into header (color) and footer (white variant)
- Supabase integrated for form persistence: shopping-list orders and shopper applications both save to database
- Two interactive forms: customer order form and shopper join form (transport: Bike/Car/Keke/On foot)
- Build and typecheck pass clean
- Stock photos omitted due to image-service outage; design intentionally works without photos

## Open questions & assumptions

- WhatsApp number in code is a placeholder — needs real ChiFy number
- Real market/delivery photos can be swapped in later if desired
- Location inconsistency: forms reference Asaba while contact says Lagos — clarify which city/areas are actually served
- Supabase schema/env config assumed configured; verify table names match form submissions
- Domain chify.com.ng referenced but not deployed/configured in this build