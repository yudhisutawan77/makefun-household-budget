// HomeLedger views — one render function per hash route.
// All figures come from data.js; the planner reads live state from main.js.

import { HOUSEHOLD, PLAN_LINES, PLAN_TOTAL, PLAN_LEFTOVER, TREND, TEMPLATES, TIPS } from "./data.js";
import { money, pct, donutChart, barChart, trendChart, ruleGauge } from "./chart.js";

function spendLines() { return PLAN_LINES.filter((l) => l.kind === "spend"); }
function spendTotal() { return spendLines().reduce((s, l) => s + l.amount, 0); }
function saveLine() { return PLAN_LINES.find((l) => l.kind === "save"); }

function kpiCards() {
  const spend = spendTotal(), save = saveLine().amount;
  return `<section class="grid grid-4" aria-label="This month at a glance">
    <div class="card kpi"><div class="k-label">Income</div><div class="k-value">${money(HOUSEHOLD.income)}</div><div class="k-note">After tax, ${HOUSEHOLD.month}</div></div>
    <div class="card kpi"><div class="k-label">Spending</div><div class="k-value">${money(spend)}</div><div class="k-note">${pct(spend, HOUSEHOLD.income)}% of income</div></div>
    <div class="card kpi good"><div class="k-label">Saved</div><div class="k-value">${money(save)}</div><div class="k-note">${pct(save, HOUSEHOLD.income)}% savings rate</div></div>
    <div class="card kpi warn"><div class="k-label">Unassigned</div><div class="k-value">${money(PLAN_LEFTOVER)}</div><div class="k-note">Buffer — not yet given a job</div></div>
  </section>`;
}

export function renderDashboard() {
  const spend = spendLines();
  const top3 = [...spend].sort((a, b) => b.amount - a.amount).slice(0, 3);
  const biggest = top3.map((l) => `<div class="rule"><span><span class="dot" style="background:${l.color}"></span>${l.label}</span><span class="amt">${money(l.amount)} · ${pct(l.amount, spendTotal())}%</span></div>`).join("");
  return `
  <div class="page-head">
    <div class="eyebrow">Dashboard · ${HOUSEHOLD.month}</div>
    <h1>Where the Alvarez family's money goes</h1>
    <p class="lede">${HOUSEHOLD.members}, ${HOUSEHOLD.place.toLowerCase()}. Income ${money(HOUSEHOLD.income)} a month after tax — here is the whole month on one screen, and the plan behind it.</p>
  </div>
  ${kpiCards()}
  <div class="grid grid-2" style="margin-top:16px">
    <section class="card chart-box">
      <h2>How spending splits</h2>
      <p class="muted">Housing is the biggest slice at ${pct(1500, spendTotal())}% of spending. Groceries and transport come next.</p>
      ${donutChart(PLAN_LINES, spendTotal())}
      <div class="legend">${spend.map((l) => `<span><span class="dot" style="background:${l.color}"></span>${l.label} — ${money(l.amount)}</span>`).join("")}</div>
    </section>
    <section class="card">
      <h2>Biggest lines</h2>
      <p class="muted">Three lines take ${money(top3.reduce((s, l) => s + l.amount, 0))} of ${money(spendTotal())} spending. Change these and the month changes.</p>
      ${biggest}
      <div style="margin-top:14px">${barChart([...spend].sort((a, b) => b.amount - a.amount).slice(0, 5), 1500)}</div>
      <p style="margin-top:14px"><a href="#/planner">Open the planner →</a> move any slider and watch the totals move.</p>
    </section>
  </div>
  <div class="grid grid-2" style="margin-top:16px">
    <section class="card chart-box">
      <h2>Six months: spending vs saving</h2>
      <p class="muted">July's holiday pushed spending to ${money(4620)} and saving down to ${money(480)}. September recovered — the best saving month so far.</p>
      ${trendChart(TREND)}
    </section>
    <section class="card">
      <h2>The 50 / 30 / 20 check</h2>
      <p class="muted">A classic yardstick: about 50% needs, 30% wants, 20% savings. This household is close — needs run high because rent is steep, and wants run low because the family cooks most nights.</p>
      ${ruleGauge(3310, 790, 1000)}
      <div class="rule" style="margin-top:12px"><span>Needs (housing, groceries, utilities, transport, health, kids)</span><span class="amt">${money(3310)} · 61%</span></div>
      <div class="rule"><span>Wants (dining out, fun, clothing, giving, upkeep)</span><span class="amt">${money(790)} · 15%</span></div>
      <div class="rule"><span>Savings + debt payoff</span><span class="amt">${money(1000)} · 19%</span></div>
      <p class="muted">Counting the $300 debt payoff with savings (it builds net worth too) puts the household at 19% — one point short of the 20% goal, with a $300 buffer left over. <a href="#/tips">Six ways to close the gap →</a></p>
    </section>
  </div>
  <section class="callout" style="margin-top:16px">
    <strong>Start here:</strong> the <a href="#/planner">planner</a> lets you type your own income and drag every category — no account, nothing is sent anywhere. Or <a href="#/templates">copy a template</a> for a family, a couple, or a single person and adjust it.
  </section>`;
}

export function renderPlanner(state) {
  const rows = PLAN_LINES.map((l) => {
    const v = state.amounts[l.id];
    return `<div class="planner-row">
      <span class="dot" style="background:${l.color};margin:0"></span>
      <span><span class="cat-name">${l.label}</span><br><span class="cat-note">${l.note}</span></span>
      <input type="range" min="0" max="2000" step="5" value="${v}" data-cat="${l.id}" aria-label="${l.label} amount slider">
      <input type="number" min="0" max="5000" step="5" value="${v}" data-num="${l.id}" aria-label="${l.label} amount in dollars">
      <span class="row-amt" data-amt="${l.id}">${money(v)}</span>
    </div>`;
  }).join("");
  return `
  <div class="page-head">
    <div class="eyebrow">Planner · interactive</div>
    <h1>Build your month</h1>
    <p class="lede">Type your take-home pay, then drag a slider or type a number for each line. Everything below — totals, the donut, the verdict — updates live. Nothing is saved or sent anywhere.</p>
  </div>
  <div class="grid grid-2">
    <section class="card">
      <h2><label for="income-input">Monthly income (after tax)</label></h2>
      <p><input type="number" id="income-input" min="0" step="50" value="${state.income}" style="width:170px"> <span class="muted">dollars / month</span></p>
      <div class="btn-row">
        <button class="secondary" data-scenario="save5">Raise savings 5%</button>
        <button class="secondary" data-scenario="dining">Cut dining out in half</button>
        <button class="secondary" data-scenario="reset">Reset to example</button>
      </div>
      <div class="scenario"><p><strong>What-if:</strong> “Raise savings 5%” moves 5% of income into savings. “Cut dining out in half” halves dining and moves the freed money to savings. Try one, then drag a slider — every change is yours to keep or undo with Reset.</p></div>
      <h2 style="margin-top:18px">Your lines</h2>
      ${rows}
    </section>
    <section>
      <div class="card chart-box" style="margin-bottom:16px">
        <h2>Your month, live</h2>
        <div id="planner-summary"></div>
        <div id="planner-donut"></div>
      </div>
      <div class="card">
        <h2>50 / 30 / 20 check</h2>
        <div id="planner-gauge"></div>
        <p class="muted" id="planner-gauge-note" style="margin-top:10px"></p>
      </div>
    </section>
  </div>`;
}

export function renderTemplates() {
  const cards = TEMPLATES.map((t) => {
    const total = t.lines.reduce((s, [, v]) => s + v, 0);
    const save = t.lines.find(([n]) => n === "Savings")[1];
    const rows = t.lines.map(([n, v]) => `<div class="rule"><span>${n}</span><span class="amt">${money(v)}</span></div>`).join("");
    return `<section class="card">
      <div class="template-head"><h2>${t.name}</h2><span class="pill">${t.tag}</span></div>
      <p class="muted">${t.who}</p>
      <p><span class="big-num">${money(t.income)}</span> <span class="muted">income / month · saves ${money(save)} (${pct(save, t.income)}%) · ${money(t.income - total)} unassigned</span></p>
      ${rows}
      <p class="muted" style="margin-top:10px">${t.note}</p>
      <p><a href="#/planner" data-load-template="${t.id}">Load this template in the planner →</a></p>
    </section>`;
  }).join("");
  return `
  <div class="page-head">
    <div class="eyebrow">Templates · copy &amp; adjust</div>
    <h1>Three budgets that already work</h1>
    <p class="lede">Every template balances: income minus lines leaves a small buffer, never a hole. Pick the household closest to yours, load it in the planner, and change the lines that don't fit.</p>
  </div>
  <div class="grid" style="grid-template-columns:1fr;gap:16px">${cards}</div>
  <section class="callout"><strong>How to use a template:</strong> copy the numbers into the planner, replace the lines that don't match your life (no car? delete transport, add a transit pass), and keep the buffer — a plan with no slack breaks on the first surprise bill.</section>`;
}

export function renderTips() {
  const cards = TIPS.map((t) => `<article class="card tip-card">
    <h3>${t.title}</h3>
    <p class="saving">${t.save}</p>
    <p>${t.body}</p>
  </article>`).join("");
  return `
  <div class="page-head">
    <div class="eyebrow">Saving tips · specific numbers</div>
    <h1>Six moves that actually save money</h1>
    <p class="lede">No “stop buying coffee” sermons. Each tip names the line it changes, the dollar amount it saves in our family example, and why it sticks.</p>
  </div>
  <div class="grid grid-2">${cards}</div>
  <section class="card" style="margin-top:16px">
    <h2>What the six moves add up to</h2>
    <p>Applied together to the Alvarez plan — groceries −$100, dining −$90, subscriptions −$35, savings automated — the household frees about <strong>$225 a month</strong> without cutting anything it loves, lifting the savings rate from 13% to about 17%. The full $225 goes to the emergency fund first; once that holds three months of spending (${money(13200)}), it splits between extra debt payoff and the holiday fund.</p>
    <p class="muted">Your numbers will differ — that is the point. Run them through the <a href="#/planner">planner</a> and see your own total.</p>
  </section>`;
}

export function renderAbout() {
  return `
  <div class="page-head">
    <div class="eyebrow">About &amp; method</div>
    <h1>How HomeLedger is built — and what it can't do</h1>
    <p class="lede">A small, honest planner. This page says where every number comes from, how the maths works, and where the site stops.</p>
  </div>
  <div class="grid grid-2">
    <section class="card">
      <h2>Where the example numbers come from</h2>
      <p>The Alvarez family is an illustration, not a real household. Its $5,400 after-tax income and $1,500 rent sit near the middle of US Bureau of Labor Statistics Consumer Expenditure Survey averages for a family of four in 2023–2024 (average annual spending near $77,000, housing the largest share at roughly a third). Grocery, transport and utility splits follow the same survey's shares, rounded to tidy planning numbers.</p>
      <p>Templates are built the same way: each line is a share of that household's income, checked so income minus lines leaves a positive buffer. No figure is copied from another budget site.</p>
      <h2>How the maths works</h2>
      <ul class="checks">
        <li><strong>Spending</strong> = every line except Savings. <strong>Saved</strong> = the Savings line. <strong>Unassigned</strong> = income − all lines.</li>
        <li><strong>Savings rate</strong> = Savings ÷ income. Counting debt payoff too, the rate is (Savings + Debt payoff) ÷ income.</li>
        <li><strong>50 / 30 / 20</strong> groups lines: needs are housing, groceries, utilities, transport, health and kids; wants are dining out, fun, clothing, giving and upkeep; savings are savings plus debt payoff.</li>
        <li>The planner recomputes every total, chart and verdict from the numbers on screen — change one slider and the rest follows.</li>
      </ul>
    </section>
    <section class="card">
      <h2>What this site is — and isn't</h2>
      <ul class="checks">
        <li><strong>It is</strong> a planning aid: a clear picture of one month, templates to start from, and what-if experiments.</li>
        <li><strong>It isn't</strong> financial advice, a bank, or a tracker: it holds no account, reads no bank feed, and stores nothing. Close the tab and your edits are gone — by design.</li>
        <li><strong>It isn't</strong> a tax or benefits calculator: income is entered after tax, and the site never estimates tax, credits or pensions.</li>
      </ul>
      <h2>Privacy &amp; offline use</h2>
      <p>HomeLedger is static files only — HTML, CSS and JavaScript under <code>app/</code>, no framework, no fonts or images from the network, no analytics. It works with the network cable unplugged. Your planner entries never leave your browser.</p>
      <h2>Built with</h2>
      <p>Hand-written HTML, CSS and SVG charts (see <code>app/chart.js</code>), with data in <code>app/data.js</code> and one view per route in <code>app/views.js</code>. First load is six small files — the whole site is under 60&nbsp;KB.</p>
    </section>
  </div>`;
}
