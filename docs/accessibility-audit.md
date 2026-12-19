# Accessibility audit: niklasjodin.se

**Standard:** WCAG 2.1 AA | **Date:** 2026-12-19 | **Tested:** the live site, after
[#14](https://github.com/NiklasSjodin/niklas-portfolio/pull/14) and
[#15](https://github.com/NiklasSjodin/niklas-portfolio/pull/15) were deployed

## Summary

**Issues found:** 0 | **Critical:** 0 | **Major:** 0 | **Minor:** 0

Every finding from the earlier audits on the same day is fixed on the live
site, and the final review found nothing new.

## Scope and method

- **Pages:** all 12 in the sitemap (Home, Projects, Lab, About, Now, Contact,
  the four project pages, the two Lab pages), plus the 404 page: 13 in all.
- **Widths:** 1280px and 375px, with the Christmas theme on.
- **Automated scan:** axe-core 4 (WCAG 2.0/2.1 A and AA, plus best practice)
  in Chromium via Playwright, on every page and on every story slide.
- **Focus rings:** every focusable element on every page was focused, and its
  outline colour composited over its real background and measured against 3:1.
- **Keyboard:** tab order on Home at both widths; the phone menu, the story
  card and the screenshot zoom dialog checked with Enter, Tab and Escape.
- **Contrast:** worked out from the tokens in `src/app/globals.css`.
- **Reflow:** sideways scrolling checked at 320px.

## Findings from the earlier audits and their status

| # | Finding | WCAG | Severity | Fixed in | Live result |
|---|---|---|---|---|---|
| 1 | The Lab card focus ring was saffron on linen (1.37:1) | 1.4.11 / 2.4.7 | Major | [#14](https://github.com/NiklasSjodin/niklas-portfolio/pull/14) | ✅ No focus ring below 3:1 on any page |
| 2 | The sleigh, lights, candles and star animated forever with no way to pause them | 2.2.2 (A) | Major | [#14](https://github.com/NiklasSjodin/niklas-portfolio/pull/14) | ✅ The snow toggle is on every page in season. "Off" stops all seasonal animation and stays off after a reload |
| 3 | Escape in the phone menu dropped focus to the top of the page | 2.4.3 (A) | Minor | [#14](https://github.com/NiklasSjodin/niklas-portfolio/pull/14) | ✅ Focus goes back to "Open menu" |
| 4 | The icon buttons were 34–40px | 2.5.5 (AAA) / 2.5.8 | Minor | [#15](https://github.com/NiklasSjodin/niklas-portfolio/pull/15) | ✅ The snow toggle, menu and story buttons are all 44×44px |
| 5 | The story buttons were labelled only "Previous" and "Next" | 4.1.2 / 2.4.6 | Minor | [#15](https://github.com/NiklasSjodin/niklas-portfolio/pull/15) | ✅ The card is announced as a carousel, with "Previous slide" and "Next slide" |

The first audit, on the site before the redesign, also found two numbers in
the intro strip that seemed to disagree ("6 of 8" against "5 of 8 milestones
done"). The redesign replaced the strip with the year story, so that one went
away.

## Colour contrast

| Element | Background | Ratio | Required | Pass? |
|---|---|---|---|---|
| Text | Spruce / surface | 14.5 / 12.3:1 | 4.5:1 | ✅ |
| Muted text | Spruce / surface | 7.3 / 6.5:1 | 4.5:1 | ✅ |
| Saffron links and buttons | Spruce / surface | 9.2 / 7.8:1 | 4.5:1 | ✅ |
| Ink text / muted ink | Linen | 12.6 / 6.0:1 | 4.5:1 | ✅ |
| Spruce text / muted | Saffron band | 9.2 / 5.1:1 | 4.5:1 | ✅ |
| Every story slide (cover, linen, saffron, surface) | – | axe: 0 issues | 4.5:1 | ✅ |
| Focus ring (saffron) | Spruce | 7.0:1 | 3:1 | ✅ |
| Focus ring (ink colour) | Linen | 8.4:1 | 3:1 | ✅ |
| Saffron underline | Linen | 1.44:1 | – | ✅ The ink text carries the link, so the underline is only decoration |
| Borders and chip outlines | Spruce / linen | ~1.4:1 | – | ⚪ Faint, but the text identifies each control, so this doesn't fail |
| Berry (seasonal art only) | Spruce | 2.6:1 | – | ✅ Decorative, never text |

## Keyboard navigation

| Element | Tab order | Enter/Space | Escape |
|---|---|---|---|
| Skip link → nav → snow toggle → hero → story → content → footer | Logical ✅ | ✅ | – |
| Story card | ✅ | Previous, Pause and Next work. Taking over stops autoplay ✅ | – |
| Phone menu | ✅ | Opens and closes ✅ | Closes and returns focus to the menu button ✅ |
| Screenshot zoom (native `<dialog>`) | ✅ | Opens and focuses Close ✅ | Closes and returns focus to the image ✅ |

Every focused element shows a visible outline. On linen it uses the band's ink
colour.

## Screen reader (from the markup)

| Element | Exposed as | Notes |
|---|---|---|
| Year story | Section "2026 so far", role description "carousel" | Slides announce "n of 4". Changes are announced politely only when the visitor is in control. Hidden slides are `inert` |
| Snow toggle | Button "Snow: light snow. Switch to snowstorm." | The label changes with each mode. "Off" reads "off, decorations still" |
| Milestone and candle graphics | `role="img"` with a text label | |
| Decorations (snow, sleigh, lights) | Hidden (`aria-hidden`) | |
| Images | Alt text on every image | Zoomed full-size copies have empty alt, because the dialog is labelled |

These are the names and roles in the markup. No real screen reader was used:
see below.

## Motion

- The year story plays once and stops, has a Pause button, and doesn't move on
  its own when the visitor's system is set to reduce motion.
- The seasonal animations stop with reduced motion, or with "Snow: off" on any
  page.

## Not tested

- A real screen reader (VoiceOver, NVDA). The most useful check is how
  VoiceOver reads the story carousel and the snow toggle's changing label.
- Windows high-contrast (forced colours) mode.
- Text-spacing overrides (WCAG 1.4.12).

## Re-running this audit

Run `/design:accessibility-review` in Claude Code against the live site or a
local production build (`npm run build && npx next start`). Re-test after any
change to the palette, the bands, the header, the year story or the seasonal
theme.
