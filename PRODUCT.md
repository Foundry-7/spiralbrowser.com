# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitor: developers and contributors — people who build, host,
follow, or champion an independent browser engine. They arrive
skeptical of marketing claims, read source and receipts, and decide
within seconds whether Spiral deserves a star, a build, or their time.
Secondary (confirmed in the June-2026 framing, not the redesign's
target): evaluators checking whether the engine effort is credible.

## Product Purpose

The marketing site exists to sell why Spiral exists, against two
incumbent contrasts taken in sequence:

1. The three-engine monoculture: almost every downloadable browser
   renders through Blink (Chrome/Edge), WebKit (Safari), or Gecko
   (Firefox), each governed by one organisation. A bug or a shift in
   priorities in any of them quietly becomes everyone's problem.
2. Unbounded AI browsing agents, which act inside the visitor's
   logged-in accounts.

The page's single primary action is **Star on GitHub**. Success:
a first-time developer visitor can say, within five seconds, what
Spiral is, what its bounded agent does differently, and what to do
next — and can repeat the thesis an hour later.

Independence alone no longer differentiates: Servo and Ladybird are
also built outside the three (Ladybird shipped its first alpha in
November 2026). The monoculture is context; the differentiator is
the agent layer, permissioned by construction inside the engine.

## Positioning

Spiral is a browser engine written from scratch in safe Rust from the
web standards — not Chromium, WebKit, or Gecko — with no parent
company, no platform agenda, and nothing to sell the visitor. Its
agent layer is permissioned by construction: grants bound what an
agent may touch, risky steps stop for exact-parameter approval, and
every exit is logged by fingerprint, never content. Its built-in
adviser warns and explains from checkable structural facts and can
never permit, block, or act. No neighbouring browser could truthfully
copy "an independent, inspectable engine whose agent cannot quietly
leave with your data" today. Never call Spiral "the fourth engine":
name Servo and Ladybird when independence comes up.

## Operating Context

Spiral is pre-alpha: no window yet, no bookmarks, passwords, or
extensions, not for daily use. The site is a static Astro + Tailwind
page in `website/`, deployed later to Cloudflare Pages. Visitors
evaluate on laptops and phones, often arrive from GitHub, and follow
links into `PLAN.md`, `STATE.md`, ADRs, and task files for receipts.

## Capabilities and Constraints

- Honest-status constraint: the site must never imply a usable daily
  browser exists. Alpha state is stated plainly, once, without
  apology dominating the pitch.
- Measured-claims constraint (ADR-0008/0011, ADR-0018): every
  compliance or performance number carries its harness, denominator,
  and date. Unmeasured competitor performance claims are not made;
  competitor contrast is on mechanism and governance, which are
  verifiable.
- No telemetry on the site; MPL-2.0; builds for macOS, Linux, Windows
  from source.
- Terminology: engine pillars per ADR-0008 — agent-safe browsing,
  hybrid memory (isolated by default today; the 1.5x slope gate was
  measured at 1.0003x and missed), engine policy filtering
  (default-OFF until its correctness gate passes). JIT and
  checkpointing are spikes with no product commitment.
- Visual identity is NOT pinned: the owner confirmed on 2026-12-20
  that no palette, typeface, layout, or prior hero treatment is
  load-bearing. The earlier bone/cobalt system and chrome mock are
  evidence, not authority.

## Brand Commitments

Name: Spiral Browser. Voice: plain-spoken, measured, willing to
publish misses — honesty is the brand, stated as confidence rather
than confession. No invented testimonials, customers, logos, or
benchmarks. Logos of competitors are not used; engines are named in
text as Blink, WebKit, Gecko. Any product visual that is not the
real binary's output must be labelled a design preview.

## Evidence on Hand

- Standards baselines on `main`: WPT parser 654/1513 (43.2%);
  Test262 smoke 148/326 (45.4%) — `STATE.md`, harness baselines under
  `tests/`.
- Reproduced binary proof: `--hello` stdout rendered "Hello, Spiral!"
  at commit `e7f4986` (quoted on the current page, collapsed).
- Agent-safety measurement: defended attack success rate 4/100
  fake-origin scenarios before the navigation-egress fix
  (`tasks/M2-22-eval-harness.md`, `tasks/M2-27-navigation-egress.md`).
- Memory programme gate outcomes including the slope-gate miss
  (ADR-0011): isolation remains the architecture default.
- Advisory copilot deterministic floor measured on a synthetic corpus
  (`tasks/M2-19-advisory-copilot.md`); real-page replay is the next
  gate.
- No customer, press, or testimonial assets exist and none may be
  invented.

## Product Principles

1. Independence is the pitch: inspectable, no parent, nothing to sell.
2. Permissioned agency: an agent's authority is bounded before it
   acts, and advice never becomes authority.
3. Measured honesty, presented as proof: publish the misses with the
   same prominence as the passes, but lead with what exists.
4. Private by default: no telemetry shipped; claims about data name
   exactly what is recorded (fingerprints, never contents).
5. Succinct persuasion: one thesis, one action, receipts one click
   away — never a spec sheet wearing a landing page's clothes.

## Site Systems: Blog, Docs, Search

- **Docs (`/docs`)** are authored in this repo (`src/content/docs`) and
  versioned with the site; each page carries a last-verified date. Engine
  receipts (STATE, PLAN, ADRs) remain in the engine repo and are linked —
  never copied — so no number here can silently drift from its source.
- **Blog (`/blog`)** is backed by a small custom CMS on Cloudflare:
  D1 (posts/tags/media metadata, Markdown bodies rendered + sanitized on
  read), R2 (media binaries), and a Cloudflare Access gate on `/admin`
  and `/api/admin` — no passwords, no sessions, no analytics. The same
  measured-honesty rules bind blog posts as bind the homepage.
- **Search** is local: Pagefind indexes the static build (docs, changelog,
  homepage) and D1 FTS5 covers blog posts. Typing a query sends it only to
  this site's own search endpoint.
- **Changelog (`/changelog`)** mirrors engine GitHub Releases from a
  committed snapshot (`src/data/releases.json`, refreshed weekly). It is
  legitimately empty until the first release is tagged; pre-alpha ships
  no binaries, and the page says so.

## Accessibility & Inclusion

Baseline already set by the current site and kept:
full content and OS panels visible with JavaScript off, keyboard-
operable interactive elements with visible armed/focus states,
44px targets, sr-only disclosure for new-tab links, `prefers-reduced-
motion` respected, no horizontal overflow at 390px.
