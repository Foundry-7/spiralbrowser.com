-- Starter posts so a fresh database is never empty. Idempotent by slug.
-- Replace or delete these from /admin once real posts exist.

INSERT INTO posts (slug, title, excerpt, body_md, status, author_name, author_email, published_at, created_by, updated_by)
VALUES (
  'pre-alpha-and-honest-about-it',
  'Pre-alpha, and honest about it',
  'Spiral has no window yet. What exists today, what the next milestone is, and why every number on this site links to its receipt.',
  '# Pre-alpha, and honest about it

Spiral is a browser engine written from scratch in safe Rust. Today it is **headless**: no window, no bookmarks, no passwords, no extensions. It is not a daily browser, and this site will not pretend otherwise.

## What exists

- A parser and JavaScript engine measured against the standard test suites (WPT parser: 654 of 1,513; Test262 smoke subset: 148 of 326 — baselines, not claims).
- An agent layer permissioned by construction: per-site grants, exact-parameter approval for risky steps, and an exit log that keeps fingerprints, never contents.
- A reproduced proof you can run yourself: clone, build, and `./target/release/spiral-browser --hello` renders a frame.

## What is next

A windowed alpha. It counts as done when it renders a named set of real sites and publishes the pass rate. No dates are promised; every reading lands in the repository the day it is measured, misses included.

[Read the plan in the engine repository](https://github.com/Foundry-7/spiral-browser/blob/main/PLAN.md).',
  'published',
  'Foundry-7',
  '',
  '2026-12-19 00:00:00',
  'seed',
  'seed'
) ON CONFLICT(slug) DO NOTHING;

INSERT INTO posts (slug, title, excerpt, body_md, status, author_name, author_email, published_at, created_by, updated_by)
VALUES (
  'the-memory-slope-miss',
  'The memory slope miss',
  'Sharing memory between tabs had to scale 1.5x better than isolation to ship. It scaled 1.0003x, so isolation stays the default.',
  '# The memory slope miss

The measurement programme bet that sharing memory between tabs could beat per-site isolation by enough to matter. The gate was set before measuring: **1.5x better scaling**, or isolation stays the default.

It measured **1.0003x**, which is no gain. The gate missed, so isolation remains the architecture default today.

Publishing the miss is the point. An engine you cannot inspect is marketing, and so is a measurement programme that publishes only its passes. The full decision record is in the engine repository: [ADR-0011, the measurement programme](https://github.com/Foundry-7/spiral-browser/blob/main/docs/decisions/0011-bet1-bet4-measurement-programme.md).',
  'published',
  'Foundry-7',
  '',
  '2026-12-18 00:00:00',
  'seed',
  'seed'
) ON CONFLICT(slug) DO NOTHING;

INSERT INTO posts (slug, title, excerpt, body_md, status, author_name, author_email, published_at, created_by, updated_by)
VALUES (
  'zero-of-one-hundred',
  'Zero of one hundred',
  'The agent attack harness runs 100 fake-origin attacks against a worst-case obedient agent. After the navigation-egress fix, none got through.',
  '# Zero of one hundred

The agent attack harness sends 100 fake-origin attacks at a deliberately worst-case obedient agent. It measures the engine''s enforcement, not a model. The gate: at most 10 of 100 attacks may get through.

Before the navigation-egress fix, **4 of 100** got through. After it, **0 of 100**.

The agent''s authority is bounded before it acts: per-site grants, approval with exact values, and an exit log of fingerprints. Advice from the built-in adviser never becomes authority.

Receipts: [the eval harness baselines](https://github.com/Foundry-7/spiral-browser/blob/main/docs/research/2026-12-eval-harness-baselines.md) and [the after-fix run](https://github.com/Foundry-7/spiral-browser/blob/main/docs/research/2026-12-navigation-egress.md).',
  'published',
  'Foundry-7',
  '',
  '2026-12-19 00:00:00',
  'seed',
  'seed'
) ON CONFLICT(slug) DO NOTHING;
