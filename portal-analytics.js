// portal-analytics.js - Full Prop Dashboard, Rules, Equity Curve & Drawdown Meters on Website
(function () {
  function inr(num) {
    const n = Number(num || 0);
    const sign = n < 0 ? "-" : "";
    return sign + "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");
  }

  function inrExact(num) {
    const n = Number(num || 0);
    const sign = n < 0 ? "-" : "";
    return sign + "₹" + Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function parseState(raw) {
    if (!raw) return {};
    if (typeof raw === "string") {
      try { return JSON.parse(raw); } catch { return {}; }
    }
    return raw;
  }

  function injectStyles() {
    if (document.getElementById("portal-analytics-css")) return;
    const style = document.createElement("style");
    style.id = "portal-analytics-css";
    style.textContent = `
      .pa-open-btn {
        width: 100%;
        margin-top: 12px;
        padding: 10px 12px;
        border-radius: 9px;
        border: 1px solid #38bdf8;
        background: rgba(56, 189, 248, 0.12);
        color: #7dd3fc;
        font-weight: 700;
        font-size: 0.86rem;
        cursor: pointer;
      }
      .pa-open-btn:hover { background: rgba(56, 189, 248, 0.22); }
      #pa-modal {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(2, 6, 23, 0.88);
        backdrop-filter: blur(6px);
        overflow-y: auto;
        padding: 16px 12px 40px;
        display: none;
      }
      #pa-modal.open { display: block; }
      .pa-wrap {
        max-width: 960px;
        margin: 0 auto;
        background: #0b1220;
        border: 1px solid #1e293b;
        border-radius: 16px;
        padding: 18px;
        color: #e2e8f0;
      }
      .pa-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        padding-bottom: 14px;
        border-bottom: 1px solid #1e293b;
        margin-bottom: 16px;
      }
      .pa-close {
        background: #1e293b;
        color: #f8fafc;
        border: 1px solid #334155;
        border-radius: 8px;
        padding: 7px 14px;
        font-weight: 700;
        cursor: pointer;
      }
      .pa-grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; margin-bottom: 16px; }
      .pa-grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; margin-bottom: 16px; }
      .pa-card {
        background: #0f172a;
        border: 1px solid #1e293b;
        border-radius: 12px;
        padding: 13px;
      }
      .pa-card.active-stage {
        border-color: #38bdf8;
        background: rgba(56, 189, 248, 0.08);
      }
      .pa-label { font-size: 0.78rem; color: #94a3b8; margin-bottom: 4px; }
      .pa-val { font-size: 1.25rem; font-weight: 800; color: #f8fafc; }
      .pa-val.pos { color: #4ade80; }
      .pa-val.neg { color: #f87171; }
      .pa-val.blue { color: #38bdf8; }
      .pa-pill {
        display: inline-block;
        font-size: 0.72rem;
        font-weight: 700;
        padding: 3px 9px;
        border-radius: 999px;
        background: #1e293b;
        color: #94a3b8;
      }
      .pa-pill.cur { background: rgba(56, 189, 248, 0.18); color: #38bdf8; }
      .pa-pill.ok { background: rgba(74, 222, 128, 0.16); color: #4ade80; }
      .pa-section {
        background: #0f172a;
        border: 1px solid #1e293b;
        border-radius: 14px;
        padding: 16px;
        margin-bottom: 16px;
      }
      .pa-section h3 { margin: 0 0 12px; font-size: 1.05rem; color: #f8fafc; }
      .pa-meter { margin-bottom: 14px; }
      .pa-meter-top { display: flex; justify-content: space-between; font-size: 0.86rem; margin-bottom: 6px; gap: 8px; }
      .pa-track { width: 100%; height: 9px; background: #1e293b; border-radius: 999px; overflow: hidden; }
      .pa-fill { height: 100%; border-radius: 999px; transition: width 0.3s ease; }
      .pa-fill.green { background: #22c55e; }
      .pa-fill.blue { background: #38bdf8; }
      .pa-fill.warn { background: #f59e0b; }
      .pa-fill.red { background: #ef4444; }
      .pa-foot { font-size: 0.76rem; color: #94a3b8; margin-top: 4px; display: block; }
      .pa-row { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid #1e293b; font-size: 0.88rem; }
      .pa-row:last-child { border-bottom: none; }
      .pa-days { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
      .pa-day-chip { background: #172554; border: 1px solid #1d4ed8; color: #93c5fd; border-radius: 999px; padding: 3px 10px; font-size: 0.76rem; }
      #pa-canvas { width: 100%; height: 230px; display: block; background: #090f1d; border-radius: 10px; border: 1px solid #1e293b; }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    if (document.getElementById("pa-modal")) return;
    const modal = document.createElement("div");
    modal.id = "pa-modal";
    modal.innerHTML = `<div class="pa-wrap" id="pa-modal-body"></div>`;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    document.body.appendChild(modal);
  }

  function drawEquityChart(canvas, points, startCap, targetVal, maxDdVal) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 640;
    const h = 230;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const pad = { top: 24, right: 20, bottom: 28, left: 62 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const vals = points.map((p) => Number(p.equity ?? p.v ?? p.value ?? p));
    const allNums = vals.concat([startCap, targetVal, maxDdVal]);
    const minY = Math.min(...allNums) * 0.992;
    const maxY = Math.max(...allNums) * 1.008;
    const rangeY = Math.max(maxY - minY, 1);

    const toY = (v) => pad.top + plotH - ((v - minY) / rangeY) * plotH;
    const toX = (i) => pad.left + (points.length <= 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);

    ctx.fillStyle = "#090f1d";
    ctx.fillRect(0, 0, w, h);

    // ग्रीड आणि Y लेबल्स
    ctx.strokeStyle = "#1e293b";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px sans-serif";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const val = minY + (rangeY * i) / 4;
      const y = toY(val);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillText("₹" + (val / 1000).toFixed(1) + "K", 6, y + 4);
    }

    function drawRefLine(val, color, label) {
      const y = toY(val);
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = color;
      ctx.font = "bold 11px sans-serif";
      ctx.fillText(label, w - pad.right - ctx.measureText(label).width - 4, y - 5);
    }

    drawRefLine(targetVal, "#22c55e", "Target (" + inr(targetVal) + ")");
    drawRefLine(startCap, "#94a3b8", "Start");
    drawRefLine(maxDdVal, "#ef4444", "Max DD (" + inr(maxDdVal) + ")");

    // Equity Curve रेषा
    const lastVal = vals[vals.length - 1] ?? startCap;
    const lineColor = lastVal >= startCap ? "#22c55e" : "#f87171";
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    vals.forEach((v, i) => {
      const x = toX(i);
      const y = toY(v);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // शेवटचा बिंदू
    const lx = toX(vals.length - 1);
    const ly = toY(lastVal);
    ctx.fillStyle = lineColor;
    ctx.beginPath();
    ctx.arc(lx, ly, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  async function openAnalytics(loginId) {
    ensureModal();
    const modal = document.getElementById("pa-modal");
    const body = document.getElementById("pa-modal-body");
    modal.classList.add("open");
    body.innerHTML = `<p style="text-align:center;padding:30px;color:#94a3b8;">${loginId} चा लाईव्ह डेटा लोड होत आहे...</p>`;

    const { data: acc, error } = await window.sb
      .from("trading_accounts")
      .select("*")
      .eq("login_id", loginId)
      .single();

    if (error || !acc) {
      body.innerHTML = `<p style="color:#f87171;">डेटा लोड झाला नाही: ${error ? error.message : "अकाउंट सापडले नाही"}</p>
        <button class="pa-close" onclick="document.getElementById('pa-modal').classList.remove('open')">बंद करा</button>`;
      return;
    }

    const st = parseState(acc.trading_state);
    const startCap = Number(acc.starting_balance || 100000);
    const currentEq = Number(acc.current_balance ?? startCap);
    const netPnl = currentEq - startCap;

    const openPositions = Array.isArray(st.positions) ? st.positions : [];
    const closedTrades = Array.isArray(st.trades) ? st.trades : Array.isArray(st.closedTrades) ? st.closedTrades : [];
    const realizedPnl = Number(st.realizedPnl ?? st.bookedPnl ?? netPnl);
    const openMtm = Number(st.unrealizedPnl ?? (netPnl - realizedPnl));
    const totalCharges = Number(st.totalCharges ?? st.charges ?? 0);
    const usedMargin = Number(st.usedMargin ?? 0);
    const availMargin = Math.max(0, currentEq - usedMargin);

    const stage = String(st.stage || st.phase || "phase1").toLowerCase();
    const isPhase2 = stage.includes("2") || stage.includes("verify");
    const isFunded = stage.includes("fund");
    const stageName = isFunded ? "Funded Account" : isPhase2 ? "Phase 2 Verification" : "Phase 1 Evaluation";
    const targetPct = isFunded ? 0 : isPhase2 ? 0.05 : 0.08;
    const targetAmt = Math.round(startCap * targetPct);
    const targetReached = Math.max(0, netPnl);
    const targetFill = targetAmt > 0 ? Math.min(100, (targetReached / targetAmt) * 100) : 0;

    const dailyLimit = Math.round(startCap * 0.04);
    const maxDdLimit = Math.round(startCap * 0.08);
    const dayStart = Number(st.dailyStartEquity ?? st.dayStartEquity ?? startCap);
    const dailyUsed = Math.max(0, dayStart - currentEq);
    const maxDdUsed = Math.max(0, startCap - currentEq);
    const dailyPct = Math.min(100, (dailyUsed / dailyLimit) * 100);
    const maxDdPct = Math.min(100, (maxDdUsed / maxDdLimit) * 100);

    const tradingDays = Array.isArray(st.tradingDays) ? st.tradingDays : Array.isArray(st.activeDays) ? st.activeDays : [];
    const daysDone = tradingDays.length;
    const daysPct = Math.min(100, (daysDone / 4) * 100);

    const maxLots = Math.max(2, Math.round(startCap / 50000));
    const openLots = openPositions.reduce((s, p) => s + Number(p.lots || 0), 0);
    const flagged2m = Number(st.flaggedShortTrades ?? st.flagged2m ?? 0);

    const rawCurve = Array.isArray(st.equityCurve)
      ? st.equityCurve
      : Array.isArray(st.equityHistory)
        ? st.equityHistory
        : [{ equity: startCap }, { equity: currentEq }];
    const curvePts = rawCurve.length >= 2 ? rawCurve : [{ equity: startCap }, { equity: currentEq }];

    body.innerHTML = `
      <div class="pa-head">
        <div>
          <strong style="font-size:1.2rem;color:#38bdf8;">${acc.login_id}</strong>
          <span style="color:#94a3b8;margin-left:8px;">${acc.plan_name || ""}</span>
          <span class="pa-pill ok" style="margin-left:8px;">${String(acc.status || "active").toUpperCase()}</span>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="pa-close" type="button" id="pa-refresh-btn">रिफ्रेश करा</button>
          <button class="pa-close" type="button" onclick="document.getElementById('pa-modal').classList.remove('open')">✕ बंद करा</button>
        </div>
      </div>

      <!-- ४ प्रोप नियम -->
      <div class="pa-grid-4">
        <div class="pa-card">
          <div class="pa-label">40% Consistency (Best Day)</div>
          <div class="pa-val pos" style="font-size:1.05rem;">${Number(st.bestDayPct || 0).toFixed(1)}% / 40%</div>
        </div>
        <div class="pa-card">
          <div class="pa-label">2-Minute Rule</div>
          <div class="pa-val pos" style="font-size:1.05rem;">Min 2m • Flagged: ${flagged2m}</div>
        </div>
        <div class="pa-card">
          <div class="pa-label">Max F&amp;O Lots</div>
          <div class="pa-val blue" style="font-size:1.05rem;">${openLots} / ${maxLots} Lots</div>
        </div>
        <div class="pa-card">
          <div class="pa-label">Auto Square-Off</div>
          <div class="pa-val" style="font-size:1.05rem;">3:15 PM IST</div>
        </div>
      </div>

      <!-- टप्पे (Stage Stepper) -->
      <div class="pa-grid-3">
        <div class="pa-card ${!isPhase2 && !isFunded ? "active-stage" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>Phase 1 Evaluation</strong>
            <span class="pa-pill ${!isPhase2 && !isFunded ? "cur" : "ok"}">${!isPhase2 && !isFunded ? "Current" : "Passed"}</span>
          </div>
          <div class="pa-label" style="margin-top:6px;">Target: +8%</div>
        </div>
        <div class="pa-card ${isPhase2 ? "active-stage" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>Phase 2 Verification</strong>
            <span class="pa-pill ${isPhase2 ? "cur" : isFunded ? "ok" : ""}">${isPhase2 ? "Current" : isFunded ? "Passed" : "Locked"}</span>
          </div>
          <div class="pa-label" style="margin-top:6px;">Target: +5%</div>
        </div>
        <div class="pa-card ${isFunded ? "active-stage" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>Funded Account</strong>
            <span class="pa-pill ${isFunded ? "cur" : ""}">${isFunded ? "Active" : "Locked"}</span>
          </div>
          <div class="pa-label" style="margin-top:6px;">80% Profit Split</div>
        </div>
      </div>

      <!-- ६ KPI कार्ड्स -->
      <div class="pa-grid-3">
        <div class="pa-card"><div class="pa-label">Starting Capital</div><div class="pa-val">${inr(startCap)}</div></div>
        <div class="pa-card"><div class="pa-label">Current Equity (Net)</div><div class="pa-val">${inr(currentEq)}</div></div>
        <div class="pa-card"><div class="pa-label">Open MTM (Unrealized)</div><div class="pa-val ${openMtm >= 0 ? "pos" : "neg"}">${openMtm >= 0 ? "+" : ""}${inr(openMtm)}</div></div>
        <div class="pa-card"><div class="pa-label">Booked Net P&amp;L</div><div class="pa-val ${realizedPnl >= 0 ? "pos" : "neg"}">${realizedPnl >= 0 ? "+" : ""}${inr(realizedPnl)}</div></div>
        <div class="pa-card"><div class="pa-label">Available Margin</div><div class="pa-val blue">${inr(availMargin)}</div><div class="pa-label" style="margin-top:3px;">Used: ${inr(usedMargin)}</div></div>
        <div class="pa-card"><div class="pa-label">Total Est. Charges</div><div class="pa-val neg">${inrExact(totalCharges)}</div></div>
      </div>

      <!-- Equity Curve चार्ट -->
      <div class="pa-section">
        <h3>Equity Curve <span style="font-size:0.78rem;color:#94a3b8;font-weight:500;">• ${stageName} • Recorded points: ${curvePts.length}</span></h3>
        <canvas id="pa-canvas"></canvas>
      </div>

      <!-- Profit Target & Drawdown Meters -->
      <div class="pa-section">
        <h3>Profit Target &amp; Drawdown Meters</h3>
        ${targetAmt > 0 ? `
        <div class="pa-meter">
          <div class="pa-meter-top"><span>${stageName} Target Progress (Net P&amp;L)</span><strong>${inr(targetReached)} / ${inr(targetAmt)}</strong></div>
          <div class="pa-track"><div class="pa-fill green" style="width:${targetFill.toFixed(1)}%"></div></div>
          <small class="pa-foot">${targetFill.toFixed(1)}% reached</small>
        </div>` : ""}

        <div class="pa-meter">
          <div class="pa-meter-top"><span>Daily Drawdown Used (4%)</span><strong>${inr(dailyUsed)} / ${inr(dailyLimit)}</strong></div>
          <div class="pa-track"><div class="pa-fill ${dailyPct > 75 ? "red" : dailyPct > 50 ? "warn" : "blue"}" style="width:${dailyPct.toFixed(1)}%"></div></div>
          <small class="pa-foot">${dailyPct.toFixed(1)}% used • ${inr(Math.max(0, dailyLimit - dailyUsed))} remaining</small>
        </div>

        <div class="pa-meter">
          <div class="pa-meter-top"><span>Max Drawdown Used (8% Static)</span><strong>${inr(maxDdUsed)} / ${inr(maxDdLimit)}</strong></div>
          <div class="pa-track"><div class="pa-fill ${maxDdPct > 75 ? "red" : maxDdPct > 50 ? "warn" : "blue"}" style="width:${maxDdPct.toFixed(1)}%"></div></div>
          <small class="pa-foot">${maxDdPct.toFixed(1)}% used • ${inr(Math.max(0, maxDdLimit - maxDdUsed))} remaining</small>
        </div>

        <div class="pa-card" style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:6px;">
            <strong>Daily Trading Days Tracker</strong>
            <span style="color:#94a3b8;">${daysDone} / 4 days completed</span>
          </div>
          <div class="pa-track"><div class="pa-fill blue" style="width:${daysPct.toFixed(1)}%"></div></div>
          <div class="pa-days">
            ${daysDone > 0 ? tradingDays.map((d) => `<span class="pa-day-chip">${d}</span>`).join("") : `<span style="font-size:0.78rem;color:#94a3b8;">अजून कोणताही ट्रेडिंग दिवस नोंदवला गेलेला नाही.</span>`}
          </div>
        </div>

        <div class="pa-card" style="margin-top:12px;">
          <div class="pa-row"><span style="color:#94a3b8;">Model</span><strong>2-Step Challenge</strong></div>
          <div class="pa-row"><span style="color:#94a3b8;">Current Stage</span><strong style="color:#38bdf8;">${stageName}</strong></div>
          <div class="pa-row"><span style="color:#94a3b8;">Profit Split</span><strong style="color:#4ade80;">80%</strong></div>
          <div class="pa-row"><span style="color:#94a3b8;">Trading ID</span><strong>${acc.login_id}</strong></div>
          <div class="pa-row"><span style="color:#94a3b8;">Closed Trades</span><strong>${closedTrades.length}</strong></div>
        </div>
      </div>
    `;

    document.getElementById("pa-refresh-btn").addEventListener("click", () => openAnalytics(loginId));
    const canvas = document.getElementById("pa-canvas");
    drawEquityChart(canvas, curvePts, startCap, startCap + (targetAmt || startCap * 0.08), startCap - maxDdLimit);
  }

  function enhanceAccountCards() {
    const list = document.getElementById("accountsList");
    if (!list) return;
    list.querySelectorAll(".acc-card").forEach((card) => {
      if (card.querySelector(".pa-open-btn")) return;
      const idEl = card.querySelector(".cred-val");
      const loginId = idEl ? idEl.textContent.trim() : "";
      if (!loginId || !loginId.startsWith("IPS-")) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pa-open-btn";
      btn.textContent = "पूर्ण डॅशबोर्ड, Equity Curve व नियम पहा →";
      btn.addEventListener("click", () => openAnalytics(loginId));
      card.appendChild(btn);
    });
  }

  function init() {
    injectStyles();
    const list = document.getElementById("accountsList");
    if (!list) return;
    enhanceAccountCards();
    const obs = new MutationObserver(() => enhanceAccountCards());
    obs.observe(list, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();