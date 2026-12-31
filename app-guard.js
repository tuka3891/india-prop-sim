// app-guard.js (GitHub Pages Subpath-Safe Version)
(function () {
  const host = window.location.hostname;
  const isLocalDev =
    host === "localhost" ||
    host === "127.0.0.1" ||
    window.location.protocol === "file:";

  // लॅपटॉपवर लोकल टेस्टिंग करताना रिडायरेक्ट थांबवा
  if (isLocalDev) return;

  const isStandalone =
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true ||
  document.referrer.startsWith("android-app://") ||
  /; wv\)/i.test(navigator.userAgent);

  const path = window.location.pathname;
  const cleanPath = path.toLowerCase();

  // GitHub Pages चा अचूक बेस फोल्डर काढा (उदा. "/india-prop-sim/")
  const baseDir = path.endsWith("/")
    ? path
    : cleanPath.endsWith(".html")
      ? path.substring(0, path.lastIndexOf("/") + 1)
      : path + "/";

  const fileName = cleanPath.endsWith(".html")
    ? cleanPath.substring(cleanPath.lastIndexOf("/") + 1)
    : "index.html";

  const isAppPage = fileName === "login.html" || fileName === "dashboard.html";
  const isWebPage = fileName === "index.html" || fileName === "portal.html";

  if (isStandalone) {
    // Android App मध्ये वेबसाइटची पाने उघडल्यास थेट टर्मिनलवर पाठवा
    if (isWebPage) {
      const hasToken = Boolean(localStorage.getItem("ips_terminal_token"));
      window.location.replace(baseDir + (hasToken ? "dashboard.html" : "login.html"));
    }
  } else {
    // साध्या ब्राउझरमध्ये App चे टर्मिनल उघडल्यास मुख्य पानावर (404 शिवाय) पाठवा
    if (isAppPage) {
      window.location.replace(baseDir + "index.html?app_only=1");
    }
  }
})();