# Maya Rue — Design Spec

Source: `reference image/1.png` – `8.png` (one image per section, full-page mockups at 1672×941).
Site: single-page portfolio for "Maya Rue," a beauty + lifestyle UGC creator. Warm, editorial,
alternating cream/espresso sections, big condensed display type, terracotta accent.

## Design Tokens

**Colors**
- `--cream`: `#F1E8DC` — light section background
- `--cream-2`: `#EFE3D3` — form card / card surfaces on dark sections
- `--espresso`: `#241C15` — near-black brown, dark section background + display text on cream
- `--ink`: `#2A2019` — body text on cream
- `--terracotta`: `#C1604A` — accent (buttons, links, active states, marquee accents)
- `--cream-text`: `#F3EAE0` — text on dark sections

**Typography**

Two families, loaded from Google Fonts: `Anton` (display) + `Archivo:wght@400;500;600;700` (everything else).

- `--font-display: "Anton", "Arial Narrow", sans-serif;` — condensed, single-weight (900-ish by
  design), always uppercase, negative-tracking, used only for headlines/wordmarks. Never used for
  body copy.
- `--font-body: "Archivo", system-ui, sans-serif;` — used for nav, buttons, eyebrows, paragraph
  copy, form labels, stats, marquees.

Type scale (approx, at 1672px design width — scale down fluidly with `clamp()` on real breakpoints):

| Role | Font | Weight | Size | Letter-spacing | Line-height | Case | Example |
|---|---|---|---|---|---|---|---|
| Hero wordmark | Anton | — | ~230px | -0.01em | 0.85 | UPPER | "MAY / RUE" |
| Section headline (H2) | Anton | — | ~72–84px | -0.005em | 0.95 | UPPER | "MADE TO BE ▢ WATCHED." |
| Quote headline | Anton | — | ~50px | -0.005em | 1.15 | Mixed, `em` italic on last word | Praise quote |
| Tile/case title (H3) | Anton | — | ~34–44px | 0 | 0.95 | UPPER | "PRODUCT STORIES", "THE 7-DAY GLOW" |
| Step name | Anton | — | ~30px (44px on the feature "Create" step) | 0 | 1 | UPPER | "BRIEF", "CREATE" |
| Logo | Archivo | 700 | ~19px | 0.08em | 1 | UPPER | "MAYA RUE" |
| Nav link | Archivo | 600 | ~15px | 0.06em | 1 | UPPER | "WORK" |
| Button label | Archivo | 700 | ~14px | 0.06em | 1 | UPPER | "START A PROJECT" |
| Eyebrow / kicker | Archivo | 600–700 | ~14–16px | 0.15–0.2em | 1.3 (stacked) | UPPER | "BEAUTY MADE BELIEVABLE" |
| Tagline / sub copy | Archivo | 400 | ~18–20px | 0 | 1.4 | Sentence case | "I turn beauty rituals into stories people trust." |
| Body copy (paragraph) | Archivo | 400 | ~16–17px | 0 | 1.5 | Sentence case | Card/step descriptions |
| Marquee text | Archivo | 600 | ~15px | 0.1em | 1 | UPPER | "HOOK • HOLD • CONVERT • REPEAT" |
| Stat number | Anton | — | ~34px | 0 | 1 | — | "6", "2.8×" |
| Stat label | Archivo | 600 | ~12px | 0.12em | 1.2 | UPPER | "UGC FILMS" |
| Form field label | Archivo | 600 | ~12px | 0.12em | 1 | UPPER | "WORK EMAIL" |
| Form input/placeholder | Archivo | 400 | ~16px | 0 | 1 | Sentence case | field text |

Notes:
- Every all-caps label in the reference shots is set in real sentence/word case in markup and
  rendered upper via `text-transform: uppercase` — keep source text natural case for accessibility,
  transform in CSS.
- Bullet separators in marquees/eyebrows (`•`) are a separate inline element, not part of the
  letter-spaced text run, so tracking isn't applied to them.
- These sizes are best-effort reads off static mockups (no source file), so treat them as a
  starting point to eyeball-match against the reference image while building each section, not
  pixel law.

**Recurring motifs**
- Pill/rounded-rect **photo chip inset into a headline** (a word is replaced by a small rounded
  photo, e.g. the mouth-close-up chip inside "MADE TO BE ▢ WATCHED").
- Scrolling **marquee strip** at the bottom of most sections (bullet-separated looping words),
  accent color highlighting one item.
- Terracotta pill **buttons** with an arrow icon that slides right on hover.
- Photo **play buttons** (terracotta circle + white triangle) over video-style images.
- Section backgrounds alternate cream → espresso → cream → espresso ... for rhythm.

## Sections (in page order)

### 1. Hero (`reference image/1.png`)
- Cream background, full-bleed photo of Maya centered, oversized wordmark **"MAY / RUE"** in
  espresso running behind/around her (her cutout sits on top of the middle of the type).
- Header bar: logo "MAYA RUE" (left), nav *Work / Services / Process* (center-right), terracotta
  "Start a Project →" button (right), thin bottom rule.
- Top-left, above the wordmark: eyebrow stacked 3 lines "BEAUTY / MADE / BELIEVABLE".
- Bottom-left: terracotta "View Work →" button.
- Bottom-right: "BEAUTY + LIFESTYLE / UGC CREATOR" small label.

### 2. Formats — "Made to Be Watched." (`reference image/2.png`)
- Espresso (dark) background.
- Top band: huge headline **"MADE TO BE ▢ WATCHED."** (▢ = small rounded photo chip replacing a
  word), tagline top-right: "Three formats. One unmistakable voice."
- 3-tile grid below: **Beauty Routines** (photo tile, label bottom-left), **Product Stories**
  (wide center tile — photo + "PRODUCT STORIES" title, subcopy, terracotta play button, "PLAY
  STORY" label, all over the photo), **Social Ads** (photo tile, label top-left).
- Bottom: looping marquee "Hook • Hold • Convert • Repeat •" in terracotta on dark.

### 3. Statement — "Less Like an Ad." (`reference image/3.png`)
- Cream background.
- Left: big 2-line headline **"LESS LIKE AN AD. / MORE LIKE ▢ REAL LIFE."** (photo chip mid-line),
  sub copy "I turn beauty rituals into stories people trust.", terracotta text link "Meet Maya →".
- Right: overlapping **stack of 3 rotated photo cards** (fanned like scattered polaroids), front
  card has a terracotta play button bottom-left.
- Bottom: marquee "Real Stories • Human Hooks • Beautiful Results •" (Human Hooks in terracotta).

### 4. Cases — "Work That Moved People." (`reference image/4.png`)
- Espresso background.
- Left column: headline **"WORK THAT ▢ MOVED PEOPLE."** (photo chip mid-line), sub copy, downward
  arrow + "SCROLL THE WORK" label near the bottom.
- Right: large **featured case card** with a peek strip of the previous/next case peeking above and
  below (label only: "RITUAL NOON" above, "SOFTFORM" below — implies a vertical carousel). Card
  contents: brand eyebrow "AERA SKIN", headline "The 7-Day Glow", prev/next circular arrow
  buttons, divider, 2 stats ("6 UGC Films", "2.8× Watch Time"), terracotta "View Case Study →"
  button — all over/left of a large hero photo; two small stacked clip thumbnails (each with a
  small play button) sit to the right of the hero photo.
- Bottom: marquee "Aera Skin • Softform • Ritual Noon •".

### 5. Services — "Content for Every Moment." (`reference image/5.png`)
- Cream background.
- Header, centered: small eyebrow "Strategy • Scripting • Shooting • Editing", huge headline
  "CONTENT FOR EVERY MOMENT.", sub copy "From first hook to final cut."
- Bento grid, 2 rows:
  - **Paid Social Ads** — terracotta solid-color feature tile (photo bg), big 2-line title, sub
    copy, arrow icon bottom-left.
  - **Organic UGC** — photo tile with a dark label bar across the bottom (title + sub + arrow).
  - **Product Demos** — photo tile with a light/cream label bar across the bottom (title + sub +
    arrow).
  - **Testimonial Stories** — wide tile: photo on left half, cream copy panel on right half (title,
    sub, terracotta play button, arrow).

### 6. Process — "From Brief to In-Feed." (`reference image/6.png`)
- Espresso background.
- Left column: headline **"FROM BRIEF ▢ TO IN-FEED."** (photo chip), sub copy, vertical accent
  rule, "FOLLOW THE PROCESS" label.
- Right: **4-step horizontal flow** connected by curved arrow lines: **Brief** (small icon, small
  photo card, "Goals, audience, deliverables.") → **Concept** (small icon, small photo card,
  "Hooks, scripts, shot list.") → **Create** (largest/tallest photo card — feature step, camera
  icon + name + circular play icon on one row, "Film, edit, refine.") → **Deliver** (small icon,
  small photo card, "Platform-ready files.").
- Bottom: marquee "Brief • Concept • Create • Deliver •".

### 7. Praise — "What Brands Remember." (`reference image/7.png`)
- Cream background.
- Centered small eyebrow "WHAT BRANDS REMEMBER."
- Large 2-line pull-quote with a giant opening-quote mark and an inline photo chip mid-sentence:
  ‘MAYA FOUND THE HUMAN MOMENT THAT MADE ▢ THE PRODUCT FEEL **PERSONAL.**’ (last word in
  terracotta).
- Below: **3-card carousel** (side cards smaller/faded, center card larger/active), circular
  prev/next arrow buttons flanking the cards, dot indicators under (3 dots, center one accent), then
  attribution "Elena Park" / "Brand Director — Aera Skin".
- Bottom: plain brand row (not a marquee, static): "Aera Skin" (accent) • "Softform" • "Ritual Noon".

### 8. Contact — "Let's Make Something Worth Watching." (`reference image/8.png`)
- Espresso background.
- Left: headline **"LET'S MAKE SOMETHING WORTH ▢ WATCHING."** (photo chip), sub copy "Share the
  idea. I'll shape the story.", email link with envelope icon "hello@mayarue.studio", large
  portrait photo below.
- Right: **cream form card** "Start a Campaign" — sub copy, then fields: *Your Name + Brand* (text,
  active/underlined state shown), *Work Email* (text), *Campaign Type* (select w/ chevron),
  *Budget + Timeline* (text), *Tell Me About the Idea* (text) — each field is label-over-underline
  style, no boxes. Terracotta full-width "Send the Brief →(paper-plane icon)" submit button, small
  note below: "You'll hear back within 2 business days."
- Bottom: marquee "Briefs Open • Beauty • Wellness • Lifestyle •" (Briefs Open in terracotta).

## Component Plan

One component per section, mounted in order by `App.tsx`:

```
src/
  App.tsx
  App.css              (single global stylesheet, all section styles)
  components/
    Header.tsx          (logo, nav, CTA, mobile toggle — sits inside/above Hero)
    Hero.tsx
    Formats.tsx
    Statement.tsx        (the "Less Like an Ad" section — internal name for section 3)
    Cases.tsx
    Services.tsx
    Process.tsx
    Praise.tsx
    Contact.tsx
```

- `Header` keeps the only real interactive state (`isOpen` for the mobile nav toggle).
- Marquees are looped via CSS `@keyframes` (duplicate the track content 2–4× in markup, animate
  `transform: translateX()` infinitely) — no JS.
- Case/Praise carousels and the Contact form render as static markup matching the screenshots
  (no working slide/submit logic) unless a later request asks to wire them up.

## Assets

The `images/` folder (real product photos) was deleted along with the old static site. Only
`reference image/1.png`–`8.png` (full-page mockups, used purely as visual specs) remain. Each
section currently has **no real photo asset** — until real photos are provided, sections are built
with placeholder photo blocks (flat color / subtle gradient div) sized correctly, ready to swap in
an `<img>` later.

## Build Order

Hero → Formats → Statement → Cases → Services → Process → Praise → Contact, one component per
turn, checked against its reference image before moving to the next.
