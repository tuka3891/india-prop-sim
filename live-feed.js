(() => {
  const WS_URL = "wss://kotak-relay-wr5d.onrender.com/ws";

  function ensureBadge() {
    let el = document.getElementById("live-feed-badge");
    if (!el) {
      el = document.createElement("span");
      el.id = "live-feed-badge";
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

  function connect() {
    setStatus("Feed: Connecting", false);
    const ws = new WebSocket(WS_URL);
    ws.onopen = () => setStatus("Feed: Live", true);
    ws.onmessage = () => setStatus("Feed: Tick", true);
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