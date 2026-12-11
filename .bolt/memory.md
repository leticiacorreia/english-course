# Project memory

## Product intent & audience

- Landing page for an online English course taught by "Giovanna Teacher" (Giovanna).
- Audience: Brazilians learning English; page content is in Portuguese, prices in reais (BRL).
- Core goal: convert visitors into signups via a lead-capture form.
- Teaching methods marketed on the page: **Imersão Contínua** (daily language immersion) and **Shadowing** (repeat-after technique, shown as a 4-step walkthrough).

## Brand personality & voice

- Warm, motivating, personal (teacher-led brand: "Fale inglês de verdade, com confiança").
- Emphasizes confidence, daily practice, and real fluency over academic formality.

## Visual design & UX direction

- Dark teal hero palette; real stock photos used as placeholders (swap in real photos of Giovanna later).
- Sections: sticky nav (solid on scroll) → hero → teacher about + stats band (students, years of experience, daily practice time) → two side-by-side method cards → pricing → FAQ (expandable) → footer.
- Three pricing cards; annual plan visually highlighted as most popular.
- Signup modal (name, email, WhatsApp, plan choice, current level) opens from all CTA/"Começar agora"/plan buttons; shows confirmation state after submit; leads saved to a database (leads table) with no cross-user read access.
- Fully responsive, mobile to desktop.

## Decisions, constraints & rationale

- Pricing anchor R$ 300/month; quarterly = R$ 270/month (10% off, billed R$ 810/quarter); annual = R$ 225/month (25% off, billed R$ 2.700/year). Annual = best value.
- All plans include the full method (no feature gating between tiers).
- Vite + React stack; follows `.bolt/prompt` conventions (Tailwind, lucide-react, `@/` alias — see prompt for details).

## Open questions & assumptions

- Photos of Giovanna are stock placeholders — need real photos.
- Assumes leads should be stored rather than sent to an external CRM/email tool.
- FAQ content (audience fit, time commitment, plan flexibility) drafted without user confirmation — may need revision.
- No payment processing yet; signup captures interest only.