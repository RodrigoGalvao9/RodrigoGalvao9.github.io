# Design decisions

The site is meant to feel like a personal world rather than a résumé: classic
editorial typography, a pixel-art illustration and a quiet palette.

## Palette and tokens

Colors are CSS variables in `src/styles/tokens.css`, mapped to Tailwind in
`src/index.css`. The dark theme ("night") is the base and the light theme ("day")
overrides it through `[data-theme='light']`.

| Token                          | Use                                              |
| ------------------------------ | ------------------------------------------------ |
| `--bg`, `--surface`            | Page and raised backgrounds                      |
| `--fg`, `--muted`              | Body and secondary text                          |
| `--accent`, `--on-accent`      | Highlights, and text placed on the accent        |
| `--line`                       | Decorative dividers (low contrast on purpose)    |
| `--line-strong`                | Anything that must be seen as a boundary (3:1)   |

The base colors are Noite `#11141B`, Neblina `#252B39`, Papel `#D6C8AA`, Musgo
`#82958B` and Brasa `#B77B69`. The tokens are those colors adjusted just enough to
reach WCAG AA as text. To change the palette, edit both blocks of `tokens.css`;
`src/theme/tokens.test.ts` requires every token in both themes and fails if a text
pair drops below 4.5:1 (or a boundary below 3:1).

The scene has its own palette, `src/styles/world.css`, with the same night and day
split, so the illustration follows the theme.

## Typography

- **Cormorant Garamond** (500, 600 and 500 italic) for the name, headings and the
  hero quote.
- **Inter** (variable) for body text.
- **JetBrains Mono** (400) for small technical details.

Fonts are self-hosted through `@fontsource` packages, with only the weights in
use and `font-display: swap`. The two fonts that paint first are preloaded in
`index.html`. The type scale is a set of `--text-*` tokens in `src/index.css`,
with the display size fluid between phone and desktop.

## Themes and language

- The theme follows the system until the person chooses one; the choice is stored
  under the `theme` key. A small inline script in `index.html` sets it before the
  first paint, which avoids a flash of the wrong theme.
- The language is detected from the browser, then stored under `lang`. There is no
  i18n library: content is `{ en, pt }` data and `useLang()` picks a side. The
  `<html lang>`, the tab title and the meta description follow the language.

## Motion

Animation is limited to the hero: the fire flickers, the smoke drifts and the stars
shift slightly with the mouse. All of it runs only with
`prefers-reduced-motion: no-preference`, and the parallax also needs a mouse, so
touch screens and reduced-motion users get a still scene. It is plain CSS plus one
hook with a single `requestAnimationFrame`.

## Accessibility

- Semantic landmarks, one `h1` and ordered headings, and a skip link.
- Full keyboard use, visible focus, and touch targets of at least 44 px.
- The scene is an image with a text description; its regions are real buttons with
  `aria-pressed`, and the note is announced politely.
- Contrast is tested at build time for both themes, and the page is checked with
  axe and Lighthouse (95+ in every category).
