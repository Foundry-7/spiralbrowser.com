---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief: landing page (src/pages/index.astro)

Mode: Persuade. Visitor: a sceptical developer or contributor deciding whether to follow Spiral on GitHub.
Job: within five seconds, show what Spiral is (a from-scratch engine in safe Rust, pre-alpha), what its bounded agent does differently (a grant per site, then exact-values approval of each risky step, an exit log by fingerprint), and the one action: Star on GitHub. Never "the fourth engine"; where independence comes up, Servo and Ladybird are named.
Proof: measured numbers with denominators and dates, linked receipts, misses printed at the same prominence as passes.
Owner decisions (2026-12-19, revised 2026-12-20): cut hard. Keep only thesis, agent demo, readings, build-from-source and close; link the spec sheet, roadmap and changelog out to GitHub. Reject the generic SaaS dark hero, text walls and hacker/terminal costume. Keep the rendered browser preview with the working permission dialog, labelled Design preview; improving it is welcome.

## Direction contract

THESIS: Spiral is shown as an open invention, drawn figure by figure. The page is a set of figure sheets where the engine and its agent boundary are exploded line drawings whose numbered parts the text explains. It refuses the centred dark hero over a product mock.
OWN-WORLD: Bright white drawing sheet (#FBFBF8), black ink line (#111) as the only structure, section hatching for tone, a 2px sheet border with sheet furniture (FIG. n, Sheet n of 4). Reference numerals on hairline leader lines. Vermilion (#D2341E) only for a missed reading. Archivo variable: semi-condensed heavy display, expanded caps for figure lettering; JetBrains Mono only for code and readings. Square corners and no shadows, except the dialog's lifted drawn offset.
STORY: The visitor reads the headline, matches numerals 1–4 to parts of FIG. 1, grants access and then approves or denies one exact step, then sees FIG. 2 (the agent's one path out, with parts 2–4 as gates and the adviser's line stopping short of them), FIG. 3 (readings, agent first, the miss in vermilion) and FIG. 4 (build stages), and stars on GitHub.
FIRST VIEWPORT: Nav row inside the sheet border. Left 40%: headline "A browser whose agent can't quietly leave with your data.", a subline that states pre-alpha status, the numbered part list 1–4 (Engine, Grant, Approval, Exit log), and a solid black Star on GitHub block. Right 60%: FIG. 1, a line-drawn browser preview labelled Design preview, with the working two-step permission dialog exploded forward on numbered leader lines. On phones: headline, Star, FIG. 1, then the part list as its legend.
FORM: grounded candidate 4 of 7 (Patent Drawing), assigned by roll round 2; seed:a966013f81f9cb46. Raises: distinct line-weight states for pass, partial and missed (from Tensegrity); full keyboard operation (from ANSI BBS). Signature interaction: answering the dialog redraws its leader line to a logged-exit note with a fingerprint stamp. Motion grammar: lines draw in once (stroke-dashoffset) on first view; nothing else moves.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Scope and boundaries

- No patent claim: the furniture says Figure and Sheet, never Patent or a filing number.
- No invented stars, customers or benchmarks. Engines are named in text only.
- With JS off, all copy, readings and build stages stay visible, and the dialog reads as static content.
