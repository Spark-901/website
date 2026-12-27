# Spark901 — AI image prompts (copy/paste)

Written: 2026-12-25 · refresh if brand colors change in `Spark-901/website` (`apps/web/lib/brand.ts`, `app/[locale]/globals.css`).

## Palette (source: site repo)

| Role | Hex | Note |
|---|---|---|
| Spark amber (brand) | `#E6A328` | exact, `--brand` |
| Ink | `#171717` | exact |
| Tile black | `#121212` | exact |
| Off-white | `#F5F5F5` | exact |
| Sky blue (site primary) | `#009DD3` | exact sRGB conversion of site value `oklch(0.65 0.14 230)` |
| Gold (button accent) | `#FFC31A` | exact sRGB conversion of site value `oklch(0.85 0.17 85)` |
| Deep navy (dark-mode background) | `#01070B` | exact sRGB conversion of site value `oklch(0.12 0.02 230)` |

## Rules for every image

- **No text, letters, numbers, logos, or watermarks in the image.** Site adds real text and the real spark mark on top.
- **Illustration, not fake photos of people.** Site already had fake testimonials with stock headshots removed (PR #11); CI validator blocks them. People appear as stylized figures only, never as "our team" or "our clients".
- **No invented dashboards with readable numbers.** Abstract UI shapes only.
- Export WebP or JPG, under ~300 KB. Save into `apps/web/public/images/`.

## Every prompt stands alone

Each code block below carries its own scene, exact hex codes (`COLORS:`), pixel size (`SIZE:`), and exclusions (`MUST NOT CONTAIN:`). Copy one block, paste, generate. Nothing else needed. Two-ink / one-color prompts list only their own colors on purpose.

## Base style (reference only, already inside the prompts)

> Flat modern editorial illustration, soft grain texture, geometric shapes, generous negative space, warm and hopeful. Strict palette: spark amber #E6A328, ink #171717, tile black #121212, off-white #F5F5F5, sky blue #009DD3, small touches of gold #FFC31A. No text, no letters, no numbers, no logos, no watermark.

---

## A. Needed now (slots that exist on the site today)

### 1. Homepage hero background — 2400×1200 (2:1)
Slot: `app/[locale]/page.tsx` hero (currently plain gradient).
```
Wide hero illustration of the Memphis skyline at dusk seen from the Mississippi River, the Hernando de Soto bridge with its double-arch silhouette on the left, a single bright spark of amber light rising from downtown and branching into thin glowing circuit-like lines that reach small community buildings across the city. Composition leaves the center and upper third calm and empty for a headline. Flat modern editorial illustration, soft grain texture, geometric shapes, generous negative space, warm and hopeful. Strict palette: spark amber #E6A328, ink #171717, tile black #121212, off-white #F5F5F5 background, sky blue #009DD3, small touches of gold #FFC31A. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×1200 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 2. Homepage hero — dark-mode variant — 2400×1200
```
Wide hero illustration of the Memphis skyline at night seen from the Mississippi River, the Hernando de Soto bridge double-arch silhouette on the left, one bright amber spark rising from downtown and branching into thin glowing lines that connect to small community buildings. Deep navy #01070B sky and water, buildings in tile black #121212, glow and lines in spark amber #E6A328, faint sky blue #009DD3 reflections on the water. Center and upper third left calm and empty for a headline. Flat modern editorial illustration, soft grain texture, geometric shapes. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×1200 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 3. Open Graph / social share image background — 1200×630
Slot: `/og-image.png` (used on every page and fund page).
```
Social share card background: dark tile black #121212 field with a soft radial glow of spark amber #E6A328 in the upper left, a simplified Memphis skyline and double-arch bridge as a thin amber line drawing along the bottom edge, fine circuit-trace lines fading into the dark. Large empty area in the center and right for a logo and headline to be added later. Minimal, premium, flat vector look with subtle grain. Palette only: #121212, #171717, #E6A328, #F5F5F5. No text, no letters, no numbers, no logos, no watermark.

COLORS: use ONLY these exact hex codes, nothing else: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights).

SIZE: 1200×630 pixels, aspect ratio 40:21.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 4. About page — Memphis image (replace 1024×1024 stock) — 1600×1200 (4:3)
Slot: `about-client.tsx`, `/memphis-skyline-river-sunset-community.jpg`.
```
Illustration of the Memphis riverfront at golden hour: Mississippi River in the foreground, Hernando de Soto bridge double arch, downtown skyline, and along the riverbank a row of small stylized neighborhood buildings — a community center, a food pantry, a church, a school — each with one warm lit window. Sky gradient from off-white #F5F5F5 to spark amber #E6A328, river in sky blue #009DD3, buildings in ink #171717 and tile black #121212, window lights in gold #FFC31A. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1024×1024 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 5. Why Fund — "before" (replace stock frustrated worker) — 1600×1200
Slot: `why-fund-client.tsx`.
```
Illustration of a nonprofit office desk buried in chaos: stacks of paper sign-up sheets, sticky notes everywhere, an old beige computer monitor showing a tangled spreadsheet made of abstract grey cells, a tired stylized faceless figure with head in hand. Muted, desaturated version of the palette: greys from ink #171717 and off-white #F5F5F5, only one tiny dim touch of spark amber #E6A328 on a single sticky note. Flat modern editorial illustration, soft grain texture, geometric shapes. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 6. Why Fund — "after" (replace stock dashboard) — 1600×1200
Pairs with #5: same desk, same angle.
```
Illustration of the same nonprofit office desk, now calm and organized: a clean modern laptop showing an abstract dashboard made of simple rounded cards, bars and circles with no readable text or numbers, a relaxed stylized faceless figure smiling, a plant, open window with warm light. Bright palette: off-white #F5F5F5 room, dashboard shapes in sky blue #009DD3 and spark amber #E6A328, details in ink #171717, light in gold #FFC31A. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 7–12. Project covers — 1600×900 (16:9) each
Slot: `components/project-cover.tsx` (currently logo-on-gradient for every tool). Shared look: dark background so the six read as a set. Keep lower third darker for the project name overlay.

**7. Volunteer Scheduler**
```
Isometric illustration on a dark tile black #121212 background: a floating calendar grid made of rounded squares, some glowing spark amber #E6A328, with small stylized faceless volunteer figures standing on different day tiles and thin lines linking them together. Accents in sky blue #009DD3, highlights in off-white #F5F5F5. Soft amber radial glow in the upper left, lower third kept dark and empty. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**8. Grant Tracker Pro**
```
Isometric illustration on a dark tile black #121212 background: a winding path of document cards moving left to right through four glowing checkpoints, the final checkpoint a bright spark amber #E6A328 burst, small clock and paperclip shapes floating nearby. Documents in off-white #F5F5F5 with abstract lines instead of writing, accents in sky blue #009DD3. Soft amber radial glow in the upper left, lower third kept dark and empty. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**9. Impact Dashboard**
```
Isometric illustration on a dark tile black #121212 background: abstract floating chart shapes — rising bars, a ring chart, a smooth upward line — built from glowing spark amber #E6A328 and sky blue #009DD3 blocks, with tiny stylized people and houses growing out of the tops of the bars to show human impact. Highlights in off-white #F5F5F5. Soft amber radial glow in the upper left, lower third kept dark and empty. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**10. Community Hub**
```
Isometric illustration on a dark tile black #121212 background: a circle of small stylized faceless people connected by glowing spark amber #E6A328 lines to a central warm hearth-like spark, with floating empty speech bubbles, a calendar tile and a map pin around them. Accents in sky blue #009DD3, highlights in off-white #F5F5F5. Soft amber radial glow in the upper left, lower third kept dark and empty. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**11. Collierville Civic Archive**
```
Isometric illustration on a dark tile black #121212 background: a small-town square with a classic town hall and clock tower, its front doors open and a stream of document pages flowing out and organizing themselves into neat glowing shelves, a magnifying glass hovering over one page. Town hall in off-white #F5F5F5, light from the doors in spark amber #E6A328, shelves and accents in sky blue #009DD3. Soft amber radial glow in the upper left, lower third kept dark and empty. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**12. General Fund**
```
Isometric illustration on a dark tile black #121212 background: a small workshop studio seen as a cutaway, with a workbench, server rack, shield shape and toolbox, one large spark amber #E6A328 spark above it sending thin lines of light out to four smaller floating app tiles. Accents in sky blue #009DD3, highlights in off-white #F5F5F5. Soft amber radial glow in the upper left, lower third kept dark and empty. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 13. "How it works" — three step spots — 800×800 each
Slot: homepage 3-step section (currently numbered circles only). Run prompt three times, swapping the bracket.

**13a. How it works, step 1 (fund) — 800×800**
```
Small square spot illustration, centered single object on an off-white #F5F5F5 background with a soft spark amber #E6A328 circle behind it: a hand dropping a glowing coin into a jar that has a small spark inside. Object drawn in ink #171717 with spark amber #E6A328 and sky blue #009DD3 fills. Flat modern editorial illustration, thick clean shapes, subtle grain, lots of empty margin. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 800×800 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**13b. How it works, step 2 (build) — 800×800**
```
Small square spot illustration, centered single object on an off-white #F5F5F5 background with a soft spark amber #E6A328 circle behind it: a laptop with a wrench and an open padlock, code brackets as abstract shapes on the screen. Object drawn in ink #171717 with spark amber #E6A328 and sky blue #009DD3 fills. Flat modern editorial illustration, thick clean shapes, subtle grain, lots of empty margin. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 800×800 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**13c. How it works, step 3 (share) — 800×800**
```
Small square spot illustration, centered single object on an off-white #F5F5F5 background with a soft spark amber #E6A328 circle behind it: one app tile splitting into many identical tiles flying toward a row of small community buildings. Object drawn in ink #171717 with spark amber #E6A328 and sky blue #009DD3 fills. Flat modern editorial illustration, thick clean shapes, subtle grain, lots of empty margin. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 800×800 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 14. Volunteer page header — 2000×1000
Slot: `/volunteer`.
```
Wide illustration of a diverse group of stylized faceless people around a long shared table with laptops, one sketching on a whiteboard filled with abstract boxes and arrows, coffee cups, a window behind them showing the Memphis double-arch bridge. Warm evening light. Off-white #F5F5F5 room, clothing and laptops in sky blue #009DD3, ink #171717 and spark amber #E6A328, window glow in gold #FFC31A. Right third kept simpler for overlay copy. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 15. Transparency page header — 2000×1000
Slot: `/transparency`.
```
Wide illustration of a large clear glass jar with a spark amber #E6A328 glow inside, thin transparent pipes carrying small glowing dots from the jar to four labeled-by-shape destinations: a server, a shield, a toolbox, a group of people. Everything visible, nothing hidden — glass, open ledgers with abstract lines, a magnifying glass. Off-white #F5F5F5 background, pipes and outlines in ink #171717, accents in sky blue #009DD3. Flat modern editorial illustration, soft grain texture, geometric shapes, calm and honest. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 16. Ask the Archive header — 2000×1000
Slot: `/ask-the-archive`.
```
Wide illustration of a stylized faceless resident at a kitchen table with a laptop, an empty speech bubble rising from the screen and connecting by a glowing spark amber #E6A328 thread to a tall library wall of meeting records and document folders, a single folder lit up as the answer. Off-white #F5F5F5 and sky blue #009DD3 room, shelves in ink #171717, highlight in spark amber #E6A328. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 17. Final CTA band texture — 2400×800
Slot: homepage bottom CTA (solid blue today).
```
Seamless-feeling wide abstract background: sky blue #009DD3 field with a subtle pattern of thin lighter-blue circuit traces that resolve into a faint Memphis skyline along the bottom edge, three or four small spark amber #E6A328 dots glowing at trace junctions. Very low contrast so white text stays readable on top. Flat vector look, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×800 pixels, aspect ratio 3:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 18. Empty-state / "we're early — share your story" — 1200×900
Slot: homepage testimonials replacement CTA.
```
Illustration of an empty stage with a single microphone under a warm spotlight, three empty chairs in front, a small spark floating above the microphone — an open invitation. Dark tile black #121212 room, spotlight in spark amber #E6A328 and gold #FFC31A, chairs in sky blue #009DD3, floor highlights in off-white #F5F5F5. Nod to Memphis music-hall feel. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1200×900 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

---

## B. Growth set (not on the site yet — make when the slot exists)

### 19. Clearway (records-clearing / second-chance tool) cover — 1600×900
```
Isometric illustration on a dark tile black #121212 background: a road blocked by stacked heavy file boxes, with the boxes lifting away and a clear glowing spark amber #E6A328 path opening toward a sunrise, a stylized faceless figure taking the first step forward. Accents in sky blue #009DD3, highlights in off-white #F5F5F5. Soft amber radial glow in the upper left, lower third kept dark and empty. Flat modern editorial illustration, subtle grain. Hopeful, dignified, no prison or handcuff imagery. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 20. AI/ML Classification Platform cover — 1600×900
```
Isometric illustration on a dark tile black #121212 background: a messy stream of mixed envelopes, receipts and document cards entering a small glowing spark amber #E6A328 prism and leaving as neat sorted lanes of color-coded cards. A shield shape over the prism to suggest privacy. Accents in sky blue #009DD3, highlights in off-white #F5F5F5. Soft amber radial glow in the upper left, lower third kept dark and empty. No robots, no humanoid AI. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 21. Civic archive — "add your town" (multi-town expansion) — 2000×1000
```
Wide illustrated map of West Tennessee in soft off-white #F5F5F5 with rivers in sky blue #009DD3, small stylized town halls dotted across it, one glowing spark amber #E6A328 and thin amber lines spreading from it to light the next few towns, the rest waiting in pale grey. Flat modern editorial illustration, soft grain texture, geometric shapes. No text, no letters, no numbers, no place names, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 22. Sponsor / corporate partner page header — 2000×1000
```
Wide illustration of two hands of different skin tones, one in a business sleeve and one in a casual sleeve, together holding up a glowing spark amber #E6A328 spark, behind them a row of office buildings on the left blending into neighborhood community buildings on the right. Off-white #F5F5F5 background, buildings in ink #171717 and sky blue #009DD3. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 23. Annual impact report cover — 2550×3300 (letter portrait)
```
Portrait report cover illustration: bottom half a detailed Memphis riverfront skyline with the double-arch bridge in ink #171717 and tile black #121212, top half a large calm off-white #F5F5F5 sky with one big spark amber #E6A328 spark and concentric thin rings radiating outward like ripples reaching the city. Top third completely empty for a title. Small sky blue #009DD3 river band at the bottom. Flat modern editorial illustration, soft grain texture, geometric shapes. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2550×3300 pixels, aspect ratio 17:22.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 24. Blog / update post header template — 1600×900
Reuse for every post; swap the bracket for the topic object.

**24a. Blog header, security or privacy post — 1600×900**
```
Blog header illustration: off-white #F5F5F5 background, left two-thirds empty, on the right a single large object — an open padlock made of code brackets — sitting on a spark amber #E6A328 circle with thin ink #171717 outline and sky blue #009DD3 shadow shapes. Flat modern editorial illustration, thick clean shapes, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**24b. Blog header, release or launch post — 1600×900**
```
Blog header illustration: off-white #F5F5F5 background, left two-thirds empty, on the right a single large object — a small rocket built from stacked app tiles lifting off — sitting on a spark amber #E6A328 circle with thin ink #171717 outline and sky blue #009DD3 shadow shapes. Flat modern editorial illustration, thick clean shapes, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**24c. Blog header, funding or transparency post — 1600×900**
```
Blog header illustration: off-white #F5F5F5 background, left two-thirds empty, on the right a single large object — a clear glass jar half full of glowing coins — sitting on a spark amber #E6A328 circle with thin ink #171717 outline and sky blue #009DD3 shadow shapes. Flat modern editorial illustration, thick clean shapes, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**24d. Blog header, community or partner post — 1600×900**
```
Blog header illustration: off-white #F5F5F5 background, left two-thirds empty, on the right a single large object — two different hands meeting in a handshake with a spark between them — sitting on a spark amber #E6A328 circle with thin ink #171717 outline and sky blue #009DD3 shadow shapes. Flat modern editorial illustration, thick clean shapes, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 25. Giving campaign / year-end social square — 1080×1080
```
Square illustration: a dark tile black #121212 night scene of a Memphis neighborhood street, each house and community building lighting up one by one with spark amber #E6A328 windows, a trail of small sparks moving down the street like a relay. Sky blue #009DD3 accents on rooftops, a few gold #FFC31A stars. Top third kept dark and empty for campaign text. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1080×1080 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 26. Social story / vertical — 1080×1920
```
Vertical illustration: a single spark amber #E6A328 spark at the bottom rising as a thin glowing line up through layers — a laptop, a small nonprofit building, a group of stylized faceless people, then the Memphis skyline with double-arch bridge at the top. Dark tile black #121212 background fading to deep navy #01070B, accents in sky blue #009DD3. Middle band kept simple for overlay text. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1080×1920 pixels, aspect ratio 9:16.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 27. Email newsletter header — 1200×400
```
Narrow banner illustration: off-white #F5F5F5 background, a thin ink #171717 line-drawn Memphis skyline with double-arch bridge running along the bottom, one small spark amber #E6A328 spark above the tallest building, a few sky blue #009DD3 river waves at far left. Extremely minimal, mostly empty space. Flat vector look. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1200×400 pixels, aspect ratio 3:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 28. 404 / error page — 1200×900
```
Playful illustration of a small unplugged power cord on the floor with a tiny spark amber #E6A328 spark jumping between the plug and the socket, a curious stylized cat watching. Off-white #F5F5F5 background, cord in ink #171717, wall socket in sky blue #009DD3. Flat modern editorial illustration, thick clean shapes, subtle grain, lots of empty space. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1200×900 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 29. Donation thank-you / success page — 1200×900
```
Celebratory illustration: a spark amber #E6A328 spark bursting like a gentle firework above a small group of stylized faceless people and community buildings, confetti made of small rounded squares in sky blue #009DD3, gold #FFC31A and off-white #F5F5F5, on a dark tile black #121212 background. Joyful but calm. Flat modern editorial illustration, soft grain texture, geometric shapes. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1200×900 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 30. Nonprofit partner / adopter directory header — 2000×1000
```
Wide illustration of a neighborhood block of varied community buildings side by side — food pantry, shelter, youth center, clinic, arts space, church — each a different simple shape, all linked by one continuous spark amber #E6A328 string of lights along the rooftops. Off-white #F5F5F5 sky, buildings in ink #171717, sky blue #009DD3 and off-white, lights in gold #FFC31A. Flat modern editorial illustration, soft grain texture, geometric shapes, warm and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 31. Open-source / developer contributor page — 2000×1000
```
Wide illustration of a branching tree made of git-style lines and nodes growing from a laptop, the branches in sky blue #009DD3 merging back into one trunk, leaves as small spark amber #E6A328 sparks, stylized faceless contributors of different ages tending different branches. Dark tile black #121212 background, highlights in off-white #F5F5F5. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### 32. Event / talk / pitch-deck title slide background — 1920×1080
```
Presentation background: tile black #121212 field, a large soft spark amber #E6A328 radial glow off the lower right corner, a thin amber line-drawn Memphis skyline with double-arch bridge along the bottom fifth, faint circuit traces rising from it and fading out. Left and center fully empty for slide text. Minimal, premium, flat vector look with subtle grain. Palette only: #121212, #171717, #E6A328, #F5F5F5. No text, no letters, no numbers, no logos, no watermark.

COLORS: use ONLY these exact hex codes, nothing else: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights).

SIZE: 1920×1080 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

---

## C. Bolder concepts (added 2026-12-25, second batch)

Same palette and rules. These break from the flat-illustration look on purpose: pick ONE style family per page so the site doesn't look like a collage.

### C1. Memphis-rooted metaphors

**33. Fireflies in a mason jar (signature image) — 2000×1500**
```
A Southern summer night on a wooden porch rail, a clear glass mason jar with its lid off, dozens of fireflies glowing spark amber #E6A328 rising out of the jar and drifting toward the distant lights of a small city skyline with a double-arch bridge. Deep navy #01070B sky, porch wood in tile black #121212, soft gold #FFC31A halos around each firefly, faint sky blue #009DD3 moonlight on the glass. Painterly gouache illustration, visible brush texture, quiet and hopeful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1500 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**34. Vinyl record with circuit grooves — 1600×1600**
```
Top-down view of a vinyl record on a turntable where the grooves are fine circuit-board traces, the center label a plain spark amber #E6A328 disc with a small four-point spark shape, the tonearm needle throwing one tiny amber spark where it touches. Record in tile black #121212, traces catching off-white #F5F5F5 highlights, turntable base in ink #171717 with one sky blue #009DD3 dial. Clean studio product-illustration style, soft shadows, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1600 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**35. Guitar strings as data lines — 2400×1000**
```
Extreme close-up of six guitar strings running horizontally across the frame, each string a glowing line of light, small rounded data packets travelling along them like beads, one string plucked and vibrating in spark amber #E6A328 while the others rest in sky blue #009DD3 and off-white #F5F5F5. Dark tile black #121212 fretboard background with soft bokeh. Minimal, graphic, modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×1000 pixels, aspect ratio 12:5.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**36. Neon sign tubes (no words) — 2000×1000**
```
A row of glowing neon tube signs mounted on a dark brick wall at night, each sign a simple pictogram rather than a word: a heart, a house, an open hand, a book, a spark. Tubes in spark amber #E6A328 and sky blue #009DD3 with soft glow spill on the bricks, brick wall in tile black #121212 and ink #171717, wet pavement below reflecting the light. Stylized illustration with realistic neon glow, blues-district evening mood. No words, no text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**37. Riverboat paddle wheel as gear — 1600×1200**
```
A classic Mississippi riverboat seen from the side at dawn, its big paddle wheel drawn as a precise mechanical gear meshing with two smaller gears below the waterline, each turn of the wheel sending a ripple of small glowing dots downstream. Boat in off-white #F5F5F5 and ink #171717, gear wheel in spark amber #E6A328, river in sky blue #009DD3, sunrise haze in gold #FFC31A. Vintage travel-poster style, flat shapes, limited inks, paper grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**38. Bridge built from code — 2400×1000**
```
A long double-arch bridge spanning a wide river, constructed entirely from stacked code brackets, braces and rounded blocks instead of steel, stylized faceless people walking across from a small island of paper stacks on the left to a bright organized neighborhood on the right. Bridge in ink #171717 with spark amber #E6A328 arches, river in sky blue #009DD3, sky in off-white #F5F5F5. Flat modern editorial illustration, geometric, subtle grain. No readable code, no text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×1000 pixels, aspect ratio 12:5.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**39. Brick-wall community mural — 2000×1200**
```
A large painted mural on the side of an old brick building: giant overlapping hands of several skin tones passing a glowing spark from one to the next, bold shapes and thick outlines, slightly weathered paint showing brick texture through it. A real street corner in front with a bike rack and a small tree for scale. Mural paint in spark amber #E6A328, sky blue #009DD3, off-white #F5F5F5 and ink #171717, building bricks in warm dark tones near tile black #121212. Illustrated street scene, late afternoon light. No text, no letters, no numbers, no signage, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1200 pixels, aspect ratio 5:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### C2. Craft and material styles

**40. Community quilt of app tiles — 1600×1600**
```
Top-down view of a handmade patchwork quilt where every square is a simple pictogram — calendar, heart, house, chart bars, speech bubble, document, shield, open hand — stitched together with visible thread. One square in the center glows spark amber #E6A328 as if lit from beneath. Fabric squares in sky blue #009DD3, off-white #F5F5F5, ink #171717 and amber, stitching in gold #FFC31A. Soft textile photography look with fabric weave texture. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1600 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**41. Kintsugi — mended with gold — 1600×1200**
```
A dark ceramic bowl that was once broken, repaired in the kintsugi style with seams of glowing gold, the seams branching like circuit traces and meeting at one bright spark. Bowl in tile black #121212, seams in spark amber #E6A328 and gold #FFC31A, resting on an off-white #F5F5F5 linen surface with a soft sky blue #009DD3 shadow. Calm studio still life, shallow depth of field, quiet and dignified. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**42. Paper-cut diorama of the city — 2000×1200**
```
Layered paper-cut diorama of a river city: five to six stacked paper layers creating depth, front layer neighborhood houses and trees, middle layers downtown buildings and a double-arch bridge, back layer a large sun. Light glowing from behind the layers through tiny cut-out windows in spark amber #E6A328. Paper in off-white #F5F5F5, sky blue #009DD3, ink #171717 and tile black #121212, visible paper edges and soft cast shadows. Handcrafted shadow-box look. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1200 pixels, aspect ratio 5:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**43. Risograph two-ink poster — 1500×2000**
```
Two-color risograph print: a tall poster composition of one enormous spark shape at the top with rays reaching down to a tiny row of community buildings at the bottom, heavy halftone dots, slight ink misregistration, paper grain. Only two inks: spark amber #E6A328 and ink #171717, on off-white #F5F5F5 paper, with overlap areas turning a darker brown-black. Bold, graphic, zine aesthetic. No text, no letters, no numbers, no logos, no watermark.

COLORS: use ONLY these exact hex codes, nothing else: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); off-white #F5F5F5 (light backgrounds and highlights).

SIZE: 1500×2000 pixels, aspect ratio 3:4.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**44. Linocut block print — 1600×1600**
```
Hand-carved linocut block print of two hands cupped around a small flame-like spark, carved line texture radiating outward, rough printed edges. Black ink #171717 on off-white #F5F5F5 paper with a single second-color pass of spark amber #E6A328 for the spark only. Traditional printmaking look, imperfect ink coverage. No text, no letters, no numbers, no logos, no watermark.

COLORS: use ONLY these exact hex codes, nothing else: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); off-white #F5F5F5 (light backgrounds and highlights).

SIZE: 1600×1600 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**45. Stained-glass window — 1200×1800**
```
Tall arched stained-glass window: at the center a radiant spark, around it panels showing a hand passing food, a child reading, neighbors planting a garden, a river and bridge at the base. Dark leading lines in tile black #121212, glass in spark amber #E6A328, gold #FFC31A, sky blue #009DD3 and off-white #F5F5F5, sunlight streaming through and casting colored light on a dark floor. Reverent, community-hall feel, not religious iconography. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1200×1800 pixels, aspect ratio 2:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**46. Clay / soft 3D toy scene — 1600×1200**
```
Soft matte clay-style 3D render of a tiny rounded town on a floating island: chunky little community buildings, rounded trees, a small bridge, and one oversized glowing spark hovering above like a friendly sun, tiny clay figures waving. Pastel-leaning palette built from off-white #F5F5F5, sky blue #009DD3, spark amber #E6A328 and ink #171717 details, gentle studio lighting, soft shadows. Playful and tactile. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**47. Blueprint drawing — 2000×1200**
```
Architectural blueprint sheet of a community center, drawn in thin off-white #F5F5F5 technical lines on a sky blue #009DD3-to-deep navy #01070B background, with dimension ticks and construction marks shown as abstract dashes only, and one room on the plan filled in solid spark amber #E6A328 as the part being built next. A pencil, ruler and coffee ring at the sheet edge. Technical-drawing aesthetic. No readable annotations, no text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1200 pixels, aspect ratio 5:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**48. Constellation map — 2400×1200**
```
Night-sky star chart where the constellations are simple outlines of community symbols — a house, an open hand, a book, a heart, a bridge — drawn with thin lines between stars, one constellation shaped like a four-point spark shining brightest. Deep navy #01070B sky, stars in off-white #F5F5F5, constellation lines in sky blue #009DD3, brightest stars in spark amber #E6A328 and gold #FFC31A, a low dark tree-and-rooftop horizon in tile black #121212. Vintage celestial atlas feel. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×1200 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### C3. Story and concept scenes

**49. One spark, many candles — 2000×1000**
```
A long table in a dark room with dozens of unlit candles of different heights, a single lit candle at the left end and a chain of candles lighting one from the next toward the right, the lit ones glowing spark amber #E6A328 and gold #FFC31A. Room in tile black #121212 and deep navy #01070B, candle wax in off-white #F5F5F5, table edge catching sky blue #009DD3 rim light. Cinematic illustration, shallow depth of field. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**50. Jumper cables — 1600×1200**
```
Two vehicles parked nose to nose in a parking lot at dusk: a small modern hatchback and an old well-loved community van with its hood up, connected by jumper cables, a bright spark amber #E6A328 spark arcing where the clamp meets the battery and the van's headlights flickering on. Two stylized faceless people giving each other a thumbs up. Sky in deep navy #01070B fading to gold #FFC31A at the horizon, vehicles in off-white #F5F5F5 and sky blue #009DD3, cables in ink #171717. Warm editorial illustration, subtle grain. No text, no letters, no numbers, no license plates, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**51. Potluck table of tools — 2000×1200**
```
Top-down view of a long neighborhood potluck table with a checked cloth, but among the casserole dishes and pies sit laptops, a tablet showing abstract cards, a toolbox, and a stack of folders — everyone brought something. Many hands of different skin tones reaching in from the edges. Tablecloth in off-white #F5F5F5 and sky blue #009DD3, dishes and devices in ink #171717, warm food tones and highlights in spark amber #E6A328 and gold #FFC31A. Flat-lay editorial illustration, cheerful. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1200 pixels, aspect ratio 5:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**52. Community garden where apps grow — 1600×1200**
```
Raised garden beds in a city lot where the plants are growing small rounded app tiles and chart shapes instead of vegetables, a stylized faceless gardener watering with a can that pours glowing spark amber #E6A328 droplets, a seed packet rack and a wheelbarrow nearby, city rooftops behind the fence. Soil and fence in ink #171717, leaves in sky blue #009DD3, tiles in off-white #F5F5F5 and amber, morning light in gold #FFC31A. Flat modern editorial illustration, soft grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**53. Relay baton hand-off — 2400×1000**
```
Low side view of two runners mid hand-off on a track, shown only from shoulders down, the baton a glowing spark amber #E6A328 rod leaving a light trail, track lanes stretching into the distance toward a small city skyline. Runners as bold simplified shapes in ink #171717 and sky blue #009DD3, track in off-white #F5F5F5, motion streaks in gold #FFC31A. Dynamic sports-poster illustration, strong diagonals. No text, no letters, no lane numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×1000 pixels, aspect ratio 12:5.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**54. Lighthouse on the river bluff — 1500×2000**
```
A small lighthouse standing on a river bluff at night, its beam a wide cone of spark amber #E6A328 light sweeping across the water and picking out small boats shaped like community buildings, guiding them toward shore. Deep navy #01070B sky and river, lighthouse in off-white #F5F5F5 with ink #171717 bands, wave crests in sky blue #009DD3, stars in gold #FFC31A. Storybook illustration with soft texture. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1500×2000 pixels, aspect ratio 3:4.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**55. Open-source = keys for everyone — 1600×1200**
```
A large wall of identical brass keys hanging on simple hooks, one hook empty where a key has just been taken, a hand in the foreground holding that key up to the light where it glows spark amber #E6A328. Keys in gold #FFC31A and amber, wall in off-white #F5F5F5, hooks and shadows in ink #171717, the sleeve of the hand in sky blue #009DD3. Clean conceptual editorial illustration, soft shadows. No text, no letters, no numbers, no key tags, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**56. Hours given back — hourglass — 1200×1600**
```
A large hourglass where the falling sand is made of tiny spark amber #E6A328 sparks, and in the bottom chamber the sparks are piling up into a miniature scene of people sharing a meal, a child being read to, a garden being planted. Glass with off-white #F5F5F5 highlights, frame in ink #171717, background deep navy #01070B with a soft sky blue #009DD3 glow. Conceptual illustration, detailed but clean. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1200×1600 pixels, aspect ratio 3:4.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**57. Before / during / after triptych — 2400×900**
```
Three-panel horizontal triptych with thin gaps between panels, same small nonprofit office in each. Left panel: grey and cluttered with paper stacks. Middle panel: two stylized faceless people at a laptop with a wrench and building-block shapes mid-assembly, first touches of spark amber #E6A328. Right panel: bright and organized, people talking with visitors, window open, plants. Colors progress from desaturated ink #171717 greys to full off-white #F5F5F5, sky blue #009DD3, amber and gold #FFC31A. Flat modern editorial illustration, consistent camera angle. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2400×900 pixels, aspect ratio 8:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### C4. Brand system pieces

**58. Firefly mascot — character sheet — 2000×1500**
```
Character design sheet of a small friendly firefly mascot: round body, big simple eyes, tiny wings, a glowing tail shaped like a four-point spark. Shown in six poses on a plain off-white #F5F5F5 background: waving, carrying a tiny laptop, holding a wrench, cheering, thinking with a tilted head, sleeping. Body in ink #171717, wings in translucent sky blue #009DD3, tail glow in spark amber #E6A328 with a gold #FFC31A halo. Clean vector mascot style, consistent proportions across all poses, generous spacing between poses. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1500 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**59. Donor tier badges — 5 in one sheet — 2500×600**
```
A row of five circular enamel-pin style badges evenly spaced on a dark tile black #121212 background, growing in richness from left to right: first a single small spark, second a spark with one ring, third a spark with laurel leaves, fourth a spark above a tiny building, fifth a spark with a full radiant sunburst and star points. Metal edges in gold #FFC31A, enamel fills in spark amber #E6A328, sky blue #009DD3 and off-white #F5F5F5, subtle highlights and drop shadows. Front-facing, flat lighting, identical badge size. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2500×600 pixels, aspect ratio 25:6.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**60. Icon set — 12 line icons — 2000×1500**
```
A tidy 4-by-3 grid of twelve matching line icons on an off-white #F5F5F5 background, uniform 3px ink #171717 stroke with rounded ends, each with one small spark amber #E6A328 filled accent: calendar, document with clip, bar chart, speech bubbles, shield with check, open padlock, heart in hand, toolbox, town hall, magnifying glass, group of three people, code brackets. Equal size, equal spacing, consistent corner radius, simple and friendly. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1500 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**61. Seamless pattern tile — light — 1024×1024**
```
Seamless repeating pattern tile: small scattered four-point sparks, tiny dots and short dashes arranged loosely like confetti, low density, on an off-white #F5F5F5 background. Sparks in spark amber #E6A328, dots in sky blue #009DD3, dashes in pale grey. Flat vector, edges tile perfectly on all four sides. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1024×1024 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**62. Seamless pattern tile — dark circuit — 1024×1024**
```
Seamless repeating pattern tile: fine circuit-board traces with rounded corners and small node dots forming an abstract street map, on a tile black #121212 background. Traces in ink-grey slightly lighter than the background, about one node in ten glowing spark amber #E6A328. Very low contrast, flat vector, edges tile perfectly on all four sides. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1024×1024 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**63. Sticker sheet — 2000×2000**
```
Die-cut sticker sheet on a pale grey backing: about fourteen separate stickers each with a thick white border — a four-point spark, a firefly, a mason jar of light, a double-arch bridge, a tiny riverboat, a vinyl record, a guitar pick, a heart in a hand, a wrench crossed with a pencil, a laptop with a spark, an open padlock, a small house, a slice of pie, a star. Fills in spark amber #E6A328, sky blue #009DD3, ink #171717, off-white #F5F5F5 and gold #FFC31A. Cute flat vector sticker style, evenly spaced. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×2000 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**64. T-shirt / tote graphic — 3000×3000**
```
Single centered one-color screen-print graphic on a plain flat background: a circular emblem made of a double-arch bridge over wavy river lines, with a large four-point spark rising above it like a sun and short rays around the circle. Bold thick shapes suited to screen printing, no gradients, no fine detail. Graphic in spark amber #E6A328 on a solid tile black #121212 background. No text, no letters, no numbers, no logos, no watermark.

COLORS: use ONLY these exact hex codes, nothing else: spark amber #E6A328 (main accent, glow, the spark itself); tile black #121212 (dark backgrounds).

SIZE: 3000×3000 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

### C5. Utility and seasonal

**65. Security / privacy page — 1600×1200**
```
A calm illustration of a small house-shaped vault with a round door slightly open showing warm spark amber #E6A328 light inside, wrapped in a translucent sky blue #009DD3 dome shield, a stylized faceless person holding the only key. Background off-white #F5F5F5, vault in ink #171717, key in gold #FFC31A. Reassuring, not scary; no hackers, no hoodies, no skulls. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1200 pixels, aspect ratio 4:3.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**66. Legal pages spot — 800×800**
```
Small square spot illustration: a neatly rolled document tied with a ribbon beside a simple balance scale, on an off-white #F5F5F5 background with a soft sky blue #009DD3 circle behind. Outlines in ink #171717, ribbon and one scale pan in spark amber #E6A328. Flat modern editorial illustration, thick clean shapes, wide margins. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 800×800 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**67. Many languages welcome — 2000×1000**
```
Wide illustration of a front porch with an open door spilling spark amber #E6A328 light, and a diverse line of stylized faceless neighbors of different ages and dress arriving, each with an empty speech bubble in a different shape and color above them, the bubbles overlapping into one shared shape near the door. Porch in ink #171717 and off-white #F5F5F5, bubbles in sky blue #009DD3, amber, gold #FFC31A and off-white. Warm flat editorial illustration, subtle grain. Speech bubbles stay empty. No text, no letters, no characters of any script, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**68. Loading / waiting state — 800×800**
```
Small square illustration of three fireflies flying in a loose circle leaving short curved light trails, as if chasing each other. Fireflies and trails in spark amber #E6A328 with gold #FFC31A halos on a plain off-white #F5F5F5 background. Minimal flat vector, centered, lots of empty space. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 800×800 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**69. Milestone reached — funded — 1600×900**
```
A tall thermometer-style glass tube lying on its side across the frame, completely filled with glowing spark amber #E6A328 light, the end cap popped off and a burst of small sparks, stars and rounded confetti flying out to the right over a row of tiny cheering stylized faceless people. Background tile black #121212, confetti in sky blue #009DD3, gold #FFC31A and off-white #F5F5F5. No scale marks on the tube. Flat modern editorial illustration, subtle grain. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**70. Spring / back-to-work — 1600×900**
```
A windowsill in morning light with small seedling pots, each sprout's first leaf shaped like a four-point spark, a laptop half-open beside them, the window showing fresh green treetops and a distant bridge. Wall in off-white #F5F5F5, pots in ink #171717 and sky blue #009DD3, sprouts in spark amber #E6A328, sunlight in gold #FFC31A. Gentle gouache illustration. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**71. Summer block party — 2000×1000**
```
Wide street scene of a neighborhood block party at dusk: string lights across the street, folding tables, a small stage with a guitarist and drummer shown as stylized faceless figures, kids chasing fireflies, a grill sending up a curl of smoke. String lights and fireflies in spark amber #E6A328 and gold #FFC31A, sky deep navy #01070B, houses in ink #171717 and tile black #121212, tablecloths and clothing in sky blue #009DD3 and off-white #F5F5F5. Lively flat editorial illustration, subtle grain. No text, no letters, no numbers, no banners with writing, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 2000×1000 pixels, aspect ratio 2:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**72. Fall harvest of results — 1600×900**
```
A wooden crate overflowing with autumn produce where a few of the pumpkins and apples are replaced by rounded chart shapes and app tiles, fallen leaves shaped like small sparks scattered around, low evening sun. Produce and leaves in spark amber #E6A328 and gold #FFC31A, crate in ink #171717, sky in sky blue #009DD3 fading to off-white #F5F5F5. Cozy gouache illustration. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×900 pixels, aspect ratio 16:9.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**73. Winter / year-end thank-you card — 1500×2000**
```
Tall greeting-card illustration of a snowy neighborhood street at night, every window glowing spark amber #E6A328, footprints in the snow leading from house to house, one large gentle spark in the sky like a winter star, bare trees with tiny lights. Snow in off-white #F5F5F5 with sky blue #009DD3 shadows, sky deep navy #01070B, houses in tile black #121212, star halo in gold #FFC31A. Non-denominational, quiet, grateful. Top third left open for a handwritten note. Soft gouache illustration. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1500×2000 pixels, aspect ratio 3:4.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

**74. Anniversary / "another year" — 1600×1600**
```
Cross-section of a tree trunk showing growth rings, each ring a thin glowing line, the newest outer ring bright spark amber #E6A328, with tiny community scenes tucked between rings: a house, a garden, people at a table. Wood in ink #171717 and tile black #121212, older rings in sky blue #009DD3 and off-white #F5F5F5, bark edge in gold #FFC31A rim light, plain dark background. Detailed conceptual illustration. No text, no letters, no numbers, no logos, no watermark.

COLORS: use only these exact hex codes and their lighter or darker tints: spark amber #E6A328 (main accent, glow, the spark itself); ink #171717 (outlines and dark shapes); tile black #121212 (dark backgrounds); off-white #F5F5F5 (light backgrounds and highlights); sky blue #009DD3 (secondary color); gold #FFC31A (small highlights only); deep navy #01070B (night sky and deep shadow only).

SIZE: 1600×1600 pixels, aspect ratio 1:1.

MUST NOT CONTAIN: any text, letters, words, numbers, characters of any script, signage, logos, brand marks, watermarks, signatures, frames or borders, or realistic human faces.
```

---

## Tips for better results

- Generate 4 of each, pick one, then ask the tool for "same image, variation" rather than re-prompting.
- If colors still drift, re-run the same block; do not edit the hex codes.
- If the tool ignores pixel size, pick the nearest aspect ratio it offers and crop.
- For matching sets (covers 7–12, seasons 70–73), make the first one, then feed it back as a style reference for the rest.
- Mascot (#58) is a new brand decision, not just an image. Park it unless you want a character.

## File names to save as (so wiring is one PR)

`hero-light.webp` · `hero-dark.webp` · `og-bg.png` · `about-memphis.webp` · `why-before.webp` · `why-after.webp` · `cover-volunteer-scheduler.webp` · `cover-grant-tracker.webp` · `cover-impact-dashboard.webp` · `cover-community-hub.webp` · `cover-civic-archive.webp` · `cover-general.webp` · `step-1.webp` `step-2.webp` `step-3.webp` · `header-volunteer.webp` · `header-transparency.webp` · `header-ask-archive.webp` · `cta-band.webp` · `empty-stories.webp`
