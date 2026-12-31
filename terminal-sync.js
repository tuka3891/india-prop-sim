// terminal-sync.js
(function () {
  const TOKEN_KEY = "ips_terminal_token";
  const sb = window.sb || window.supabaseClient;
  const token = localStorage.getItem(TOKEN_KEY);

  let resolveReady;
  const readyPromise = new Promise((resolve) => {
    resolveReady = resolve;
  });

  let syncTimer = null;
  let pendingPayload = null;
  let statusEl = null;

  function setStatus(text, color) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.style.color = color;
  }

  function injectTopBar(acc) {
    if (document.getElementById("ips-cloud-bar")) return;
    const bar = document.createElement("div");
    bar.id = "ips-cloud-bar";
    bar.style.cssText = [
      "position:sticky",
      "top:0",
      "z-index:999",
      "display:flex",
      "justify-content:space-between",
      "align-items:center",
      "flex-wrap:wrap",
      "gap:8px",
      "padding:8px 14px",
      "background:#0b1220",
      "border-bottom:1px solid #1e293b",
      "font-size:13px",
      "color:#e2e8f0"
    ].join(";");

    bar.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <strong style="color:#38bdf8;">${acc.login_id}</strong>
        <span style="color:#94a3b8;">${acc.plan_name || ""}</span>
        <span id="ips-sync-dot" style="font-weight:700;color:#4ade80;">● Cloud Synced</span>
      </div>
      <button id="ips-terminal-logout" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:7px;padding:6px 12px;font-weight:700;font-size:12px;cursor:pointer;">
        ID बदला / Logout
      </button>
    `;

    document.body.prepend(bar);
    statusEl = document.getElementById("ips-sync-dot");

    document.getElementById("ips-terminal-logout").addEventListener("click", async () => {
      try {
        if (sb && token) await sb.rpc("terminal_logout", { p_token: token });
      } catch { /* ignore */ }
      localStorage.removeItem(TOKEN_KEY);
      window.location.replace("./login.html");
    });
  }

  async function flushSync() {
    if (!sb || !token || !pendingPayload) return;
    const payload = pendingPayload;
    pendingPayload = null;
    setStatus("● Syncing...", "#fbbf24");
    try {
      const { data, error } = await sb.rpc("terminal_sync_state", {
        p_token: token,
        p_current_balance: payload.current_balance,
        p_status: payload.status,
        p_trading_state: payload.trading_state
      });
      if (error || !data || !data.success) {
        setStatus("● Sync Error", "#f87171");
      } else {
        setStatus("● Cloud Synced", "#4ade80");
      }
    } catch {
      setStatus("● Offline", "#f87171");
    }
  }

  window.IPS_CLOUD = {
    account: null,
    ready: readyPromise,
    saveState(payload, immediate = false) {
      pendingPayload = payload;
      if (syncTimer) {
        clearTimeout(syncTimer);
        syncTimer = null;
      }
      if (immediate) {
        flushSync();
      } else {
        syncTimer = setTimeout(flushSync, 1000);
      }
    }
  };

  async function init() {
    if (!token || !sb) {
      window.location.replace("./login.html");
      resolveReady(null);
      return;
    }
    try {
      const { data, error } = await sb.rpc("terminal_get_account", { p_token: token });
      if (error || !data || !data.success || !data.account) {
        localStorage.removeItem(TOKEN_KEY);
        window.location.replace("./login.html");
        resolveReady(null);
        return;
      }
      window.IPS_CLOUD.account = data.account;
      if (document.body) {
        injectTopBar(data.account);
      } else {
        document.addEventListener("DOMContentLoaded", () => injectTopBar(data.account));
      }
      resolveReady(data.account);
    } catch {
      resolveReady(null);
    }
  }

  init();
})();