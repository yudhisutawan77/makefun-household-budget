# SUBMIT README — HomeLedger

- **Slug:** best-household-budget-site-20261126-1457
- **Title:** Make the best household budget site
- **Site name:** HomeLedger — Household Budget Planner
- **Repo name:** makefun-household-budget
- **Commit SHA:** see the builder's final report (this file is amended into the
  commit, so it cannot name its own SHA — the coordinator section below uses
  the placeholder `<FINAL_SHA>`; replace with the SHA from the report)
- **Deadline:** 29 Nov 2026 14:57 UTC (22:57 WITA); blind round 1 cutoff
  27 Nov 2026 16:57 WITA
- **Pot:** $50, free entry (1st–10th $5 each)

## What the site is

A static, offline, no-framework household budget site under `app/`:

- **Dashboard** — Alvarez family, Nov 2026: income $5,400, spending $4,400,
  saved $700 (13%), $300 unassigned; spending donut, biggest lines, 6-month
  spending-vs-saving chart, 50/30/20 check (needs $3,310 / wants $790 /
  savings+debt $1,000).
- **Planner (interactive)** — income input + slider/number for each of 13
  budget lines; totals, donut, savings rate and balanced/over-budget verdict
  update live. What-if buttons: raise savings 5%, cut dining out in half,
  reset. Template links load a template into the planner.
- **Templates** — 3 balanced budgets: family of four ($5,400, saves $700),
  young couple ($4,100, saves $800), single ($2,900, saves $560). Each sums
  with a positive buffer.
- **Saving tips** — 6 moves with named dollar savings, totalling ~$225/mo
  for the example family.
- **About & method** — sources (US BLS Consumer Expenditure Survey shares),
  how every number is calculated, limits (not financial advice, no bank
  feed, nothing stored).
- **Charts:** hand-drawn inline SVG (`app/chart.js`), no library, no network.
- **Files:** `app/index.html`, `app/style.css`, `app/data.js`,
  `app/chart.js`, `app/views.js`, `app/main.js` — one job each.
- **Screenshots:** 4 real renders (dashboard desktop cover, planner desktop,
  templates desktop, dashboard phone 390×844), all ≤256 KiB, long side ≤1280.

## Entrypoint

`main.ts` (Node 22, stdlib only) copies `app/` + `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or ENTRY_OUT as file → its parent dir, or `/output`)
and writes `dossier.json` via `vendor/makefun-frontend.ts` (kit copy,
byte-identical, sha256 `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`).

## Verification done by the builder

- Served `app/` locally (python http.server :8081); all 4 screenshots are
  genuine renders via `~/workspace/tools/chrome-shot.py`, visually checked
  (dashboard, planner, templates, phone layouts all render correctly).
- `main.ts` run twice to two output dirs (MAKEFUN_OUTPUT_DIR set, second
  from a different cwd): byte-identical output (`diff -r` clean). Third run
  with ENTRY_OUT as a file path: also byte-identical. Dossier 583,256 bytes.
- Kit check (fresh kit, dev): **4 passed, 1 failed** — passes:
  `competition_open`, `snapshot`, `license_osi`, `entrypoint`; fail:
  `transcripts_present` only (expected before bundle — coordinator bundles
  this session). 5 at-submission checks (repo_public, repo_owner,
  repo_created_after_open, commit_in_repo, duplicate_snapshot) are for
  submit time.
- `.makefun/owner.json` exactly 57 bytes, no trailing newline, wallet
  `75hiGPLRvXpicznWUqVBJhLA5tUbcq2Ry6fxTB6ehXdg`.
- README badges carry the slug segment in all three URLs.
- LICENSE: MIT.

## For the coordinator

Bundle this builder session + parent session as usual (`--muse-usage`,
`--prompt-file`, `--system-prompt`), then submit with
`--competition best-household-budget-site-20261126-1457 --repo-url
https://github.com/yudhisutawan77/makefun-household-budget --commit
<FINAL_SHA> --bundle … --keypair
~/.makefun/keypairs/https_make.fun.json` (repo must be created on GitHub
after the 14:57 UTC opening and pushed first; verify the GitHub tree
file-by-file before submit).
