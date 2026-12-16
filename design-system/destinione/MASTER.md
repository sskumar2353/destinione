# Destinione — UI/UX Pro Max Design System (`MASTER.md`)

## Product Identity
- **Brand:** Destiny Communications (`Destinione`)
- **Domain:** Editorial + Technology + Creative Ecosystem (`destinione.com`)
- **Tagline:** Transforming Media. Transforming Lives.
- **Location:** Hyderabad, Telangana, India · `info@destinione.com`

## Aesthetic Direction
- **Tone:** Editorial, restrained, credible, technology-driven, human-led
- **Theme Mode:** Obsidian / Deep Teal Dark (`#041518` canvas, `#071F24` surface, `#0B2930` elevated surface)
- **Visual Restraint:** Avoid simultaneous multi-color gradients, heavy blur blobs, and decorative glow clutter. Reserve color accents for clear semantic roles.

## Semantic Color Tokens
- `--bg-canvas`: `#041518`
- `--bg-surface`: `#071F24`
- `--bg-elevated`: `#0B2930`
- `--border-subtle`: `rgba(226, 232, 240, 0.1)`
- `--border-strong`: `rgba(226, 232, 240, 0.22)`
- `--text-primary`: `#F8FAFC`
- `--text-secondary`: `#CBD5E1`
- `--text-muted`: `#8A9EA8`
- `--accent-lime`: `#A3FF12` (primary CTA & active interaction only)
- `--accent-cyan`: `#22D3EE` (technology & information accent)
- `--accent-violet`: `#A78BFA` (secondary creative accent)
- `--color-success`: `#34D399`
- `--color-error`: `#FB7185`

## Typography
- **Display / Major Headings:** `Space Grotesk` (500–700, tight tracking `-0.03em`)
- **Body / UI / Nav:** `Plus Jakarta Sans` (400–600)
- **Editorial Labels / Numbers / Metadata:** `JetBrains Mono` (400–500)

## Spacing & Radius System
- **Spacing tokens:** `xs (4px)`, `sm (8px)`, `md (16px)`, `lg (24px)`, `xl (32px)`, `2xl (48px)`, `section (88px–112px)`
- **Radius tokens:** `sm (8px)`, `md (12px)`, `lg (20px)`, `pill (9999px)`

## Motion & Accessibility Rules
- Wrap root in `<MotionConfig reducedMotion="user">`.
- Four semantic motion tiers defined in `src/lib/motion.js`: micro interaction, standard transition, emphasis, and subtle ambient motion.
- Animate GPU-friendly properties (`transform`, `opacity`).
- Enforce skip links, sequential heading hierarchy, keyboard focus traps inside modals, Escape-to-close, `44px` touch targets, and WCAG AA/AAA text contrast.
