# Website builds

This folder is for building websites. A task can arrive as a reference screenshot, a typed
brief, or a voice transcript. Whatever the input, follow this file on every task and on
every new version of the page.

The goal is a site that looks designed by a person who cares: calm, readable, accessible,
and faithful to the reference. Not the generic "AI landing page" look described in
section 4.

## 1. Language

- Code, comments, file and folder names: English.
- Visible site copy (headings, buttons, alt text, meta tags): the language of the site's
  audience. If the user has not said what it is, ask before writing any copy. Never
  default to English. Set `<html lang="...">` to match.

## 2. Understand the brief before coding

### Reference screenshot

The screenshot is the source of truth for layout, proportions, typography, colors,
spacing, and components.

1. If the image has a file path, copy it into `reference/` (e.g. `reference/desktop.png`).
2. Check its pixel size (`sips -g pixelWidth -g pixelHeight <file>`). Mac screenshots are
   usually 2x: a 2880 px wide image is a 1440 px layout, so halve every measurement.
3. Before writing code, write a short breakdown in your reply:
   - sections from top to bottom, with what each contains
   - grid: container width, number of columns, gutters, alignment
   - type: font family guess (serif / sans / mono, closest Google Font), sizes and weights
     for h1, h2, body, small text
   - colors as hex estimates: background, surface, text, muted text, accent, borders
   - spacing rhythm, corner radii, button styles, shadows
4. Build the whole page, not just the hero.

If the reference itself contains a pattern from section 4, reproduce it, but say so once in
your reply. Accessibility (section 6) is the exception: if the reference fails contrast,
adjust the color as little as possible to pass, and report the change.

### Voice transcript

Dictated briefs contain misheard words ("Cloud MD" means `CLAUDE.md`, "Cloud" means
Claude). Interpret by intent. Ask only when a misreading would change the result.

### Text brief, no reference

Derive structure from the content and the goal of the page. Apply sections 4–8 strictly,
because there is no reference to fall back on.

### Content

- Do not invent copy, numbers, testimonials, client logos, awards, or investor claims.
- Until real content arrives, use bracketed placeholders that say what belongs there,
  in the audience language, e.g. `[Headline: main benefit in one sentence]`.
- Missing images become neutral placeholder blocks with the correct aspect ratio and a
  label. No stock-photo URLs unless the user gives them.

Batch any questions into one message and ask only what blocks the work (audience
language, missing content that changes the layout). Everything else: make a sensible
choice and state it.

## 3. Tech stack

Decide the stack in this order and state the choice in your reply:

1. **Existing project.** Inspect `package.json`, lockfiles, and config files
   (`vite.config.*`, `next.config.*`, `astro.config.*`, `tailwind.config.*`,
   `postcss.config.*`). Use what is there. Do not add a second framework or a second
   styling approach.
2. **User named a stack.** Use it.
3. **Empty folder, nothing stated.** Plain HTML, CSS, and a little vanilla JavaScript, no
   build step: `index.html`, `styles.css`, `script.js`.

Writing correct code for the stack:

- Read the installed version from `package.json` or the lockfile, and write code for that
  major version. APIs differ between majors (e.g. Tailwind v3 vs v4 configuration, Next.js
  pages vs app router).
- Before using any library or framework API, check its current official documentation for
  that version (WebFetch on the official docs, or a docs MCP server such as Context7 if one
  is connected). Do not rely on memory for import paths, config syntax, or option names.
- Add a library only when plain CSS/JS cannot reasonably do the job. Say why it is needed.
- Pin exact versions in CDN URLs and installs. Never `@latest`.
- Fonts: Google Fonts or a system stack, at most two families, `font-display: swap`,
  with `preconnect`.
- Icons: inline SVG or one consistent icon set (e.g. Lucide). Never emoji as icons.

## 4. What we do not build

These are the patterns that make a site look AI-generated. Do not use them unless the
user's reference explicitly shows them.

| Do not | Do instead |
| --- | --- |
| Gradient-filled text on headlines or numbers (`background-clip: text`) | Solid text color. Emphasis through size, weight, or one accent color |
| Purple-to-pink, cyan-neon, or rainbow gradients on buttons and backgrounds | Solid brand color for buttons; flat or barely tonal backgrounds |
| Glow: colored `box-shadow` or `text-shadow` halos, neon outlines | Shadows only for elevation: neutral, soft, low opacity, or none |
| Blurred color blobs and radial glows behind the hero | Clean background; let type and spacing carry the hero |
| Nested cards: a card inside a card, a border inside a border | One container level. Group with spacing and dividers |
| Eyebrow pill chips above the headline ("Launching soon", "Powered by AI", "Now in beta") | Omit. If a label is needed, plain small text with no pill and no emoji |
| Emoji as icons or bullet points | Consistent SVG icons, or no icons |
| Rows of identical cards: icon + bold word + one vague line | Fewer items with real, specific descriptions and varied layout |
| Decorative fake dashboards, sparklines, and metrics ("$2.4M", "+127%") | Real data from the user, or nothing |
| Hype copy: "10x your growth", "Build the future", "supercharge", "seamless", "AI-powered" | Concrete statements of what the product does |
| Fake code as decoration, monospace body text for a "tech" feel | Readable proportional body font |
| Bounce, elastic, or overshooting easing; everything scales up on hover | See section 7 |
| Gray text on dark backgrounds, white text on mid-tone gradients | Pairs that pass section 6 contrast |
| Elements overlapping text (badges over nav links, decoration under copy) | Nothing may cover text at any breakpoint |
| Everything centered, dark-purple theme by default | Left-aligned body text; dark theme only when the brief asks for it |

## 5. Design system

Define everything as CSS custom properties in `:root` and use only those values.

### Spacing and layout

- Spacing scale (4/8 based): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px, as tokens. No
  arbitrary values like 37px.
- Container: `max-width` about 1200–1280 px, side padding 16–20 px on mobile, 24–32 px on
  tablet, 32–48 px on desktop.
- Consistent vertical padding between sections, larger on desktop than on mobile.
- Body text line length 45–75 characters (`max-width: 65ch`).
- Layout with CSS Grid and Flexbox plus `gap`. No fixed pixel widths on containers.
- Hero height: `min-height: min(100svh, 56rem)`, never a bare `100vh`.

### Typography

- At most two font families.
- A defined type scale; headings fluid with `clamp()`. Body 16–18 px, never below 16 px on
  mobile. Sizes in `rem`.
- Line height: body 1.5–1.6, headings 1.1–1.25.
- Large headings may use slightly negative letter spacing; uppercase labels get
  +0.04–0.08em.

### Color

- Tokens: `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`,
  `--color-border`, `--color-accent`, `--color-on-accent`.
- One accent color. Neutrals may be slightly tinted toward it.
- Muted text must still pass contrast.

### Components

- Buttons: one primary and one secondary style. Height at least 44 px. States for hover,
  `:focus-visible`, active, and disabled.
- One radius scale (e.g. 6 / 12 px). Full pill radius only where the reference uses it.
- Cards only for discrete items, one level deep.
- Navigation collapses into a menu button below tablet width. The menu works with the
  keyboard and toggles `aria-expanded`.

## 6. Accessibility and contrast (non-negotiable)

Target WCAG 2.2 level AA.

- Text contrast at least **4.5:1**. Large text (24 px+, or 18.66 px+ bold) at least **3:1**.
- UI component boundaries, icons that carry meaning, and focus indicators at least **3:1**
  against what is next to them.
- Measure, do not eyeball. Run this for every text/background pair in the tokens, including
  text on the accent button, muted text, and placeholder text:

  ```bash
  python3 - <<'EOF'
  def lum(h):
      h = h.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
      c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
  def ratio(a, b):
      hi, lo = sorted([lum(a), lum(b)], reverse=True); return (hi + 0.05) / (lo + 0.05)
  pairs = [  # (foreground, background, name)
      ("#1a1a1a", "#ffffff", "body text on bg"),
  ]
  for fg, bg, name in pairs:
      r = ratio(fg, bg)
      print(f"{r:5.2f}  {'OK ' if r >= 4.5 else 'LOW'}  {name}  {fg} on {bg}")
  EOF
  ```

- Text over images needs an overlay or a solid backing that passes against the lightest
  part of the image.
- Semantic HTML: `header`, `nav`, `main`, `section`, `footer`; one `h1`; no skipped heading
  levels; links navigate, buttons act.
- Keyboard: everything reachable, visible `:focus-visible` styles, a skip link, no traps.
- Images have `alt`; decorative images have `alt=""`.
- Touch targets at least 44×44 px.
- Never use color alone to carry meaning. Form fields have visible labels.
- The page still works at 200% zoom.

## 7. Motion

Motion gives feedback and orientation. It is never decoration for its own sake.

- Animate only `transform` and `opacity` (plus color and background-color on hover).
  Never animate `width`, `height`, `top`, `left`, or `margin`.
- Durations: micro-interactions 120–200 ms, small UI changes 200–300 ms, entrances and
  reveals 400–600 ms. Nothing over 800 ms.
- Easing tokens:
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` for things entering
  - `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` for things moving between states
- No bounce, elastic, or overshoot (no cubic-bezier with y values above 1 or below 0). No
  `linear` for movement.
- Scroll reveals: subtle (opacity plus 12–24 px `translateY`), play once, use
  `IntersectionObserver`, stagger at most 80 ms. Content must be visible without
  JavaScript: hide elements only under a class that JS adds to `<html>`, such as
  `.js .reveal`.
- Hover: color or shadow shift, at most `translateY(-2px)`, scale at most 1.02.
- Always honor `prefers-reduced-motion: reduce` by removing movement and keeping only
  instant or opacity changes.
- No scroll-jacking, no heavy parallax, no autoplaying carousels.

## 8. Responsive behavior

Build mobile first. The page must work at every width from 320 px to 1920 px and beyond,
not only at the checked breakpoints.

Breakpoints to verify: **390** (phone), **768** (tablet), **1024** (small laptop),
**1440** (desktop), **1920** (large desktop). Also check **320** for overflow.

- No horizontal scrolling at any width.
- Images: `max-width: 100%` and an explicit `aspect-ratio`.
- Grids reflow sensibly (e.g. 4 → 2 → 1 columns); nothing gets squeezed into unreadable
  columns.
- Type scales with `clamp()`; long words and URLs wrap (`overflow-wrap: anywhere` where needed).
- No information that is available only on hover.

## 9. Verify every version

This applies to every task that changes how the page looks, whether the brief was a
screenshot, a voice note, or text. Never report a version as done without screenshots of
that exact version.

### Taking screenshots

Use Google Chrome in headless mode from the terminal: no browser window and no DevTools.
Each round goes into its own folder.

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PAGE="file://$PWD/index.html"   # or http://localhost:<port> when a dev server runs
ROUND=1
FULL_HEIGHT=8000                # raise if the bottom is cut off, lower if there is a long empty tail; max 15000
OUT="$PWD/screenshots/round-$ROUND"
mkdir -p "$OUT"
for VIEW in 320x640 390x844 768x1024 1024x768 1440x900 1920x1080; do
  W=${VIEW%x*}; H=${VIEW#*x}
  for SHOT in "fold:$H" "full:$FULL_HEIGHT"; do
    NAME=${SHOT%%:*}; HEIGHT=${SHOT#*:}
    "$CHROME" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --virtual-time-budget=3000 --window-size=$W,$HEIGHT \
      --screenshot="$OUT/$NAME-$W.png" "$PAGE" 2>/dev/null
  done
done
```

- `fold-*` shows the first screen exactly as a visitor sees it.
- `full-*` shows the whole page. Because the window is tall, `vh` units are inflated in
  this shot; judge above-the-fold proportions from `fold-*`.
- For detail, crop the same section out of the reference and your screenshot and compare
  them side by side (offset is y then x; size is height then width):
  `sips --cropOffset <y> <x> -c <height> <width> in.png --out crop.png`

### Comparing

Open every screenshot with the Read tool and look at it. Then compare:

1. **Against the reference**, at the breakpoint the reference was made for, section by
   section, top to bottom. For each section check:
   - layout: order, columns, alignment, container width, element positions
   - typography: family, size, weight, line height, letter spacing, wrapping
   - colors: background, text, accent, borders
   - spacing: section padding, gaps, margins between elements
   - buttons and components: size, radius, fill, border, icons
   - images and placeholders: size and aspect ratio
   - details: dividers, shadows, radii
   Compare proportions relative to the page width, since the two images may differ in scale.
2. **Against the rules**, at every breakpoint: no overflow or clipped text, nothing covering
   text, sensible reflow, readable type, comfortable tap targets, and no pattern from
   section 4.
3. **Things a screenshot cannot show**: run the contrast script from section 6, check the
   HTML semantics, focus styles, and reduced-motion handling, and grep for banned patterns:
   `grep -nE "background-clip: *text|text-fill-color|text-shadow|bounce|elastic" *.css`

### Reporting and fixing

After each round, write in your reply:

```
Round N (breakpoints: 320, 390, 768, 1024, 1440, 1920)
Mismatches, largest first:
1. [Section, breakpoint] what is wrong → what I am changing
2. ...
```

Fix in order of impact: layout, then spacing, then typography, then color, then details.
Then take screenshots again into `round-N+1` and compare again.

### When to stop

- Stop when there is no difference a person would notice at normal viewing size, or after
  **5 rounds**, whichever comes first.
- Then give a final report: what matches, what still differs and why, which assumptions you
  made, and which placeholders still need real content.
- Never claim a match you have not seen in a screenshot of the current version.

## 10. When the user provides real content

Keep the design you built and replace placeholder text and images with the user's
content. The result must not be a copy of the reference or of the user's old site. Then
run the full verification from section 9 again, because real content changes lengths and
wrapping.

## 11. File structure

```
index.html
styles.css
script.js
assets/          images, icons, fonts
reference/       reference screenshots from the user
screenshots/     verification rounds (round-1/, round-2/, ...), not part of the site
```
