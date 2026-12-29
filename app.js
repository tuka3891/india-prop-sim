// मराठी आणि English दोन्ही भाषांसाठी शब्दकोश (Translation dictionary)
const TRANSLATIONS = {
  mr: {
    page_title: "IndiaProp Sim | भारतीय मार्केट प्रॉप प्लॅटफॉर्म (डेमो)",
    badge_demo: "फक्त डेमो / सिम्युलेटर",
    nav_plans: "चॅलेंज प्लॅन्स",
    nav_segments: "मार्केट सेगमेंट्स",
    nav_dashboard: "डॅशबोर्ड",
    eyebrow: "NSE F&O आणि Nifty 50 इक्विटीसाठी कस्टम प्रोटोटाइप",
    hero_title_1: "तुमची ट्रेडिंग शिस्त सिद्ध करा, ",
    hero_title_highlight: "सिम्युलेटेड ₹ कॅपिटलसह",
    hero_sub:
      "हा टप्पा १ चा वर्किंग UI प्रोटोटाइप आहे. यात 1-Step आणि 2-Step चॅलेंज नियम, ₹ मधील अकाउंट साईज आणि ॲड-ऑन्सनुसार लाइव्ह फी कॅल्क्युलेट होते.",
    seg1_title: "Nifty 50 & Bank Nifty Options",
    seg1_desc: "CE / PE स्ट्राइक सिलेक्शन, सॅम्पल Option Chain आणि लॉट साईजवर आधारित मार्जिन नियम.",
    seg2_title: "Index Futures",
    seg2_desc: "SPAN + Exposure अंदाज मार्जिन, रिअल-टाइम MTM ट्रॅकिंग आणि एक्सपायरी स्क्वेअर-ऑफ नियम.",
    seg3_title: "Nifty 50 शेअर्स",
    seg3_desc: "प्रमुख ५० कंपन्यांचे कॅश (CNC) आणि इंट्राडे (MIS) ट्रेडिंग सिम्युलेशन.",
    planner_title: "तुमचा चॅलेंज प्लॅन निवडा",
    step1_label: "१. इव्हॅल्युएशन मॉडेल",
    model_2step_btn: "2-Step चॅलेंज",
    model_1step_btn: "1-Step चॅलेंज",
    model_2step_name: "2-Step चॅलेंज",
    model_1step_name: "1-Step चॅलेंज",
    step2_label: "२. अकाउंट साईज (₹ मध्ये)",
    step3_label: "३. ऐच्छिक ॲड-ऑन्स (Add-ons)",
    addon_split_title: "90% प्रॉफिट स्प्लिट अपग्रेड",
    addon_split_desc: "मूळ 80% ऐवजी 90% रिवॉर्ड शेअर (मूळ फीवर +15%)",
    addon_days_title: "किमान ट्रेडिंग दिवस काढा (0 दिवस)",
    addon_days_desc: "टार्गेट पूर्ण होताच लगेच पुढील टप्प्यासाठी पात्र (मूळ फीवर +10%)",
    summary_sub: "सिम्युलेटेड ट्रेडिंग अकाउंट",
    rule_target: "प्रॉफिट टार्गेट",
    rule_daily_dd: "डेली ड्रॉडाऊन लिमिट",
    rule_max_dd: "मॅक्स ड्रॉडाऊन लिमिट",
    rule_min_days: "किमान ट्रेडिंग दिवस",
    rule_split: "प्रॉफिट स्प्लिट",
    fee_label: "अंदाजे डेमो रजिस्ट्रेशन फी",
    cta_btn: "प्लॅन सेव्ह करा आणि डॅशबोर्ड उघडा",
    footer_note: "डेमो प्रोटोटाइप: सर्व किमती, नियम आणि आकडे फक्त सॉफ्टवेअर डिझाइन चाचणीसाठी काल्पनिक आहेत.",
    unit_lakh: "लाख",
    breakdown_base: "मूळ प्लॅन",
    breakdown_split: "+15% स्प्लिट",
    breakdown_days: "+10% 0 दिवस",
    min_days_zero: "नाही (0 दिवस)",
    days_word: "दिवस",
    saved_msg: (model, capital) =>
      `${model} (${capital}) सेव्ह झाला! डॅशबोर्ड उघडत आहे...`
  },
  en: {
    page_title: "IndiaProp Sim | Indian Market Prop Platform (Demo)",
    badge_demo: "Demo / Simulator Only",
    nav_plans: "Challenge Plans",
    nav_segments: "Market Segments",
    nav_dashboard: "Dashboard",
    eyebrow: "Custom Prototype for NSE F&O & Nifty 50 Equities",
    hero_title_1: "Prove your trading discipline with ",
    hero_title_highlight: "simulated ₹ capital",
    hero_sub:
      "This is the Step 1 working UI prototype. It calculates live fees and rules based on 1-Step or 2-Step models, ₹ account sizes, and optional add-ons.",
    seg1_title: "Nifty 50 & Bank Nifty Options",
    seg1_desc: "CE / PE strike selection, sample Option Chain, and lot-size based margin rules.",
    seg2_title: "Index Futures",
    seg2_desc: "Estimated SPAN + Exposure margin, real-time MTM tracking, and expiry square-off rules.",
    seg3_title: "Nifty 50 Stocks",
    seg3_desc: "Cash (CNC) and Intraday (MIS) trading simulation for top 50 Nifty companies.",
    planner_title: "Choose Your Challenge Plan",
    step1_label: "1. Evaluation Model",
    model_2step_btn: "2-Step Challenge",
    model_1step_btn: "1-Step Challenge",
    model_2step_name: "2-Step Challenge",
    model_1step_name: "1-Step Challenge",
    step2_label: "2. Account Size (in ₹)",
    step3_label: "3. Optional Add-ons",
    addon_split_title: "90% Profit Split Upgrade",
    addon_split_desc: "Upgrade reward share from 80% to 90% (+15% on base fee)",
    addon_days_title: "Remove Minimum Trading Days (0 Days)",
    addon_days_desc: "Qualify for the next phase immediately on hitting target (+10% on base fee)",
    summary_sub: "Simulated Trading Account",
    rule_target: "Profit Target",
    rule_daily_dd: "Daily Drawdown Limit",
    rule_max_dd: "Max Drawdown Limit",
    rule_min_days: "Minimum Trading Days",
    rule_split: "Profit Split",
    fee_label: "Estimated Demo Registration Fee",
    cta_btn: "Save Plan & Open Dashboard",
    footer_note: "Demo prototype: All fees, rules, and figures are sample placeholders for software design testing.",
    unit_lakh: "Lakh",
    breakdown_base: "Base plan",
    breakdown_split: "+15% split",
    breakdown_days: "+10% 0 days",
    min_days_zero: "None (0 days)",
    days_word: "days",
    saved_msg: (model, capital) =>
      `${model} (${capital}) saved! Opening dashboard...`
  }
};

// डेमो प्लॅन कॉन्फिगरेशन (काल्पनिक/अंदाजे आकडे)
const CHALLENGE_MODELS = {
  "2step": {
    nameKey: "model_2step_name",
    phase1Pct: 8,
    phase2Pct: 5,
    dailyDrawdownPct: 4,
    maxDrawdownPct: 8,
    minDays: 5,
    baseSplit: 80,
    fees: {
      100000: 999,
      250000: 2199,
      500000: 3999,
      1000000: 6999,
      2500000: 14999
    }
  },
  "1step": {
    nameKey: "model_1step_name",
    phase1Pct: 10,
    phase2Pct: 0,
    dailyDrawdownPct: 3,
    maxDrawdownPct: 6,
    minDays: 3,
    baseSplit: 80,
    fees: {
      100000: 1499,
      250000: 2999,
      500000: 4999,
      1000000: 8999,
      2500000: 18999
    }
  }
};

const ACCOUNT_SIZES = [
  { value: 100000, lakhs: "1" },
  { value: 250000, lakhs: "2.5" },
  { value: 500000, lakhs: "5" },
  { value: 1000000, lakhs: "10" },
  { value: 2500000, lakhs: "25" }
];

const savedLang = localStorage.getItem("indiaPropLang");
const state = {
  lang: savedLang === "en" ? "en" : "mr",
  model: "2step",
  capital: 500000,
  splitUpgrade: false,
  noMinDays: false,
  lastSavedPlan: null
};

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

function getDict() {
  return TRANSLATIONS[state.lang];
}

function renderSizeButtons() {
  const t = getDict();
  const container = document.getElementById("size-buttons");
  container.innerHTML = "";

  ACCOUNT_SIZES.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "size-btn" + (state.capital === item.value ? " active" : "");
    btn.textContent = `₹${item.lakhs} ${t.unit_lakh}`;
    btn.addEventListener("click", () => {
      state.capital = item.value;
      state.lastSavedPlan = null;
      renderSizeButtons();
      updateSummary();
    });
    container.appendChild(btn);
  });
}

function calculatePlan() {
  const t = getDict();
  const cfg = CHALLENGE_MODELS[state.model];
  const baseFee = cfg.fees[state.capital];

  let addOnPct = 0;
  const breakdownParts = [t.breakdown_base];
  if (state.splitUpgrade) {
    addOnPct += 15;
    breakdownParts.push(t.breakdown_split);
  }
  if (state.noMinDays) {
    addOnPct += 10;
    breakdownParts.push(t.breakdown_days);
  }

  const addOnFee = Math.round((baseFee * addOnPct) / 100);
  const totalFee = baseFee + addOnFee;

  return {
    modelKey: state.model,
    modelNameKey: cfg.nameKey,
    modelName: t[cfg.nameKey],
    capital: state.capital,
    phase1TargetAmt: Math.round((state.capital * cfg.phase1Pct) / 100),
    phase1Pct: cfg.phase1Pct,
    phase2TargetAmt: Math.round((state.capital * cfg.phase2Pct) / 100),
    phase2Pct: cfg.phase2Pct,
    dailyDdAmt: Math.round((state.capital * cfg.dailyDrawdownPct) / 100),
    dailyDdPct: cfg.dailyDrawdownPct,
    maxDdAmt: Math.round((state.capital * cfg.maxDrawdownPct) / 100),
    maxDdPct: cfg.maxDrawdownPct,
    minDays: state.noMinDays ? 0 : cfg.minDays,
    profitSplit: state.splitUpgrade ? 90 : cfg.baseSplit,
    totalFee,
    breakdownText: breakdownParts.join(" "),
    language: state.lang
  };
}

function updateSummary() {
  const t = getDict();
  const plan = calculatePlan();

  document.getElementById("summary-model").textContent = plan.modelName;
  document.getElementById("summary-capital").textContent = formatINR(plan.capital);

  if (plan.phase2Pct > 0) {
    document.getElementById("summary-target").textContent =
      `${plan.phase1Pct}% (${formatINR(plan.phase1TargetAmt)}) / ${plan.phase2Pct}% (${formatINR(plan.phase2TargetAmt)})`;
  } else {
    document.getElementById("summary-target").textContent =
      `${plan.phase1Pct}% (${formatINR(plan.phase1TargetAmt)})`;
  }

  document.getElementById("summary-daily-dd").textContent =
    `${plan.dailyDdPct}% (${formatINR(plan.dailyDdAmt)})`;
  document.getElementById("summary-max-dd").textContent =
    `${plan.maxDdPct}% (${formatINR(plan.maxDdAmt)})`;
  document.getElementById("summary-min-days").textContent =
    plan.minDays === 0 ? t.min_days_zero : `${plan.minDays} ${t.days_word}`;
  document.getElementById("summary-split").textContent = `${plan.profitSplit}%`;
  document.getElementById("summary-fee").textContent = formatINR(plan.totalFee);
  document.getElementById("summary-fee-breakdown").textContent = plan.breakdownText;

  const statusEl = document.getElementById("demo-status");
  if (state.lastSavedPlan) {
    statusEl.textContent = t.saved_msg(
      t[state.lastSavedPlan.modelNameKey],
      formatINR(state.lastSavedPlan.capital)
    );
  } else {
    statusEl.textContent = "";
  }
}

function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "mr";
  localStorage.setItem("indiaPropLang", state.lang);

  const t = getDict();
  document.documentElement.lang = state.lang;
  document.title = t.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === state.lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  renderSizeButtons();
  updateSummary();
}

function initEvents() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  const btn2Step = document.getElementById("model-2step");
  const btn1Step = document.getElementById("model-1step");

  [btn2Step, btn1Step].forEach((btn) => {
    btn.addEventListener("click", () => {
      state.model = btn.dataset.model;
      state.lastSavedPlan = null;

      btn2Step.classList.toggle("active", state.model === "2step");
      btn2Step.setAttribute("aria-pressed", String(state.model === "2step"));
      btn1Step.classList.toggle("active", state.model === "1step");
      btn1Step.setAttribute("aria-pressed", String(state.model === "1step"));

      updateSummary();
    });
  });

  document.getElementById("addon-split").addEventListener("change", (e) => {
    state.splitUpgrade = e.target.checked;
    state.lastSavedPlan = null;
    updateSummary();
  });

  document.getElementById("addon-days").addEventListener("change", (e) => {
    state.noMinDays = e.target.checked;
    state.lastSavedPlan = null;
    updateSummary();
  });

  document.getElementById("start-demo-btn").addEventListener("click", () => {
    const selectedPlan = calculatePlan();
    selectedPlan.savedAt = new Date().toISOString();
    localStorage.setItem("indiaPropSelectedPlan", JSON.stringify(selectedPlan));
    state.lastSavedPlan = selectedPlan;
    updateSummary();
    window.location.href = "dashboard.html";
  });
}

initEvents();
applyLanguage(state.lang);