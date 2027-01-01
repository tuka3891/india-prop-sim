(() => {
  const WS_URL = "wss://kotak-relay-wr5d.onrender.com/ws";
  const BADGE_ID = "live-feed-badge";

  function ensureBadge() {
    let el = document.getElementById(BADGE_ID);
    if (!el) {
      el = document.createElement("span");
      el.id = BADGE_ID;
      el.style.cssText =
        "margin-left:8px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;border:1px solid #475569;color:#e2e8f0;";
      const target = document.querySelector(".dash-navbar .nav-links, header, body");
      if (target) target.prepend(el);
    }
    return el;
  }

  function setStatus(text, ok) {
    const el = ensureBadge();
    el.textContent = text;
    el.style.borderColor = ok ? "#22c55e" : "#f59e0b";
    el.style.color = ok ? "#86efac" : "#fde68a";
  }

  function applyTickToUI(raw) {
    const items = Array.isArray(raw) ? raw : (Array.isArray(raw?.data) ? raw.data : [raw]);
    let updatedAny = false;

    for (const row of items) {
      if (!row || typeof row !== "object") continue;
      const sym = String(
        row.symbol || row.tsym || row.tradingsymbol || row.ticker || row.name || row.tk || ""
      )
        .trim()
        .toUpperCase();
      const ltp = Number(row.ltp ?? row.lp ?? row.last_price ?? row.price ?? row.close);
      if (!sym || !Number.isFinite(ltp) || ltp <= 0) continue;

      const chg = row.change ?? row.chg ?? row.netChange;
      const pct = row.pct ?? row.chp ?? row.pChange;

      if (window.state && Array.isArray(window.state.stocks)) {
        const target = window.state.stocks.find(
          (s) => String(s.symbol || "").toUpperCase() === sym
        );
        if (target) {
          const prev = Number(target.ltp) || ltp;
          target.ltp = ltp;
          target.change = Number.isFinite(Number(chg)) ? Number(chg) : +(ltp - prev).toFixed(2);
          if (Number.isFinite(Number(pct))) target.pct = Number(pct);
          updatedAny = true;
        }
      }

      document.querySelectorAll(`[data-symbol="${sym}"], [data-ticker="${sym}"]`).forEach((node) => {
        const priceEl = node.querySelector("[data-ltp], .ltp, .price");
        if (priceEl) priceEl.textContent = ltp.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        updatedAny = true;
      });

      window.dispatchEvent(
        new CustomEvent("india-prop-tick", {
          detail: { symbol: sym, ltp, change: chg, pct, raw: row },
        })
      );
    }

    if (updatedAny) {
      if (typeof window.renderWatchlist === "function") window.renderWatchlist();
      if (typeof window.renderAll === "function") window.renderAll();
    }
  }

  function connect() {
    setStatus("Feed: Connecting", false);
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => setStatus("Feed: Live", true);

    ws.onmessage = (event) => {
      setStatus("Feed: Tick", true);
      try {
        const data = JSON.parse(event.data);
        console.log("LIVE_TICK:", data);
        applyTickToUI(data);
      } catch (e) {
        console.log("LIVE_RAW:", event.data);
      }
    };

    ws.onerror = () => setStatus("Feed: Retry", false);
    ws.onclose = () => {
      setStatus("Feed: Retry", false);
      setTimeout(connect, 4000);
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", connect);
  } else {
    connect();
  }
})();
