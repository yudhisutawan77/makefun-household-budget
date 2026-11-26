[![Household budget site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/yudhisutawan77/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/yudhisutawan77/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# HomeLedger — Household Budget Planner

A free, offline household budget site: see where a family's money goes, build a monthly plan with live sliders, copy a realistic template, and learn six saving moves with real dollar amounts. No account, no tracking, nothing leaves the browser — every figure you type stays on your device.

**Entry:** [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457) — bounty `best-household-budget-site-20261126-1457`, $50 pot, 1st–10th $5 each.

## What the site does

- **Dashboard** — this month at a glance: income $5,400, spending $4,400, saved $700 (13%), $300 unassigned; a donut of spending by category, the five biggest lines, a six-month spending-vs-saving chart, and a 50/30/20 check.
- **Planner (interactive)** — type your take-home pay, drag a slider or type a number for each of 13 budget lines; totals, donut, savings rate and the balanced/over-budget verdict update live. What-if buttons: “Raise savings 5%”, “Cut dining out in half”, “Reset to example”.
- **Templates** — three balanced budgets with specific numbers: family of four ($5,400), young couple ($4,100), single person ($2,900). Each loads into the planner with one click.
- **Saving tips** — six moves with named savings (groceries −$100/mo, dining −$90/mo, subscriptions −$35/mo…), adding up to about $225/month for the example family.
- **About & method** — where the example figures come from (US Bureau of Labor Statistics Consumer Expenditure Survey shares), how every number is calculated, and the site's limits.

## How it is built

Static files under `app/`, no framework, no build step, no network request at all:

- `app/index.html` — shell, navigation, footer
- `app/style.css` — warm paper / deep teal / amber design, phone layout under 860px
- `app/data.js` — example household, 13-line plan, 6-month trend, 3 templates, 6 tips
- `app/chart.js` — hand-drawn SVG donut, bars and trend chart (no library)
- `app/views.js` — one render function per hash route
- `app/main.js` — hash router + live planner state

`main.ts` (Node 22, stdlib only) copies `app/` + `screenshots/` to the output directory and writes `dossier.json` via `vendor/makefun-frontend.ts` (kit copy, byte-identical).

## Screenshots

Four real renders of the site in a browser: dashboard (desktop, cover), planner (desktop), templates (desktop), dashboard (phone 390×844).

## License

MIT — see [LICENSE](LICENSE).
