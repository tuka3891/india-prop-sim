// kite-terminal.js - Zerodha Kite Style 4-Tab Mobile Trading Controller
(function () {
  let activeTab = "watchlist";
  let panes = {
    futures: null,
    watchlistCard: null,
    optionsCard: null,
    marketGrid: null,
    overviewGrid: null,
    orderPanel: null,
    blotterCard: null
  };

  function hidePropRuleBoxes() {
    // 40% Consistency, 2-Minute Rule, Max F&O Lots, Auto Square-Off असलेला बॉक्स लपवा
    const candidates = document.querySelectorAll("section, main > div, .panel-card, .rules-strip, .rules-grid");
    candidates.forEach((el) => {
      if (
        el.id === "order-panel" ||
        el.id === "kite-live-strip" ||
        el.id === "kite-bottom-nav" ||
        el.id === "ips-cloud-bar" ||
        el.querySelector("#order-panel") ||
        el.querySelector("#watchlist-body") ||
        el.querySelector("#oc-body") ||
        el.querySelector("#positions-body") ||
        el.querySelector("#futures-body")
      ) {
        return;
      }
      const txt = (el.textContent || "").toLowerCase();
      if (
        txt.includes("40% consistency") ||
        txt.includes("2-minute rule") ||
        txt.includes("auto square-off") ||
        txt.includes("3:15 pm ist") ||
        txt.includes("profit target & drawdown") ||
        txt.includes("प्रॉफिट टार्गेट आणि ड्रॉडाऊन")
      ) {
        el.classList.add("kite-hidden");
      }
    });
  }

  function mapPanes() {
    panes.futures = document.querySelector(".futures-panel");
    panes.marketGrid = document.querySelector(".market-grid");
    panes.overviewGrid = document.querySelector(".overview-grid");
    panes.orderPanel = document.getElementById("order-panel");
    panes.blotterCard = document.querySelector(".blotter-card");

    const wlBody = document.getElementById("watchlist-body");
    panes.watchlistCard = wlBody ? wlBody.closest(".panel-card") : null;

    const ocBody = document.getElementById("oc-body");
    panes.optionsCard = ocBody ? ocBody.closest(".panel-card") : null;

    // overview-grid मधील Order Panel सोडून बाकी (Drawdown Meters इ.) कायमचे लपवा
    if (panes.overviewGrid) {
      Array.from(panes.overviewGrid.children).forEach((child) => {
        if (child.id !== "order-panel" && !child.querySelector("#order-panel")) {
          child.classList.add("kite-hidden");
        }
      });
    }
  }

  function injectLiveStrip() {
    if (document.getElementById("kite-live-strip")) return;
    const strip = document.createElement("div");
    strip.id = "kite-live-strip";
    strip.innerHTML = `
      <div class="kite-metric">
        <span>Funds / Margin</span>
        <strong id="kite-val-margin" class="blue">₹0</strong>
      </div>
      <div class="kite-metric">
        <span>Open MTM</span>
        <strong id="kite-val-mtm">₹0</strong>
      </div>
      <div class="kite-metric">
        <span>Booked P&amp;L</span>
        <strong id="kite-val-booked">₹0</strong>
      </div>
    `;
    const cloudBar = document.getElementById("ips-cloud-bar");
    if (cloudBar && cloudBar.parentNode) {
      cloudBar.insertAdjacentElement("afterend", strip);
    } else {
      document.body.prepend(strip);
    }
  }

  function injectBottomNav() {
    if (document.getElementById("kite-bottom-nav")) return;
    const nav = document.createElement("nav");
    nav.id = "kite-bottom-nav";
    nav.setAttribute("aria-label", "Trading navigation");
    nav.innerHTML = `
      <button type="button" class="kite-nav-btn active" data-kite-tab="watchlist">
        <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
        <span>Watchlist</span>
      </button>
      <button type="button" class="kite-nav-btn" data-kite-tab="options">
        <svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>
        <span>Options</span>
      </button>
      <button type="button" class="kite-nav-btn" data-kite-tab="order">
        <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 10h8M8 14h5"/></svg>
        <span>Order</span>
      </button>
      <button type="button" class="kite-nav-btn" data-kite-tab="positions">
        <svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        <span>Positions</span>
        <span id="kite-pos-badge" class="kite-nav-badge zero">0</span>
      </button>
    `;
    document.body.appendChild(nav);

    nav.querySelectorAll(".kite-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.kiteTab));
    });
  }

  function setVisible(el, show) {
    if (!el) return;
    el.style.display = show ? "" : "none";
  }

  function switchTab(tab) {
    activeTab = tab;
    const isWatchlist = tab === "watchlist";
    const isOptions = tab === "options";
    const isOrder = tab === "order";
    const isPositions = tab === "positions";

    setVisible(panes.futures, isWatchlist);
    setVisible(panes.marketGrid, isWatchlist || isOptions);
    setVisible(panes.watchlistCard, isWatchlist);
    setVisible(panes.optionsCard, isOptions);
    setVisible(panes.overviewGrid, isOrder);
    setVisible(panes.orderPanel, isOrder);
    setVisible(panes.blotterCard, isPositions);

    document.querySelectorAll("#kite-bottom-nav .kite-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.kiteTab === tab);
    });

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function syncTopStrip() {
    const marginSrc = document.getElementById("kpi-margin");
    const mtmSrc = document.getElementById("kpi-unrealized-pnl");
    const bookedSrc = document.getElementById("kpi-realized-pnl");
    const posCountSrc = document.getElementById("count-positions");

    const marginOut = document.getElementById("kite-val-margin");
    const mtmOut = document.getElementById("kite-val-mtm");
    const bookedOut = document.getElementById("kite-val-booked");
    const posBadge = document.getElementById("kite-pos-badge");

    if (marginSrc && marginOut) marginOut.textContent = marginSrc.textContent.trim();

    if (mtmSrc && mtmOut) {
      const txt = mtmSrc.textContent.trim();
      mtmOut.textContent = txt;
      mtmOut.className = txt.startsWith("-") ? "neg" : txt !== "₹0" && txt !== "₹0.00" ? "pos" : "";
    }

    if (bookedSrc && bookedOut) {
      const txt = bookedSrc.textContent.trim();
      bookedOut.textContent = txt;
      bookedOut.className = txt.startsWith("-") ? "neg" : txt !== "₹0" && txt !== "₹0.00" ? "pos" : "";
    }

    if (posCountSrc && posBadge) {
      const cnt = parseInt(posCountSrc.textContent.trim(), 10) || 0;
      posBadge.textContent = String(cnt);
      posBadge.classList.toggle("zero", cnt <= 0);
    }

    // cloud bar ऊंचीनुसार स्टिकी पट्टीची जागा जुळवा
    const cloudBar = document.getElementById("ips-cloud-bar");
    const strip = document.getElementById("kite-live-strip");
    if (cloudBar && strip) {
      strip.style.top = cloudBar.offsetHeight + "px";
    }
  }

  function bindAutoOpenOrder() {
    // Watchlist, Futures किंवा Option Chain वर क्लिक केल्यावर थेट Order स्क्रीन उघडा
    ["futures-body", "watchlist-body", "oc-body"].forEach((id) => {
      const tbody = document.getElementById(id);
      if (!tbody) return;
      tbody.addEventListener("click", () => {
        setTimeout(() => {
          const sym = document.getElementById("ord-symbol");
          if (sym && sym.textContent.trim() && sym.textContent.trim() !== "—") {
            switchTab("order");
          }
        }, 70);
      });
    });
  }

  function boot() {
    document.body.classList.add("kite-mode");
    mapPanes();
    hidePropRuleBoxes();
    injectLiveStrip();
    injectBottomNav();
    bindAutoOpenOrder();
    switchTab("watchlist");
    syncTopStrip();

    // dashboard.js नंतर एखादा Rules बॉक्स जोडला तरी तो लपवा आणि आकडे लाईव्ह ठेवा
    setTimeout(hidePropRuleBoxes, 400);
    setTimeout(hidePropRuleBoxes, 1200);
    setInterval(syncTopStrip, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();