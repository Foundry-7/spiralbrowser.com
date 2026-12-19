---
name: Spiral Browser
description: "Marketing-site design system for the independent browser engine: near-black ground, mist grotesque type, one calm blue accent, mono reserved for receipts."
colors:
  night: "#0B0C19"
  coal: "#12141D"
  panel: "#1B1E29"
  mist: "#EDF3F5"
  muted: "#A7B0BE"
  accent: "#2F6BFF"
  accentbright: "#8FB0FF"
  paper: "#F4F5F7"
  ink: "#15171C"
  white: "#FFFFFF"
  hair: "rgba(237, 243, 245, 0.16)"
  hairlight: "rgba(11, 12, 25, 0.16)"
typography:
  display:
    fontFamily: '"Spiral Sans", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "clamp(2.9rem, 7.5vw, 4.875rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: '"Spiral Sans", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: '"Spiral Sans", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
  body:
    fontFamily: '"Spiral Sans", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, monospace'
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.16em"
rounded:
  frame: "12px"
  lg: "8px"
  md: "6px"
  sm: "4px"
  pill: "9999px"
spacing:
  card-pad: "24px"
  panel-pad: "20px"
  gutter-mobile: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "64px"
  section-y: "80px"
  section-y-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night}"
    rounded: "{rounded.pill}"
    padding: "0px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.mist}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    rounded: "{rounded.pill}"
    padding: "0px 24px"
    height: "48px"
  button-nav-follow:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.night}"
    rounded: "{rounded.pill}"
    padding: "0px 16px"
    height: "44px"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "0px 16px"
    height: "44px"
  button-accent-hover:
    backgroundColor: "#255fd6"
  button-copy:
    backgroundColor: "{colors.night}"
    textColor: "{colors.mist}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0px 12px"
    height: "44px"
  card-panel:
    backgroundColor: "{colors.coal}"
    rounded: "{rounded.frame}"
    padding: "24px"
  chip-agent:
    backgroundColor: "rgba(47, 107, 255, 0.2)"
    textColor: "{colors.accentbright}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  nav-link:
    textColor: "rgba(237, 243, 245, 0.8)"
    height: "44px"
---

# Design System: Spiral Browser

## Overview

**Creative North Star: "The Played-Straight Fourth Engine"**

Spiral's site is a category-standard dark hero played completely straight — near-black ground, centred white grotesque headline, browser mock beneath — because the copy carries the differentiation, not the chrome. The own-world is precise and quiet: a violet-black ground, mist-white sentence-case display type set tight, hairline white-alpha rules, charcoal panels with 12px frames, and a single calm blue accent that appears only where a decision is taken. Mono is never decorative; it speaks only for measured data, code, and labels.

The voice is plain-spoken and measured (PRODUCT.md): developer visitors arrive sceptical and read receipts, so every number ships with its harness, denominator, and date linked, and published misses sit at the same prominence as passes. Density is generous below the fold — 80–112px section rhythm on a 1440px container — while the first viewport stays ruthlessly spare: nav, thesis, one primary action, the working permission dialog overlapping the browser mock. Provenance: built from the approved comp `.impeccable/mocks/decision/canon-standard.webp`; headline is Spiral Sans at measured size (catalog-nearest Karla was not installed per phase instruction) and the hero/responsive gates were force-advanced on the owner's quoted downgrade "the comp is stale".

**Key Characteristics:**

- Near-black violet ground everywhere; light surfaces exist only inside the product mock.
- One blue accent, scarce and functional: primary decision, focus, links, and the headline's full stop.
- Spiral Sans (self-hosted Inter Tight variable) does all prose; JetBrains Mono does all receipts.
- Hairline rules and tonal charcoal steps carry structure; shadows appear only on the hero mock.
- Everything is keyboard-operable, visible with JavaScript off, and calm under reduced motion.

## Colors

A violet-black monochrome field with mist text, one blue accent in two registers, and hairline alpha rules. The built code's values are normative: ground `#0B0C19`, panels in the coal/panel steps, mist `#EDF3F5`, accent `#2F6BFF` brightened to `#8FB0FF` for text on dark.

### Primary

- **Decision Blue** (`accent` `#2F6BFF`): solid fills only — the permission dialog's Allow button, text selection, and tints (20% in the agent-mode chip, 10% in the dialog notice). Never body text on the dark ground.
- **Decision Blue, Bright** (`accentbright` `#8FB0FF`): the accent in its text/icon register on dark — links, icons, the Spiral mark, focus outlines, caret, scrollspy state, and the headline's full stop.

### Neutral

- **Night Ground** (`night` `#0B0C19`): the page ground, body background, sticky header at 90% opacity with blur, and copy-button fill.
- **Coal Panel** (`coal` `#12141D`): the standard raised surface — engine/phase/changelog cards, the build panel, the adviser callout.
- **Lifted Panel** (`panel` `#1B1E29`): one step up from coal — the Spiral engine card, code-block stage headers.
- **Mist** (`mist` `#EDF3F5`): primary text on dark and the nav Follow pill's fill. Secondary text is mist itself at opacity steps (80/75/70/65/60/55%), not a separate grey ramp.
- **Declared Muted Slate** (`muted` `#A7B0BE`): defined in the Tailwind theme for secondary text; current markup mostly expresses secondary text as mist at reduced opacity.
- **Code Ink** (`ink` `#15171C`): code block fills and text ink inside the light mock and permission dialog.
- **Mock Paper** (`paper` `#F4F5F7`): the light page surface inside the hero browser mock (set as a literal `#F4F5F7` fill there).
- **Hairline** (`hair` `rgba(237, 243, 245, 0.16)`): every border and rule on dark — section tops, card grids, table rows, button outlines. **Hairline Light** (`hairlight` `rgba(11, 12, 25, 0.16)`) is its counterpart on white surfaces in the dialog.

### Named Rules

**The One Accent Rule.** Decision Blue is reserved for the moment of choice: primary actions, focus, links that lead to receipts, and the full stop in the hero headline. If blue appears twice in one viewport without a decision at stake, remove one.

**The Mist Opacity Rule.** Secondary text on dark is Mist at reduced opacity (75% for leads, 60–65% for captions, 55% for footnotes and mono metadata). Do not introduce new grey text colours.

## Typography

**Display Font:** Spiral Sans (self-hosted Inter Tight variable, weight 100–900, `font-display: swap`, Latin and Latin-ext subsets) with system-ui fallback.
**Body Font:** Spiral Sans (same face; the site has one grotesque voice).
**Label/Mono Font:** JetBrains Mono Variable, with tabular numerals enabled for all mono data.

**Character:** A tight, neutral grotesque at conversational settings — bold, sentence-case display with negative tracking, relaxed body copy at large sizes — punctuated by mono only where a number or a command can be checked. The pairing reads as an engineering document, not a brochure.

### Hierarchy

- **Display** (700, `clamp(2.9rem, 7.5vw, 4.875rem)` on small screens scaling to `4.06vw` inside the lg hero frame, line-height 1.04, tracking −0.03em): the hero thesis only, centred, sentence case, terminated by a Decision Blue full stop.
- **Headline** (700, 2.25rem stepping to 3rem at `sm`, line-height 1.08, tracking −0.03em): section openings ("Three engines run the web. That is the problem.").
- **Title** (700, 1.5rem, tracking −0.02em; 1.25rem semibold at −0.01em for row titles): card names, panel headings, the footer wordmark at 2.25rem/−0.04em.
- **Body** (400, 1.125rem leads at line-height 1.625 (`leading-relaxed`); running prose 15–17px at the same rhythm, mist at 75–80%): explanations and receipts. Long-form measure is capped (prose columns within the 12-column grid, `max-w-2xl` for callouts).
- **Label** (mono 600, 0.8125rem, uppercase, tracking 0.16em; micro-labels 11px mono at 0.14–0.16em tracking): spec terms, card eyebrows, stage headers, dates. Mono body data (commands, tables) is 12–13px without uppercase.

### Named Rules

**The Mono Is For Receipts Rule.** JetBrains Mono carries only checkable things — measurements, commands, file-bound metadata, and uppercase labels. Prose never sets in mono.

**The No-Kicker Rule.** No eyebrow or kicker label sits above a heading. Headings open their sections directly; the mono label, when used, lives inside cards and tables as data.

## Layout

A single centred column system on a 1440px container (`max-w-site`) with 20px gutters on phones, 32px at `sm`, and 64px at `lg`; sections breathe at 80px vertical padding stepping to 112px at `lg`. Below the hero, content works in 12-column grids (`md:grid-cols-12`): heading/body splits (5/7, 5/7), label/body rows (4/8), and proof rows (4/5/3 with the receipt right-aligned). Card groups use hairline grids — a 1px gap over a hairline-filled ground at `rounded-xl` — for engines, phases, and changelog.

The hero is a measured frame, not a flow: at `lg` it becomes a 1920/1200 aspect-ratio stage with headline, subhead, calls to action, mock, and proof strip absolutely placed by percentage; below `lg` the frame dissolves into normal centred flow (headline `max-w-4xl`, subhead `max-w-xl`, mock `max-w-2xl`). The sticky 72px header overlays the hero's top band (hero pulls up −72px under it, `scroll-padding-top: 88px` clears anchors). Breakpoints in use are the Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px. There is no horizontal overflow at 390px.

## Elevation & Depth

Flat by default, tonal by design. Depth on the dark ground comes from surface steps (night → coal → panel) and hairline rules, never from drop shadows on page content. The only shadows in the system belong to the product mock, which must read as a physical window floating over the page: the browser frame carries a deep soft offset shadow (`0 24px 60px rgba(0, 0, 0, 0.45)`) and the permission dialog a slightly tighter one (`0 20px 50px rgba(0, 0, 0, 0.4)`). The sticky header separates by translucency instead — `night` at 90% with backdrop blur.

### Shadow Vocabulary

- **Window Shadow** (`box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45)`): the hero browser mock only.
- **Dialog Shadow** (`box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4)`): the light permission dialog overlapping the mock.

### Named Rules

**The Flat-By-Default Rule.** Page surfaces cast no shadow at rest. Shadows are reserved for the one thing that depicts a window; if a new element needs elevation, lift its surface step (coal → panel) before reaching for a shadow.

## Shapes

Soft, consistent, and quiet: 12px frames (`rounded-xl` and the theme's `frame` token) for panels, cards, the browser mock, and the dialog; 8px (`rounded-lg`) for inner blocks, dialog buttons, code frames, and OS tabs; 6px (`rounded-md`) for copy buttons and small chips; 4px (`rounded`) for micro-chips and mock skeleton bars. Primary calls to action are full pills (`rounded-full`) at 48px (52px inside the lg hero frame), joined by the 44px nav Follow pill. Borders are uniformly 1px hairlines; the hairline card grids achieve their rules with a 1px gap over the hairline colour. The brand mark is three concentric spiral arcs, 3.2px stroke with round caps, always in Bright Decision Blue.

## Components

### Buttons

- **Shape:** Full pill for page-level actions (`rounded-full`, height 48px, 52px in the lg hero frame); 8px radius (`rounded-lg`) inside the light permission dialog; 6px for mono copy buttons. Every target is at least 44px tall.
- **Primary:** White fill (`#FFFFFF`, hover Mist) with Night text, semibold 15px, 24px horizontal padding, optional 20px leading icon. The header variant is Mist fill (hover white) at 44px with 16px padding.
- **Ghost:** Transparent with a 40%-mist border and Mist text; hover moves both border and text to Bright Decision Blue. Carries the "Read the receipts" action and the copy-all button pattern.
- **Accent (in-dialog):** Decision Blue fill, white semibold text, hover `#255fd6` (a component-local deepening, the only place it appears); its Deny sibling is white with a hairlight border, hover ink at 5%. Disabled states drop to 50–60% opacity.
- **Hover / Focus:** Colour-only transitions at 150ms — no lifts, no scale. One focus treatment everywhere: 2px Bright Decision Blue outline, 2px offset (`:focus-visible`). Text links underline at 4px offset on hover and resolve to Mist.

### Navigation

Sticky 72px header, Night at 90% with backdrop blur, hairline bottom rule via content borders. Left: Spiral mark (28px, Bright Blue) + "Spiral" bold 17px at −0.02em + "Browser" 13px mist at 55% (desktop only). Centre links (Why, Agent-safe, Proof, Build) at 14px medium, mist at 80% → Bright Blue on hover, 44px tall; the scrollspy current section adds Bright Blue colour, weight 600, and a 4px-offset underline. Right: the Mist Follow pill. Below `md`, links reappear as a second hairline row at 13px so they never vanish on phones.

### Cards / Containers

- **Corner Style:** 12px frames (`rounded-xl`), overflow-clipped where hairline grids meet the edge.
- **Background:** Coal for standard cards; Panel for the one highlighted card (Spiral among the engines) and for code stage headers; Ink for code bodies.
- **Shadow Strategy:** None — see Elevation.
- **Border:** 1px Hairline throughout; grids use the 1px-gap-over-hairline construction.
- **Internal Padding:** 24px (`p-6`) for cards, 20px (`p-5`) for callouts and proof cells, 16px (`p-4`) for the terminal block.

### Chips

- **Style:** The agent-mode chip is a Decision Blue 20% pill, 11px medium Bright Blue text with a 6px Bright Blue dot. Scope chips in the dialog are 4px-radius ink-at-5% fills with 11px mono ink at 70%.
- **State:** Informational only — no selectable chip pattern exists on the page.

### Code & Specimens (signature)

Terminal and build specimens are Ink blocks with 1px hairline borders and 8px frames, a Panel header row (mono 13px uppercase label at 60% mist + a Night copy button with hairline border that turns Bright Blue on hover), 12px mono mist-at-85% commands with dimmed `$` prompts, and an expectation line on Panel. Copy buttons answer in place ("Copied" / "Copy failed") with a visually-hidden live region announcing the outcome.

### Permission Dialog (signature)

The hero's working mechanism and the system's signature component: a white 12px card on a hairlight border with the deep dialog shadow, overlapping the mock (absolute at `sm` and up, stacked with −48px pull-up on phones). Inside, 13px ink text (scaling to `0.68vw` in the lg frame): a semibold question, hairline-divided scope rows (label left, mono scope chip right), a Decision Blue 10% notice bar, then Deny/Allow-once at 44px. Deciding replaces the status line and stamps a rotated (−3°) outlined mono tag — "Allowed" or "Held" — in Decision Blue, with a mono reset link. The mock around it is labelled a design preview in 13px mist at 60%: any depiction of the unbuilt window carries that label.

### Tables & Receipt Rows

Proof and spec rows are definition lists divided by full-width hairlines: mono uppercase term (60–55% mist), relaxed body copy (mist at 75–80%), and a mono receipt link right-aligned on desktop that underlines in Bright Blue on hover. Misses are set in the same voice and weight as passes — no de-emphasis styling.

### Reveal & Motion

Colour transitions run 150ms. Scroll reveals are the one spatial motion: elements start 10px low at opacity 0 (only once JavaScript is confirmed by an inline `html.js` gate, so JS-off and JS-failed loads are fully visible) and settle over 220ms on `cubic-bezier(0.22, 1, 0.36, 1)` when they enter the viewport, with a timed fail-safe that forces visibility. Anchor scrolling is smooth. Under `prefers-reduced-motion`, smooth scrolling and reveals are disabled entirely and content shows at rest.

## Do's and Don'ts

### Do:

- **Do** set the page on Night `#0B0C19` with Mist text; lift surfaces through Coal then Panel steps.
- **Do** reserve Decision Blue `#2F6BFF` fills for decisions, and Bright Blue `#8FB0FF` for accent text, icons, focus, and the headline full stop.
- **Do** set secondary text as Mist at 55–80% opacity; keep rules at the 16% hairline.
- **Do** keep display type Spiral Sans bold, sentence case, tracking −0.03em, and mono for receipts, commands, and uppercase labels only.
- **Do** keep every interactive target at least 44px tall, transitions colour-only at 150ms, and the single 2px Bright Blue focus outline.
- **Do** keep reveals visible by default (JS-gated start, fail-safe force-visible) and honour `prefers-reduced-motion`.
- **Do** label every depiction of the unbuilt window as a design preview, in place, at caption size.

### Don't:

- **Don't** add a kicker or eyebrow above any heading, or set prose in mono.
- **Don't** use Decision Blue as body text on dark, or introduce new grey text colours beyond the Mist opacity ladder.
- **Don't** shadow page cards or lift elements on hover; depth is tonal steps and hairlines.
- **Don't** place shadows anywhere except the browser mock and its dialog, or round page actions with anything but the pill / 8px / 6px steps.
- **Don't** invent decoration from reference imagery — no stock stars, logos, testimonials, or competitor marks; engines are named in text only.
- **Don't** hide content behind JavaScript: copy, proof rows, and build panels must all read static with JS off.
