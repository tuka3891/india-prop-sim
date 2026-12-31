// supabase-client.js
(function () {
  const SUPABASE_URL = 'https://uowlzxdvfcpunqujklqn.supabase.co/rest/v1/; // उदा. https://abcdxyz.supabase.co
  const SUPABASE_KEY = 'sb_publishable_qnY8GKtBBFBgd1DLV8xf5A_osDt3n4J';

  if (!window.supabase || !window.supabase.createClient) {
    console.error('Supabase JS library लोड झालेली नाही.');
    return;
  }

  // संपूर्ण प्रोजेक्टसाठी एकच Supabase Client
  window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });

  // Android App (Trading Terminal) सेशन टोकनसाठी हेल्पर्स
  const TOKEN_KEY = 'ips_terminal_token';
  const CACHE_KEY = 'ips_terminal_account_cache';

  window.IPS_TERMINAL = {
    getToken: function () {
      return localStorage.getItem(TOKEN_KEY);
    },
    setSession: function (token, accountObj) {
      localStorage.setItem(TOKEN_KEY, token);
      if (accountObj) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(accountObj));
      }
    },
    getCachedAccount: function () {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },
    updateCachedAccount: function (accountObj) {
      if (accountObj) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(accountObj));
      }
    },
    clearSession: function () {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(CACHE_KEY);
    }
  };
})();