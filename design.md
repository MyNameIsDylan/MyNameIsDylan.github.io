---
name: Edgar Flores Portfolio Design System
version: 1.0.0
theme: dark-first
colors:
  background: "#0A0A0A"
  surface: "#141414"
  surface-elevated: "#1C1C1C"
  border: "#262626"
  border-hover: "#404040"
  text-primary: "#FAFAFA"
  text-secondary: "#A1A1AA"
  text-muted: "#71717A"
  primary: "#FAFAFA"
  primary-foreground: "#0A0A0A"
  status-available: "#22C55E"
  light-background: "#FAFAF9"
  light-surface: "#FFFFFF"
  light-border: "#E5E5E5"
  light-text-primary: "#111111"
  light-text-secondary: "#52525B"
typography:
  font-sans: "Inter, Geist, -apple-system, BlinkMacSystemFont, sans-serif"
  font-mono: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
  display-weight: 500
  heading-weight: 500
  body-weight: 400
  display-tracking: "-0.015em"
  heading-tracking: "-0.01em"
  body-tracking: "0em"
  eyebrow-tracking: "0.08em"
  line-height-display: 1.1
  line-height-body: 1.65
spacing:
  container-max: "880px"
  prose-max: "60ch"
  section-y: "104px"
  section-y-mobile: "64px"
  card-padding: "24px"
  grid-gap: "20px"
rounded:
  card: "8px"
  button: "6px"
  pill: "9999px"
  tag: "4px"
components:
  button-primary:
    background: "{colors.primary}"
    color: "{colors.primary-foreground}"
    radius: "{rounded.button}"
    padding: "10px 18px"
    weight: 500
  button-secondary:
    background: "transparent"
    color: "{colors.text-primary}"
    border: "1px solid {colors.border}"
    border-hover: "1px solid {colors.border-hover}"
    radius: "{rounded.button}"
    padding: "10px 18px"
    weight: 500
  card:
    background: "{colors.surface}"
    border: "1px solid {colors.border}"
    border-hover: "1px solid {colors.border-hover}"
    radius: "{rounded.card}"
    padding: "{spacing.card-padding}"
  tag:
    background: "{colors.surface-elevated}"
    border: "1px solid #2E2E2E"
    color: "{colors.text-secondary}"
    radius: "{rounded.tag}"
    font: "{typography.font-mono}"
---

# DESIGN.md — Edgar Flores Portfolio

## 1. Visual Direction & Aesthetic
Obsidian monochrome engineering minimalism inspired by VS Code, Obsidian, GitHub dark mode, `focusindustries.tech`, and `thibault.sh`. Dark mode is the primary default experience; light mode is a clean, high-contrast secondary toggle. The site must look like an intentional research-engineering publication—never a colorful developer template or auto-generated AI landing page.

## 2. Color Usage Rules
- **Canvas (`#0A0A0A`):** Flat near-black page background. Optional ultra-subtle neutral radial vignette behind the hero (`rgba(255, 255, 255, 0.03)`), strictly colorless.
- **Surfaces (`#141414` / `#1C1C1C`):** Use 1px hairline borders (`#262626`) rather than drop shadows to separate cards and containers.
- **Ink Hierarchy:** `#FAFAFA` for headings and key actions, `#A1A1AA` for body copy, `#71717A` for uppercase monospace eyebrows and dates.
- **Accent Discipline:** Strictly monochrome UI. Reserve `#22C55E` exclusively for the tiny 6px–8px availability dot inside the `"Open to 2027 Internships"` status indicator.

## 3. Typography & Spacing Rules
- **Never use ultra-bold (`800`–`900`) display weights or aggressive negative tracking (`< -0.02em`).** Display headings (`44px`–`56px`) use Regular (`400`) or Medium (`500`) weight so characters (`lt`, `ta`, `ly`) never collide.
- **Navbar Wordmark:** `"Edgar Flores"` in `15px` Medium (`500`) sans-serif with neutral tracking—no code brackets (`<Name/>`), no bubbly display font.
- **Eyebrows & Metadata:** Small (`11px`–`12px`) uppercase `JetBrains Mono` in `#71717A` with `+0.08em` tracking (e.g., `SELECTED WORK`, `BIOMEDICAL ML`, `CREDENTIALS`).
- **Reading Comfort:** Cap prose paragraphs at `60ch` max-width with `1.65` line-height.

## 4. Page Architecture (Single Vertical Landing Page)
Project cards on the landing page link out to dedicated `/projects/[slug]` case-study pages.

1. **Top Navigation Bar:** Left: `"Edgar Flores"`. Right/Center: `Projects`, `About`, `Certifications`, `Contact` + minimal monochrome sun/moon theme toggle SVG.
2. **Hero (Above the Fold):**
   - Compact bordered status pill: `#22C55E` dot + `"Open to 2027 Internships"`.
   - Crisp H1 (3 words max, e.g., `"Edgar Flores"` or `"Clinical Data. Systems."`).
   - One concise 1–2 line positioning sentence (`<= 60ch`) in uniform body weight (do not bold the author's name mid-sentence).
   - Primary (`Explore Projects`) and Secondary (`Download CV`) buttons side by side.
   - Inline monochrome utility links (`GitHub`, `ORCID`, `LinkedIn`, `Email`) with thin `14px` inline SVG diagonal arrows.
3. **Projects (`#projects`):**
   - Eyebrow `SELECTED WORK` + H2 `Projects` (no filler subtitle, no colored period).
   - 2-column responsive grid of dark monochrome cards (no bright white website screenshots).
   - Card anatomy: Monospace category eyebrow, title, two-line description, compact monochrome tech tags, and a hairline bottom footer with `GitHub` and `Read Case Study` SVG links.
4. **About & Education (`#about`):**
   - 2-column layout: Left side holds `ABOUT` eyebrow + 2 concise paragraphs (`<= 60ch`); Right side holds a bordered Education card (`CUNY New York City College of Technology — B.S. Biomedical Informatics, Minor in Art History & Visual Culture`).
5. **Certifications (`#certifications`):**
   - Clean stacked horizontal list separated by 1px `#262626` dividers (no giant colorful hexagon badges). Each row shows Credential Title, Issuer (`CITI Program`), Year, 1-line relevance context, and a right-aligned `Verify` SVG link.
6. **Contact & Footer (`#contact`):**
   - H2: `"Open to 2027 internships."`
   - Full-width (`width: 100%` on mobile and desktop) stacked hairline-bordered rows for `Email`, `LinkedIn`, `GitHub`, and `ORCID`, with `justify-content: space-between` and right-aligned thin SVG arrows.
   - Minimal footer bar: `"Edgar Flores · Built with Astro"` left, `"Back to top"` right.

## 5. Icons, Motion & Responsive Guardrails
- **Icons:** Use crisp inline SVGs (`14px`–`16px`, `stroke-width: 1.5`) for all directional and UI icons. **Never use Unicode arrow characters** (up-right, down, or up), which iOS renders as colored emojis.
- **Motion:** Subtle, restrained transitions only (`150ms–200ms ease` border/color hovers). No bouncy scroll slide-ins or typewriter animations.
- **Mobile (`< 768px`):** Stack all 2-column grids cleanly to 1 column; enforce `width: 100%` on the Contact link list so dividers and arrows span edge-to-edge.

## 6. Strict Negative Constraints (Do Not Include)
- No teal, cyan, neon purple, or multi-stop gradient accents.
- No colored trailing periods on headings (`Projects.`).
- No cartoon avatars, no bright white thumbnails on dark cards, no colorful brand logo walls.
- No glassmorphism, no heavy drop shadows, no decorative filler subtitles.
