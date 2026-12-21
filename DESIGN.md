---
name: Spiral Browser
description: "Patent Drawing: the independent browser engine shown as an open invention, drawn in black ink on a white drawing sheet, figure by figure."
colors:
  sheet: "#FBFBF8"
  ink: "#111111"
  graphite: "#55554F"
  rule: "#C9C9C2"
  vermilion: "#D2341E"
  plate-white: "#FFFFFF"
  wash: "#EFEFE9"
  ink-press: "#2B2B2B"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 4.4vw, 4.4rem)"
    fontWeight: 760
    lineHeight: 0.98
    letterSpacing: "-0.032em"
    fontVariation: "'wdth' 88"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.6vw, 3.9rem)"
    fontWeight: 760
    lineHeight: 0.98
    letterSpacing: "-0.032em"
    fontVariation: "'wdth' 88"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 2.4vw, 2.1rem)"
    fontWeight: 740
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 90"
  subtitle:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 720
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 92"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  item-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.2
  letter-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 640
    lineHeight: 1
    letterSpacing: "0.08em"
    fontFeature: "'tnum', 'lnum'"
    fontVariation: "'wdth' 125"
  letter:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 640
    lineHeight: 1
    letterSpacing: "0.08em"
    fontFeature: "'tnum', 'lnum'"
    fontVariation: "'wdth' 125"
  fig-letter:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 125"
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "13.5px"
    lineHeight: 1.65
    fontFeature: "'tnum'"
  reading:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "15px"
    fontWeight: 600
    fontFeature: "'tnum'"
rounded:
  none: "0px"
  numeral: "50%"
spacing:
  sheet-inset: "clamp(8px, 1.4vw, 20px)"
  gutter: "clamp(20px, 4vw, 56px)"
  section-y: "clamp(56px, 8vw, 112px)"
  row: "22px"
  cell: "14px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "60px"
  button-ink-hover:
    backgroundColor: "{colors.ink-press}"
    textColor: "{colors.sheet}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  fig-tag:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.letter}"
    padding: "8px 14px 9px"
  nav-link:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    padding: "0 22px"
    width: "116px"
  nav-link-hover:
    backgroundColor: "{colors.wash}"
  nav-link-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  dialog-plate:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  state-stamp:
    textColor: "{colors.ink}"
    typography: "{typography.letter}"
    padding: "4px 8px 3px"
  state-stamp-missed:
    textColor: "{colors.vermilion}"
  code-plate:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    padding: "16px 20px"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    padding: "0 22px"
    height: "48px"
---

# Design System: Spiral Browser

## Overview

**Creative North Star: "The Patent Drawing"**

The site is one drawing sheet. A 2px black ink border runs down both sides of the viewport and closes under a drafting title block; every section is a figure sheet separated by a 2px rule, tagged top-left like a plate in a patent filing. Black ink line is the only structure. There are no cards, no tinted panels, no gradients: a thing is a thing because a line goes around it, and a thing is important because the line is heavier or the block is filled solid.

The world reads like an engineering disclosure rather than a pitch. Drawings carry the argument: the browser window with its permission dialog exploded forward on numbered leader lines, the agent's one path to the web drawn as three gates with dashed notes for what each stops, the readings drawn as scales with hatched bars. Text is short and keyed to the drawings by reference numerals. Tone comes from hatching, not from fill colors. One color outside the ink family exists, vermilion, and it is spent only on a measured miss.

Density is calm and wide. Sections breathe (56 to 112px vertical), copy runs to 42 to 56 characters, and the only motion on the page is lines drawing themselves once. The world rejects the centred dark SaaS hero, walls of text, and hacker/terminal costume (code sits on a white ink-bordered plate, never a dark console).

**Key Characteristics:**
- White drawing sheet, black ink line, 2px structural rules and 1px hairlines.
- Figure furniture: sheet tags, FIG. captions in expanded caps, reference numerals on leader lines, title-block footer.
- One family (Archivo variable) in three widths: condensed heavy display, expanded caps lettering, normal-width reading.
- Square corners everywhere; the only circles are drafting conventions (circled stage numerals, window dots).
- Line weight and line style carry state: dashed is provisional, 2px holds, vermilion missed.
- One motion: stroke draw-in on first view.

## Colors

An ink-on-paper palette: warm white, near-black, two greys, and one red reserved for failure.

### Primary
- **Drafting Ink** (ink): every structural line, all body and display text, the solid primary block, the selected nav and tab fill, the selection highlight, and the focus ring.

### Tertiary
- **Missed-Reading Vermilion** (vermilion): the MISSED state stamp, the missed reading's result text, and the shortfall marks in its gate scale (measured line and dashed gap). Nowhere else.

### Neutral
- **Drawing Sheet** (sheet): the page ground and the ground behind sheet tags, numerals and the sticky bar, so lines can cross them cleanly. Also `theme-color`.
- **Plate White** (plate-white): the raised surfaces drawn on the sheet: the browser window, the permission dialog, code plates. Pure white against the warm sheet reads as a separate plate.
- **Graphite** (graphite): secondary copy, captions, dates, sheet-tag labels in the title block, tick labels, the scrollbar thumb.
- **Hairline Rule** (rule): 1px dividers between list rows, readings, stages and dialog grants. Never a structural edge.
- **Hover Wash** (wash): the single hover tint for nav cells, tabs, dialog secondary buttons, and the highlighted part row.
- **Ink Press** (ink-press): hover state of solid ink blocks.

### Named Rules
**The Vermilion Is a Verdict Rule.** Vermilion appears only where a measured reading missed its bar. It is never decoration, never a link color, never a brand accent. If nothing on a screen missed, the screen has no red.

**The Line Is the Structure Rule.** Surfaces are separated by ink lines, not by fill. A 2px ink line marks structure (sheet border, section rule, plate edge, button outline); a 1px `rule` hairline separates rows inside a structure.

## Typography

**Display Font:** Archivo variable (with system-ui, sans-serif), self-hosted, wght 100 to 900, wdth 62 to 125%
**Body Font:** Archivo variable at normal width
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace), for code and measured readings only

**Character:** One grotesque stretched three ways, like a drafting template: heavy semi-condensed for statements, wide uppercase lettering for the furniture of the drawing, plain width for reading. Mono is an instrument voice, not a style.

### Hierarchy
- **Display** (760, wdth 88%, clamp(2.6rem, 4.4vw, 4.4rem), line-height 0.98, -0.032em): the page headline and 404 headline.
- **Headline** (760, wdth 88%, clamp(2.4rem, 4.6vw, 3.9rem)): section headings; the closing statement runs larger, to 4.6rem.
- **Title** (740, wdth 90%, clamp(1.6rem, 2.4vw, 2.1rem), -0.02em): figure item names (engine names).
- **Subtitle** (720, wdth 92%, 22px, -0.015em): sub-section heads and the drawn page title inside FIG. 1; reading names are 700 at 19px.
- **Body** (400, 18px / 1.55; 17px under 640px): reading copy at 42 to 56ch, set in graphite beside headings; `text-wrap: pretty` on paragraphs and `balance` on headings.
- **Letter** (640, wdth 125%, uppercase, 0.08em, tabular lining figures; 11 to 15px, never below 11px): sheet tags, state stamps, tick labels, title-block keys, part numerals. Product names inside lettering keep their own case ("macOS").
- **Fig-letter** (800, wdth 125%, 22px): "Fig. n" in captions and the reference numerals on leaders.
- **Mono** (13.5px / 1.65; readings 15px at 600): code plates, URL field, reading results and percentages.

### Named Rules
**The One Family, Three Widths Rule.** Hierarchy is made with Archivo's width and weight axes, not with a second display face. Condensed means a statement, expanded caps means drawing furniture, normal width means reading.

**The Mono Is an Instrument Rule.** JetBrains Mono appears only on code and measured numbers. Labels, nav and stamps use expanded Archivo caps instead.

## Layout

The page is a single bordered sheet inset from the viewport by `sheet-inset` (8 to 20px). The sticky top bar is the sheet's top edge: a bordered row whose nav cells are divided by 2px verticals, with the Star outline button flush into the right edge. Content is capped at 1440px and padded by `gutter` (20 to 56px). Each figure section opens with a 2px ink rule and a sheet tag pinned top-left, then `section-y` vertical padding.

Section headers sit on a 12-column grid: heading over 7 columns, graphite lede over 5, top-aligned. The hero splits 5:7 at 1080px (intro, part list and primary action left; FIG. 1 right) and stacks headline, action, figure, then the part list as the figure's legend on phones. Sheet 2's agent path runs as one horizontal line from 1000px (entry, three gates with their dashed stop notes below, exit; the adviser above the approval gate) and as a vertical run on phones. Readings are rows of four columns from 1000px (name, scale, result, meta) and stack below. The build sheet splits 4:8. Every figure ends with a caption: "Fig. n" in fig-letter, then a graphite sentence.

The footer is a drafting title block: a 4-column grid (title spanning two rows, then Revision, Drawn by, Tracking, References, Sheet), separated by 1px ink cell lines; 2 columns under 900px.

**The Sheet Furniture Rule.** Every figure section carries its tag and its caption. A section without "Sheet n of 4" and "Fig. n" is outside the drawing set.

## Elevation & Depth

Flat. There are no box-shadows anywhere. Depth is drawn the way a draftsman draws it: a raised plate gets a second outline offset behind it (the dialog's drawn thickness, 2px ink right and bottom edges offset 6px in and 8px out), a part that has been pulled forward is shown exploded with dashed projection lines back to its dashed seat, and tone comes from 45-degree hatching.

### Named Rules
**The Drawn Thickness Rule.** A plate that must read as raised gets an offset outline, never a blur shadow. The offset is a line of the same weight as the plate's edge; it is a drawing convention, not lighting.

**The Hatching Is Tone Rule.** Where a surface needs value (a measured bar, an image plate inside a drawing), use ink hatching at 135 degrees, 1px line on a 7px pitch (6px in SVG patterns), not a grey fill.

## Shapes

Square corners throughout (`rounded.none`): buttons, plates, tabs, stamps, sheet tags, the sheet itself. The only curves are drafting conventions: circled stage numerals (34px, 2px ink, `rounded.numeral`), the window's three outlined dots, and the spiral mark's open arcs. Line weights are a vocabulary: 2px structure, 1.5px drawn detail inside figures, 1px hairline, 3px emphasis (part highlight outline, measured-value lines). Dashed lines mean provisional or projected: projection lines, the dialog's empty seat, BASELINE stamps, manual-step notes.

## Components

### Buttons
Solid ink for the one action, outlined ink for everything secondary. Square, heavy, no icons beyond a drawn arrow and the GitHub mark as inline SVG.
- **Shape:** square corners (0px).
- **Primary (ink block):** ink fill, sheet text, 650 weight at 19px, 60px tall, 24px side padding, contents spread with the arrow at the far end; 300px minimum width from sm up. Used only for Star on GitHub, one shared component in the hero and the close (and Back to the homepage on 404).
- **Hover / Focus:** fill shifts to ink-press over 160ms and the arrow slides 4px right; reduced motion removes the slide. Focus is a 2px ink outline offset 3px, site-wide.
- **Secondary (line):** 2px ink outline, 620 at 15px, 44px tall; hover inverts to an ink fill with sheet text. In the top bar it loses its outline except a 2px left edge and fills the bar height.
- **Text actions** (Copy, Ask again, ink links): underlined ink at 1px, offset 0.22em, thickening to 3px on hover.

### Navigation
- **Top bar:** sheet ground, 2px ink border, 64px tall. Each nav cell is a 116px minimum column with a 2px left border and a 600-weight 15px label (no "Fig. n" line: the sheet tags and captions already carry the index). Hover is the wash; the current section inverts to ink with sheet text. Under 768px a 4-cell strip with 1px dividers hangs below the brand row, out of flow; it tucks away (clip-path, 220ms) while scrolling down and returns on any scroll up or focus, so the page never shifts. Same inversion for current.

### Sheet Tag and Caption
- **Sheet tag:** expanded caps at 13px, set in a box made by the section's top rule plus a 2px right and bottom border, sheet ground, pinned to the section's top-left corner.
- **Caption:** "Fig. n" in fig-letter followed by a graphite 14px sentence, baseline-aligned, under every figure.

### Exploded Figure (signature)
The browser window is a white plate with a 2px border, a 40px bar (outlined dots, outlined mono URL field, "Agent: on" in lettering) and a page drawn in 1.5px lines and a hatched plate. When the figure is 620px or wider (container query), the dialog lifts out of a dashed seat and sits forward with dashed projection lines (70% opacity) back to it; hairline leader lines run to reference numerals 1 to 4 set in 22px fig-letter on the sheet ground: 1 the window frame (the engine's output), 2 the grant, 3 the approval buttons, 4 the exit log. Leaders are placed by script on the measured centre of each part, so they stay true at every width, and leader 2 follows the dialog's step. Answering hides leader 3 with the buttons; an allowed send redraws leader 4 onto the logged stamp, and a held one hides it, because nothing was logged. Hovering, focusing or tapping a part in the numbered list outlines that part with a 3px ink ring offset 4px, inverts its numeral, and thickens its leader; a tap pins it (`aria-pressed`, the list numeral inverts), and where the list sits below the figure a tap brings the figure into view. Narrower, window and dialog share a 40px left margin where 18px numerals sit, each with a 14px hairline tick into its part. With JavaScript off the buttons and leader 3 are hidden, and the dialog reads as static content.

### Permission Dialog
White plate, 2px ink border, drawn-thickness offset outline, 16px padding. Two steps, the mechanism the page argues for: first a per-site grant (question, requester in graphite, grants as a ruled definition list, buttons Deny and Grant), then one risky step inside that grant shown with its exact values (the grant it falls under in graphite, then destination and field values as the same ruled list, buttons Deny and Allow once). Two equal 44px buttons, Deny outlined and the affirmative in ink. Dialog text never goes below 12px. Answering replaces the buttons with a status line under a 1.5px rule, led by a stamp: a 2px-bordered expanded-caps label rotated -3 degrees ("Logged" plus a fingerprint, or "Held").

### Reading Rows
Rows under a 2px top rule, divided by hairlines, 22px vertical padding, the agent's readings first. A legend of the three stamps sits in the section lede, and every HOLDS row names its gate in its detail. Each row: name and detail; a drawn scale (hatched bar on a ticked baseline, or a single 3px measured line; where fewer is better, the axis is zoomed to the gate and shows a dashed "before" bar over a solid zero "after" mark, with the gate as the heavy line at the right); the result in 15px mono; then a state stamp, date and receipt link stacked right on wide screens.
- **BASELINE:** 1px dashed ink stamp. A starting measurement, not a claim.
- **HOLDS:** 2px solid ink stamp.
- **MISSED:** 2px vermilion stamp with vermilion text; the result text turns vermilion and the scale draws the shortfall as a dashed vermilion gap between the measured line and the ink requirement line.

### Build Plate and Code
A 2px ink-bordered plate on the sheet. OS tabs are 48px cells with 2px right borders; hover is the wash, selected inverts to ink. Each OS panel shows its stages as one summary line ("1. Install Rust → 2. …"), then a "Show the commands" toggle (2px ink outline, chevron); with JavaScript off the toggle is hidden and the commands always show. Stages are ruled rows with a circled numeral, a 680-weight title, a Copy text action, and a command on a white code plate (2px ink border, mono 13.5px, `$` prompts in graphite). Link rows under the build copy are 52px ruled rows that nudge 8px right on hover.

### Title Block
The footer as a drafting title block: keys in 10.5px graphite lettering over values, cells divided by 1px ink lines, title cell carrying the spiral mark and the name in 760 / wdth 88% at 26px.

### Long-form prose (blog + docs)

Reading text uses one prose measure (`68ch`, 18px/1.65) under the same
rules as the rest of the sheet: headings in condensed Archivo, links as
underlined ink that thickens on hover, lists square/decimal, blockquotes
behind a dashed ink rule, tables ruled with hairlines under a 2px head
rule. Code sits on white plates with a 2px ink border — inline code gets a
1px `rule` border — and syntax highlighting is a light ink-on-paper theme,
never a dark terminal. Docs callouts are dashed-border plates (provisional
voice); there are no tinted panels, and vermilion remains reserved for
measured misses. The docs index is a ruled list, not cards; the blog index
rows follow the reading-row pattern (date, stamp-like tags, title, lede).

### Motion
One motion: on first view, figure lines marked for drawing (FIG. 1 leaders, FIG. 2 path connectors) draw in by stroke-dashoffset over 900ms on `cubic-bezier(0.16, 1, 0.3, 1)`, staggered 90ms per line. Lines are visible without JavaScript; reduced motion shows them drawn with no transition. Everything else is limited to 120 to 200ms color, thickness and small position shifts on hover.

## Do's and Don'ts

### Do:
- **Do** separate every structure with a 2px ink line and every row inside it with a 1px `rule` hairline.
- **Do** tag each figure section with "Sheet n of 4" top-left and close it with a "Fig. n" caption.
- **Do** express state through line weight and style: dashed for baseline or provisional, 2px for holds, vermilion only for missed.
- **Do** use hatching (135 degrees, 1px on a 7px pitch) for tone inside drawings.
- **Do** raise a plate with a drawn offset outline (6px in, 8px out, 2px ink), never a shadow.
- **Do** set statements in condensed heavy Archivo, drawing furniture in expanded caps, and reading copy at normal width.
- **Do** label any drawing of a product that does not exist yet as a design preview in its caption.
- **Do** keep the ink block for the single primary action per view.

### Don't:
- **Don't** use vermilion for anything except a measured miss.
- **Don't** use box-shadows, blur, gradients or tinted card panels.
- **Don't** round corners; the only circles are stage numerals and drafting dots.
- **Don't** put code on a dark terminal plate; code sits on white with an ink border.
- **Don't** set labels, nav or stamps in mono; mono is for code and measured numbers.
- **Don't** add motion beyond the single line draw-in and short hover transitions.
- **Don't** return to a centred dark hero over a product mock.
