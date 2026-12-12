# Design system

Personal link hub for a software engineer. A visitor should understand who Gabriel is, see the
real systems he has shipped and reach a contact in seconds, on a phone first.

**Feeling:** calm, technical, trustworthy. Plain surfaces and hairline borders; the work is the
color. The only accent is the top green of the GitHub contribution graph, and it marks actions
and live status.

**Not:** stock framework palettes, gradients, glassmorphism, glow, emoji or Unicode icons,
colorful brand-icon circles, all-caps labels, centered stacks, monospace as decoration,
decorative widgets.

## Layout

| Breakpoint      | Layout                                                                        |
| --------------- | ----------------------------------------------------------------------------- |
| `< 900px`       | One column, `max-width: 560px`. Compact profile (avatar beside name), works.  |
| `>= 900px`      | Two columns inside `max-width: 1120px`: profile aside `320px` + main `1fr`.   |
| Aside (desktop) | `position: sticky; top: 64px`, only when the viewport is at least 760px tall. |

- Everything is left-aligned at every width.
- Page padding: `20px` mobile, `32px` tablet, `48px` desktop.
- Column gap: `64px`. Section gap (main): `56px`.
- Main column: Works (one column on mobile, a 2-column grid from 900px) → Research → Open source →
  footer.
- With an odd number of works, the last card spans the whole grid row. A card at least 560px wide (container query) puts the screenshot beside the text.
- A skip link ("Pular para os trabalhos") appears on keyboard focus.

## Color

Tokens live in `src/styles/tokens.css`. Light is the default; dark applies with
`prefers-color-scheme: dark`. Neutrals carry a slight green cast so they belong with the accent.
Every text pair below passes WCAG AA (4.5:1) on `bg`, `surface` and `surface-muted`.

| Token                     | Light     | Dark      | Role                                          |
| ------------------------- | --------- | --------- | --------------------------------------------- |
| `--color-bg`              | `#f7f8f6` | `#0c0e0b` | Page background                               |
| `--color-surface`         | `#ffffff` | `#141712` | Cards, secondary buttons                      |
| `--color-surface-muted`   | `#eff1ed` | `#1c211b` | Hover fills, image placeholders, chips        |
| `--color-border`          | `#dfe3dc` | `#272d25` | Default 1px hairline                          |
| `--color-border-strong`   | `#c5cbc1` | `#3a4237` | Control borders, hover border                 |
| `--color-text`            | `#161a15` | `#f1f4ef` | Headings, body                                |
| `--color-text-muted`      | `#4b5348` | `#a7b0a3` | Supporting copy, descriptions                 |
| `--color-text-subtle`     | `#5f685c` | `#8c9688` | Metadata: stack, year, footer                 |
| `--color-primary`         | `#216e39` | `#39d353` | Primary button, focus ring, selection, "live" |
| `--color-primary-hover`   | `#1a5a2e` | `#6fe082` | Hover of the above                            |
| `--color-on-primary`      | `#ffffff` | `#04260f` | Text and icons on `primary`                   |
| `--color-primary-soft`    | `#dcf3e1` | `#0f2a17` | Badge background for "live"                   |
| `--color-on-primary-soft` | `#14522a` | `#7ee391` | Badge text on `primary-soft`                  |
| `--color-warning`         | `#8a5a00` | `#e3b341` | "In development" status dot                   |

Rules:

- One accent. Green is never decorative: it means "act here" or "live".
- Status is always dot + label, never color alone. When every work is live, the status is said
  once next to the section title instead of a badge per card.
- Text selection, scrollbar and form accents use the palette, not browser defaults.

## Typography

Families (self-hosted with Fontsource):

- **Geist** (variable) for everything readable, including the headline.
- **Geist Mono** (variable) only for data: stack, year, language and star counts, the e-mail
  address. Never as a "technical" costume.

| Token            | Size / line height | Weight | Use                               |
| ---------------- | ------------------ | ------ | --------------------------------- |
| `--text-title`   | 24px / 1.25        | 600    | Name                              |
| `--text-heading` | 20px / 1.3         | 600    | Section headings, work titles     |
| `--text-body`    | 16px / 1.6         | 400    | Bio, descriptions                 |
| `--text-sm`      | 14px / 1.5         | 500    | Buttons, links, headline, footer  |
| `--text-meta`    | 13px / 1.4         | 400    | Geist Mono data, tabular numerals |
| `--text-xs`      | 12px / 1.4         | 500    | Badges, language switcher         |

- Sentence case everywhere. Letter-spacing `-0.02em` on 24px, `0` below.
- Prose width at most 65 characters.
- Lists of items (headline, stack) wrap between items, never inside one.

## Spacing

4px base: `--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 20 ·
`--space-6` 24 · `--space-8` 32 · `--space-10` 40 · `--space-12` 48 · `--space-14` 56 ·
`--space-16` 64.

## Shape and depth

- Radius: `--radius-sm` 6px (chips) · `--radius-md` 10px (buttons, images) · `--radius-lg` 14px
  (cards, lists) · `--radius-full` (avatar, pills, icon buttons).
- No shadows. Depth comes from `surface` on `bg` plus a 1px `border`. Hover raises the border to
  `border-strong` or the fill to `surface-muted`; nothing moves.
- Motion: `150ms ease-out` on color, border and background only. Disabled under
  `prefers-reduced-motion`.

## Components

Every interactive target is at least 44×44px.

**Profile.** Mobile: 56px avatar beside name and headline, language switcher in the corner, the
two buttons side by side. Desktop: vertical column, 96px avatar, buttons stacked. The contact
e-mail is printed under the buttons as selectable text, followed by a text link to the
Lattes CV.

**Button.** Min height 44px, padding `0 16px`, `radius-md`, `text-sm`, icon 18px + 8px gap.

- Primary: `primary` fill, `on-primary` text. One per page ("Enviar e-mail").
- Secondary: `surface` fill, `border-strong`, `text` ("LinkedIn"). Hover: `surface-muted`.
- Quiet: no fill or border, `text-muted`; hover `text` on `surface-muted`. Actions inside cards.
- Focus (all interactive elements): `2px solid primary`, offset 2px, only on `:focus-visible`.
- Links open in the same tab.

**Icon button.** 44×44, `radius-full`, secondary style, monochrome icon 20px, accessible label.
Used for secondary profiles (GitHub, Instagram).

**Work card.** `surface`, `border`, `radius-lg`, padding 20px. Cards in a row share a height and
keep their buttons on the bottom edge.

- Screenshot on top: 16:10, `radius-md`, 1px `border`, cropped from the top, dimmed slightly in
  dark mode. It links to the work's first link (hidden from assistive tech, which gets the button).
  Without a screenshot the card is text only (no placeholder).
- Title (`text-heading`) and, when needed, the status badge on the same line.
- Description (`text-body`, `text-muted`), the facts of what the system does.
- Data row in Geist Mono (`text-meta`, `text-subtle`): stack · year.
- Actions: quiet buttons ("Ver site", "Repositório", "Google Play"). Private work shows a lock and
  "Privado" instead of links.

**Status badge.** `radius-full` pill, `text-xs`, 6px dot + label.

- Live: `primary-soft` / `on-primary-soft`, dot `primary`.
- In development: `surface-muted` / `text-muted`, dot `warning`.
- Archived: `surface-muted` / `text-subtle`, dot `text-subtle`.

**Open-source row.** Bordered list, not cards: name (`text-sm` 600) as the link, stretched over
the row, description below it; language dot + stars in Geist Mono on the right. Descriptions come
from `src/data/repository-descriptions.ts` in each language, with GitHub's text as fallback.

**Publication card.** One bordered card per first-author paper, padding `space-5`: a 20px
`primary` file icon, then the title (`text-body` 600) as the link, stretched over the card;
authors and "venue year · city · publisher" in Geist Mono `text-subtle`; a plain-language summary
in `text-muted`. A short intro line sits above the cards. Co-authored papers get one `text-sm`
sentence below, with "another paper" as an underlined link styled like the Lattes link.

**Section heading.** `text-heading` + optional note in `text-sm` `text-subtle`. Left-aligned.

**Language switcher.** Two-option segmented control, `radius-full`, `text-xs`.

**Footer.** Top hairline and the copyright line in `text-sm` `text-subtle`. Contact and links
live in the profile only.

## Imagery and icons

- Icons: **Tabler** outline set, monochrome, `currentColor`, 16 to 20px, including brand icons.
- Screenshots: real UI captures of each system, 16:10, optimized by Astro `<Image>`. No mockup
  frames or tilted devices.
- Favicon and share image: a "GR" monogram in Geist 600, white on `primary`. The share image
  (`public/og-image.png`, 1200×630) shows name, headline and the systems on `bg`.
- No background image and no decorative widgets.
