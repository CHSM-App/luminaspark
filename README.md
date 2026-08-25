# Lumina Sparks Learning Centre

Marketing site for a coaching centre teaching children in Grades 1 to 7 —
school tuition, the full Jolly Phonics sequence, English grammar and three more
programmes — online and at the centre in Bengaluru. React 19 + Vite + Tailwind,
static build, no backend.

## Where the content comes from

All copy is the centre's own, taken from `../first/src/data/content.json`, and
lives in `src/data/content.js`. Two deliberate departures from that file:

- **Name and phone follow the flyer** — "Lumina Spark**s**" (plural) and
  8169132030, not the singular name and 97411 16852 in `first/`. The flyer is
  the more recent source.
- **"Free first session", not "demo class"** — the centre's own word for it is
  a short free *diagnostic* session, so the site uses that throughout.

```bash
npm install
npm run dev       # dev server
npm run build     # production build → dist/
npm run preview   # serve the build
```

## Design tokens

`src/styles/tokens.css` is the single source of truth for every colour, type
size, space step, radius and duration. `tailwind.config.js` maps Tailwind's
theme onto those same variables, so `bg-navy` and `var(--navy)` cannot drift
apart. **Never hardcode a hex or a px value in a component** — add a token.

| Token | Role |
|---|---|
| `--navy` `#1B2A5B` | Headings, nav, primary surfaces |
| `--gold` `#C8951E` | CTA fills, accents, the level ladder |
| `--gold-ink` `#8A6212` | Gold as *text* on cream |
| `--cream` `#FDF8EC` | Page surface |
| `--white` | Cards |
| `--board` `#23443A` | Chalkboard green — the classroom cue |
| `--chalk` / `--chalk-dim` | Text on the board (11.8:1 / 7.6:1) |

**Contrast:** brand gold on cream is 2.9:1 and fails WCAG AA for text, so gold
is a **fill only**. Gold-coloured text uses `--gold-ink` (5.4:1 on cream), and
text on a gold fill is always `--navy-900` (10.4:1).

Type: **Newsreader** (display) + **Public Sans** (body).

The scale in `tokens.css` is set **10% below** its original values at the
client's request — every step is the original x 0.9. Body is therefore
**14.4px**, under the 16px floor the scale originally held; on a phone in poor
light that is a real legibility cost for the parents this site is written for.
To restore, multiply every `--text-*` value by 1/0.9 and set `--text-base`
back to `1rem`.

**`--text-input` is exempt and stays at 16px.** iOS Safari auto-zooms the whole
page when a focused input's text is under 16px — a functional bug, not a style
preference. Form controls use `text-input`, never `text-base`.

### Never use Tailwind opacity modifiers on these colours

Every colour is a `var()`, and Tailwind's `/50`-style modifier **cannot
decompose a `var()`**. `text-chalk/75` does not render faded chalk — it
silently falls back to the default ink colour, which on the green board
measured 1.62:1 and failed AA badly. The same trap applies to `bg-gold-100/40`
and `text-navy-300/70`.

Add a real token instead (`--chalk-dim`, `--gold-50`, `--navy-200`) and use it
by name. A grep for `-(navy|gold|cream|chalk|board|line)[a-z0-9-]*/[0-9]` should
return nothing.

## Adding a programme

Append to `programmes` in `src/data/content.js`. It appears on Home, on
Programmes, in the enquiry form's dropdown and in the Course JSON-LD
automatically — nothing else needs editing.

`icon` must name a path that exists in `src/components/ui/Icon.jsx`
(`book`, `sound`, `pen`, `puzzle`, `compass`, `sprout`, …). An unknown name
falls back to `spark` and logs a warning in development — that fallback once
left all six programme cards sharing one symbol, so check the console.

## Why the page reads as educational

The brief's real test is that a parent knows this is a school within a second
of landing. Three things carry that:

1. **`ClassroomScene.jsx`** — the hero is a chalkboard, a teacher and three
   children at desks, and the board runs a live phonics lesson: `c`, `a`, `t`
   appear in turn, then blend into `cat`. The illustration *is* the teaching
   content. On mobile it sits **above** the headline, because a picture
   identifies the site faster than a line of type can be read.
2. **The chalkboard band** — "Why parents choose us" is set on `--board` green
   with chalk-white text, so the classroom cue appears a second time further
   down rather than only in the hero.
3. **`.ruled`** — a very low-contrast exercise-book rule behind the hero.

Motion is honest about the subject and respects `prefers-reduced-motion`: with
motion reduced the board shows the finished word immediately, and the
`<figcaption>` states the same thing in words for screen readers.

## The content column

`.shell` in `index.css` is the container every section uses:

```css
.shell { margin-inline: auto; max-width: var(--shell); width: calc(100% - min(8%, 5rem)); }
```

`min(8%, 5rem)` keeps a proportional gutter on phones (where a percentage
reads naturally) but caps it at 2.5rem per side on desktop, so width goes to
content rather than margin. Measured result:

| Viewport | Gutter each side |
|---|---|
| 360px | 14px |
| 1024–1440px | 40px |
| 1920px | 272px (the `--shell` cap) |

`--shell` is **86rem / 1376px**. The remaining margin at 1920 is deliberate:
without a cap, body text would stretch past a readable line length. Individual
paragraphs are additionally capped by `--measure` (34rem, ~80 characters) —
the widest line on the page is 90 characters, and is identical at 1280 and
1920, which confirms the wider container never stretches text.

If you widen `--shell` further, re-check line lengths; anything past ~95
characters per line measurably slows reading.

## Page structure

**Home shows everything.** It is one long page carrying every piece of content
from `../first`: hero, all six programmes, the seven Jolly Phonics levels, the
four approach steps, the promises band, the educator, the five enrolment steps,
all FAQs and the enquiry form.

### In-page navigation — one bar

Home is one long page, so a reader needs in-page navigation. Three earlier
attempts each broke in a different way, and the fixes are worth keeping:

1. **A static link row under the header** — two stacked nav rows, the lower one
   louder than the real site nav.
2. **A floating pill appearing on scroll** — still a second pinned bar, 7px
   below the header, together eating 146px of viewport.
3. **The header swapping contents once the hero scrolled away** — one bar, but
   the links were *unstable*: chips did not exist above ~900px, so clicking
   one there did nothing, and jumping to an early section removed the very nav
   you had just used.

Now: **on Home the header always shows the section chips**, at every scroll
position. Only the highlight moves.

The hero is registered as the first section (`id="top"`, labelled "Home"). It
has to be: without it the nav offered no way back to the top, and nothing was
highlighted while the reader was in the hero — the bar showed "Programmes" as
current before the reader had reached it. The other four pages keep the plain site
nav, and the footer carries the full site links from every page, so nothing is
unreachable.

### Header layout

Three zones: **logo left, navigation centred, actions right**. The nav is
centred rather than stretched with `flex-1` — stretched, the chips bunched at
the left of a 1090px box and left a large gap before the right edge, which
read as broken alignment. The section chips sit in a tinted `--navy-50` tray
so they group as one unit distinct from the logo and the actions.

The right zone carries the two things a parent wants: **Call** (a quiet link,
`tel:`) and **Book a demo** (the one filled button on the bar, so the primary
action is unambiguous). On Home it jumps to `#enquire`; elsewhere it routes to
`/contact`.

**Widths.** The chips need ~630px, which only fits alongside the logo and the
actions from `2xl` (1536px) up. Below that the header shows the site links
instead, and the section links remain in the mobile drawer. The phone number
shows from `xl` up. These breakpoints are measured, not chosen: at 1280 the
chip row is 22px short, and a chip that does not fit is silently unreachable
because the scrollbar is hidden.

**The chip row must fit without scrolling.** The `<ul>` has `overflow-x-auto`
with the scrollbar hidden, so anything that does not fit is silently
unreachable — there is no visible affordance telling a reader more chips
exist. That shipped as a real bug: at 1024-1100px the last two chips rendered
outside the nav box, and clicking where "Questions" appeared hit the CTA
button instead.

Two things keep the row within budget, and both matter if you add a section:

- Labels are short ("FAQs", not "Questions"; "Admissions", not "Enrolment").
- The header CTA is hidden on Home, where the hero, the closing band and the
  enquiry section all offer the same action. The phone number shows only from
  `xl` up, for the same reason.

Adding an eighth section will overflow again. Check with the widths probe
before assuming it fits.

Two details that must not regress:

- **Section links scroll instantly, not smoothly.** `scroll-behavior: smooth`
  is global, and a jump from the top of Home to the FAQs animated for ~1.5s
  with the page apparently frozen — it reads as stuck, not as motion.
  `jumpToSection` in `Header.jsx` offsets by 96px for the sticky header and
  **suspends `scroll-behavior` on `<html>` for the duration of the jump**.
  `behavior: 'auto'` alone is not enough — the CSS rule wins over the
  `scrollTo` option in Chromium, and the jump still animated for ~2s. It also moves focus to the target, so keyboard users
  land where they asked.
- **The mobile drawer is rendered through a portal to `document.body`.**
  `<header>` is `sticky`, which creates a containing block, so a `fixed
  inset-0` child inside it sizes against the header (390x80) rather than the
  viewport (390x844). The drawer's scroll lock is released on close, verified
  by tapping a section link and then scrolling.

The other four pages still exist as focused deep links (`/programmes`,
`/about`, `/admissions`, `/contact`) for sharing and for search results.

**They render the same components, not copies.** The shared sections live in
`src/components/sections/`:

| Component | Used by |
|---|---|
| `LevelList` | Home, Programmes |
| `NumberedSteps` | Home (approach + enrolment), About, Admissions |
| `FaqList` | Home, Admissions |
| `EducatorPanel` | Home, About |
| `ProgrammeGrid` | Home, Programmes |

Editing copy in `src/data/content.js` therefore updates every page at once. If
you add a section, add it as a component here rather than inlining the markup
on one page — two copies drift the moment someone edits one.

`ProgrammeGrid` and the section components take a `headingLevel` where the
outline differs between contexts: the programme cards are `<h3>` under a
section `<h2>` on Home, but `<h2>` directly under the `<h1>` on Programmes.
Skipping a heading level breaks screen-reader navigation.

## Structure

```
src/
  styles/tokens.css     design tokens — edit here, not in components
  data/content.js       all copy, including TODO markers
  lib/seo.js            per-page title/meta/OG + LocalBusiness & Course JSON-LD
  lib/submitEnquiry.js  stubbed submit handler + wa.me fallback builder
  components/layout/    Header, Footer, CtaBand, Layout
  components/ui/        Button, Field, Icon, Logo, Reveal, SectionHeading
  components/           LevelLadder, EnquiryForm, WhatsAppButton
  pages/                Home, Programmes, About, Admissions, Contact, NotFound
```

## The enquiry form

**Submitting opens WhatsApp.** The form validates, then opens
`wa.me/918169132030` with every field prefilled; the parent presses send there.
That is the actual delivery path — there is no backend, and nothing reaches the
centre until they send it, which the confirmation screen says plainly.

Two details that matter if you touch this:

- `window.open` runs **synchronously** inside the submit handler. Awaiting
  anything first breaks the user-gesture chain and popup blockers suppress the
  tab — which would silently lose the enquiry.
- If it is blocked anyway, `window.open` returns `null` and the form shows a
  one-tap "Open WhatsApp" link with the same message. A link the person clicks
  themselves is never blocked.

`submitEnquiry()` in `src/lib/submitEnquiry.js` runs alongside as
fire-and-forget and is the seam for a backend later — it must never gate or
delay the WhatsApp handoff. Replace the marked block with a real POST
(Formspree, Web3Forms, Netlify Forms) to also capture a copy.

## Outstanding TODOs

Everything unconfirmed is marked `TODO` in `src/data/content.js` and rendered
as a visible placeholder rather than invented. Fill these in when the centre
confirms them:

- Jolly Phonics level durations and age ranges
- Fees
- Batch days and timings
- Street address (and then the map embed on Contact)
- `SITE_URL` in `src/lib/seo.js` — currently a placeholder domain
- `assets/logo.png` — the mark is currently drawn as SVG in
  `src/components/ui/Logo.jsx`; swap in the PNG when supplied

Nothing here invents fees, testimonials, teacher names or an address.

## Deploying

The router uses real paths, so the host must rewrite all routes to
`index.html` (Netlify `_redirects`: `/* /index.html 200`; Vercel handles it
automatically). Without that rewrite, a direct visit to `/programmes` 404s.

## The logo

The centre's real mark lives in three files, all generated from the supplied
source PNG by `tools/build-logo.py`:

| File | Used for |
|---|---|
| `src/assets/logo.png` | Full colour — light surfaces (header, About card) |
| `src/assets/logo-reversed.png` | Cream book — navy surfaces (footer, mobile menu) |
| `public/logo-mark.png` | Favicon and Apple touch icon (navy tile) |

**Two variants on purpose.** The book in the mark is navy, so the full-colour
logo disappears into the navy header, footer and CTA band. `<Logo onNavy />`
and `<Mark onNavy />` swap in the reversed lockup, where the book is cream and
the gold is unchanged. Use `onNavy` on any dark surface.

### Regenerating

```bash
python tools/build-logo.py     # needs Pillow
```

It reads `C:\Users\HP\Downloads\logo-original.png` (edit `SRC` if the source
moves) and is deterministic — re-running reproduces byte-identical files.

Three non-obvious rules in it, each replacing a simpler approach that failed:

1. **Background removal by saturation, not colour distance.** The source
   background is a gradient from near-white to pale gold, and pale gold sits
   close to the artwork's own gold — a flat distance threshold either kept the
   background or ate the logo. *Light and washed out* is background; dark
   (navy book) or saturated (gold) is artwork.
2. **Artefact removal by corner anchoring, not size or colour.** The source's
   compression left blobs in the top corners. A colour test spared them (the
   gradient tinted them gold) and a size test also deleted the real sparkle
   stars. What identifies them: touching the top edge *and* a side edge.
3. **That cleanup runs on the resized image.** At full resolution the blob
   sits a few pixels inboard of the edge and the test misses it.

If you replace the source art with a version that already has a transparent
background, most of this becomes unnecessary — keep step 3's reversed-variant
recolouring and drop the rest.
