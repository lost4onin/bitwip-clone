# Orbe Studio — creative-tech agency homepage

A dark, editorial homepage for **Orbe Studio**, a fictional creative-tech agency, in the style of modern agency sites. Built with **Astro**, plain CSS and a little vanilla JavaScript.

> Orbe Studio, its clients, people and copy are invented placeholders. Imagery is free stock photography (see `public/CREDITS.txt`).

## Features

- **First-visit intro**: the logo draws itself while a counter runs to 100, then the panel lifts onto the hero. It plays once per session, only when arriving from another site, and never with reduced motion or without JavaScript
- **Hero**: a headline sized to fill the width in two lines, with a reel of the case studies set inside it. Each project tints the glow behind the text and is named in a "now showing" caption that links to it. Letters rise one by one on arrival, and the two lines slide apart as you scroll away
- **Live office clocks**: Paris, Montréal, Tunis and Tokyo, via `Intl.DateTimeFormat` and IANA time zones
- **Pinned showreel**: the same reel starts as a small window between two words and zooms to full screen as you scroll, with each project's name set huge over its photo. Both reels have a pause button, hold while you hover or focus a link, stop off screen and start paused with reduced motion (`src/scripts/reel.ts`; colours and crops per project in `src/lib/reel.ts`)
- **About**: stats that count up on scroll, and a captioned photo gallery
- **Scroll rows**: bands of large type and photos that slide sideways in opposite directions as you scroll
- **Services**: four disciplines with bullet lists; with a mouse, a photo follows the pointer over the list
- **Process**: four stages in cards. On large screens the section pins and the cards slide sideways as you scroll, each lighting up as it becomes current
- **Command palette**: press <kbd>Ctrl</kbd> <kbd>K</kbd> (<kbd>⌘</kbd> <kbd>K</kbd> on a Mac), <kbd>/</kbd>, or the search button in the header to jump to any section, case study, article or page, or to switch theme, switch language or copy the email address. Accents don't matter ("musee" finds "Musée"), matches are highlighted, and it follows the ARIA combobox pattern (`src/components/CommandPalette.astro`)
- **Work**: case-study cards with industry filters stored in the URL (`/en/?industry=fintech`). Changing the filter runs a view transition: cards that stay glide to their new place, the others shrink away or scale in. Each card is marked with its project colour, glows in it on hover or focus, and opens its own case-study page
- **Case studies**: one page per project at `/[lang]/work/[slug]/`. The client name fills the width, its letters rising in over a glow in the project's colour, and the cover photo opens from the text column to the full window as you scroll. Then the challenge, approach, outcome, key results that roll up like an odometer, the client's quote, and a full-screen panel for the next project whose photo morphs into that page's cover
- **Work index**: every project at `/[lang]/work/` as a list of large names, each marked with its project colour. On hover or keyboard focus the others dim, the photo widens, a wash of that colour sweeps across the row and the page glow takes it on. "All work" on a case page returns to that project's row
- **Living type**: with a mouse, letters of the hero headline and the footer wordmark thin out as the pointer passes over them, using the variable weight axis (`data-lens`, `src/scripts/lens.ts`). Section labels decode from random characters the first time they scroll in (`src/scripts/scramble.ts`); screen readers only get the real text
- **Colour shift**: as the testimonials reach the middle of the screen, the whole page fades to lime with black type, and back to the theme's colours as you scroll past. Any section can opt in with `data-tone="accent"` (`src/scripts/tone.ts`, palette in `global.css`)
- **Smooth wheel scrolling**: mouse-wheel steps glide instead of jumping (`src/scripts/smooth-scroll.ts`). Touch, keyboard, scrollbars, zoom and reduced motion keep native scrolling
- **Testimonials**: an accessible "01 / 05" carousel whose quotes rise in word by word, with clickable progress segments. Each quote sits beside the project it is about: its photo, its headline result and a link to the case study, matched by the client name at the end of the person's `role`. Below it, a client logo ticker speeds up, leans and reverses with the speed and direction of your scrolling
- **News**: Markdown articles with their own localised pages, showing a reading time, a word-by-word title, a header photo that opens from the text column to the full window as you scroll, a "Copy link" button, pull quotes, a contents list that stays beside the text and marks the section being read (wide screens), and a "Keep reading" pair of cards whose photos morph into the next article
- **FAQ**: an accordion built on native `<details>`
- **English and French** at `/en/` and `/fr/` (the root redirects by browser language)
- **Dark and light themes**, remembered across visits
- **Scroll-linked motion**: images zoom out and drift as they pass, and the hero zooms out as you leave it. A small engine (`src/scripts/scroll.ts`) gives every `data-scroll` element a `--progress` value from 0 to 1, and CSS does the rest
- **Reveals and small interactions**: section titles rise word by word, photos are uncovered as they scroll in, a reading-progress line fills under the header, the main buttons lean toward the cursor (`data-magnetic`) and their labels roll over on hover, and the footer wordmark rises letter by letter. All of it switches off with reduced motion
- **Page transitions**: native cross-document view transitions. A work or news card's photo morphs into the page's header image, and back when you return. Any other page change is a curtain: the old page sinks back over lime and the new one slides up over it, while the header stays put (browsers without view transition types cross-fade instead). With a mouse, a "View case" / "Read article" bubble follows the pointer over cards
- **Contact page**: a project brief at `/[lang]/contact/` with chips for services, budget and launch date. On wide screens a "Your brief" card beside the form fills in as you answer, counts what's done and turns lime once it's ready to send. Sending opens the visitor's email app with the brief written out, so there's no backend; without JavaScript the form still sends through the mail app
- **Menu**: labels rise out of their lines as the menu opens and, on large screens, a photo panel changes with the hovered link
- **404 page**: the zero is the Orbe ring, and its dot turns to follow the pointer. Beside it, the project reel from the homepage offers somewhere to go, tinting the page glow with each project
- **SEO**: canonical URLs, hreflang, Open Graph and Twitter cards with 1200×630 JPEG images, JSON-LD (Organization, BlogPosting for articles, CreativeWork for case studies, breadcrumbs), `sitemap.xml` and `robots.txt`
- **Installable**: a web app manifest, PNG and Apple touch icons, and a browser colour that follows the theme and the lime colour shift
- **Print**: case studies and articles print as clean black-on-white documents, without the header, effects or footer extras, and with article link addresses written out
- **Accessibility**: skip link, keyboard support, `prefers-reduced-motion` support, no axe violations

## Getting started

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
npm run check    # type-check .astro and .ts files
```

Before deploying, set `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt` to your domain.

## Editing content

All copy lives in plain files. Each language has its own copy, and the two must keep the same keys.

| What | Where |
| --- | --- |
| Meta tags, menu, hero, footer | `src/data/{en,fr}/site.json` |
| About text, stats, gallery | `src/data/{en,fr}/about.json` |
| Services | `src/data/{en,fr}/services.json` |
| Case studies and industries | `src/data/{en,fr}/work.json` |
| Each project's colour, photo framing and title width | `src/lib/reel.ts` |
| Testimonials | `src/data/{en,fr}/testimonials.json` |
| Process steps | `src/data/{en,fr}/process.json` |
| FAQ | `src/data/{en,fr}/faq.json` |
| Contact page and brief form | `src/data/{en,fr}/contact.json` |
| Office cities and time zones | `src/data/shared/offices.json` |
| Logo ticker clients | `src/data/shared/clients.json` |
| News articles | `src/content/news/{en,fr}/*.md` |

**Italic accent words:** wrap words in asterisks in a section title or the footer headline to set them in the italic serif, e.g. `"Selected *case studies*."`. Other strings show asterisks as typed.

**Adding a news article:** create one Markdown file per language. Give both files the same `key` in their frontmatter so they link to each other in the language switcher and hreflang tags. The frontmatter is validated by `src/content.config.ts`.

**Adding a project:** add an entry to `projects` in both `work.json` files with the same `slug`. Its case-study page and sitemap entry are generated from that entry.

**Social card images:** pages share a 1200×630 JPEG twin of their photo from `public/images/og/`. After adding or changing a `work-*` or `news-*` photo, run `python scripts/og-cards.py` (needs Pillow) to regenerate them.

**Adding an industry filter:** add the label under `industries` in both `work.json` files, then use that key as the `industry` of a project.

## Project structure

```
src/
├── components/   One .astro file per section, each with scoped CSS and its script
├── content/      Markdown news articles (content collection)
├── data/         JSON content (en, fr, shared)
├── layouts/      BaseLayout: <head>, SEO tags, theme script, skip link
├── lib/i18n.ts   Locales, content loaders, formatting helpers
├── pages/        /, /[lang]/, /[lang]/work/, /[lang]/work/[slug]/, /[lang]/contact/, /[lang]/news/[slug]/, 404, sitemap.xml
├── scripts/      Shared client scripts (reveal, scroll progress, magnetic buttons, cursor, rolling labels, page tone, smooth wheel scrolling, weight lens, decoding labels)
└── styles/       Global tokens, reset, utilities and print styles
public/           Images, icons, manifest, robots.txt
scripts/          og-cards.py: makes the social card JPEGs
```

## Credits

Designed and built by **Akrem Medimagh**.
