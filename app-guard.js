// app-guard.js
(function () {
  const isTwaReferrer = document.referrer.startsWith('android-app://');
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  // TWA मधून पहिल्यांदा उघडताच sessionStorage मध्ये नोंद ठेवा
  // (sessionStorage प्रत्येक टॅब/ॲपसाठी वेगळे असते, त्यामुळे Chrome ब्राउझर अनलॉक होणार नाही)
  if (isTwaReferrer || isStandalone) {
    sessionStorage.setItem('ips_twa_mode', '1');
  }

  const isRealAndroidApp = function () {
    return (
      sessionStorage.getItem('ips_twa_mode') === '1' ||
      isTwaReferrer ||
      isStandalone
    );
  };

  const isLocalDev =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  window.IPS_GUARD = {
    isAndroidApp: isRealAndroidApp,
    isLocalDev: isLocalDev
  };

  // सध्या कोणते पेज उघडले आहे ते ओळखा
  const path = window.location.pathname.toLowerCase();
  const isLoginPage = path.endsWith('/login.html');
  const isDashboardPage = path.endsWith('/dashboard.html');
  const isWebsitePage =
    path.endsWith('/') ||
    path.endsWith('/index.html') ||
    path.endsWith('/india-prop-sim');

  const hasTerminalToken = !!localStorage.getItem('ips_terminal_token');

  // नियम १: Android App मध्ये वेबसाइट उघडल्यास थेट Trading App मध्ये पाठवा
  if (isWebsitePage && isRealAndroidApp()) {
    window.location.replace(hasTerminalToken ? './dashboard.html' : './login.html');
    return;
  }

  // नियम २: साध्या ब्राउझरमध्ये App ची पाने (login / dashboard) लॉक ठेवा
  if ((isLoginPage || isDashboardPage) && !isRealAndroidApp() && !isLocalDev) {
    window.location.replace('./index.html?app_only=1');
    return;
  }

  // नियम ३: App मध्ये लॉगिन टोकन नसेल तर dashboard.html ऐवजी login.html उघडा
  if (isDashboardPage && !hasTerminalToken) {
    window.location.replace('./login.html');
  }
})();