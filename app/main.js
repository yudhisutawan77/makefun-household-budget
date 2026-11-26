// HomeLedger main — hash router plus the interactive planner.
// No network, no storage: planner edits live only in this page's memory.

import { HOUSEHOLD, PLAN_LINES, TEMPLATES } from "./data.js";
import { money, pct, donutChart, ruleGauge } from "./chart.js";
import { renderDashboard, renderPlanner, renderTemplates, renderTips, renderAbout } from "./views.js";

const view = document.getElementById("view");
const NAV = { "": "dashboard", planner: "planner", templates: "templates", tips: "tips", about: "about" };

function freshAmounts() {
  const amounts = {};
  for (const line of PLAN_LINES) amounts[line.id] = line.amount;
  return amounts;
}

const planner = { income: HOUSEHOLD.income, amounts: freshAmounts() };
let pendingTemplate = null;

function planTotals() {
  const lines = PLAN_LINES.map((l) => ({ ...l, amount: planner.amounts[l.id] }));
  const total = lines.reduce((s, l) => s + l.amount, 0);
  const saved = lines.find((l) => l.kind === "save").amount;
  const spent = total - saved;
  return { lines, total, saved, spent, left: planner.income - total };
}

function refreshPlanner() {
  const box = document.getElementById("planner-summary");
  if (!box) return;
  const t = planTotals();
  const rate = pct(t.saved, planner.income);
  const verdict = t.left >= 0
    ? `<p class="verdict ok">✓ Balanced — ${money(t.left)} left over. Savings rate ${rate}%.</p>`
    : `<p class="verdict over">⚠ Over budget by ${money(-t.left)} — trim a line or raise income.</p>`;
  box.innerHTML = `
    <div class="rule"><span>Income</span><span class="amt">${money(planner.income)}</span></div>
    <div class="rule"><span>Planned spending</span><span class="amt">${money(t.spent)}</span></div>
    <div class="rule"><span>Savings</span><span class="amt">${money(t.saved)}</span></div>
    <div class="rule"><span>Planned total</span><span class="amt">${money(t.total)}</span></div>
    <div class="rule"><span>Left unassigned</span><span class="amt">${money(t.left)}</span></div>
    ${verdict}`;
  const donut = document.getElementById("planner-donut");
  if (donut) donut.innerHTML = donutChart(t.lines, t.spent);
  const needsIds = ["housing", "groceries", "utilities", "transport", "health", "kids"];
  const wantsIds = ["dining", "fun", "clothing", "giving", "upkeep"];
  const needs = t.lines.filter((l) => needsIds.includes(l.id)).reduce((s, l) => s + l.amount, 0);
  const wants = t.lines.filter((l) => wantsIds.includes(l.id)).reduce((s, l) => s + l.amount, 0);
  const savePlus = t.saved + (planner.amounts.debt || 0);
  const gauge = document.getElementById("planner-gauge");
  if (gauge) gauge.innerHTML = ruleGauge(needs, wants, savePlus);
  const note = document.getElementById("planner-gauge-note");
  if (note) note.textContent = `Needs ${money(needs)} (${pct(needs, planner.income)}% of income) · wants ${money(wants)} (${pct(wants, planner.income)}%) · savings + debt payoff ${money(savePlus)} (${pct(savePlus, planner.income)}%).`;
  for (const l of PLAN_LINES) {
    const amt = document.querySelector(`[data-amt="${l.id}"]`);
    if (amt) amt.textContent = money(planner.amounts[l.id]);
  }
}

function applyScenario(kind) {
  if (kind === "reset") {
    planner.income = HOUSEHOLD.income;
    planner.amounts = freshAmounts();
  } else if (kind === "save5") {
    const bump = Math.round(planner.income * 0.05);
    planner.amounts.savings += bump;
  } else if (kind === "dining") {
    const freed = Math.floor(planner.amounts.dining / 2);
    planner.amounts.dining -= freed;
    planner.amounts.savings += freed;
  }
  route();
}

function loadTemplate(id) {
  const t = TEMPLATES.find((x) => x.id === id);
  if (!t) return;
  planner.income = t.income;
  planner.amounts = freshAmounts();
  for (const [name, value] of t.lines) {
    const line = PLAN_LINES.find((l) => l.label === name);
    if (line) planner.amounts[line.id] = value;
  }
  location.hash = "#/planner";
}

function bindPlanner() {
  const income = document.getElementById("income-input");
  if (income) income.addEventListener("input", () => {
    planner.income = Math.max(0, Number(income.value) || 0);
    refreshPlanner();
  });
  for (const slider of document.querySelectorAll("[data-cat]")) {
    slider.addEventListener("input", () => {
      planner.amounts[slider.dataset.cat] = Number(slider.value);
      const num = document.querySelector(`[data-num="${slider.dataset.cat}"]`);
      if (num) num.value = slider.value;
      refreshPlanner();
    });
  }
  for (const num of document.querySelectorAll("[data-num]")) {
    num.addEventListener("input", () => {
      const v = Math.max(0, Number(num.value) || 0);
      planner.amounts[num.dataset.num] = v;
      const slider = document.querySelector(`[data-cat="${num.dataset.num}"]`);
      if (slider) slider.value = Math.min(2000, v);
      refreshPlanner();
    });
  }
  for (const btn of document.querySelectorAll("[data-scenario]")) {
    btn.addEventListener("click", () => applyScenario(btn.dataset.scenario));
  }
  refreshPlanner();
}

function bindTemplates() {
  for (const link of document.querySelectorAll("[data-load-template]")) {
    link.addEventListener("click", (ev) => {
      ev.preventDefault();
      loadTemplate(link.dataset.loadTemplate);
    });
  }
}

function route() {
  const hash = (location.hash || "#/").replace(/^#\/?/, "");
  const page = hash.split("/")[0];
  const name = NAV[page] || "dashboard";
  for (const link of document.querySelectorAll("[data-nav]")) {
    link.classList.toggle("active", link.dataset.nav === name);
  }
  if (name === "planner") {
    view.innerHTML = renderPlanner(planner);
    bindPlanner();
  } else if (name === "templates") {
    view.innerHTML = renderTemplates();
    bindTemplates();
  } else if (name === "tips") {
    view.innerHTML = renderTips();
  } else if (name === "about") {
    view.innerHTML = renderAbout();
  } else {
    view.innerHTML = renderDashboard();
  }
  window.scrollTo(0, 0);
  document.title = name === "dashboard"
    ? "HomeLedger — Household Budget Planner"
    : `HomeLedger — ${name[0].toUpperCase() + name.slice(1)}`;
}

window.addEventListener("hashchange", route);
route();
