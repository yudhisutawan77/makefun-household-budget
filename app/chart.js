// HomeLedger charts — hand-drawn inline SVG, no library, no network.
// Every function returns an SVG string; callers drop it into the page.

export function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function pct(part, whole) {
  return whole > 0 ? Math.round((part / whole) * 100) : 0;
}

// Donut of spending lines (savings excluded), with a centre total.
export function donutChart(lines, total) {
  const size = 260, cx = 130, cy = 130, r = 96, hole = 58;
  const spend = lines.filter((l) => l.kind === "spend");
  const sum = spend.reduce((s, l) => s + l.amount, 0);
  let angle = -Math.PI / 2;
  const arcs = spend.map((l) => {
    const frac = sum > 0 ? l.amount / sum : 0;
    const sweep = frac * Math.PI * 2;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(angle + sweep), y2 = cy + r * Math.sin(angle + sweep);
    const large = sweep > Math.PI ? 1 : 0;
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${cx} ${cy} Z`;
    angle += sweep;
    return `<path d="${d}" fill="${l.color}" stroke="#fffdf7" stroke-width="2"><title>${l.label}: ${money(l.amount)}</title></path>`;
  }).join("");
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart of monthly spending by category">
    ${arcs}
    <circle cx="${cx}" cy="${cy}" r="${hole}" fill="#fffdf7"></circle>
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="24" font-weight="700" fill="#16302b" font-family="Segoe UI, system-ui, sans-serif">${money(sum)}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#3d5a53" font-family="Segoe UI, system-ui, sans-serif">spending / month</text>
  </svg>`;
}

// Horizontal bars: one row per line, value at the end.
export function barChart(lines, maxValue) {
  const rows = lines.map((l) => {
    const w = maxValue > 0 ? (l.amount / maxValue) * 100 : 0;
    return `<div class="rule"><span><span class="dot" style="background:${l.color}"></span>${l.label}</span><span class="amt">${money(l.amount)}</span></div>
    <div class="bar-track" role="img" aria-label="${l.label} ${money(l.amount)}"><div class="bar-fill" style="width:${w.toFixed(1)}%;background:${l.color}"></div></div>`;
  }).join("");
  return rows;
}

// Grouped monthly bars: spending (teal) vs saving (green) over 6 months.
export function trendChart(months) {
  const W = 640, H = 260, padL = 44, padB = 28, padT = 14;
  const maxV = Math.max(...months.map((m) => Math.max(m.income, m.spend))) * 1.05;
  const plotW = W - padL - 12, plotH = H - padT - padB;
  const y = (v) => padT + plotH - (v / maxV) * plotH;
  const slot = plotW / months.length;
  const bw = Math.min(34, slot / 3.4);
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padT + plotH - f * plotH;
    return `<line x1="${padL}" y1="${gy}" x2="${W - 12}" y2="${gy}" stroke="#e5ddc6" stroke-width="1"></line>
    <text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#3d5a53" font-family="Segoe UI, system-ui, sans-serif">$${Math.round((maxV * f) / 1000)}k</text>`;
  }).join("");
  const bars = months.map((m, i) => {
    const x = padL + i * slot + (slot - bw * 2 - 8) / 2;
    return `<rect x="${x.toFixed(1)}" y="${y(m.spend).toFixed(1)}" width="${bw}" height="${(padT + plotH - y(m.spend)).toFixed(1)}" rx="3" fill="#0f766e"><title>${m.month}: spending ${money(m.spend)}</title></rect>
    <rect x="${(x + bw + 8).toFixed(1)}" y="${y(m.save).toFixed(1)}" width="${bw}" height="${(padT + plotH - y(m.save)).toFixed(1)}" rx="3" fill="#15803d"><title>${m.month}: saved ${money(m.save)}</title></rect>
    <text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#3d5a53" font-family="Segoe UI, system-ui, sans-serif">${m.month}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly spending and saving over six months">
    ${grid}${bars}
    <line x1="${padL}" y1="${padT + plotH}" x2="${W - 12}" y2="${padT + plotH}" stroke="#16302b" stroke-width="1.5"></line>
  </svg>
  <p class="muted" style="margin:8px 0 0"><span class="dot" style="background:#0f766e"></span>Spending &nbsp; <span class="dot" style="background:#15803d"></span>Saved</p>`;
}

// Simple 50/30/20 gauge: needs / wants / savings shares of income.
export function ruleGauge(needs, wants, save) {
  const total = needs + wants + save;
  const segs = [
    ["Needs", needs, "#0b4f49"],
    ["Wants", wants, "#d97706"],
    ["Savings", save, "#15803d"],
  ];
  const cells = segs.map(([label, v, color]) => {
    const w = total > 0 ? (v / total) * 100 : 0;
    return `<div style="flex:${v} 1 0%;background:${color};color:#fff;padding:10px 8px;font-family:'Segoe UI',system-ui,sans-serif;font-size:.85rem;font-weight:700;text-align:center;min-width:0;overflow:hidden;white-space:nowrap">${label} ${pct(v, total)}%</div>`;
  }).join("");
  return `<div style="display:flex;border-radius:10px;overflow:hidden" role="img" aria-label="Needs ${pct(needs, total)} percent, wants ${pct(wants, total)} percent, savings ${pct(save, total)} percent">${cells}</div>`;
}
