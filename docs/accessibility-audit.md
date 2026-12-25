# Accessibility audit: niklasjodin.se

**Standard:** WCAG 2.1 AA | **Date:** 2026-12-25 | **Tested:** a local production
build, with the New Year countdown and fireworks, the smaller fireworks markup
and the 404 on `/notes`

## Summary

**Open issues:** 0

The first audit was on 19 December. This one repeats it for all four phases of
the season and adds text spacing and high-contrast mode. It found one new
issue, the story card cutting off text (number 6 below), which is fixed in the
same change as this report.

## Scope and method

- **Pages:** all 12 in the sitemap (Home, Projects, Lab, About, Now, Contact,
  the four project pages, the two Lab pages), plus the 404 page and `/notes`,
  which is a 404 until a note is published: 14 in all.
- **Phases:** the browser's date was set to 25 December (Christmas),
  28 December (countdown), 1 January (New Year) and 1 March (off season).
- **Automated scan:** axe-core 4 (WCAG 2.0/2.1 A and AA, plus best practice)
  in Chromium via Playwright: 104 runs at 1280px and 375px. Every page was
  scanned in the countdown and off season, and Home, Projects, Contact and the
  404 page also at Christmas and New Year. On Home, every story slide.
- **Focus rings:** 522 focusable elements were focused, and each outline colour
  composited over its background and measured against 3:1.
- **Keyboard:** tab order on Home; the skip link, phone menu, story card and
  screenshot zoom dialog checked with Enter, Tab and Escape.
- **Contrast:** worked out from the tokens in `src/app/globals.css`.
- **Reflow and text spacing:** sideways scrolling at 320px, and the spacing
  from WCAG 1.4.12 at 375px, on every page.
- **High contrast:** Chromium's forced colours mode on Home, Lab and two
  project pages, with axe on Home and Home Inventory and screenshots by eye.

## Findings and their status

| # | Finding | WCAG | Severity | Fixed in | Result |
|---|---|---|---|---|---|
| 1 | The Lab card focus ring was saffron on linen (1.37:1) | 1.4.11 / 2.4.7 | Major | [#14](https://github.com/NiklasSjodin/niklas-portfolio/pull/14) | ✅ No focus ring below 3:1 on any page |
| 2 | The sleigh, lights, candles and star animated forever with no way to pause them | 2.2.2 (A) | Major | [#14](https://github.com/NiklasSjodin/niklas-portfolio/pull/14) | ✅ The snow toggle is on every page in season. "Off" stops all seasonal animation and stays off after a reload |
| 3 | Escape in the phone menu dropped focus to the top of the page | 2.4.3 (A) | Minor | [#14](https://github.com/NiklasSjodin/niklas-portfolio/pull/14) | ✅ Focus goes back to "Open menu" |
| 4 | The icon buttons were 34–40px | 2.5.5 (AAA) / 2.5.8 | Minor | [#15](https://github.com/NiklasSjodin/niklas-portfolio/pull/15) | ✅ The snow toggle, menu and story buttons are all 44×44px |
| 5 | The story buttons were labelled only "Previous" and "Next" | 4.1.2 / 2.4.6 | Minor | [#15](https://github.com/NiklasSjodin/niklas-portfolio/pull/15) | ✅ The card is announced as a carousel, with "Previous slide" and "Next slide" |
| 6 | With wider text spacing, the story card cut off the ends of words on phones | 1.4.12 (AA) | Minor | With this report | ✅ Long words wrap, and nothing is cut off at 320, 375 or 1280px |

The first audit on 19 December, on the site before the redesign, also found two
numbers in the intro strip that seemed to disagree ("6 of 8" against "5 of 8 milestones
done"). The redesign replaced the strip with the year story, so that one went
away.

## Colour contrast

| Element | Background | Ratio | Required | Pass? |
|---|---|---|---|---|
| Text | Spruce / surface | 14.5 / 12.3:1 | 4.5:1 | ✅ |
| Muted text | Spruce / surface | 7.3 / 6.4:1 | 4.5:1 | ✅ |
| Saffron links and buttons | Spruce / surface | 9.2 / 7.8:1 | 4.5:1 | ✅ |
| Ink text / muted ink | Linen | 12.6 / 6.0:1 | 4.5:1 | ✅ |
| Spruce text / muted | Saffron band | 9.2 / 5.1:1 | 4.5:1 | ✅ |
| Countdown digits / their labels | Spruce | 14.5 / 7.3:1 | 4.5:1 | ✅ |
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
| Year story | Section "2026 so far" ("2026 in review" from 1 January), role description "carousel" | Slides announce "n of 4". Changes are announced politely only when the visitor is in control. Hidden slides are `inert` |
| Snow toggle | Button "Snow: light snow. Switch to snowstorm." | The label changes with each mode. "Off" reads "off, decorations still" |
| Milestone and candle graphics | `role="img"` with a text label | |
| Countdown in the greeting band | Timer "Time left until the new year", e.g. "3 days 12 hours 00 minutes 00 seconds" | A timer isn't announced on every tick, so it doesn't interrupt |
| Countdown line on Home | Text, e.g. "New Year 3 days 12 hours to 2027" | |
| Greeting for the other phases | Not exposed | Only the current phase's heading and text are there |
| Decorations (snow, sleigh, lights, fireworks) | Hidden (`aria-hidden`) | |
| Images | Alt text on the images that add information | Empty alt on the covers in the project rows, which sit beside the title and summary, and on zoomed full-size copies, because the dialog is labelled |

These are the names and roles in the markup. No real screen reader was used:
see below.

## Motion

- The year story plays once and stops, has a Pause button, and doesn't move on
  its own when the visitor's system is set to reduce motion.
- All seasonal animation, fireworks included, stops with reduced motion or with
  "Snow: off", in every phase. "Off" stays off after a reload, and the
  countdown's ticking seconds are hidden.
- **Flashing (2.3.1):** up to seven bursts can open within one second in the
  New Year finale on a wide screen, so the fireworks don't pass by count. They
  pass by size: the bursts are thin lines, and all of them lit at once cover
  about 13,000px², under the 21,824px² (a quarter of 341 × 256px) where the
  limit starts. Work this out again before adding or enlarging bursts.

## High contrast (forced colours)

Text, links, chips, icon buttons and focus rings stay visible, and axe found
nothing. Filled buttons such as "See my work" lose their shape but still read
as links. The small bulbs, the "In season" dot and the story's progress bar
fade away; they repeat what the text says or are only decoration.

## Not tested

- A real screen reader (VoiceOver, NVDA). The most useful check is how
  VoiceOver reads the story carousel, the countdown and the snow toggle's
  changing label.
- Safari and Firefox, and a real phone.
- Windows' own high-contrast themes, beyond Chromium's emulation.

## Re-running this audit

Run `/design:accessibility-review` in Claude Code against the live site or a
local production build (`npm run build && npx next start`). Re-test after any
change to the palette, the bands, the header, the year story or the seasonal
theme.
