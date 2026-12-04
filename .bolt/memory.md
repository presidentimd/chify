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
- Header: light purple background; single ChiFy logo lockup (logo + name + bold caption "Welcome Home! Relax, ChiFy Has Got You.") **centered** in header, sized ~15% smaller than original oversized version — still big and bold; menu icon stays on the right; balanced on mobile and desktop, no overflow
- Footer: dark background; white ChiFy logo variant
- Product cards: white, rounded; price in #6C2BD9; Add to Cart button #6C2BD9 with white text
- Mobile-first, single-page section-based layout
- No stock photos; gradients, patterns, Lucide icons, illustrated cards
- Floating WhatsApp button on all screens; smooth animations and hover micro-interactions
- Animated order-status card in hero as visual centerpiece

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias to `src/`; `.bolt/prompt` authoritative for global instructions
- Supabase integrated for form persistence (orders + shopper applications)
- Shopper form send behavior (final): on Send Request → (1) silently attempt email (Formspree/EmailJS to info@chify.com.ng; failures never shown), (2) ALWAYS open `wa.me` with prefilled message: Full Name, Phone Number, Area in Asaba, Means of Transport — synchronous fallback, works on iPhone Safari, (3) ALWAYS show "Request Sent Successfully! We will contact you soon." — never show "We could not send your request" or any error. `wa.me` allowed as fallback here per explicit user request (supersedes earlier in-page-only rule, but direct api.whatsapp.com redirects still avoided)
- Every shopper request also saved to localStorage and Supabase so admin can review submissions
- Test case for shopper form: John / 07031009172 / Asaba / Car
- Branding rebrand applied without rebuilding pages — shared theme, header, footer only
- Build, typecheck, lint pass clean; stock photos omitted due to image-service outage — design works without photos

## Open questions & assumptions

- Verify Formspree/EmailJS key/endpoint is configured with the user's account; silent failure means delivery isn't confirmable from the client
- WhatsApp number in code may still be a placeholder — confirm real ChiFy number
- Location inconsistency: forms reference Asaba while contact says Lagos — clarify served city/areas
- Supabase schema/env assumed configured; verify table names match submissions
- Live-domain behavior on iPhone Safari needs testing after republishing chify.com.ng