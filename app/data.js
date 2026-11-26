// HomeLedger example data — one illustrative household, November 2026.
// Figures are rounded, realistic planning examples (see About & method for
// sources and limits). All amounts are US dollars per month unless stated.

export const HOUSEHOLD = {
  name: "The Alvarez family",
  members: "Two adults, two children (ages 7 and 10)",
  place: "A mid-size US city, rented 3-bedroom home",
  income: 5400,
  incomeNote: "$3,400 salary (parent 1) + $2,000 salary (parent 2), after tax",
  month: "November 2026",
};

// Monthly plan. `kind` groups a line as spending or as saving.
export const PLAN_LINES = [
  { id: "housing",    label: "Housing",        note: "Rent + renter's insurance",        amount: 1500, color: "#0b4f49", kind: "spend" },
  { id: "groceries",  label: "Groceries",      note: "Supermarket, weekly shop",          amount: 640,  color: "#0f766e", kind: "spend" },
  { id: "utilities",  label: "Utilities",      note: "Electric, water, internet, phones", amount: 265,  color: "#2a9d8f", kind: "spend" },
  { id: "transport",  label: "Transport",      note: "Fuel, bus passes, one car payment",  amount: 385,  color: "#d97706", kind: "spend" },
  { id: "dining",     label: "Dining out",     note: "Takeaway + one family meal out",    amount: 215,  color: "#e9a23b", kind: "spend" },
  { id: "fun",        label: "Fun & streaming",note: "Streaming, games, outings",         amount: 175,  color: "#94a3b8", kind: "spend" },
  { id: "health",     label: "Health",         note: "Premiums share + pharmacy",         amount: 205,  color: "#7c3aed", kind: "spend" },
  { id: "kids",       label: "Kids & school",  note: "After-school club, supplies",        amount: 315,  color: "#db2777", kind: "spend" },
  { id: "clothing",   label: "Clothing",       note: "Seasonal clothes for four",         amount: 110,  color: "#65a30d", kind: "spend" },
  { id: "debt",       label: "Debt payoff",    note: "Extra card payment, above minimum",  amount: 300,  color: "#b91c1c", kind: "spend" },
  { id: "upkeep",     label: "Home upkeep",    note: "Small repairs + cleaning",          amount: 190,  color: "#a16207", kind: "spend" },
  { id: "giving",     label: "Giving",         note: "Donations + gifts",                 amount: 100,  color: "#0369a1", kind: "spend" },
  { id: "savings",    label: "Savings",        note: "Emergency fund + holiday fund",     amount: 700,  color: "#15803d", kind: "save" },
];

export const PLAN_TOTAL = PLAN_LINES.reduce((s, l) => s + l.amount, 0); // 5,100
export const PLAN_LEFTOVER = HOUSEHOLD.income - PLAN_TOTAL;             // 300

// Six months of actuals for the same household.
export const TREND = [
  { month: "Jun", income: 5400, spend: 4380, save: 720 },
  { month: "Jul", income: 5400, spend: 4620, save: 480 },
  { month: "Aug", income: 5550, spend: 4710, save: 540 },
  { month: "Sep", income: 5400, spend: 4290, save: 810 },
  { month: "Oct", income: 5400, spend: 4450, save: 650 },
  { month: "Nov", income: 5400, spend: 4400, save: 700 },
];

export const TEMPLATES = [
  {
    id: "family4", name: "Family of four", tag: "Most common",
    who: "Two adults + two children, renting, two incomes",
    income: 5400,
    lines: [
      ["Housing", 1500], ["Groceries", 640], ["Utilities", 265],
      ["Transport", 385], ["Dining out", 215], ["Fun & streaming", 175],
      ["Health", 205], ["Kids & school", 315], ["Clothing", 110],
      ["Debt payoff", 300], ["Home upkeep", 190], ["Giving", 100],
      ["Savings", 700],
    ],
    note: "Savings rate 13%. The $300 unassigned buffer covers the months when groceries or the car run over — it is a plan line, not a failure.",
  },
  {
    id: "couple", name: "Young couple, no kids", tag: "First home savers",
    who: "Two adults sharing a 1-bedroom flat, one car, saving for a deposit",
    income: 4100,
    lines: [
      ["Housing", 1150], ["Groceries", 420], ["Utilities", 210],
      ["Transport", 300], ["Dining out", 260], ["Fun & streaming", 190],
      ["Health", 160], ["Clothing", 80], ["Debt payoff", 180],
      ["Home upkeep", 90], ["Giving", 60], ["Savings", 800],
    ],
    note: "Savings rate 19.5% — the deposit fund gets $800 a month. Dining out is the pressure valve: it is the first line this couple trims when a bill surprises them.",
  },
  {
    id: "single", name: "Single, living alone", tag: "Solo starter",
    who: "One adult in a studio flat, no car, public transport + bike",
    income: 2900,
    lines: [
      ["Housing", 950], ["Groceries", 280], ["Utilities", 150],
      ["Transport", 120], ["Dining out", 160], ["Fun & streaming", 130],
      ["Health", 140], ["Clothing", 60], ["Debt payoff", 150],
      ["Home upkeep", 60], ["Giving", 40], ["Savings", 560],
    ],
    note: "Savings rate 19.3%. Housing is 33% of income — just inside the common 30–35% rule of thumb for a single renter. The $100 buffer stays unassigned.",
  },
];

export const TIPS = [
  { title: "Shop groceries with a list, once a week", save: "Save ~$80–$120 a month",
    body: "One planned weekly shop beats five top-up trips. In our family example, groceries are $640; households that plan meals and shop once typically cut 12–18% — about $80–$115 here — mostly by wasting less food, not by eating worse." },
  { title: "Give every dollar a job before the month starts", save: "Stops the $300 drift",
    body: "The Alvarez plan leaves $300 unassigned on purpose. Without a plan that same $300 usually vanishes into small card taps. Decide in advance: $200 to the emergency fund, $100 to fun — and the drift stops." },
  { title: "Cap dining out, don't ban it", save: "Save ~$90 a month",
    body: "Cutting dining out from $215 to $125 (one takeaway a week instead of two, plus a home pizza night) saves $90 a month — $1,080 a year — and nobody feels punished. A ban lasts two weeks; a cap lasts a year." },
  { title: "Pay yourself first on payday", save: "Savings rate 13% → 20%",
    body: "Move the $700 savings out the morning pay lands, before spending starts. In six months this household's savings rate averaged 12%; automating the transfer is the single change that moved it most, because willpower is never tested." },
  { title: "Audit the subscriptions once a quarter", save: "Save ~$35 a month",
    body: "Two streaming services, a gym nobody visits, a cloud plan, a magazine: the average household in our templates pays $60–$90 a month in subscriptions. Fifteen minutes with the bank statement usually finds $25–$45 to cancel." },
  { title: "Keep a $1,000 starter emergency fund first", save: "Avoids new card debt",
    body: "Before extra debt payoff, hold $1,000 in a separate savings account. The next car repair or dentist bill then comes from the fund, not from a card at 20%+ interest — which is how a $400 repair becomes $600 of debt." },
];
