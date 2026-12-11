# Design system

Personal link hub for a software engineer. A visitor should understand who Gabriel is, see the
real systems he has shipped and reach a contact in seconds, on a phone first.

**Feeling:** calm, technical, trustworthy. Plain surfaces and hairline borders; the work is the
color. One green accent, borrowed from the GitHub contribution graph, ties the site to the
snake animation and doubles as the "live" signal.

**Not:** gradients, glassmorphism, glow, emoji icons, colorful brand-icon circles, all-caps
labels, everything centered.

## Layout

| Breakpoint      | Layout                                                                      |
| --------------- | --------------------------------------------------------------------------- |
| `< 900px`       | Single column, `max-width: 560px`, centered. Profile → actions → works.     |
| `>= 900px`      | Two columns inside `max-width: 1120px`: profile aside `320px` + main `1fr`. |
| Aside (desktop) | `position: sticky; top: 64px`. Never scrolls on its own.                    |

- Page padding: `20px` mobile, `32px` tablet, `48px` desktop.
- Column gap: `64px`. Section gap (main): `56px`.
- Order of the main column: Works (featured first) → Open source → footer.

## Color

Tokens live in `src/styles/tokens.css`. Light is the default; dark applies with
`prefers-color-scheme: dark`. All text pairs below pass WCAG AA (4.5:1) on `bg`, `surface` and
`surface-muted`.

| Token                     | Light     | Dark      | Role                                             |
| ------------------------- | --------- | --------- | ------------------------------------------------ |
| `--color-bg`              | `#fafafa` | `#0a0a0b` | Page background                                  |
| `--color-surface`         | `#ffffff` | `#141416` | Cards, buttons (secondary)                       |
| `--color-surface-muted`   | `#f4f4f5` | `#1d1d20` | Hover fills, image placeholders, chips           |
| `--color-border`          | `#e4e4e7` | `#27272a` | Default 1px hairline                             |
| `--color-border-strong`   | `#d4d4d8` | `#3f3f46` | Hover border, dividers that need weight          |
| `--color-text`            | `#18181b` | `#fafafa` | Headings, body                                   |
| `--color-text-muted`      | `#52525b` | `#a1a1aa` | Supporting copy, descriptions                    |
| `--color-text-subtle`     | `#6b6b74` | `#8b8b94` | Metadata: year, stack, counts                    |
| `--color-primary`         | `#15803d` | `#4ade80` | Primary button, links, focus ring, "live" status |
| `--color-primary-hover`   | `#166534` | `#86efac` | Hover of the above                               |
| `--color-on-primary`      | `#ffffff` | `#052e16` | Text and icons on `primary`                      |
| `--color-primary-soft`    | `#dcfce7` | `#0f2a1a` | Badge background for "live"                      |
| `--color-on-primary-soft` | `#14532d` | `#86efac` | Badge text on `primary-soft`                     |
| `--color-warning`         | `#946200` | `#facc15` | "In development" status dot and label            |

Rules:

- One accent. Green is never decorative: it means "act here" or "live".
- Status is always dot + label, never color alone.
- No pure black or white text on surfaces; use the tokens.

## Typography

Families (self-hosted with Fontsource):

- **Geist** (variable) for everything readable.
- **Geist Mono** (variable) only for metadata: stack, year, role, counts, status labels.

| Token            | Size / line height | Weight | Use                            |
| ---------------- | ------------------ | ------ | ------------------------------ |
| `--text-display` | 32px / 1.15        | 600    | Name (desktop aside)           |
| `--text-title`   | 24px / 1.25        | 600    | Name (mobile)                  |
| `--text-heading` | 20px / 1.3         | 600    | Section headings               |
| `--text-lg`      | 18px / 1.4         | 600    | Work title                     |
| `--text-body`    | 16px / 1.6         | 400    | Bio, descriptions              |
| `--text-sm`      | 14px / 1.5         | 500    | Buttons, links, secondary copy |
| `--text-meta`    | 13px / 1.4         | 400    | Geist Mono metadata            |
| `--text-xs`      | 12px / 1.4         | 500    | Badges                         |

- Sentence case everywhere. Letter-spacing `-0.02em` on 24px and up, `0` below.
- Prose width at most 65 characters.

## Spacing

4px base: `--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 20 ·
`--space-6` 24 · `--space-8` 32 · `--space-10` 40 · `--space-12` 48 · `--space-14` 56 ·
`--space-16` 64.

## Shape and depth

- Radius: `--radius-sm` 6px (badges, chips) · `--radius-md` 10px (buttons, inputs, rows) ·
  `--radius-lg` 14px (cards, images) · `--radius-full` (avatar, dots, icon buttons).
- No shadows. Depth comes from `surface` on `bg` plus a 1px `border`. Hover raises the border to
  `border-strong` and the fill to `surface-muted`; nothing moves.
- Motion: `150ms ease-out` on color, border and background only. Disabled under
  `prefers-reduced-motion`.

## Components

**Avatar.** 96px desktop, 80px mobile, `radius-full`, 1px `border`.

**Button.** Height 44px (touch target), padding `0 16px`, `radius-md`, `text-sm`, icon 18px + 8px
gap.

- Primary: `primary` fill, `on-primary` text. One per screen (the main contact).
- Secondary: `surface` fill, `border`, `text`. Hover: `surface-muted`, `border-strong`.
- Quiet: no fill or border, `text-muted`; hover `text`. For inline actions inside cards.
- Focus (all interactive elements): `2px solid primary`, offset 2px, only on `:focus-visible`.

**Icon button.** 40×40, `radius-full`, secondary style, monochrome icon 20px. Always has an
accessible label. Used for the social row.

**Work card.** `surface`, `border`, `radius-lg`, padding 20px.

- Optional media on top: 16:10 screenshot, `radius-md`, 1px `border`, cropped from the top.
  Without a screenshot the card is text only (no placeholder).
- Title (`text-lg`) + status badge on the same line.
- One-line description (`text-body`, `text-muted`, max 2 lines).
- Meta row in Geist Mono (`text-meta`, `text-subtle`): role · stack · year.
- Actions: quiet buttons ("Ver site", "Repositório", "Google Play"). Private work shows a lock badge
  ("Privado") instead of links; the card itself is not a link.
- Featured works span the full width of the main column on desktop; others sit in a 2-column grid.

**Status badge.** `radius-full` pill, `text-xs`, 6px dot + label.

- Live: `primary-soft` / `on-primary-soft`, dot `primary`.
- In development: `surface-muted` / `text-muted`, dot `warning`.
- Archived: `surface-muted` / `text-subtle`, dot `text-subtle`.

**Open-source row.** Bordered list, not cards: name (`text-sm` 500) and description on the left,
language dot + stars in Geist Mono on the right. Whole row is the link.

**Section heading.** `text-heading` + optional count in Geist Mono `text-subtle`. Left-aligned.

**Language switcher.** Two-option segmented control, `radius-full`, Geist Mono `text-xs`, top of
the aside.

**Footer.** `text-meta`, `text-subtle`, left-aligned: year, "Feito com Astro", source link.

## Imagery and icons

- Icons: **Tabler** outline set, monochrome, `currentColor`, 18 to 20px. Brand icons from the
  same set (GitHub, LinkedIn, Instagram, mail). No colored brand circles.
- Screenshots: real UI captures of each system, 16:10, optimized by Astro `<Image>`. No mockup
  frames or tilted devices.
- The GitHub snake (`github-contribution-grid-snake[-dark].svg`) heads the open-source section,
  switching light/dark with `<picture>` and `prefers-color-scheme`.
- No background image on the page.
