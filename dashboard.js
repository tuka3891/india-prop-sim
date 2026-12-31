// =========================================================================
// OWNER RULE ENGINE CONFIG (तुम्ही इथून सर्व प्रॉप-फर्म नियम नियंत्रित करू शकता)
// =========================================================================
const OWNER_RULES = {
  phase1Pct: 8,
  phase2Pct: 5,
  dailyDdPct: 4,
  maxDdPct: 8,
  minDays: 4,
  profitSplit: 80,
  consistencyMaxPct: 40,       // 40% Best Day Rule
  minTradeDurationSec: 120,    // 2-Minute Rule (120 सेकंद)
  autoSquareOffHourIST: 15,    // दुपारी 3:15 PM IST
  autoSquareOffMinIST: 15,
  enforceTwoMinRule: true,
  enforceAutoSquareOff: true,
  // टेस्टिंग पूर्ण होऊन खऱ्या युजर्सना देण्यापूर्वी हे false करा
  // (false करताच Reset, +1 Demo Day आणि Market Shock बटणे आपोआप बंद होतील)
  allowDemoTestTools: true
};

const DASH_I18N = {
  mr: {
    page_title: "IndiaProp Sim | ट्रेडर डॅशबोर्ड",
    badge_demo: "ट्रेडिंग टर्मिनल",
    nav_plans: "प्लॅन्स",
    nav_dashboard: "डॅशबोर्ड",
    nav_login: "लॉगिन",
    default_banner_text: "सेव्ह केलेला प्लॅन सापडला नाही, त्यामुळे डिफॉल्ट ₹5,00,000 (2-Step) प्लॅन लोड केला आहे.",
    default_banner_link: "प्लॅन निवडा →",
    dash_heading: "ट्रेडर डॅशबोर्ड",
    dash_subheading: "Index Futures, Stop Loss / Target (SL/TP), Option Chain, Nifty 50 शेअर्स व Equity Curve",
    btn_edit_plan: "प्लॅन बदला",
    btn_reset_account: "अकाउंट रीसेट करा",
    btn_certificates: "सर्टिफिकेट्स",
    btn_view_cert: "सर्टिफिकेट पहा",
    btn_clear: "पुसा",
    btn_save: "सेव्ह करा",
    btn_remove_sltp: "SL/TP काढा",
    shock_minus: "मार्केट -2%",
    shock_plus: "मार्केट +2%",
    sim_live: "डेमो टिक सुरू",
    sim_paused: "डेमो टिक थांबवले",
    pause_btn: "थांबवा",
    resume_btn: "सुरू करा",
    kpi_capital_label: "सुरुवातीचे भांडवल",
    kpi_equity_label: "सध्याची इक्विटी (Net)",
    kpi_unrealized_label: "ओपन MTM (Unrealized)",
    kpi_realized_label: "बुक केलेला Net P&L",
    kpi_margin_label: "उपलब्ध मार्जिन",
    kpi_charges_label: "एकूण अंदाजे चार्जेस",
    used_margin_prefix: "वापरलेले:",
    chart_title: "इक्विटी कर्व्ह चार्ट (Equity Curve)",
    chart_sub_fmt: (s, n) => `${s} · नोंदवलेले पॉईंट्स: ${n}`,
    lg_equity: "इक्विटी", lg_target: "टार्गेट", lg_base: "मूळ भांडवल", lg_dd: "मॅक्स DD",
    tooltip_equity: "इक्विटी", tooltip_pnl: "Net P&L",
    stage_PHASE1: "Phase 1 इव्हॅल्युएशन", stage_PHASE2: "Phase 2 व्हेरिफिकेशन", stage_FUNDED: "Funded अकाउंट",
    stage_sub_eval: (pct) => `टार्गेट: +${pct}%`, stage_sub_funded: (s) => `${s}% प्रॉफिट स्प्लिट`,
    stage_chip_current: "चालू", stage_chip_done: "उत्तीर्ण", stage_chip_locked: "लॉक", stage_chip_funded: "सक्रिय",
    risk_panel_title: "प्रॉफिट टार्गेट आणि ड्रॉडाऊन मीटर्स",
    status_active: "सक्रिय", status_warning: "सावध (75%+ वापर)", status_breached: "अकाउंट ब्रीच झाले",
    status_passed: "प्रमोशनसाठी पात्र!", status_wait_days: "टार्गेट पूर्ण — अटी बाकी", status_funded: "Funded (सक्रिय)",
    meter_target_title: (s) => `${s} टार्गेट प्रगती (Net P&L)`,
    meter_daily_title: "डेली ड्रॉडाऊन वापर (4%)", meter_max_title: "मॅक्स ड्रॉडाऊन वापर (8% Static)",
    reached_word: "पूर्ण", used_word: "वापर", remaining_word: "शिल्लक",
    funded_box_title: "फंडेड अकाउंट — पेआउट विनंती",
    funded_split_fmt: (p) => `${p}% स्प्लिट`,
    funded_current_profit: "चालू Net नफा", funded_trader_share: "पात्र पेआउट हिस्सा",
    funded_total_logged: "आतापर्यंत नोंदवलेले पेआउट्स",
    btn_log_payout: "पेआउट नोंदवा आणि सर्टिफिकेट घ्या",
    days_tracker_title: "डेली ट्रेडिंग डेज ट्रॅकर",
    days_sub_zero: "0 दिवस आवश्यक — टार्गेट पूर्ण होताच लगेच पात्र.",
    days_sub_fmt: (d, r) => `${d} / ${r} दिवस पूर्ण`,
    btn_add_demo_day: "+1 डेमो दिवस",
    days_empty: "अजून कोणताही ट्रेडिंग दिवस नोंदवलेला नाही.",
    day_sim_tag: "डेमो",
    promote_to_PHASE2: "Phase 2 वर प्रमोट व्हा →", promote_to_FUNDED: "Funded अकाउंटवर प्रमोट व्हा →",
    lbl_model: "मॉडेल", lbl_stage: "सध्याचा टप्पा", lbl_split: "प्रॉफिट स्प्लिट", lbl_fee: "प्लॅन नाव / फी",
    model_2step_name: "2-Step चॅलेंज", model_1step_name: "1-Step चॅलेंज",
    order_panel_title: "ऑर्डर बॉक्स",
    sel_empty_hint: "वॉचलिस्ट, Futures किंवा Option Chain मधून निवड करा.",
    type_equity: "इक्विटी (NSE)", type_option_ce: "CALL ऑप्शन (CE)", type_option_pe: "PUT ऑप्शन (PE)", type_future: "Index Future",
    btn_side_buy: "BUY (खरेदी)", btn_side_sell: "SELL (विक्री)",
    lbl_order_type: "ऑर्डर प्रकार", opt_market: "Market (चालू भाव)", opt_limit: "Limit (ठराविक भाव)",
    lbl_product: "प्रॉडक्ट प्रकार",
    prod_mis_eq: "MIS (इंट्राडे ~5x लिव्हरेज)", prod_cnc_eq: "CNC (डिलिव्हरी 1x कॅश)",
    prod_mis_opt: "MIS (इंट्राडे ऑप्शन)", prod_nrml_opt: "NRML (पोझिशनल ऑप्शन)",
    prod_mis_fut: "MIS (इंट्राडे फ्युचर ~6%)", prod_nrml_fut: "NRML (पोझिशनल फ्युचर ~12%)",
    lbl_qty_shares: "प्रमाण (शेअर्स)", lbl_qty_lots: "प्रमाण (लॉट्स)", lbl_limit_price: "Limit किंमत (₹)",
    lot_qty_hint: (l, s, tot, cap) => `${l} लॉट × ${s} = ${tot} युनिट्स (कमाल मर्यादा: ${cap} लॉट)`,
    eq_qty_hint: (q) => `${q} शेअर`,
    sltp_box_title: "Stop Loss / Target (ऐच्छिक)", lbl_sl_price: "Stop Loss (₹)", lbl_tp_price: "Target / TP (₹)",
    ph_optional: "ऐच्छिक", sltp_modal_title: "SL / TP अपडेट करा",
    lbl_order_value: "ऑर्डर व्हॅल्यू (Turnover)", lbl_req_margin: "लागणारे अतिरिक्त मार्जिन", lbl_avail_margin_inline: "उपलब्ध मार्जिन",
    lbl_est_brokerage: "अंदाजे ब्रोकरेज", lbl_est_taxes: "अंदाजे STT + कर + GST", lbl_est_total_charges: "एकूण अंदाजे ऑर्डर चार्जेस",
    details_charge_breakdown: "चार्जेसचा तपशील पहा",
    lbl_brokerage: "ब्रोकरेज", lbl_stt: "STT (अंदाज)", lbl_exch: "एक्सचेंज शुल्क", lbl_sebi: "SEBI फी", lbl_stamp: "स्टॅम्प ड्युटी", lbl_gst: "GST (18%)",
    charge_note: "हे अंदाजे दर आहेत; प्रत्यक्ष नियम आणि दर बदलू शकतात.",
    place_btn_fmt: (s, sym) => `${s === "BUY" ? "BUY (खरेदी)" : "SELL (विक्री)"} — ${sym}`,
    place_btn_idle: "आधी इन्स्ट्रुमेंट निवडा", place_btn_breached: "अकाउंट ब्रीच — ऑर्डर बंद",
    msg_select_first: "कृपया आधी वॉचलिस्ट, Futures किंवा Option Chain मधून निवड करा.",
    msg_breached_block: "अकाउंट ब्रीच झाल्यामुळे नवीन ऑर्डर बंद आहेत.",
    msg_invalid_qty: "कृपया वैध प्रमाण (किमान 1) टाका.",
    msg_max_lots_cap: (cap, openNow) => `लॉट मर्यादा ओलांडली! या प्लॅनसाठी कमाल ${cap} ओपन F&O लॉट्सची परवानगी आहे (सध्या ओपन: ${openNow}).`,
    msg_invalid_limit: "कृपया वैध Limit किंमत टाका.",
    msg_invalid_sl_buy: (p) => `BUY ऑर्डरसाठी Stop Loss ₹${p} पेक्षा कमी असावा.`,
    msg_invalid_sl_sell: (p) => `SELL ऑर्डरसाठी Stop Loss ₹${p} पेक्षा जास्त असावा.`,
    msg_invalid_tp_buy: (p) => `BUY ऑर्डरसाठी Target ₹${p} पेक्षा जास्त असावा.`,
    msg_invalid_tp_sell: (p) => `SELL ऑर्डरसाठी Target ₹${p} पेक्षा कमी असावा.`,
    msg_sltp_updated: (sym) => `${sym} चे SL/TP अपडेट केले.`,
    msg_sltp_removed: (sym) => `${sym} चे SL/TP काढून टाकले.`,
    msg_sl_hit: (sym, p) => `Stop Loss ट्रिगर! ${sym} ₹${p} वर बंद झाली.`,
    msg_tp_hit: (sym, p) => `Target पूर्ण (TP)! ${sym} ₹${p} वर बुक झाली.`,
    msg_two_min_rule: (sym, sec) => `2-Minute Rule! ${sym} फक्त ${sec} सेकंदांत बंद केल्यामुळे या ट्रेडचा नफा ₹0 धरला आहे (किमान 2 मिनिटे होल्ड आवश्यक).`,
    msg_auto_squareoff: "3:15 PM IST Auto Square-Off: ओव्हरनाईट होल्डिंग बंद असल्याने सर्व ओपन पोझिशन्स आपोआप बंद केल्या.",
    msg_consistency_block: (pct, maxPct) => `Consistency Rule (${maxPct}%) बाकी! एका दिवसाचा नफा ${pct}% आहे. आणखी दिवस ट्रेड करून नफा विभागा.`,
    msg_cnc_short_block: "CNC मध्ये फक्त खरेदी केलेले शेअर्स विकता येतात. शॉर्टिंगसाठी MIS निवडा.",
    msg_insufficient_margin: (r, a) => `अपुरे मार्जिन! आवश्यक: ${r}, उपलब्ध: ${a}`,
    msg_order_filled: (s, sym, q, p) => `${s} ऑर्डर पूर्ण: ${sym} (${q} @ ₹${p})`,
    msg_limit_placed: (s, sym, q, l) => `Limit पेंडिंग: ${s} ${sym} (${q} @ ₹${l})`,
    msg_limit_filled_auto: (s, sym, q, p) => `Limit ट्रिगर: ${s} ${sym} (${q} @ ₹${p})`,
    msg_pos_closed: (sym) => `${sym} पोझिशन बंद झाली.`,
    msg_all_closed: "सर्व ओपन पोझिशन्स मार्केट भावावर बंद केल्या.",
    msg_pending_cancelled: "पेंडिंग ऑर्डर रद्द केली.",
    msg_reset_done: "डेमो अकाउंट Phase 1 वर नव्याने रीसेट झाले.",
    msg_shock_applied: (pct) => `मार्केटमध्ये ${pct > 0 ? "+" : ""}${pct}% डेमो शॉक दिला — MTM/SL/TP तपासले.`,
    msg_demo_day_added: (dt) => `चाचणीसाठी डेमो दिवस जोडला: ${dt}`,
    msg_promoted: (st) => `अभिनंदन! तुम्ही ${st} टप्प्यात प्रमोट झालात आणि सर्टिफिकेट तयार झाले.`,
    msg_payout_need_profit: "पेआउटसाठी अकाउंटमध्ये धन (positive) Net नफा आवश्यक आहे.",
    msg_payout_logged: (amt) => `पेआउट नोंदवले: ${amt} — सर्टिफिकेट तयार झाले!`,
    alert_breached_daily: "डेली ड्रॉडाऊन मर्यादा (4%) ओलांडली! सर्व ओपन पोझिशन्स बंद केल्या व अकाउंट लॉक झाले.",
    alert_breached_max: "मॅक्स ड्रॉडाऊन मर्यादा (8%) ओलांडली! सर्व ओपन पोझिशन्स बंद केल्या व अकाउंट लॉक झाले.",
    alert_ready_promote: (c, n) => `${c} टार्गेट, दिवस आणि 40% Consistency सर्व पूर्ण! आता ${n} वर प्रमोट होऊ शकता.`,
    alert_wait_days: (c, l) => `${c} टार्गेट पूर्ण, पण प्रमोशनसाठी अजून ${l} ट्रेडिंग दिवस बाकी आहेत.`,
    alert_wait_consistency: (c, pct, maxPct) => `${c} टार्गेट पूर्ण, पण 40% Consistency Rule अडकला आहे (Best Day: ${pct}% / मर्यादा: ${maxPct}%).`,
    rule_consistency_lbl: "40% Consistency (Best Day)",
    rule_twomin_lbl: "2-Minute Rule",
    rule_lotcap_lbl: "कमाल F&O लॉट्स",
    rule_sqoff_lbl: "Auto Square-Off",
    fut_title: "Index Futures (NIFTY आणि BANKNIFTY)",
    fut_note: "Near आणि Next Month कॉन्ट्रॅक्ट्स — ऑर्डर बॉक्समध्ये लोड करण्यासाठी ओळीवर क्लिक करा.",
    fut_margin_tag: "मार्जिन: MIS ~6% · NRML ~12%",
    th_fut_contract: "कॉन्ट्रॅक्ट", th_fut_expiry: "एक्सपायरी", th_fut_spot: "स्पॉट",
    th_fut_basis: "बेसिस", th_fut_lot: "लॉट", th_fut_ltp: "Futures LTP (₹)", th_fut_margin: "अंदाजे 1 लॉट (MIS)",
    exp_near: "जवळची एक्सपायरी", exp_monthly: "मासिक एक्सपायरी", exp_next: "पुढचा महिना",
    watchlist_title: "Nifty 50 वॉचलिस्ट (५० शेअर्स)",
    watchlist_note: "किंमती — ऑर्डर बॉक्समध्ये लोड करण्यासाठी शेअरवर क्लिक करा.",
    search_placeholder: "शेअर शोधा (उदा. RELIANCE, TCS)...",
    sector_all: "सर्व सेक्टर्स", sector_bank: "बँकिंग आणि फायनान्स", sector_it: "IT आणि टेलिकॉम",
    sector_auto: "ऑटो", sector_energy: "एनर्जी, इन्फ्रा आणि डिफेन्स",
    sector_fmcg: "FMCG, फार्मा आणि रिटेल", sector_metals: "धातू, सिमेंट आणि पेंट्स",
    th_symbol: "शेअर", th_ltp: "भाव (₹)", th_change: "बदल",
    empty_watchlist: "या शोध/सेक्टरनुसार कोणताही शेअर सापडला नाही.",
    oc_title: "Option Chain", oc_note: "CE किंवा PE भावावर क्लिक करून ऑर्डर बॉक्समध्ये निवडा.",
    oc_spot_label: "स्पॉट", oc_pcr_label: "PCR (OI)", oc_lot_label: "लॉट साईज",
    oc_calls: "CALLS (CE)", oc_strike: "STRIKE", oc_puts: "PUTS (PE)",
    th_oi: "OI", th_iv: "IV%", th_chg_pct: "बदल%", th_ltp_short: "LTP",
    tab_positions: "ओपन पोझिशन्स", tab_pending: "पेंडिंग ऑर्डर्स", tab_trades: "ट्रेड हिस्ट्री", tab_charges: "चार्जेस सारांश",
    btn_close_all: "सर्व पोझिशन्स बंद करा", btn_exit: "बंद", btn_cancel: "रद्द",
    th_pos_symbol: "इन्स्ट्रुमेंट", th_pos_prod: "प्रॉडक्ट", th_pos_qty: "Net Qty", th_pos_avg: "सरासरी भाव",
    th_pos_ltp: "LTP", th_pos_sltp: "SL / TP", th_pos_margin: "मार्जिन", th_pos_mtm: "लाइव्ह MTM", th_action: "कृती",
    th_pend_symbol: "इन्स्ट्रुमेंट", th_pend_side: "बाजू", th_pend_prod: "प्रॉडक्ट", th_pend_qty: "Qty",
    th_pend_limit: "Limit भाव", th_pend_ltp: "सध्याचा LTP", th_pend_margin: "राखीव मार्जिन",
    th_tr_time: "वेळ", th_tr_symbol: "इन्स्ट्रुमेंट", th_tr_action: "क्लोज बाजू", th_tr_prod: "प्रॉडक्ट",
    th_tr_qty: "Qty", th_tr_entry: "एंट्री", th_tr_exit: "एक्झिट", th_tr_gross: "Gross P&L", th_tr_chg: "चार्जेस", th_tr_net: "Net P&L",
    empty_positions: "सध्या कोणतीही ओपन पोझिशन नाही.", empty_pending: "कोणतीही पेंडिंग Limit ऑर्डर नाही.", empty_trades: "अजून कोणताही ट्रेड क्लोज झालेला नाही.",
    chg_col_component: "चार्जचा प्रकार", chg_col_amount: "अंदाजे रक्कम (₹)", chg_total_label: "एकूण अंदाजे चार्जेस",
    charges_disclaimer: "टीप: ब्रोकरेज, STT, एक्सचेंज शुल्क, SEBI फी, स्टॅम्प ड्युटी आणि GST हे अंदाजे आकडे आहेत.",
    cert_modal_title: "ट्रेडर सर्टिफिकेट", cert_modal_sub: "क्लाउड-व्हेरिफाईड सर्टिफिकेट प्रिव्ह्यू.",
    cert_name_label: "सर्टिफिकेटवरील ट्रेडरचे नाव", cert_name_placeholder: "तुमचे नाव लिहा...", cert_default_trader: "ट्रेडर",
    cert_empty_msg: "अजून कोणतेही सर्टिफिकेट अनलॉक झालेले नाही. Phase 1/2 उत्तीर्ण झाल्यावर किंवा Funded पेआउट नोंदवल्यावर तयार होईल.",
    btn_download_png: "PNG डाउनलोड करा", btn_print_cert: "प्रिंट करा", btn_clear_certs: "सर्व सर्टिफिकेट्स पुसा",
    cert_tab_PHASE1_PASS: "Phase 1 पास", cert_tab_PHASE2_PASS: "Phase 2 पास", cert_tab_DEMO_PAYOUT: "पेआउट",
    cert_title_PHASE1_PASS: "PHASE 1 उत्तीर्ण प्रमाणपत्र", cert_title_PHASE2_PASS: "PHASE 2 उत्तीर्ण प्रमाणपत्र", cert_title_DEMO_PAYOUT: "पेआउट प्रमाणपत्र",
    cert_subtitle: "हे प्रमाणित करण्यात येते की",
    cert_body_pass: (st, m, cap, pnl, d) => `${m} (${cap}) मधील ${st} टप्पा ${d} दिवसांत ${pnl} Net नफ्यासह पूर्ण केला.`,
    cert_body_payout: (cap, pay, sp, g) => `${cap} Funded अकाउंटवरील ${g} नफ्यातून ${sp}% स्प्लिटनुसार ${pay} पेआउट नोंदवले.`,
    cert_label_date: "दिनांक", cert_label_id: "सर्टिफिकेट ID", cert_label_sign: "जारीकर्ता", cert_sign_value: "IndiaProp Sim",
    footer_note: "IndiaProp Sim Trading Terminal · सर्व ट्रेड्स व नियम क्लाउडवर सुरक्षितपणे सिंक केले जातात.",
    meta_equity: (n) => `${n} · NSE`,
    meta_option: (i, e, l, oi, iv) => `${i} (${e}) · लॉट: ${l} · OI: ${oi} · IV: ${iv}%`,
    meta_future: (i, e, l, sp, oi) => `${i} Future (${e}) · लॉट: ${l} · स्पॉट: ₹${sp} · OI: ${oi}`,
    meta_sltp_pos: (side, avg, ltp) => `${side} · सरासरी: ₹${avg} · चालू LTP: ₹${ltp}`
  },
  en: {
    page_title: "IndiaProp Sim | Trader Dashboard",
    badge_demo: "Trading Terminal",
    nav_plans: "Plans",
    nav_dashboard: "Dashboard",
    nav_login: "Login",
    default_banner_text: "No saved plan found, so a default ₹5,00,000 (2-Step) plan has been loaded.",
    default_banner_link: "Choose a Plan →",
    dash_heading: "Trader Dashboard",
    dash_subheading: "Index Futures, Stop Loss / Target (SL/TP), Option Chain, Nifty 50 stocks & Equity Curve",
    btn_edit_plan: "Change Plan",
    btn_reset_account: "Reset Account",
    btn_certificates: "Certificates",
    btn_view_cert: "View Certificate",
    btn_clear: "Clear",
    btn_save: "Save",
    btn_remove_sltp: "Remove SL/TP",
    shock_minus: "Market -2%",
    shock_plus: "Market +2%",
    sim_live: "Feed live",
    sim_paused: "Feed paused",
    pause_btn: "Pause",
    resume_btn: "Resume",
    kpi_capital_label: "Starting Capital",
    kpi_equity_label: "Current Equity (Net)",
    kpi_unrealized_label: "Open MTM (Unrealized)",
    kpi_realized_label: "Booked Net P&L",
    kpi_margin_label: "Available Margin",
    kpi_charges_label: "Total Est. Charges",
    used_margin_prefix: "Used:",
    chart_title: "Equity Curve",
    chart_sub_fmt: (s, n) => `${s} · Recorded points: ${n}`,
    lg_equity: "Equity", lg_target: "Target", lg_base: "Starting Capital", lg_dd: "Max DD",
    tooltip_equity: "Equity", tooltip_pnl: "Net P&L",
    stage_PHASE1: "Phase 1 Evaluation", stage_PHASE2: "Phase 2 Verification", stage_FUNDED: "Funded Account",
    stage_sub_eval: (pct) => `Target: +${pct}%`, stage_sub_funded: (s) => `${s}% Profit Split`,
    stage_chip_current: "Current", stage_chip_done: "Passed", stage_chip_locked: "Locked", stage_chip_funded: "Active",
    risk_panel_title: "Profit Target & Drawdown Meters",
    status_active: "Active", status_warning: "Warning (75%+ used)", status_breached: "Account Breached",
    status_passed: "Eligible for Promotion!", status_wait_days: "Target Hit — Rules Pending", status_funded: "Funded (Active)",
    meter_target_title: (s) => `${s} Target Progress (Net P&L)`,
    meter_daily_title: "Daily Drawdown Used (4%)", meter_max_title: "Max Drawdown Used (8% Static)",
    reached_word: "reached", used_word: "used", remaining_word: "remaining",
    funded_box_title: "Funded Account — Payout Request",
    funded_split_fmt: (p) => `${p}% Split`,
    funded_current_profit: "Current Net Profit", funded_trader_share: "Eligible Payout Share",
    funded_total_logged: "Total Payouts Logged",
    btn_log_payout: "Log Payout & Get Certificate",
    days_tracker_title: "Daily Trading Days Tracker",
    days_sub_zero: "0 days required — eligible immediately on hitting target.",
    days_sub_fmt: (d, r) => `${d} / ${r} days completed`,
    btn_add_demo_day: "+1 Demo Day",
    days_empty: "No trading days recorded yet.",
    day_sim_tag: "Demo",
    promote_to_PHASE2: "Promote to Phase 2 →", promote_to_FUNDED: "Promote to Funded →",
    lbl_model: "Model", lbl_stage: "Current Stage", lbl_split: "Profit Split", lbl_fee: "Plan / Fee",
    model_2step_name: "2-Step Challenge", model_1step_name: "1-Step Challenge",
    order_panel_title: "Order Box",
    sel_empty_hint: "Select from Watchlist, Index Futures, or Option Chain.",
    type_equity: "Equity (NSE)", type_option_ce: "CALL Option (CE)", type_option_pe: "PUT Option (PE)", type_future: "Index Future",
    btn_side_buy: "BUY", btn_side_sell: "SELL",
    lbl_order_type: "Order Type", opt_market: "Market", opt_limit: "Limit",
    lbl_product: "Product Type",
    prod_mis_eq: "MIS (Intraday ~5x Leverage)", prod_cnc_eq: "CNC (Delivery 1x Cash)",
    prod_mis_opt: "MIS (Intraday Option)", prod_nrml_opt: "NRML (Carry-forward Option)",
    prod_mis_fut: "MIS (Intraday Future ~6%)", prod_nrml_fut: "NRML (Carry-forward Future ~12%)",
    lbl_qty_shares: "Quantity (Shares)", lbl_qty_lots: "Quantity (Lots)", lbl_limit_price: "Limit Price (₹)",
    lot_qty_hint: (l, s, tot, cap) => `${l} lots × ${s} = ${tot} units (plan cap: ${cap} lots)`,
    eq_qty_hint: (q) => `${q} shares`,
    sltp_box_title: "Stop Loss / Target (Optional)", lbl_sl_price: "Stop Loss (₹)", lbl_tp_price: "Target / TP (₹)",
    ph_optional: "Optional", sltp_modal_title: "Update SL / TP",
    lbl_order_value: "Order Value (Turnover)", lbl_req_margin: "Additional Margin Required", lbl_avail_margin_inline: "Available Margin",
    lbl_est_brokerage: "Est. Brokerage", lbl_est_taxes: "Est. STT + Taxes + GST", lbl_est_total_charges: "Total Est. Order Charges",
    details_charge_breakdown: "View charge breakdown",
    lbl_brokerage: "Brokerage", lbl_stt: "STT (Est.)", lbl_exch: "Exchange Txn Fee", lbl_sebi: "SEBI Fee", lbl_stamp: "Stamp Duty", lbl_gst: "GST (18%)",
    charge_note: "These are approximate rates; actual statutory and broker fees may vary.",
    place_btn_fmt: (s, sym) => `${s} — ${sym}`,
    place_btn_idle: "Select an Instrument First", place_btn_breached: "Account Breached — Orders Locked",
    msg_select_first: "Please select from Watchlist, Futures, or Option Chain first.",
    msg_breached_block: "New orders are locked after breach.",
    msg_invalid_qty: "Please enter a valid quantity (min 1).",
    msg_max_lots_cap: (cap, openNow) => `Lot cap exceeded! Max ${cap} total open F&O lots allowed for this plan (currently open: ${openNow}).`,
    msg_invalid_limit: "Please enter a valid Limit price.",
    msg_invalid_sl_buy: (p) => `For BUY, Stop Loss must be below ₹${p}.`,
    msg_invalid_sl_sell: (p) => `For SELL, Stop Loss must be above ₹${p}.`,
    msg_invalid_tp_buy: (p) => `For BUY, Target must be above ₹${p}.`,
    msg_invalid_tp_sell: (p) => `For SELL, Target must be below ₹${p}.`,
    msg_sltp_updated: (sym) => `Updated SL/TP for ${sym}.`,
    msg_sltp_removed: (sym) => `Removed SL/TP for ${sym}.`,
    msg_sl_hit: (sym, p) => `Stop Loss triggered! Closed ${sym} @ ₹${p}.`,
    msg_tp_hit: (sym, p) => `Target hit (TP)! Closed ${sym} @ ₹${p}.`,
    msg_two_min_rule: (sym, sec) => `2-Minute Rule! ${sym} closed in ${sec}s — profit disallowed (min 2 min hold required).`,
    msg_auto_squareoff: "3:15 PM IST Auto Square-Off: All open positions closed (no overnight holding).",
    msg_consistency_block: (pct, maxPct) => `Consistency Rule (${maxPct}%) pending! Best single day is ${pct}% of total profit. Spread profits across more days.`,
    msg_cnc_short_block: "CNC sells only existing long holdings. Switch to MIS for shorting.",
    msg_insufficient_margin: (r, a) => `Insufficient margin! Required: ${r}, Available: ${a}`,
    msg_order_filled: (s, sym, q, p) => `${s} filled: ${sym} (${q} @ ₹${p})`,
    msg_limit_placed: (s, sym, q, l) => `Limit pending: ${s} ${sym} (${q} @ ₹${l})`,
    msg_limit_filled_auto: (s, sym, q, p) => `Limit triggered: ${s} ${sym} (${q} @ ₹${p})`,
    msg_pos_closed: (sym) => `Closed position in ${sym}.`,
    msg_all_closed: "All open positions closed at market price.",
    msg_pending_cancelled: "Pending order cancelled.",
    msg_reset_done: "Demo account reset to Phase 1.",
    msg_shock_applied: (pct) => `Applied ${pct > 0 ? "+" : ""}${pct}% demo shock — MTM/SL/TP checked.`,
    msg_demo_day_added: (dt) => `Added simulated trading day: ${dt}`,
    msg_promoted: (st) => `Congratulations! Promoted to ${st} and certificate generated.`,
    msg_payout_need_profit: "Positive Net profit is required to log a payout.",
    msg_payout_logged: (amt) => `Payout logged: ${amt} — certificate generated!`,
    alert_breached_daily: "Daily Drawdown limit (4%) breached! Open positions closed and account locked.",
    alert_breached_max: "Max Drawdown limit (8%) breached! Open positions closed and account locked.",
    alert_ready_promote: (c, n) => `${c} target, days & 40% Consistency met! You can promote to ${n}.`,
    alert_wait_days: (c, l) => `${c} target hit, ${l} more trading day(s) required.`,
    alert_wait_consistency: (c, pct, maxPct) => `${c} target hit, but 40% Consistency Rule pending (Best Day: ${pct}% / Limit: ${maxPct}%).`,
    rule_consistency_lbl: "40% Consistency (Best Day)",
    rule_twomin_lbl: "2-Minute Rule",
    rule_lotcap_lbl: "Max F&O Lots",
    rule_sqoff_lbl: "Auto Square-Off",
    fut_title: "Index Futures (NIFTY & BANKNIFTY)",
    fut_note: "Near and Next Month contracts — click any row to load into the Order Box.",
    fut_margin_tag: "Margin: MIS ~6% · NRML ~12%",
    th_fut_contract: "Contract", th_fut_expiry: "Expiry", th_fut_spot: "Spot",
    th_fut_basis: "Basis", th_fut_lot: "Lot", th_fut_ltp: "Futures LTP (₹)", th_fut_margin: "Est. 1 Lot (MIS)",
    exp_near: "Nearest Expiry", exp_monthly: "Monthly Expiry", exp_next: "Next Month",
    watchlist_title: "Nifty 50 Watchlist (50 Stocks)",
    watchlist_note: "Click any stock to load into the Order Box.",
    search_placeholder: "Search stock (e.g., RELIANCE, TCS)...",
    sector_all: "All Sectors", sector_bank: "Banking & Finance", sector_it: "IT & Telecom",
    sector_auto: "Auto", sector_energy: "Energy, Infra & Defence",
    sector_fmcg: "FMCG, Pharma & Retail", sector_metals: "Metals, Cement & Paints",
    th_symbol: "Stock", th_ltp: "LTP (₹)", th_change: "Change",
    empty_watchlist: "No stocks match your search or sector filter.",
    oc_title: "Option Chain", oc_note: "Click any CE or PE LTP to load into the Order Box.",
    oc_spot_label: "Spot", oc_pcr_label: "PCR (OI)", oc_lot_label: "Lot Size",
    oc_calls: "CALLS (CE)", oc_strike: "STRIKE", oc_puts: "PUTS (PE)",
    th_oi: "OI", th_iv: "IV%", th_chg_pct: "Chg%", th_ltp_short: "LTP",
    tab_positions: "Open Positions", tab_pending: "Pending Orders", tab_trades: "Trade History", tab_charges: "Charges Summary",
    btn_close_all: "Close All Positions", btn_exit: "Exit", btn_cancel: "Cancel",
    th_pos_symbol: "Instrument", th_pos_prod: "Product", th_pos_qty: "Net Qty", th_pos_avg: "Avg Price",
    th_pos_ltp: "LTP", th_pos_sltp: "SL / TP", th_pos_margin: "Margin", th_pos_mtm: "Live MTM", th_action: "Action",
    th_pend_symbol: "Instrument", th_pend_side: "Side", th_pend_prod: "Product", th_pend_qty: "Qty",
    th_pend_limit: "Limit Price", th_pend_ltp: "Current LTP", th_pend_margin: "Blocked Margin",
    th_tr_time: "Time", th_tr_symbol: "Instrument", th_tr_action: "Close Side", th_tr_prod: "Product",
    th_tr_qty: "Qty", th_tr_entry: "Entry", th_tr_exit: "Exit", th_tr_gross: "Gross P&L", th_tr_chg: "Charges", th_tr_net: "Net P&L",
    empty_positions: "No open positions right now.", empty_pending: "No pending Limit orders.", empty_trades: "No closed trades yet.",
    chg_col_component: "Charge Component", chg_col_amount: "Est. Amount (₹)", chg_total_label: "Total Est. Charges",
    charges_disclaimer: "Note: Brokerage, STT, exchange fees, SEBI fee, stamp duty, and GST are approximate figures.",
    cert_modal_title: "Trader Certificate", cert_modal_sub: "Cloud-verified trader certificate preview.",
    cert_name_label: "Trader Name on Certificate", cert_name_placeholder: "Enter your name...", cert_default_trader: "Trader",
    cert_empty_msg: "No certificates unlocked yet. Pass Phase 1/2 or log a Funded payout to generate one.",
    btn_download_png: "Download PNG", btn_print_cert: "Print", btn_clear_certs: "Clear All Certificates",
    cert_tab_PHASE1_PASS: "Phase 1 Passed", cert_tab_PHASE2_PASS: "Phase 2 Passed", cert_tab_DEMO_PAYOUT: "Payout",
    cert_title_PHASE1_PASS: "PHASE 1 PASSED CERTIFICATE", cert_title_PHASE2_PASS: "PHASE 2 PASSED CERTIFICATE", cert_title_DEMO_PAYOUT: "PAYOUT CERTIFICATE",
    cert_subtitle: "This is to proudly certify that",
    cert_body_pass: (st, m, cap, pnl, d) => `Completed ${st} in the ${m} (${cap}) with ${pnl} Net Profit across ${d} day(s).`,
    cert_body_payout: (cap, pay, sp, g) => `Logged a ${pay} payout (${sp}% split of ${g} profit) on a ${cap} Funded account.`,
    cert_label_date: "Date", cert_label_id: "Certificate ID", cert_label_sign: "Issued By", cert_sign_value: "IndiaProp Sim",
    footer_note: "IndiaProp Sim Trading Terminal · All trades and risk rules sync securely to the cloud.",
    meta_equity: (n) => `${n} · NSE`,
    meta_option: (i, e, l, oi, iv) => `${i} (${e}) · Lot: ${l} · OI: ${oi} · IV: ${iv}%`,
    meta_future: (i, e, l, sp, oi) => `${i} Future (${e}) · Lot: ${l} · Spot: ₹${sp} · OI: ${oi}`,
    meta_sltp_pos: (side, avg, ltp) => `${side} · Avg: ₹${avg} · Live LTP: ₹${ltp}`
  }
};

function buildPlanFromCapital(capital, planName = null) {
  const cap = Number(capital) > 0 ? Number(capital) : 500000;
  return {
    modelKey: "2step",
    modelNameKey: "model_2step_name",
    planName: planName || `₹${(cap / 100000).toFixed(0)} Lakh Evaluation`,
    capital: cap,
    phase1Pct: OWNER_RULES.phase1Pct,
    phase1TargetAmt: Math.round((cap * OWNER_RULES.phase1Pct) / 100),
    phase2Pct: OWNER_RULES.phase2Pct,
    phase2TargetAmt: Math.round((cap * OWNER_RULES.phase2Pct) / 100),
    dailyDdPct: OWNER_RULES.dailyDdPct,
    dailyDdAmt: Math.round((cap * OWNER_RULES.dailyDdPct) / 100),
    maxDdPct: OWNER_RULES.maxDdPct,
    maxDdAmt: Math.round((cap * OWNER_RULES.maxDdPct) / 100),
    minDays: OWNER_RULES.minDays,
    profitSplit: OWNER_RULES.profitSplit,
    totalFee: 0,
    savedAt: null
  };
}

function getMaxLotsForPlan(capital) {
  const cap = Number(capital) || 500000;
  if (cap <= 100000) return 2;
  if (cap <= 500000) return 5;
  if (cap <= 1000000) return 10;
  return 20;
}

const DEFAULT_PLAN = buildPlanFromCapital(500000);

const CHARGE_RATES = {
  equityCncBrokerageFlat: 0, equityMisBrokerageFlat: 20, optionBrokerageFlat: 20, futureBrokerageFlat: 20,
  sttEquityCncBoth: 0.001, sttEquityMisSell: 0.00025, sttOptionSell: 0.001, sttFutureSell: 0.0002,
  exchEquity: 0.0000297, exchOption: 0.00035, exchFuture: 0.0000173,
  sebiTurnover: 0.000001,
  stampEquityCncBuy: 0.00015, stampEquityMisBuy: 0.00003, stampOptionBuy: 0.00003, stampFutureBuy: 0.00002,
  gstRate: 0.18
};

const EQUITY_MIS_LEVERAGE = 5;
const OPTION_SELL_MARGIN_PCT_NRML = 0.06;
const OPTION_SELL_MARGIN_PCT_MIS = 0.035;
const FUTURE_MARGIN_PCT_NRML = 0.12;
const FUTURE_MARGIN_PCT_MIS = 0.06;
const MAX_EQUITY_POINTS = 100;
const STORAGE_KEY_TRADING = "indiaPropTradingState_v6";

const SAMPLE_STOCKS_BASE = [
  { symbol: "RELIANCE", name: "Reliance Industries", sector: "energy", base: 1295 },
  { symbol: "HDFCBANK", name: "HDFC Bank", sector: "bank", base: 1740 },
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "it", base: 4080 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", sector: "it", base: 1620 },
  { symbol: "ICICIBANK", name: "ICICI Bank", sector: "bank", base: 1285 },
  { symbol: "SBIN", name: "State Bank of India", sector: "bank", base: 830 },
  { symbol: "INFY", name: "Infosys", sector: "it", base: 1860 },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", sector: "fmcg", base: 2420 },
  { symbol: "ITC", name: "ITC Ltd", sector: "fmcg", base: 472 },
  { symbol: "LT", name: "Larsen & Toubro", sector: "energy", base: 3610 },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", sector: "bank", base: 1795 },
  { symbol: "AXISBANK", name: "Axis Bank", sector: "bank", base: 1145 },
  { symbol: "BAJFINANCE", name: "Bajaj Finance", sector: "bank", base: 6950 },
  { symbol: "MARUTI", name: "Maruti Suzuki India", sector: "auto", base: 11420 },
  { symbol: "M&M", name: "Mahindra & Mahindra", sector: "auto", base: 2980 },
  { symbol: "SUNPHARMA", name: "Sun Pharma", sector: "fmcg", base: 1815 },
  { symbol: "TITAN", name: "Titan Company", sector: "fmcg", base: 3340 },
  { symbol: "HCLTECH", name: "HCL Technologies", sector: "it", base: 1875 },
  { symbol: "NTPC", name: "NTPC Ltd", sector: "energy", base: 355 },
  { symbol: "ONGC", name: "ONGC", sector: "energy", base: 252 },
  { symbol: "POWERGRID", name: "Power Grid Corp", sector: "energy", base: 318 },
  { symbol: "ASIANPAINT", name: "Asian Paints", sector: "metals", base: 2430 },
  { symbol: "ULTRACEMCO", name: "UltraTech Cement", sector: "metals", base: 11350 },
  { symbol: "ADANIPORTS", name: "Adani Ports", sector: "energy", base: 1210 },
  { symbol: "ADANIENT", name: "Adani Enterprises", sector: "energy", base: 2460 },
  { symbol: "BAJAJFINSV", name: "Bajaj Finserv", sector: "bank", base: 1645 },
  { symbol: "BAJAJ-AUTO", name: "Bajaj Auto", sector: "auto", base: 9280 },
  { symbol: "COALINDIA", name: "Coal India", sector: "metals", base: 405 },
  { symbol: "WIPRO", name: "Wipro", sector: "it", base: 298 },
  { symbol: "TECHM", name: "Tech Mahindra", sector: "it", base: 1685 },
  { symbol: "NESTLEIND", name: "Nestle India", sector: "fmcg", base: 2245 },
  { symbol: "JSWSTEEL", name: "JSW Steel", sector: "metals", base: 938 },
  { symbol: "TATASTEEL", name: "Tata Steel", sector: "metals", base: 146 },
  { symbol: "HINDALCO", name: "Hindalco Industries", sector: "metals", base: 642 },
  { symbol: "GRASIM", name: "Grasim Industries", sector: "metals", base: 2580 },
  { symbol: "CIPLA", name: "Cipla", sector: "fmcg", base: 1490 },
  { symbol: "DRREDDY", name: "Dr. Reddy's Labs", sector: "fmcg", base: 1265 },
  { symbol: "APOLLOHOSP", name: "Apollo Hospitals", sector: "fmcg", base: 6940 },
  { symbol: "EICHERMOT", name: "Eicher Motors", sector: "auto", base: 4860 },
  { symbol: "HEROMOTOCO", name: "Hero MotoCorp", sector: "auto", base: 4540 },
  { symbol: "TRENT", name: "Trent Ltd", sector: "fmcg", base: 6780 },
  { symbol: "BEL", name: "Bharat Electronics", sector: "energy", base: 295 },
  { symbol: "SHRIRAMFIN", name: "Shriram Finance", sector: "bank", base: 2920 },
  { symbol: "INDUSINDBK", name: "IndusInd Bank", sector: "bank", base: 985 },
  { symbol: "BPCL", name: "Bharat Petroleum", sector: "energy", base: 296 },
  { symbol: "TATACONSUM", name: "Tata Consumer Products", sector: "fmcg", base: 942 },
  { symbol: "SBILIFE", name: "SBI Life Insurance", sector: "bank", base: 1455 },
  { symbol: "HDFCLIFE", name: "HDFC Life Insurance", sector: "bank", base: 632 },
  { symbol: "BRITANNIA", name: "Britannia Industries", sector: "fmcg", base: 4890 },
  { symbol: "DIVISLAB", name: "Divi's Laboratories", sector: "fmcg", base: 5890 }
];

const INDEX_CONFIG = {
  NIFTY: { baseSpot: 24000, spot: 24000, step: 50, demoLotSize: 75, baseAtmPremium: 145, baseIV: 13.5, baseOI: 1650000 },
  BANKNIFTY: { baseSpot: 52000, spot: 52000, step: 100, demoLotSize: 30, baseAtmPremium: 360, baseIV: 15.8, baseOI: 920000 }
};

function initFutures() {
  const specs = [
    { id: "NIFTY_NEAR", index: "NIFTY", expiry: "near", label: "NIFTY FUT (Near)", basisPct: 0.0028, oi: 11800000 },
    { id: "NIFTY_NEXT", index: "NIFTY", expiry: "next", label: "NIFTY FUT (Next)", basisPct: 0.0065, oi: 2950000 },
    { id: "BANKNIFTY_NEAR", index: "BANKNIFTY", expiry: "near", label: "BANKNIFTY FUT (Near)", basisPct: 0.0032, oi: 2850000 },
    { id: "BANKNIFTY_NEXT", index: "BANKNIFTY", expiry: "next", label: "BANKNIFTY FUT (Next)", basisPct: 0.0072, oi: 840000 }
  ];
  return specs.map((sp) => {
    const base = Number((INDEX_CONFIG[sp.index].baseSpot * (1 + sp.basisPct)).toFixed(2));
    return { ...sp, baseBasisPct: sp.basisPct, prevClose: base, ltp: base };
  });
}

function getISTTimeParts() {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    return { isoDate: `${map.year}-${map.month}-${map.day}`, hour: Number(map.hour), minute: Number(map.minute) };
  } catch {
    const n = new Date();
    return {
      isoDate: `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`,
      hour: n.getHours(),
      minute: n.getMinutes()
    };
  }
}

function getTodayISO() { return getISTTimeParts().isoDate; }

function nowTimeShort() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
}

function loadSavedPlan() {
  try {
    const raw = localStorage.getItem("indiaPropSelectedPlan");
    if (!raw) return { plan: { ...DEFAULT_PLAN }, isDefault: true };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.capital !== "number" || parsed.capital <= 0) {
      return { plan: { ...DEFAULT_PLAN }, isDefault: true };
    }
    return { plan: { ...buildPlanFromCapital(parsed.capital, parsed.planName), ...parsed, minDays: OWNER_RULES.minDays }, isDefault: false };
  } catch {
    return { plan: { ...DEFAULT_PLAN }, isDefault: true };
  }
}

function getPlanSignature(p) { return `${p.capital}_${p.modelKey}_${p.savedAt || "default"}`; }

function initStocks() {
  return SAMPLE_STOCKS_BASE.map((s, idx) => {
    const seed = ((idx % 7) - 3) * 0.004;
    return { symbol: s.symbol, name: s.name, sector: s.sector, prevClose: s.base, ltp: Number((s.base * (1 + seed)).toFixed(2)) };
  });
}

function buildOptionBook(indexKey, expiryKey) {
  const cfg = INDEX_CONFIG[indexKey];
  const expMult = expiryKey === "monthly" ? 1.4 : 1.0;
  const atm = Math.round(cfg.baseSpot / cfg.step) * cfg.step;
  const rows = [];
  for (let i = -8; i <= 8; i++) {
    const strike = atm + i * cfg.step;
    const dist = Math.abs(i);
    const timeVal = Math.max(8, cfg.baseAtmPremium * Math.exp(-dist / 4.0)) * expMult;
    const ceBase = Number((Math.max(0, cfg.spot - strike) + timeVal).toFixed(2));
    const peBase = Number((Math.max(0, strike - cfg.spot) + timeVal).toFixed(2));
    rows.push({
      strike, isAtm: strike === atm,
      ce: { baseLtp: ceBase, ltp: ceBase, oi: Math.round(cfg.baseOI * Math.exp(-dist / 3.4) * (strike >= cfg.spot ? 1.25 : 0.72)), iv: Number((cfg.baseIV + dist * 0.4 * (i < 0 ? 1.15 : 1)).toFixed(1)), timeVal },
      pe: { baseLtp: peBase, ltp: peBase, oi: Math.round(cfg.baseOI * Math.exp(-dist / 3.4) * (strike <= cfg.spot ? 1.28 : 0.74)), iv: Number((cfg.baseIV + dist * 0.4 * (i < 0 ? 1.15 : 1)).toFixed(1)), timeVal }
    });
  }
  return rows;
}

function initAllOptionBooks() {
  return {
    "NIFTY:near": buildOptionBook("NIFTY", "near"),
    "NIFTY:monthly": buildOptionBook("NIFTY", "monthly"),
    "BANKNIFTY:near": buildOptionBook("BANKNIFTY", "near"),
    "BANKNIFTY:monthly": buildOptionBook("BANKNIFTY", "monthly")
  };
}

function emptyChargeTotals() { return { brokerage: 0, stt: 0, exch: 0, sebi: 0, stamp: 0, gst: 0, total: 0 }; }
function freshEquityHistory(capital) { return [{ t: nowTimeShort(), equity: capital, pnl: 0 }]; }

function loadTradingState(sig) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TRADING);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.planSignature === sig ? parsed : null;
  } catch {
    return null;
  }
}

const loaded = loadSavedPlan();
const planSig = getPlanSignature(loaded.plan);
const savedTrading = loadTradingState(planSig);
const savedLang = localStorage.getItem("indiaPropLang");

let cloudHydrated = false;

const state = {
  lang: savedLang === "en" ? "en" : "mr",
  cloudAccount: null,
  plan: loaded.plan,
  isDefaultPlan: loaded.isDefault,
  planSignature: planSig,
  stage: savedTrading && savedTrading.stage ? savedTrading.stage : "PHASE1",
  stocks: initStocks(),
  futures: initFutures(),
  optionBooks: initAllOptionBooks(),
  searchQuery: "",
  sectorFilter: "all",
  activeIndex: "NIFTY",
  activeExpiry: "near",
  activeTab: "positions",
  selected: { kind: "equity", symbol: "RELIANCE" },
  orderSide: "BUY",
  orderType: "MARKET",
  product: "MIS",
  qtyInput: 10,
  positions: savedTrading ? savedTrading.positions || [] : [],
  pendingOrders: savedTrading ? savedTrading.pendingOrders || [] : [],
  closedTrades: savedTrading ? savedTrading.closedTrades || [] : [],
  realizedGrossPnl: savedTrading ? savedTrading.realizedGrossPnl || 0 : 0,
  chargeTotals: savedTrading && savedTrading.chargeTotals ? savedTrading.chargeTotals : emptyChargeTotals(),
  breached: savedTrading ? Boolean(savedTrading.breached) : false,
  breachReason: savedTrading ? savedTrading.breachReason || null : null,
  tradingDays: savedTrading && Array.isArray(savedTrading.tradingDays) ? savedTrading.tradingDays : [],
  dayStartAnchor: savedTrading && savedTrading.dayStartAnchor ? savedTrading.dayStartAnchor : { date: getTodayISO(), base: loaded.plan.capital },
  twoMinViolations: savedTrading ? Number(savedTrading.twoMinViolations || 0) : 0,
  lastSquareOffDate: savedTrading ? savedTrading.lastSquareOffDate || null : null,
  equityHistory: savedTrading && Array.isArray(savedTrading.equityHistory) && savedTrading.equityHistory.length > 0 ? savedTrading.equityHistory : freshEquityHistory(loaded.plan.capital),
  certificates: savedTrading && Array.isArray(savedTrading.certificates) ? savedTrading.certificates : [],
  demoPayouts: savedTrading && Array.isArray(savedTrading.demoPayouts) ? savedTrading.demoPayouts : [],
  traderName: savedTrading && typeof savedTrading.traderName === "string" ? savedTrading.traderName : "",
  activeCertIndex: 0,
  editingPosRef: null,
  chartCoords: [],
  feedback: { type: "", textFn: null },
  simRunning: true,
  tickTimer: null
};

// =========================================================================
// CLOUD SYNC (SUPABASE <-> DASHBOARD.JS)
// =========================================================================
function buildTradingSnapshot() {
  return {
    planSignature: state.planSignature,
    stage: state.stage,
    positions: state.positions,
    pendingOrders: state.pendingOrders,
    orders: state.pendingOrders,
    closedTrades: state.closedTrades,
    history: state.closedTrades,
    realizedGrossPnl: state.realizedGrossPnl,
    chargeTotals: state.chargeTotals,
    breached: state.breached,
    breachReason: state.breachReason,
    tradingDays: state.tradingDays,
    dayStartAnchor: state.dayStartAnchor,
    twoMinViolations: state.twoMinViolations,
    lastSquareOffDate: state.lastSquareOffDate,
    equityHistory: state.equityHistory,
    equityCurve: state.equityHistory,
    certificates: state.certificates,
    demoPayouts: state.demoPayouts,
    traderName: state.traderName
  };
}

function persistTradingState(immediate = false) {
  const snapshot = buildTradingSnapshot();
  try {
    localStorage.setItem(STORAGE_KEY_TRADING, JSON.stringify(snapshot));
  } catch { /* ignore quota error */ }

  // क्लाउड अकाउंट लोड झाल्यावरच Supabase वर सिंक करा
  if (cloudHydrated && window.IPS_CLOUD && window.IPS_CLOUD.account) {
    const m = computeAccountMetrics();
    window.IPS_CLOUD.saveState({
      current_balance: m.equity,
      status: state.breached ? "breached" : "active",
      trading_state: snapshot
    }, immediate);
  }
}

function hydrateFromCloudAccount(acc) {
  if (!acc) return;
  state.cloudAccount = acc;
  const startCap = Number(acc.starting_balance) || 500000;
  state.plan = buildPlanFromCapital(startCap, acc.plan_name);
  state.plan.loginId = acc.login_id;
  state.isDefaultPlan = false;
  state.planSignature = `CLOUD_${acc.login_id}`;

  const ts = acc.trading_state && typeof acc.trading_state === "object" ? acc.trading_state : {};
  state.stage = ts.stage || "PHASE1";
  state.positions = Array.isArray(ts.positions) ? ts.positions : [];
  state.pendingOrders = Array.isArray(ts.pendingOrders) ? ts.pendingOrders : (Array.isArray(ts.orders) ? ts.orders : []);
  state.closedTrades = Array.isArray(ts.closedTrades) ? ts.closedTrades : (Array.isArray(ts.history) ? ts.history : []);
  state.realizedGrossPnl = Number(ts.realizedGrossPnl || 0);
  state.chargeTotals = ts.chargeTotals && typeof ts.chargeTotals === "object"
    ? { ...emptyChargeTotals(), ...ts.chargeTotals }
    : emptyChargeTotals();
  state.breached = acc.status === "breached" || acc.status === "suspended" || Boolean(ts.breached);
  state.breachReason = ts.breachReason || (acc.status === "breached" ? "max" : null);
  state.tradingDays = Array.isArray(ts.tradingDays) ? ts.tradingDays : [];
  state.twoMinViolations = Number(ts.twoMinViolations || 0);
  state.lastSquareOffDate = ts.lastSquareOffDate || null;
  state.certificates = Array.isArray(ts.certificates) ? ts.certificates : [];
  state.demoPayouts = Array.isArray(ts.demoPayouts) ? ts.demoPayouts : [];
  state.traderName = ts.traderName || acc.trader_name || "";

  const eqArr = Array.isArray(ts.equityHistory) && ts.equityHistory.length > 0
    ? ts.equityHistory
    : (Array.isArray(ts.equityCurve) && ts.equityCurve.length > 0 ? ts.equityCurve : freshEquityHistory(startCap));
  state.equityHistory = eqArr;

  const today = getTodayISO();
  if (ts.dayStartAnchor && ts.dayStartAnchor.date === today && Number(ts.dayStartAnchor.base) > 0) {
    state.dayStartAnchor = { date: today, base: Number(ts.dayStartAnchor.base) };
  } else {
    const m = computeAccountMetrics();
    const bal = round2(startCap + state.realizedGrossPnl - state.chargeTotals.total);
    state.dayStartAnchor = { date: today, base: Math.max(bal, m.equity) };
  }

  cloudHydrated = true;
  applyOwnerUiVisibility();
  renderQtyChips();
  renderAll();
}

function applyOwnerUiVisibility() {
  const showTest = OWNER_RULES.allowDemoTestTools;
  ["btn-reset-account", "banner-reset-btn", "btn-add-demo-day", "btn-shock-down", "btn-shock-up", "btn-edit-plan"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === "btn-edit-plan" && state.cloudAccount) {
      el.classList.add("hidden");
    } else if (!showTest) {
      el.classList.add("hidden");
    }
  });
}

function t() { return DASH_I18N[state.lang]; }
function round2(n) { return Number(Number(n).toFixed(2)); }
function formatINR(a, withSign = false, dec = 0) {
  const abs = Math.abs(a).toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return a < 0 ? `-₹${abs}` : withSign && a > 0 ? `+₹${abs}` : `₹${abs}`;
}
function formatCompactINR(a) {
  const abs = Math.abs(a), s = a < 0 ? "-" : "";
  if (abs >= 100000) return `${s}₹${(abs / 100000).toFixed(2)}L`;
  if (abs >= 1000) return `${s}₹${(abs / 1000).toFixed(1)}K`;
  return `${s}₹${Math.round(abs)}`;
}
function formatPrice(v) { return Number(v).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function formatCompactOI(v) { return v >= 100000 ? `${(v / 100000).toFixed(2)}L` : v >= 1000 ? `${(v / 1000).toFixed(1)}K` : String(v); }
function formatSignedPct(v) { return `${v > 0 ? "+" : ""}${v.toFixed(2)}%`; }

function getStageRules() {
  const p = state.plan;
  if (state.stage === "PHASE1") return { stageKey: "PHASE1", targetAmt: p.phase1TargetAmt, targetPct: p.phase1Pct, dailyDdAmt: p.dailyDdAmt, maxDdAmt: p.maxDdAmt, minDays: p.minDays, nextStage: p.phase2Pct > 0 ? "PHASE2" : "FUNDED", hasTarget: true };
  if (state.stage === "PHASE2") return { stageKey: "PHASE2", targetAmt: p.phase2TargetAmt, targetPct: p.phase2Pct, dailyDdAmt: p.dailyDdAmt, maxDdAmt: p.maxDdAmt, minDays: p.minDays, nextStage: "FUNDED", hasTarget: true };
  return { stageKey: "FUNDED", targetAmt: 0, targetPct: 0, dailyDdAmt: p.dailyDdAmt, maxDdAmt: p.maxDdAmt, minDays: 0, nextStage: null, hasTarget: false };
}

function setFeedback(type, textFn) { state.feedback = { type, textFn }; renderFeedback(); }
function renderFeedback() {
  const el = document.getElementById("order-feedback");
  if (!el) return;
  el.textContent = state.feedback.textFn ? state.feedback.textFn(t()) : "";
  el.className = state.feedback.textFn ? `order-feedback ${state.feedback.type}` : "order-feedback";
}

function getQuickSlTpPcts(kind) {
  if (kind === "option") return { sl: 10, tp: 20 };
  if (kind === "future") return { sl: 1, tp: 2 };
  return { sl: 2, tp: 4 };
}

function getInstrumentInfo(ref) {
  if (!ref) return null;
  if (ref.kind === "equity") {
    const s = state.stocks.find((x) => x.symbol === ref.symbol);
    if (!s) return null;
    const chg = s.ltp - s.prevClose;
    return { kind: "equity", instrumentKey: `EQ:${s.symbol}`, symbol: s.symbol, name: s.name, ltp: s.ltp, prevClose: s.prevClose, chg, chgPct: (chg / s.prevClose) * 100, lotSize: 1, spot: s.ltp };
  }
  if (ref.kind === "future") {
    const f = state.futures.find((x) => x.id === ref.futId);
    if (!f) return null;
    const cfg = INDEX_CONFIG[f.index], chg = f.ltp - f.prevClose;
    return { kind: "future", instrumentKey: `FUT:${f.id}`, futId: f.id, index: f.index, expiry: f.expiry, symbol: f.label, ltp: f.ltp, prevClose: f.prevClose, chg, chgPct: (chg / f.prevClose) * 100, oi: f.oi, lotSize: cfg.demoLotSize, spot: cfg.spot };
  }
  const bookKey = ref.bookKey || `${ref.index}:${ref.expiry}`;
  const book = state.optionBooks[bookKey];
  const row = book ? book.find((r) => r.strike === ref.strike) : null;
  if (!row) return null;
  const opt = row[ref.side], cfg = INDEX_CONFIG[ref.index];
  return {
    kind: "option", instrumentKey: `OPT:${ref.index}:${ref.expiry}:${ref.strike}:${ref.side}`, bookKey,
    index: ref.index, expiry: ref.expiry, strike: ref.strike, side: ref.side,
    symbol: `${ref.index} ${ref.expiry === "monthly" ? "M" : "W"} ${ref.strike} ${ref.side.toUpperCase()}`,
    ltp: opt.ltp, baseLtp: opt.baseLtp, chgPct: ((opt.ltp - opt.baseLtp) / opt.baseLtp) * 100,
    oi: opt.oi, iv: opt.iv, lotSize: cfg.demoLotSize, spot: cfg.spot
  };
}

function calculateCharges({ kind, product, side, price, qty }) {
  const turnover = Math.max(0, price * qty);
  let brokerage = 0, stt = 0, exch = 0, stamp = 0;
  if (kind === "equity") {
    if (product === "CNC") {
      brokerage = CHARGE_RATES.equityCncBrokerageFlat;
      stt = turnover * CHARGE_RATES.sttEquityCncBoth;
      stamp = side === "BUY" ? turnover * CHARGE_RATES.stampEquityCncBuy : 0;
    } else {
      brokerage = CHARGE_RATES.equityMisBrokerageFlat;
      stt = side === "SELL" ? turnover * CHARGE_RATES.sttEquityMisSell : 0;
      stamp = side === "BUY" ? turnover * CHARGE_RATES.stampEquityMisBuy : 0;
    }
    exch = turnover * CHARGE_RATES.exchEquity;
  } else if (kind === "future") {
    brokerage = CHARGE_RATES.futureBrokerageFlat;
    stt = side === "SELL" ? turnover * CHARGE_RATES.sttFutureSell : 0;
    exch = turnover * CHARGE_RATES.exchFuture;
    stamp = side === "BUY" ? turnover * CHARGE_RATES.stampFutureBuy : 0;
  } else {
    brokerage = CHARGE_RATES.optionBrokerageFlat;
    stt = side === "SELL" ? turnover * CHARGE_RATES.sttOptionSell : 0;
    exch = turnover * CHARGE_RATES.exchOption;
    stamp = side === "BUY" ? turnover * CHARGE_RATES.stampOptionBuy : 0;
  }
  const sebi = turnover * CHARGE_RATES.sebiTurnover;
  const b = round2(brokerage), s = round2(stt), e = round2(exch), sb = round2(sebi), st = round2(stamp);
  const gst = round2((b + e + sb) * CHARGE_RATES.gstRate);
  return { turnover: round2(turnover), brokerage: b, stt: s, exch: e, sebi: sb, stamp: st, gst, total: round2(b + s + e + sb + st + gst) };
}

function getPerUnitMargin({ kind, product, side, price, spot }) {
  if (kind === "equity") return product === "CNC" ? price : price / EQUITY_MIS_LEVERAGE;
  if (kind === "future") return price * (product === "MIS" ? FUTURE_MARGIN_PCT_MIS : FUTURE_MARGIN_PCT_NRML);
  return side === "BUY" ? price : spot * (product === "MIS" ? OPTION_SELL_MARGIN_PCT_MIS : OPTION_SELL_MARGIN_PCT_NRML);
}

function findPosition(instrumentKey, product) {
  return state.positions.find((p) => p.instrumentKey === instrumentKey && p.product === product);
}

function getTotalOpenFnoLots() {
  return state.positions.reduce((sum, p) => {
    if (p.kind === "equity") return sum;
    const info = getInstrumentInfo(p.ref);
    const lotSize = info ? info.lotSize : 1;
    return sum + Math.ceil(Math.abs(p.qty) / lotSize);
  }, 0);
}

function calculateExtraMargin(info, product, side, price, totalUnits) {
  const existing = findPosition(info.instrumentKey, product);
  const signedOrder = side === "BUY" ? totalUnits : -totalUnits;
  let openingQty = totalUnits;
  if (existing && Math.sign(existing.qty) !== Math.sign(signedOrder)) {
    openingQty = Math.max(0, totalUnits - Math.min(Math.abs(existing.qty), totalUnits));
  }
  return openingQty <= 0 ? 0 : round2(getPerUnitMargin({ kind: info.kind, product, side, price, spot: info.spot }) * openingQty);
}

function parseOptionalPrice(raw) {
  if (raw === null || raw === undefined || String(raw).trim() === "") return { valid: true, value: null };
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? { valid: true, value: round2(n) } : { valid: false, value: null };
}

function validateSlTp(side, refPrice, slRaw, tpRaw) {
  const slP = parseOptionalPrice(slRaw), tpP = parseOptionalPrice(tpRaw);
  if (!slP.valid) return { ok: false, errFn: (d) => side === "BUY" ? d.msg_invalid_sl_buy(formatPrice(refPrice)) : d.msg_invalid_sl_sell(formatPrice(refPrice)) };
  if (!tpP.valid) return { ok: false, errFn: (d) => side === "BUY" ? d.msg_invalid_tp_buy(formatPrice(refPrice)) : d.msg_invalid_tp_sell(formatPrice(refPrice)) };
  if (slP.value !== null) {
    if (side === "BUY" && slP.value >= refPrice) return { ok: false, errFn: (d) => d.msg_invalid_sl_buy(formatPrice(refPrice)) };
    if (side === "SELL" && slP.value <= refPrice) return { ok: false, errFn: (d) => d.msg_invalid_sl_sell(formatPrice(refPrice)) };
  }
  if (tpP.value !== null) {
    if (side === "BUY" && tpP.value <= refPrice) return { ok: false, errFn: (d) => d.msg_invalid_tp_buy(formatPrice(refPrice)) };
    if (side === "SELL" && tpP.value >= refPrice) return { ok: false, errFn: (d) => d.msg_invalid_tp_sell(formatPrice(refPrice)) };
  }
  return { ok: true, slPrice: slP.value, tpPrice: tpP.value };
}

function computeAccountMetrics() {
  let unrealizedPnl = 0, posMargin = 0;
  state.positions.forEach((pos) => {
    const live = getInstrumentInfo(pos.ref);
    const ltp = live ? live.ltp : pos.avgPrice;
    pos.liveLtp = ltp;
    pos.unrealizedPnl = round2((ltp - pos.avgPrice) * pos.qty);
    unrealizedPnl += pos.unrealizedPnl;
    posMargin += pos.marginBlocked;
  });
  const pendingMargin = state.pendingOrders.reduce((s, o) => s + o.marginBlocked, 0);
  const usedMargin = round2(posMargin + pendingMargin);
  const totalCharges = round2(state.chargeTotals.total);
  const realizedNetClosed = round2(state.closedTrades.reduce((s, tr) => s + tr.netPnl, 0));
  const netPnl = round2(state.realizedGrossPnl + unrealizedPnl - totalCharges);
  const balance = round2(state.plan.capital + state.realizedGrossPnl - totalCharges);
  const equity = round2(state.plan.capital + netPnl);

  // नवीन दिवस सुरू झाल्यावर Daily DD आधार (Balance किंवा Equity — जे जास्त असेल ते) सेट करा
  const today = getTodayISO();
  if (!state.dayStartAnchor || state.dayStartAnchor.date !== today) {
    state.dayStartAnchor = { date: today, base: Math.max(balance, equity) };
  }
  const dailyLoss = round2(Math.max(0, state.dayStartAnchor.base - equity));
  const maxOverallLoss = round2(Math.max(0, state.plan.capital - equity));

  const effectiveBal = balance + Math.min(0, unrealizedPnl);
  return {
    unrealizedPnl: round2(unrealizedPnl),
    realizedNetClosed,
    totalCharges,
    netPnl,
    balance,
    equity,
    dailyLoss,
    maxOverallLoss,
    usedMargin,
    availableMargin: round2(Math.max(0, effectiveBal - usedMargin))
  };
}

// =========================================================================
// 40% BEST DAY CONSISTENCY RULE CALCULATOR
// =========================================================================
function getConsistencyStats(metrics) {
  const dailyNet = {};
  state.closedTrades.forEach((tr) => {
    const dt = tr.tradeDate || getTodayISO();
    dailyNet[dt] = round2((dailyNet[dt] || 0) + Number(tr.netPnl || 0));
  });
  // सध्याचा ओपन MTM आजच्या दिवसाच्या नफ्यात पकडून लाईव्ह अंदाज दाखवा
  const today = getTodayISO();
  if (metrics.unrealizedPnl !== 0) {
    dailyNet[today] = round2((dailyNet[today] || 0) + metrics.unrealizedPnl);
  }
  const totalProfit = Math.max(0, metrics.netPnl);
  const bestDayProfit = Math.max(0, ...Object.values(dailyNet), 0);
  if (totalProfit <= 0) {
    return { bestDayProfit: 0, bestDayPct: 0, passed: true };
  }
  const bestDayPct = round2((bestDayProfit / totalProfit) * 100);
  return {
    bestDayProfit,
    bestDayPct,
    passed: bestDayPct <= OWNER_RULES.consistencyMaxPct
  };
}

function recordTradingDay(simulated = false) {
  let targetDate = getTodayISO();
  if (simulated) {
    let base = new Date(targetDate + "T00:00:00");
    if (state.tradingDays.length > 0) {
      const last = new Date(state.tradingDays[state.tradingDays.length - 1].date + "T00:00:00");
      if (!Number.isNaN(last.getTime()) && last >= base) base = last;
    }
    base.setDate(base.getDate() + 1);
    targetDate = `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}-${String(base.getDate()).padStart(2, "0")}`;
  }
  if (!state.tradingDays.some((x) => x.date === targetDate)) {
    state.tradingDays.push({ date: targetDate, simulated });
    state.tradingDays.sort((a, b) => a.date.localeCompare(b.date));
  }
  return targetDate;
}

function recordEquityPoint(force = false) {
  const m = computeAccountMetrics();
  const last = state.equityHistory[state.equityHistory.length - 1];
  if (!force && last && Math.abs(m.equity - last.equity) < 1) return;
  state.equityHistory.push({ t: nowTimeShort(), equity: m.equity, pnl: m.netPnl });
  if (state.equityHistory.length > MAX_EQUITY_POINTS) state.equityHistory.splice(1, 1);
}

function addChargesToTotals(c) {
  ["brokerage", "stt", "exch", "sebi", "stamp", "gst", "total"].forEach((k) => {
    state.chargeTotals[k] = round2(state.chargeTotals[k] + c[k]);
  });
}

function fillOrder({ ref, side, product, qty, fillPrice, slPrice = null, tpPrice = null, closeTag = null }) {
  const info = getInstrumentInfo(ref);
  if (!info) return;
  const charges = calculateCharges({ kind: info.kind, product, side, price: fillPrice, qty });
  addChargesToTotals(charges);
  if (!closeTag) recordTradingDay(false);

  const signedQty = side === "BUY" ? qty : -qty;
  const posIdx = state.positions.findIndex((p) => p.instrumentKey === info.instrumentKey && p.product === product);
  const nowStr = new Date().toLocaleTimeString(state.lang === "mr" ? "mr-IN" : "en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const nowMs = Date.now();
  let twoMinNotice = null;

  if (posIdx === -1) {
    const perUnit = getPerUnitMargin({ kind: info.kind, product, side, price: fillPrice, spot: info.spot });
    state.positions.push({
      instrumentKey: info.instrumentKey, symbol: info.symbol, kind: info.kind, ref: { ...ref },
      product, qty: signedQty, avgPrice: round2(fillPrice), marginBlocked: round2(perUnit * qty),
      entryCharges: charges.total, liveLtp: fillPrice, unrealizedPnl: 0,
      openedAt: nowMs,
      slPrice: slPrice !== null ? round2(slPrice) : null,
      tpPrice: tpPrice !== null ? round2(tpPrice) : null
    });
  } else {
    const pos = state.positions[posIdx];
    const absOld = Math.abs(pos.qty);
    if (Math.sign(pos.qty) === Math.sign(signedQty)) {
      const perUnit = getPerUnitMargin({ kind: info.kind, product, side, price: fillPrice, spot: info.spot });
      pos.avgPrice = round2((absOld * pos.avgPrice + qty * fillPrice) / (absOld + qty));
      pos.qty += signedQty;
      pos.marginBlocked = round2(pos.marginBlocked + perUnit * qty);
      pos.entryCharges = round2(pos.entryCharges + charges.total);
      if (!pos.openedAt) pos.openedAt = nowMs;
      if (slPrice !== null) pos.slPrice = round2(slPrice);
      if (tpPrice !== null) pos.tpPrice = round2(tpPrice);
    } else {
      const closingQty = Math.min(absOld, qty);
      let grossPnl = round2(pos.qty > 0 ? (fillPrice - pos.avgPrice) * closingQty : (pos.avgPrice - fillPrice) * closingQty);
      const entryShare = round2(pos.entryCharges * (closingQty / absOld));
      const exitShare = round2(charges.total * (closingQty / qty));
      const tradeCharges = round2(entryShare + exitShare);

      // 2-MINUTE RULE CHECK (2 मिनिटांखालील ट्रेडचा नफा ₹0 — तोटा कायम मोजला जाईल)
      let effectiveTag = closeTag || null;
      const elapsedSec = pos.openedAt ? Math.floor((nowMs - pos.openedAt) / 1000) : OWNER_RULES.minTradeDurationSec;
      const bypassTwoMin = closeTag === "AUTO" || closeTag === "3:15PM";
      if (OWNER_RULES.enforceTwoMinRule && !bypassTwoMin && grossPnl > 0 && elapsedSec < OWNER_RULES.minTradeDurationSec) {
        grossPnl = 0;
        effectiveTag = "2M-RULE";
        state.twoMinViolations = (state.twoMinViolations || 0) + 1;
        twoMinNotice = { symbol: pos.symbol, sec: elapsedSec };
      }

      state.realizedGrossPnl = round2(state.realizedGrossPnl + grossPnl);
      state.closedTrades.unshift({
        id: `${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
        time: nowStr,
        tradeDate: getTodayISO(),
        symbol: pos.symbol,
        closeSide: side,
        product,
        qty: closingQty,
        entryPrice: pos.avgPrice,
        exitPrice: round2(fillPrice),
        grossPnl,
        charges: tradeCharges,
        netPnl: round2(grossPnl - tradeCharges),
        durationSec: elapsedSec,
        tag: effectiveTag
      });
      pos.marginBlocked = round2(Math.max(0, pos.marginBlocked - pos.marginBlocked * (closingQty / absOld)));
      pos.entryCharges = round2(Math.max(0, pos.entryCharges - entryShare));
      const leftover = pos.qty + signedQty;
      if (leftover === 0) state.positions.splice(posIdx, 1);
      else if (Math.sign(leftover) === Math.sign(pos.qty)) pos.qty = leftover;
      else {
        const perUnit = getPerUnitMargin({ kind: info.kind, product, side, price: fillPrice, spot: info.spot });
        pos.qty = leftover; pos.avgPrice = round2(fillPrice);
        pos.marginBlocked = round2(perUnit * Math.abs(leftover));
        pos.entryCharges = round2(charges.total - exitShare);
        pos.openedAt = nowMs;
        pos.slPrice = slPrice !== null ? round2(slPrice) : null;
        pos.tpPrice = tpPrice !== null ? round2(tpPrice) : null;
      }
    }
  }
  recordEquityPoint(true);
  persistTradingState(true);
  if (twoMinNotice) {
    setFeedback("err", (d) => d.msg_two_min_rule(twoMinNotice.symbol, twoMinNotice.sec));
  }
  if (closeTag !== "AUTO") checkAccountRisk();
}

function forceCloseAllOpenInternal(tag = "AUTO") {
  state.pendingOrders = [];
  [...state.positions].forEach((pos) => {
    const live = getInstrumentInfo(pos.ref);
    fillOrder({ ref: pos.ref, side: pos.qty > 0 ? "SELL" : "BUY", product: pos.product, qty: Math.abs(pos.qty), fillPrice: live ? live.ltp : pos.avgPrice, closeTag: tag });
  });
}

function checkAutoSquareOffIST() {
  if (!OWNER_RULES.enforceAutoSquareOff || state.breached || state.positions.length === 0) return;
  const ist = getISTTimeParts();
  const afterCutoff = ist.hour === OWNER_RULES.autoSquareOffHourIST && ist.minute >= OWNER_RULES.autoSquareOffMinIST && ist.minute <= 29;
  if (afterCutoff && state.lastSquareOffDate !== ist.isoDate) {
    state.lastSquareOffDate = ist.isoDate;
    forceCloseAllOpenInternal("3:15PM");
    persistTradingState(true);
    setFeedback("info", (d) => d.msg_auto_squareoff);
  }
}

function processSlTpTriggers() {
  if (state.breached || state.positions.length === 0) return;
  let lastTrigger = null;
  [...state.positions].forEach((pos) => {
    if (state.breached) return;
    const live = getInstrumentInfo(pos.ref);
    if (!live) return;
    const isLong = pos.qty > 0;
    const slHit = pos.slPrice !== null && ((isLong && live.ltp <= pos.slPrice) || (!isLong && live.ltp >= pos.slPrice));
    const tpHit = pos.tpPrice !== null && ((isLong && live.ltp >= pos.tpPrice) || (!isLong && live.ltp <= pos.tpPrice));
    if (slHit || tpHit) {
      fillOrder({ ref: pos.ref, side: isLong ? "SELL" : "BUY", product: pos.product, qty: Math.abs(pos.qty), fillPrice: live.ltp, closeTag: slHit ? "SL" : "TP" });
      lastTrigger = { kind: slHit ? "SL" : "TP", symbol: pos.symbol, price: formatPrice(live.ltp) };
    }
  });
  if (lastTrigger) {
    setFeedback(lastTrigger.kind === "TP" ? "ok" : "err", (d) => lastTrigger.kind === "TP" ? d.msg_tp_hit(lastTrigger.symbol, lastTrigger.price) : d.msg_sl_hit(lastTrigger.symbol, lastTrigger.price));
  }
}

function checkAccountRisk() {
  if (state.breached) return;
  const m = computeAccountMetrics();
  if (m.dailyLoss >= state.plan.dailyDdAmt || m.maxOverallLoss >= state.plan.maxDdAmt) {
    state.breached = true;
    state.breachReason = m.maxOverallLoss >= state.plan.maxDdAmt ? "max" : "daily";
    forceCloseAllOpenInternal("AUTO");
    recordEquityPoint(true);
    persistTradingState(true);
  }
}

function canPromoteStage(metrics) {
  const r = getStageRules();
  const cons = getConsistencyStats(metrics);
  return !state.breached && r.hasTarget && metrics.netPnl >= r.targetAmt && state.tradingDays.length >= r.minDays && cons.passed;
}

function makeCertId() { return `IPS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`; }

function promoteToNextStage() {
  const r = getStageRules();
  if (!r.nextStage || state.breached) return;
  forceCloseAllOpenInternal("AUTO");
  const finalM = computeAccountMetrics();
  const cons = getConsistencyStats(finalM);
  if (finalM.netPnl < r.targetAmt || state.tradingDays.length < r.minDays) { renderAll(); return; }
  if (!cons.passed) {
    setFeedback("err", (d) => d.msg_consistency_block(cons.bestDayPct.toFixed(1), OWNER_RULES.consistencyMaxPct));
    renderAll();
    return;
  }

  state.certificates.unshift({
    id: makeCertId(), type: r.stageKey === "PHASE1" ? "PHASE1_PASS" : "PHASE2_PASS", stageKey: r.stageKey,
    capital: state.plan.capital, netPnl: finalM.netPnl, profitSplit: state.plan.profitSplit,
    tradingDaysCount: state.tradingDays.length,
    modelNameKey: state.plan.modelNameKey === "model_1step_name" ? "model_1step_name" : "model_2step_name",
    issuedAt: getTodayISO()
  });
  state.activeCertIndex = 0;
  state.stage = r.nextStage;
  state.positions = []; state.pendingOrders = []; state.closedTrades = [];
  state.realizedGrossPnl = 0; state.chargeTotals = emptyChargeTotals(); state.tradingDays = [];
  state.dayStartAnchor = { date: getTodayISO(), base: state.plan.capital };
  state.equityHistory = freshEquityHistory(state.plan.capital);
  state.breached = false; state.breachReason = null;
  persistTradingState(true);
  setFeedback("ok", (d) => d.msg_promoted(d[`stage_${state.stage}`]));
  renderAll();
  openCertModal(0);
}

function handleDemoPayout() {
  if (state.stage !== "FUNDED" || state.breached) return;
  forceCloseAllOpenInternal("AUTO");
  const m = computeAccountMetrics();
  if (m.netPnl <= 0) { setFeedback("err", (d) => d.msg_payout_need_profit); renderAll(); return; }
  const cons = getConsistencyStats(m);
  if (!cons.passed) {
    setFeedback("err", (d) => d.msg_consistency_block(cons.bestDayPct.toFixed(1), OWNER_RULES.consistencyMaxPct));
    renderAll();
    return;
  }

  const payoutAmt = round2((m.netPnl * state.plan.profitSplit) / 100);
  const id = makeCertId();
  state.demoPayouts.unshift({ id, amount: payoutAmt, grossProfit: m.netPnl, splitPct: state.plan.profitSplit, date: getTodayISO() });
  state.certificates.unshift({
    id, type: "DEMO_PAYOUT", stageKey: "FUNDED", capital: state.plan.capital, netPnl: m.netPnl,
    payoutAmt, profitSplit: state.plan.profitSplit, tradingDaysCount: state.tradingDays.length,
    modelNameKey: state.plan.modelNameKey === "model_1step_name" ? "model_1step_name" : "model_2step_name", issuedAt: getTodayISO()
  });
  state.activeCertIndex = 0;
  state.positions = []; state.pendingOrders = []; state.closedTrades = [];
  state.realizedGrossPnl = 0; state.chargeTotals = emptyChargeTotals(); state.tradingDays = [];
  state.dayStartAnchor = { date: getTodayISO(), base: state.plan.capital };
  state.equityHistory = freshEquityHistory(state.plan.capital);
  persistTradingState(true);
  setFeedback("ok", (d) => d.msg_payout_logged(formatINR(payoutAmt, false, 2)));
  renderAll();
  openCertModal(0);
}

function processPendingOrders() {
  if (state.breached || state.pendingOrders.length === 0) return;
  const remaining = [];
  let filledOne = null;
  state.pendingOrders.forEach((ord) => {
    const info = getInstrumentInfo(ord.ref);
    if (!info) return;
    const hit = (ord.side === "BUY" && info.ltp <= ord.limitPrice) || (ord.side === "SELL" && info.ltp >= ord.limitPrice);
    if (hit) {
      fillOrder({ ref: ord.ref, side: ord.side, product: ord.product, qty: ord.qty, fillPrice: info.ltp, slPrice: ord.slPrice ?? null, tpPrice: ord.tpPrice ?? null });
      filledOne = { side: ord.side, symbol: info.symbol, qty: ord.qty, price: formatPrice(info.ltp) };
    } else remaining.push(ord);
  });
  state.pendingOrders = remaining;
  if (filledOne) {
    persistTradingState(true);
    setFeedback("ok", (d) => d.msg_limit_filled_auto(filledOne.side, filledOne.symbol, filledOne.qty, filledOne.price));
  }
}

function handlePlaceOrder() {
  if (state.breached) { setFeedback("err", (d) => d.msg_breached_block); return; }
  const info = getInstrumentInfo(state.selected);
  if (!info) { setFeedback("err", (d) => d.msg_select_first); return; }
  const rawQty = Math.floor(Number(document.getElementById("ord-qty-input").value));
  if (!Number.isFinite(rawQty) || rawQty < 1) { setFeedback("err", (d) => d.msg_invalid_qty); return; }

  const totalUnits = info.kind === "equity" ? rawQty : rawQty * info.lotSize;
  const existing = findPosition(info.instrumentKey, state.product);
  const signedOrder = state.orderSide === "BUY" ? totalUnits : -totalUnits;

  // Dynamic Max F&O Lot Cap तपासणी (फक्त नवीन/वाढीव पोझिशनसाठी; बंद करायला अडथळा नाही)
  if (info.kind !== "equity") {
    const maxLotsCap = getMaxLotsForPlan(state.plan.capital);
    let openingUnits = totalUnits;
    if (existing && Math.sign(existing.qty) !== Math.sign(signedOrder)) {
      openingUnits = Math.max(0, totalUnits - Math.min(Math.abs(existing.qty), totalUnits));
    }
    if (openingUnits > 0) {
      const openNow = getTotalOpenFnoLots();
      const addingLots = Math.ceil(openingUnits / info.lotSize);
      if (openNow + addingLots > maxLotsCap) {
        setFeedback("err", (d) => d.msg_max_lots_cap(maxLotsCap, openNow));
        return;
      }
    }
  }

  let execPrice = info.ltp;
  if (state.orderType === "LIMIT") {
    const lp = Number(document.getElementById("ord-limit-price").value);
    if (!Number.isFinite(lp) || lp <= 0) { setFeedback("err", (d) => d.msg_invalid_limit); return; }
    execPrice = round2(lp);
  }

  const opensOrFlips = !existing || Math.sign(existing.qty) === Math.sign(signedOrder) || totalUnits > Math.abs(existing.qty);
  const slRaw = document.getElementById("ord-sl-price").value;
  const tpRaw = document.getElementById("ord-tp-price").value;
  let slVal = null, tpVal = null;
  if (opensOrFlips && (slRaw.trim() !== "" || tpRaw.trim() !== "")) {
    const check = validateSlTp(state.orderSide, execPrice, slRaw, tpRaw);
    if (!check.ok) { setFeedback("err", check.errFn); return; }
    slVal = check.slPrice; tpVal = check.tpPrice;
  }

  if (info.kind === "equity" && state.product === "CNC" && state.orderSide === "SELL") {
    const held = existing && existing.qty > 0 ? existing.qty : 0;
    const pendSell = state.pendingOrders.filter((o) => o.ref.kind === "equity" && o.ref.symbol === info.symbol && o.product === "CNC" && o.side === "SELL").reduce((s, o) => s + o.qty, 0);
    if (totalUnits > Math.max(0, held - pendSell)) { setFeedback("err", (d) => d.msg_cnc_short_block); return; }
  }

  const extraMargin = calculateExtraMargin(info, state.product, state.orderSide, execPrice, totalUnits);
  const metrics = computeAccountMetrics();
  if (extraMargin > 0 && extraMargin > metrics.availableMargin) {
    setFeedback("err", (d) => d.msg_insufficient_margin(formatINR(extraMargin), formatINR(metrics.availableMargin)));
    return;
  }

  const isMarketable = state.orderType === "LIMIT" && ((state.orderSide === "BUY" && execPrice >= info.ltp) || (state.orderSide === "SELL" && execPrice <= info.ltp));
  if (state.orderType === "MARKET" || isMarketable) {
    const prevFeedback = state.feedback;
    fillOrder({ ref: { ...state.selected }, side: state.orderSide, product: state.product, qty: totalUnits, fillPrice: info.ltp, slPrice: slVal, tpPrice: tpVal });
    // 2-Minute Rule चा एरर आला नसेल तर सामान्य fill मेसेज दाखवा
    if (state.feedback === prevFeedback || state.feedback.type !== "err") {
      const s = state.orderSide, p = formatPrice(info.ltp);
      setFeedback("ok", (d) => d.msg_order_filled(s, info.symbol, totalUnits, p));
    }
  } else {
    state.pendingOrders.unshift({
      id: `ORD_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      ref: { ...state.selected }, symbol: info.symbol, side: state.orderSide, product: state.product,
      qty: totalUnits, limitPrice: execPrice, marginBlocked: extraMargin, slPrice: slVal, tpPrice: tpVal
    });
    persistTradingState(true);
    const s = state.orderSide, l = formatPrice(execPrice);
    setFeedback("info", (d) => d.msg_limit_placed(s, info.symbol, totalUnits, l));
  }
  renderAll();
}

function closeSinglePosition(pos) {
  const live = getInstrumentInfo(pos.ref);
  const prevFeedback = state.feedback;
  fillOrder({ ref: pos.ref, side: pos.qty > 0 ? "SELL" : "BUY", product: pos.product, qty: Math.abs(pos.qty), fillPrice: live ? live.ltp : pos.avgPrice });
  if (state.feedback === prevFeedback || state.feedback.type !== "err") {
    setFeedback("ok", (d) => d.msg_pos_closed(pos.symbol));
  }
  renderAll();
}

function closeAllPositions() {
  if (state.positions.length === 0) return;
  [...state.positions].forEach((pos) => {
    const live = getInstrumentInfo(pos.ref);
    fillOrder({ ref: pos.ref, side: pos.qty > 0 ? "SELL" : "BUY", product: pos.product, qty: Math.abs(pos.qty), fillPrice: live ? live.ltp : pos.avgPrice });
  });
  setFeedback("ok", (d) => d.msg_all_closed);
  renderAll();
}

function resetDemoAccount() {
  if (!OWNER_RULES.allowDemoTestTools) return;
  state.stage = "PHASE1"; state.positions = []; state.pendingOrders = []; state.closedTrades = [];
  state.realizedGrossPnl = 0; state.chargeTotals = emptyChargeTotals(); state.breached = false; state.breachReason = null;
  state.tradingDays = []; state.demoPayouts = []; state.twoMinViolations = 0; state.lastSquareOffDate = null;
  state.dayStartAnchor = { date: getTodayISO(), base: state.plan.capital };
  state.stocks = initStocks();
  INDEX_CONFIG.NIFTY.spot = INDEX_CONFIG.NIFTY.baseSpot;
  INDEX_CONFIG.BANKNIFTY.spot = INDEX_CONFIG.BANKNIFTY.baseSpot;
  state.futures = initFutures();
  state.optionBooks = initAllOptionBooks();
  state.equityHistory = freshEquityHistory(state.plan.capital);
  persistTradingState(true);
  setFeedback("info", (d) => d.msg_reset_done);
  renderAll();
}

function syncFuturesToSpot(withNoise = false) {
  state.futures.forEach((f) => {
    const cfg = INDEX_CONFIG[f.index];
    if (withNoise) {
      f.basisPct = Math.max(0.0008, Math.min(0.012, f.basisPct + (Math.random() - 0.5) * 0.0004));
      f.oi = Math.max(100000, f.oi + Math.round((Math.random() - 0.5) * 28000));
    }
    f.ltp = round2(cfg.spot * (1 + f.basisPct));
  });
}

function applyMarketShock(pct) {
  if (!OWNER_RULES.allowDemoTestTools) return;
  const factor = 1 + pct / 100;
  state.stocks.forEach((s) => { s.ltp = round2(Math.max(1, s.ltp * factor)); });
  Object.keys(INDEX_CONFIG).forEach((k) => {
    const cfg = INDEX_CONFIG[k];
    cfg.spot = round2(Math.max(cfg.baseSpot * 0.88, Math.min(cfg.baseSpot * 1.12, cfg.spot * factor)));
    const atm = Math.round(cfg.spot / cfg.step) * cfg.step;
    ["near", "monthly"].forEach((exp) => {
      state.optionBooks[`${k}:${exp}`].forEach((row) => {
        row.isAtm = row.strike === atm;
        row.ce.ltp = round2(Math.max(0.5, Math.max(0, cfg.spot - row.strike) + row.ce.timeVal * (pct < 0 ? 1.05 : 0.96)));
        row.pe.ltp = round2(Math.max(0.5, Math.max(0, row.strike - cfg.spot) + row.pe.timeVal * (pct < 0 ? 1.08 : 0.94)));
      });
    });
  });
  syncFuturesToSpot(false);
  processPendingOrders();
  processSlTpTriggers();
  checkAccountRisk();
  recordEquityPoint(true);
  persistTradingState(true);
  if (!state.feedback.textFn || state.feedback.type === "info") {
    setFeedback("info", (d) => d.msg_shock_applied(pct));
  }
  renderAll();
}

function drawEquityChart(hoverIndex = -1) {
  const wrap = document.getElementById("equity-chart-wrap");
  const canvas = document.getElementById("equity-chart");
  if (!wrap || !canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(300, wrap.clientWidth), height = Math.max(180, wrap.clientHeight);
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const rules = getStageRules(), baseCap = state.plan.capital;
  const ddFloor = baseCap - rules.maxDdAmt, targetLine = rules.hasTarget ? baseCap + rules.targetAmt : null;
  const pts = state.equityHistory;
  const vals = pts.map((p) => p.equity).concat([baseCap, ddFloor]);
  if (targetLine !== null) vals.push(targetLine);
  const rawMin = Math.min(...vals), rawMax = Math.max(...vals);
  const padY = Math.max(1000, rawMax - rawMin) * 0.14;
  const yMin = rawMin - padY, yMax = rawMax + padY;
  const m = { top: 18, right: 20, bottom: 26, left: 74 };
  const plotW = width - m.left - m.right, plotH = height - m.top - m.bottom;
  const xOf = (i) => pts.length <= 1 ? m.left + plotW * 0.04 : m.left + (i / (pts.length - 1)) * plotW;
  const yOf = (v) => m.top + ((yMax - v) / (yMax - yMin)) * plotH;

  ctx.font = '11px system-ui, "Segoe UI", sans-serif';
  ctx.textAlign = "right"; ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const val = yMin + ((yMax - yMin) * i) / 4, y = yOf(val);
    ctx.strokeStyle = "rgba(51, 65, 85, 0.45)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(m.left, y); ctx.lineTo(width - m.right, y); ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.fillText(formatCompactINR(val), m.left - 8, y);
  }

  function refLine(val, color, label) {
    const y = yOf(val);
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 1.25; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(m.left, y); ctx.lineTo(width - m.right, y); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = color; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
    ctx.fillText(label, width - m.right - 2, y - 3); ctx.restore();
  }
  const dict = t();
  refLine(baseCap, "#64748b", dict.lg_base);
  refLine(ddFloor, "#f87171", `${dict.lg_dd} (${formatCompactINR(ddFloor)})`);
  if (targetLine !== null) refLine(targetLine, "#22c55e", `${dict.lg_target} (${formatCompactINR(targetLine)})`);

  const lineColor = pts[pts.length - 1].equity >= baseCap ? "#22c55e" : "#f87171";
  state.chartCoords = pts.map((p, i) => ({ x: xOf(i), y: yOf(p.equity), data: p }));
  if (state.chartCoords.length > 1) {
    const grad = ctx.createLinearGradient(0, m.top, 0, height - m.bottom);
    grad.addColorStop(0, pts[pts.length - 1].equity >= baseCap ? "rgba(34,197,94,0.28)" : "rgba(248,113,113,0.28)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.beginPath(); ctx.moveTo(state.chartCoords[0].x, yOf(yMin));
    state.chartCoords.forEach((c) => ctx.lineTo(c.x, c.y));
    ctx.lineTo(state.chartCoords[state.chartCoords.length - 1].x, yOf(yMin)); ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    ctx.beginPath(); state.chartCoords.forEach((c, i) => i === 0 ? ctx.moveTo(c.x, c.y) : ctx.lineTo(c.x, c.y));
    ctx.strokeStyle = lineColor; ctx.lineWidth = 2.4; ctx.stroke();
  }
  const lc = state.chartCoords[state.chartCoords.length - 1];
  ctx.beginPath(); ctx.arc(lc.x, lc.y, 4.5, 0, Math.PI * 2); ctx.fillStyle = lineColor; ctx.fill();
  ctx.strokeStyle = "#091020"; ctx.lineWidth = 2; ctx.stroke();

  ctx.fillStyle = "#64748b"; ctx.textBaseline = "top"; ctx.textAlign = "left"; ctx.fillText(pts[0].t, m.left, height - m.bottom + 7);
  if (pts.length > 1) { ctx.textAlign = "right"; ctx.fillText(pts[pts.length - 1].t, width - m.right, height - m.bottom + 7); }

  if (hoverIndex >= 0 && hoverIndex < state.chartCoords.length) {
    const hc = state.chartCoords[hoverIndex];
    ctx.save(); ctx.strokeStyle = "rgba(56,189,248,0.55)"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(hc.x, m.top); ctx.lineTo(hc.x, height - m.bottom); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(hc.x, hc.y, 6, 0, Math.PI * 2); ctx.fillStyle = "#38bdf8"; ctx.fill(); ctx.restore();
  }
  document.getElementById("chart-subtitle").textContent = dict.chart_sub_fmt(dict[`stage_${state.stage}`], pts.length);
  document.getElementById("lg-target-wrap").classList.toggle("hidden", !rules.hasTarget);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxW, lh) {
  const words = text.split(" "); let line = "", cy = y;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + " ";
    if (ctx.measureText(test).width > maxW && i > 0) { ctx.fillText(line.trim(), x, cy); line = words[i] + " "; cy += lh; }
    else line = test;
  }
  ctx.fillText(line.trim(), x, cy);
}

function renderCertificateCanvas(cert) {
  const canvas = document.getElementById("certificate-canvas");
  if (!canvas || !cert) return;
  const ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height, dict = t();
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#071022"); bg.addColorStop(0.5, "#0d1b36"); bg.addColorStop(1, "#061124");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const accent = cert.type === "DEMO_PAYOUT" ? "#facc15" : "#4ade80";
  ctx.strokeStyle = "rgba(250,204,21,0.72)"; ctx.lineWidth = 4; drawRoundedRect(ctx, 34, 34, W - 68, H - 68, 22); ctx.stroke();
  ctx.strokeStyle = "rgba(56,189,248,0.35)"; ctx.lineWidth = 1.5; drawRoundedRect(ctx, 50, 50, W - 100, H - 100, 16); ctx.stroke();

  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.32);
  ctx.font = "800 84px system-ui, sans-serif"; ctx.fillStyle = "rgba(148,163,184,0.065)";
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("INDIAPROP SIM", 0, 0); ctx.restore();

  ctx.fillStyle = "rgba(56,189,248,0.16)"; drawRoundedRect(ctx, W / 2 - 190, 92, 380, 42, 21); ctx.fill();
  ctx.strokeStyle = "rgba(56,189,248,0.5)"; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = "#bae6fd"; ctx.font = '700 18px "Segoe UI", system-ui, sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(state.cloudAccount ? `INDIAPROP SIM • ${state.cloudAccount.login_id}` : "INDIAPROP SIM • VERIFIED", W / 2, 113);

  ctx.fillStyle = accent; ctx.font = '800 44px "Noto Sans Devanagari", "Segoe UI", sans-serif';
  ctx.fillText(dict[`cert_title_${cert.type}`], W / 2, 198);
  ctx.fillStyle = "#94a3b8"; ctx.font = '500 22px "Noto Sans Devanagari", "Segoe UI", sans-serif';
  ctx.fillText(dict.cert_subtitle, W / 2, 268);
  ctx.fillStyle = "#f8fafc"; ctx.font = '800 58px "Noto Sans Devanagari", "Segoe UI", sans-serif';
  ctx.fillText((state.traderName || "").trim() || dict.cert_default_trader, W / 2, 344);

  ctx.strokeStyle = "rgba(250,204,21,0.6)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(W / 2 - 260, 388); ctx.lineTo(W / 2 + 260, 388); ctx.stroke();
  ctx.fillStyle = accent; ctx.font = '800 48px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(cert.type === "DEMO_PAYOUT" ? formatINR(cert.payoutAmt || 0, false, 2) : formatINR(cert.netPnl || 0, true, 0), W / 2, 456);

  const modelName = dict[cert.modelNameKey || "model_2step_name"];
  const body = cert.type === "DEMO_PAYOUT"
    ? dict.cert_body_payout(formatINR(cert.capital), formatINR(cert.payoutAmt || 0, false, 2), cert.profitSplit, formatINR(cert.netPnl || 0, false, 2))
    : dict.cert_body_pass(dict[`stage_${cert.stageKey}`], modelName, formatINR(cert.capital), formatINR(cert.netPnl || 0, true, 2), cert.tradingDaysCount);
  ctx.fillStyle = "#cbd5e1"; ctx.font = '500 22px "Noto Sans Devanagari", "Segoe UI", sans-serif';
  wrapCanvasText(ctx, body, W / 2, 514, 920, 32);

  ctx.strokeStyle = "rgba(148,163,184,0.28)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(110, 606); ctx.lineTo(W - 110, 606); ctx.stroke();
  [[dict.cert_label_date, cert.issuedAt, 230], [dict.cert_label_id, cert.id, W / 2], [dict.cert_label_sign, dict.cert_sign_value, W - 230]].forEach(([l, v, x]) => {
    ctx.fillStyle = "#94a3b8"; ctx.font = '600 16px "Noto Sans Devanagari", "Segoe UI", sans-serif'; ctx.fillText(l, x, 636);
    ctx.fillStyle = "#f1f5f9"; ctx.font = '700 20px "Segoe UI", system-ui, sans-serif'; ctx.fillText(v, x, 668);
  });
}

function renderCertModal() {
  document.getElementById("cert-count").textContent = String(state.certificates.length);
  const nameIn = document.getElementById("cert-trader-name");
  if (document.activeElement !== nameIn) nameIn.value = state.traderName;
  const tabs = document.getElementById("cert-tabs"), empty = document.getElementById("cert-empty-state");
  const printWrap = document.getElementById("certificate-print-area"), actBar = document.getElementById("cert-actions-bar");
  tabs.innerHTML = "";
  if (state.certificates.length === 0) {
    empty.classList.remove("hidden"); printWrap.classList.add("hidden"); actBar.classList.add("hidden"); return;
  }
  empty.classList.add("hidden"); printWrap.classList.remove("hidden"); actBar.classList.remove("hidden");
  if (state.activeCertIndex >= state.certificates.length) state.activeCertIndex = 0;
  const dict = t();
  state.certificates.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab-btn" + (i === state.activeCertIndex ? " active" : "");
    b.textContent = `${dict[`cert_tab_${c.type}`]} (#${state.certificates.length - i})`;
    b.addEventListener("click", () => { state.activeCertIndex = i; renderCertModal(); });
    tabs.appendChild(b);
  });
  renderCertificateCanvas(state.certificates[state.activeCertIndex]);
}

function openCertModal(i = 0) { state.activeCertIndex = i; document.getElementById("cert-modal").classList.remove("hidden"); renderCertModal(); }
function closeCertModal() { document.getElementById("cert-modal").classList.add("hidden"); }

function openSlTpModal(pos) {
  state.editingPosRef = { instrumentKey: pos.instrumentKey, product: pos.product };
  const live = getInstrumentInfo(pos.ref);
  const ltp = live ? live.ltp : pos.avgPrice;
  document.getElementById("sltp-pos-symbol").textContent = `${pos.symbol} (${pos.product})`;
  document.getElementById("sltp-pos-meta").textContent = t().meta_sltp_pos(pos.qty > 0 ? `LONG +${pos.qty}` : `SHORT ${pos.qty}`, formatPrice(pos.avgPrice), formatPrice(ltp));
  document.getElementById("sltp-input-sl").value = pos.slPrice !== null ? String(pos.slPrice) : "";
  document.getElementById("sltp-input-tp").value = pos.tpPrice !== null ? String(pos.tpPrice) : "";
  const fb = document.getElementById("sltp-feedback");
  fb.textContent = ""; fb.className = "order-feedback";
  document.getElementById("sltp-modal").classList.remove("hidden");
}

function closeSlTpModal() { state.editingPosRef = null; document.getElementById("sltp-modal").classList.add("hidden"); }

function renderOwnerRulesStrip(metrics, cons) {
  const anchor = document.getElementById("account-alert-banner");
  if (!anchor || !anchor.parentNode) return;
  let strip = document.getElementById("owner-rules-strip");
  if (!strip) {
    strip = document.createElement("div");
    strip.id = "owner-rules-strip";
    strip.style.cssText = [
      "display:grid",
      "grid-template-columns:repeat(auto-fit,minmax(160px,1fr))",
      "gap:8px",
      "margin:12px 0",
      "padding:10px",
      "background:rgba(15,23,42,0.75)",
      "border:1px solid rgba(51,65,85,0.7)",
      "border-radius:10px",
      "font-size:12px"
    ].join(";");
    anchor.parentNode.insertBefore(strip, anchor.nextSibling);
  }
  const dict = t();
  const maxLotsCap = getMaxLotsForPlan(state.plan.capital);
  const openLots = getTotalOpenFnoLots();
  const consColor = cons.passed ? "#4ade80" : "#f87171";
  const twoMinColor = state.twoMinViolations > 0 ? "#fbbf24" : "#4ade80";

  strip.innerHTML = `
    <div style="background:#0b1220;padding:8px 10px;border-radius:8px;border:1px solid #1e293b;">
      <div style="color:#94a3b8;font-size:11px;">${dict.rule_consistency_lbl}</div>
      <div style="font-weight:800;margin-top:2px;color:${consColor};">${cons.bestDayPct.toFixed(1)}% / ${OWNER_RULES.consistencyMaxPct}%</div>
    </div>
    <div style="background:#0b1220;padding:8px 10px;border-radius:8px;border:1px solid #1e293b;">
      <div style="color:#94a3b8;font-size:11px;">${dict.rule_twomin_lbl}</div>
      <div style="font-weight:800;margin-top:2px;color:${twoMinColor};">Min 2m · Flagged: ${state.twoMinViolations || 0}</div>
    </div>
    <div style="background:#0b1220;padding:8px 10px;border-radius:8px;border:1px solid #1e293b;">
      <div style="color:#94a3b8;font-size:11px;">${dict.rule_lotcap_lbl}</div>
      <div style="font-weight:800;margin-top:2px;color:#38bdf8;">${openLots} / ${maxLotsCap} Lots</div>
    </div>
    <div style="background:#0b1220;padding:8px 10px;border-radius:8px;border:1px solid #1e293b;">
      <div style="color:#94a3b8;font-size:11px;">${dict.rule_sqoff_lbl}</div>
      <div style="font-weight:800;margin-top:2px;color:#cbd5e1;">3:15 PM IST</div>
    </div>
  `;
}

function renderStageStepper() {
  const dict = t(), p = state.plan, wrap = document.getElementById("stage-stepper");
  wrap.innerHTML = "";
  const steps = p.phase2Pct > 0
    ? [{ key: "PHASE1", title: dict.stage_PHASE1, sub: dict.stage_sub_eval(p.phase1Pct) }, { key: "PHASE2", title: dict.stage_PHASE2, sub: dict.stage_sub_eval(p.phase2Pct) }, { key: "FUNDED", title: dict.stage_FUNDED, sub: dict.stage_sub_funded(p.profitSplit) }]
    : [{ key: "PHASE1", title: dict.stage_PHASE1, sub: dict.stage_sub_eval(p.phase1Pct) }, { key: "FUNDED", title: dict.stage_FUNDED, sub: dict.stage_sub_funded(p.profitSplit) }];
  const curIdx = steps.findIndex((s) => s.key === state.stage);
  steps.forEach((s, idx) => {
    const card = document.createElement("div");
    let cls = "stage-step", chipCls = "stage-chip locked", chipTxt = dict.stage_chip_locked;
    if (idx < curIdx) { cls += " done"; chipCls = "stage-chip done"; chipTxt = dict.stage_chip_done; }
    else if (idx === curIdx) { cls += s.key === "FUNDED" ? " funded-now" : " current"; chipCls = s.key === "FUNDED" ? "stage-chip funded" : "stage-chip current"; chipTxt = s.key === "FUNDED" ? dict.stage_chip_funded : dict.stage_chip_current; }
    card.className = cls;
    const left = document.createElement("div"); left.className = "stage-step-left";
    const st = document.createElement("strong"); st.textContent = s.title;
    const sm = document.createElement("small"); sm.textContent = s.sub;
    left.append(st, sm);
    const chip = document.createElement("span"); chip.className = chipCls; chip.textContent = chipTxt;
    card.append(left, chip); wrap.appendChild(card);
  });
}

function renderPlanAndRisk() {
  const dict = t(), p = state.plan, rules = getStageRules(), m = computeAccountMetrics();
  const cons = getConsistencyStats(m);
  document.getElementById("default-plan-banner").classList.toggle("hidden", !state.isDefaultPlan);
  document.getElementById("cert-count").textContent = String(state.certificates.length);
  document.getElementById("kpi-capital").textContent = formatINR(p.capital);
  document.getElementById("kpi-equity").textContent = formatINR(m.equity);
  document.getElementById("kpi-margin").textContent = formatINR(m.availableMargin);
  document.getElementById("kpi-used-margin").textContent = `${dict.used_margin_prefix} ${formatINR(m.usedMargin)}`;
  document.getElementById("kpi-charges").textContent = formatINR(m.totalCharges, false, 2);

  const unEl = document.getElementById("kpi-unrealized-pnl");
  unEl.textContent = formatINR(m.unrealizedPnl, true); unEl.className = "kpi-value" + (m.unrealizedPnl > 0 ? " pos-text" : m.unrealizedPnl < 0 ? " neg-text" : "");
  const rlEl = document.getElementById("kpi-realized-pnl");
  rlEl.textContent = formatINR(m.realizedNetClosed, true); rlEl.className = "kpi-value" + (m.realizedNetClosed > 0 ? " pos-text" : m.realizedNetClosed < 0 ? " neg-text" : "");

  const tb = document.getElementById("target-meter-block"), fb = document.getElementById("funded-payout-box");
  if (rules.hasTarget) {
    tb.classList.remove("hidden"); fb.classList.add("hidden");
    const pr = Math.max(0, m.netPnl), pct = Math.min(100, (pr / rules.targetAmt) * 100);
    document.getElementById("meter-target-title").textContent = dict.meter_target_title(dict[`stage_${state.stage}`]);
    document.getElementById("meter-target-label").textContent = `${formatINR(pr)} / ${formatINR(rules.targetAmt)}`;
    document.getElementById("meter-target-fill").style.width = `${pct}%`;
    document.getElementById("meter-target-pct").textContent = `${pct.toFixed(1)}% ${dict.reached_word}`;
  } else {
    tb.classList.add("hidden"); fb.classList.remove("hidden");
    document.getElementById("funded-split-badge").textContent = dict.funded_split_fmt(p.profitSplit);
    document.getElementById("funded-net-profit").textContent = formatINR(m.netPnl, true, 2);
    document.getElementById("funded-share-amt").textContent = formatINR(m.netPnl > 0 ? round2((m.netPnl * p.profitSplit) / 100) : 0, false, 2);
    document.getElementById("funded-total-payouts").textContent = formatINR(round2(state.demoPayouts.reduce((s, x) => s + x.amount, 0)), false, 2);
    document.getElementById("btn-request-payout").disabled = state.breached || m.netPnl <= 0 || !cons.passed;
  }

  // स्वतंत्र Daily DD (Balance/Equity पैकी जास्त) आणि Static Max DD मीटर्स
  const dPct = Math.min(100, (m.dailyLoss / rules.dailyDdAmt) * 100);
  const mPct = Math.min(100, (m.maxOverallLoss / rules.maxDdAmt) * 100);
  const df = document.getElementById("meter-daily-fill"); df.style.width = `${dPct}%`; df.className = "meter-fill " + (dPct >= 100 ? "danger" : dPct >= 75 ? "warn" : "safe");
  document.getElementById("meter-daily-label").textContent = `${formatINR(m.dailyLoss)} / ${formatINR(rules.dailyDdAmt)}`;
  document.getElementById("meter-daily-pct").textContent = `${dPct.toFixed(1)}% ${dict.used_word} · ${formatINR(Math.max(0, rules.dailyDdAmt - m.dailyLoss))} ${dict.remaining_word}`;
  const mf = document.getElementById("meter-max-fill"); mf.style.width = `${mPct}%`; mf.className = "meter-fill " + (mPct >= 100 ? "danger" : mPct >= 75 ? "warn" : "safe");
  document.getElementById("meter-max-label").textContent = `${formatINR(m.maxOverallLoss)} / ${formatINR(rules.maxDdAmt)}`;
  document.getElementById("meter-max-pct").textContent = `${mPct.toFixed(1)}% ${dict.used_word} · ${formatINR(Math.max(0, rules.maxDdAmt - m.maxOverallLoss))} ${dict.remaining_word}`;

  const done = state.tradingDays.length, req = rules.minDays, daysFill = document.getElementById("meter-days-fill");
  document.getElementById("days-tracker-sub").textContent = req === 0 ? dict.days_sub_zero : dict.days_sub_fmt(done, req);
  daysFill.style.width = req === 0 ? "100%" : `${Math.min(100, (done / req) * 100)}%`;
  const pills = document.getElementById("trading-days-pills"); pills.innerHTML = "";
  if (done === 0) { const sp = document.createElement("span"); sp.className = "day-empty"; sp.textContent = dict.days_empty; pills.appendChild(sp); }
  else state.tradingDays.forEach((d) => { const sp = document.createElement("span"); sp.className = "day-pill" + (d.simulated ? " sim" : ""); sp.textContent = d.simulated ? `${d.date} (${dict.day_sim_tag})` : d.date; pills.appendChild(sp); });

  const badge = document.getElementById("account-status-badge"), ab = document.getElementById("account-alert-banner"), at = document.getElementById("account-alert-text");
  const bp = document.getElementById("banner-promote-btn"), bc = document.getElementById("banner-cert-btn"), pc = document.getElementById("btn-promote-stage");
  bp.classList.add("hidden"); bc.classList.add("hidden"); pc.classList.add("hidden");
  if (state.breached) {
    badge.className = "status-badge breached"; badge.textContent = dict.status_breached;
    ab.className = "alert-banner breached"; at.textContent = state.breachReason === "max" ? dict.alert_breached_max : dict.alert_breached_daily;
  } else if (canPromoteStage(m)) {
    badge.className = "status-badge passed"; badge.textContent = dict.status_passed;
    ab.className = "alert-banner passed"; at.textContent = dict.alert_ready_promote(dict[`stage_${state.stage}`], dict[`stage_${rules.nextStage}`]);
    bp.textContent = dict[`promote_to_${rules.nextStage}`]; bp.classList.remove("hidden");
    pc.textContent = dict[`promote_to_${rules.nextStage}`]; pc.classList.remove("hidden");
  } else if (rules.hasTarget && m.netPnl >= rules.targetAmt && done < req) {
    badge.className = "status-badge warning"; badge.textContent = dict.status_wait_days;
    ab.className = "alert-banner waiting"; at.textContent = dict.alert_wait_days(dict[`stage_${state.stage}`], req - done);
  } else if (rules.hasTarget && m.netPnl >= rules.targetAmt && !cons.passed) {
    badge.className = "status-badge warning"; badge.textContent = dict.status_wait_days;
    ab.className = "alert-banner waiting"; at.textContent = dict.alert_wait_consistency(dict[`stage_${state.stage}`], cons.bestDayPct.toFixed(1), OWNER_RULES.consistencyMaxPct);
  } else if (state.stage === "FUNDED") {
    badge.className = "status-badge funded"; badge.textContent = dict.status_funded;
    if (state.certificates.length > 0) { ab.className = "alert-banner passed"; at.textContent = `${dict.stage_FUNDED} — ${dict.funded_split_fmt(p.profitSplit)}`; bc.classList.remove("hidden"); }
    else ab.className = "alert-banner hidden";
  } else if (dPct >= 75 || mPct >= 75) { badge.className = "status-badge warning"; badge.textContent = dict.status_warning; ab.className = "alert-banner hidden"; }
  else { badge.className = "status-badge active"; badge.textContent = dict.status_active; ab.className = "alert-banner hidden"; }

  renderOwnerRulesStrip(m, cons);

  document.getElementById("plan-model-name").textContent = dict[p.modelNameKey === "model_1step_name" ? "model_1step_name" : "model_2step_name"];
  document.getElementById("plan-stage-name").textContent = dict[`stage_${state.stage}`];
  document.getElementById("plan-split-text").textContent = `${p.profitSplit}%`;
  document.getElementById("plan-fee-text").textContent = state.cloudAccount ? state.cloudAccount.login_id : formatINR(p.totalFee);
}

function populateProductOptions() {
  const dict = t(), sel = document.getElementById("ord-product"), info = getInstrumentInfo(state.selected);
  const kind = info ? info.kind : "equity";
  const valid = kind === "equity" ? ["MIS", "CNC"] : ["MIS", "NRML"];
  if (!valid.includes(state.product)) state.product = "MIS";
  sel.innerHTML = "";
  const opts = kind === "future"
    ? [{ value: "MIS", label: dict.prod_mis_fut }, { value: "NRML", label: dict.prod_nrml_fut }]
    : kind === "option"
      ? [{ value: "MIS", label: dict.prod_mis_opt }, { value: "NRML", label: dict.prod_nrml_opt }]
      : [{ value: "MIS", label: dict.prod_mis_eq }, { value: "CNC", label: dict.prod_cnc_eq }];
  opts.forEach((o) => { const el = document.createElement("option"); el.value = o.value; el.textContent = o.label; sel.appendChild(el); });
  sel.value = state.product;
}

function renderQtyChips() {
  const info = getInstrumentInfo(state.selected), isLot = info && info.kind !== "equity";
  const container = document.getElementById("qty-chips"); container.innerHTML = "";
  const cap = getMaxLotsForPlan(state.plan.capital);
  const lotChips = [1, 2, 5, 10].filter((x) => x <= cap);
  if (!lotChips.includes(cap)) lotChips.push(cap);
  (isLot ? lotChips : [1, 10, 50, 100]).forEach((v) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "btn-chip";
    b.textContent = isLot ? `${v} lot` : String(v);
    b.addEventListener("click", () => { state.qtyInput = v; document.getElementById("ord-qty-input").value = String(v); renderOrderBox(); });
    container.appendChild(b);
  });
}

function renderOrderBox() {
  const dict = t(), info = getInstrumentInfo(state.selected), m = computeAccountMetrics();
  document.getElementById("side-buy-btn").classList.toggle("active", state.orderSide === "BUY");
  document.getElementById("side-sell-btn").classList.toggle("active", state.orderSide === "SELL");
  const limIn = document.getElementById("ord-limit-price"); limIn.disabled = state.orderType !== "LIMIT";
  const btn = document.getElementById("place-order-btn");
  btn.className = `place-order-btn ${state.orderSide === "BUY" ? "buy" : "sell"}`;

  if (!info) {
    document.getElementById("ord-symbol").textContent = "—";
    document.getElementById("ord-type-tag").textContent = "—";
    document.getElementById("ord-ltp").textContent = "—";
    document.getElementById("ord-chg").textContent = "—";
    document.getElementById("ord-meta").textContent = dict.sel_empty_hint;
    btn.textContent = dict.place_btn_idle; btn.disabled = true; return;
  }

  document.getElementById("ord-symbol").textContent = info.symbol;
  document.getElementById("ord-type-tag").textContent = info.kind === "equity" ? dict.type_equity : info.kind === "future" ? dict.type_future : info.side === "ce" ? dict.type_option_ce : dict.type_option_pe;
  document.getElementById("ord-ltp").textContent = `₹${formatPrice(info.ltp)}`;
  const chgEl = document.getElementById("ord-chg"); chgEl.textContent = formatSignedPct(info.chgPct); chgEl.className = info.chgPct >= 0 ? "pos-text" : "neg-text";

  const pcts = getQuickSlTpPcts(info.kind);
  document.getElementById("btn-quick-sl").textContent = `SL ${state.orderSide === "BUY" ? "-" : "+"}${pcts.sl}%`;
  document.getElementById("btn-quick-tp").textContent = `TP ${state.orderSide === "BUY" ? "+" : "-"}${pcts.tp}%`;

  if (info.kind === "equity") {
    document.getElementById("ord-meta").textContent = dict.meta_equity(info.name);
    document.getElementById("ord-qty-label").textContent = dict.lbl_qty_shares;
  } else if (info.kind === "future") {
    const expL = info.expiry === "next" ? dict.exp_next : dict.exp_near;
    document.getElementById("ord-meta").textContent = dict.meta_future(info.index, expL, info.lotSize, formatPrice(info.spot), formatCompactOI(info.oi));
    document.getElementById("ord-qty-label").textContent = dict.lbl_qty_lots;
  } else {
    const expL = info.expiry === "monthly" ? dict.exp_monthly : dict.exp_near;
    document.getElementById("ord-meta").textContent = dict.meta_option(info.index, expL, info.lotSize, formatCompactOI(info.oi), info.iv.toFixed(1));
    document.getElementById("ord-qty-label").textContent = dict.lbl_qty_lots;
  }

  const rawQty = Math.max(0, Math.floor(Number(document.getElementById("ord-qty-input").value) || 0));
  const units = info.kind === "equity" ? rawQty : rawQty * info.lotSize;
  const maxCap = getMaxLotsForPlan(state.plan.capital);
  document.getElementById("ord-qty-hint").textContent = info.kind === "equity" ? dict.eq_qty_hint(units) : dict.lot_qty_hint(rawQty, info.lotSize, units, maxCap);
  const price = state.orderType === "LIMIT" && Number(limIn.value) > 0 ? Number(limIn.value) : info.ltp;
  const exMar = units > 0 ? calculateExtraMargin(info, state.product, state.orderSide, price, units) : 0;
  const chg = calculateCharges({ kind: info.kind, product: state.product, side: state.orderSide, price, qty: units });

  document.getElementById("prev-value").textContent = formatINR(chg.turnover);
  const reqEl = document.getElementById("prev-margin"); reqEl.textContent = formatINR(exMar); reqEl.className = exMar > m.availableMargin ? "neg-text" : "";
  document.getElementById("prev-avail-margin").textContent = formatINR(m.availableMargin);
  document.getElementById("prev-brokerage").textContent = formatINR(chg.brokerage, false, 2);
  document.getElementById("prev-taxes").textContent = formatINR(round2(chg.total - chg.brokerage), false, 2);
  document.getElementById("prev-total-charges").textContent = formatINR(chg.total, false, 2);
  document.getElementById("det-stt").textContent = formatINR(chg.stt, false, 2);
  document.getElementById("det-exch").textContent = formatINR(chg.exch, false, 2);
  document.getElementById("det-sebi").textContent = formatINR(chg.sebi, false, 2);
  document.getElementById("det-stamp").textContent = formatINR(chg.stamp, false, 2);
  document.getElementById("det-gst").textContent = formatINR(chg.gst, false, 2);

  btn.textContent = state.breached ? dict.place_btn_breached : dict.place_btn_fmt(state.orderSide, info.symbol);
  btn.disabled = state.breached;
}

function renderFutures() {
  const dict = t(), tbody = document.getElementById("futures-body");
  tbody.innerHTML = "";
  state.futures.forEach((f) => {
    const cfg = INDEX_CONFIG[f.index], basis = f.ltp - cfg.spot;
    const chg = f.ltp - f.prevClose, chgPct = (chg / f.prevClose) * 100;
    const lotMar = round2(f.ltp * cfg.demoLotSize * FUTURE_MARGIN_PCT_MIS);
    const isSel = state.selected && state.selected.kind === "future" && state.selected.futId === f.id;
    const tr = document.createElement("tr");
    tr.className = "stock-row" + (isSel ? " selected" : "");
    tr.addEventListener("click", () => selectInstrument({ kind: "future", futId: f.id }));

    [
      { txt: f.label, cls: "align-left stock-sym" },
      { txt: f.expiry === "next" ? dict.exp_next : dict.exp_near },
      { txt: formatPrice(cfg.spot) },
      { txt: `${basis >= 0 ? "+" : ""}${basis.toFixed(2)}`, cls: basis >= 0 ? "pos-text" : "neg-text" },
      { txt: String(cfg.demoLotSize) },
      { txt: formatCompactOI(f.oi) },
      { txt: formatPrice(f.ltp), cls: "stock-sym" },
      { txt: `${chg >= 0 ? "+" : ""}${chg.toFixed(2)} (${formatSignedPct(chgPct)})`, cls: chg >= 0 ? "pos-text" : "neg-text" },
      { txt: formatINR(lotMar), cls: "accent-blue" }
    ].forEach((c) => { const td = document.createElement("td"); if (c.cls) td.className = c.cls; td.textContent = c.txt; tr.appendChild(td); });
    tbody.appendChild(tr);
  });
}

function renderWatchlist() {
  const dict = t(), tbody = document.getElementById("watchlist-body");
  tbody.innerHTML = "";
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = state.stocks.filter((s) => (state.sectorFilter === "all" || s.sector === state.sectorFilter) && (!q || s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)));
  document.getElementById("watchlist-count").textContent = `${filtered.length} / ${state.stocks.length}`;
  if (filtered.length === 0) {
    const tr = document.createElement("tr"), td = document.createElement("td");
    td.colSpan = 3; td.className = "empty-cell"; td.textContent = dict.empty_watchlist; tr.appendChild(td); tbody.appendChild(tr); return;
  }
  filtered.forEach((s) => {
    const chg = s.ltp - s.prevClose, pct = (chg / s.prevClose) * 100;
    const tr = document.createElement("tr");
    tr.className = "stock-row" + (state.selected && state.selected.kind === "equity" && state.selected.symbol === s.symbol ? " selected" : "");
    tr.addEventListener("click", () => selectInstrument({ kind: "equity", symbol: s.symbol }));
    const td1 = document.createElement("td"); td1.className = "align-left";
    const sp1 = document.createElement("span"); sp1.className = "stock-sym"; sp1.textContent = s.symbol;
    const sp2 = document.createElement("span"); sp2.className = "stock-name"; sp2.textContent = s.name; td1.append(sp1, sp2);
    const td2 = document.createElement("td"); td2.textContent = formatPrice(s.ltp);
    const td3 = document.createElement("td"); td3.className = chg >= 0 ? "pos-text" : "neg-text"; td3.textContent = `${chg >= 0 ? "+" : ""}${chg.toFixed(2)} (${formatSignedPct(pct)})`;
    tr.append(td1, td2, td3); tbody.appendChild(tr);
  });
}

function makeOptionLtpCell(row, side, isItm) {
  const td = document.createElement("td");
  if (isItm) td.className = side === "ce" ? "itm-ce" : "itm-pe";
  const isSel = state.selected && state.selected.kind === "option" && state.selected.index === state.activeIndex && state.selected.expiry === state.activeExpiry && state.selected.strike === row.strike && state.selected.side === side;
  const b = document.createElement("button"); b.type = "button"; b.className = "ltp-btn" + (isSel ? " selected" : "");
  b.textContent = formatPrice(row[side].ltp);
  b.addEventListener("click", () => selectInstrument({ kind: "option", index: state.activeIndex, expiry: state.activeExpiry, bookKey: `${state.activeIndex}:${state.activeExpiry}`, strike: row.strike, side }));
  td.appendChild(b); return td;
}

function renderOptionChain() {
  const cfg = INDEX_CONFIG[state.activeIndex], book = state.optionBooks[`${state.activeIndex}:${state.activeExpiry}`];
  const tbody = document.getElementById("oc-body"); tbody.innerHTML = "";
  let tCe = 0, tPe = 0;
  book.forEach((row) => {
    tCe += row.ce.oi; tPe += row.pe.oi;
    const ceItm = row.strike < cfg.spot, peItm = row.strike > cfg.spot;
    const ceChg = ((row.ce.ltp - row.ce.baseLtp) / row.ce.baseLtp) * 100;
    const peChg = ((row.pe.ltp - row.pe.baseLtp) / row.pe.baseLtp) * 100;
    const tr = document.createElement("tr"); if (row.isAtm) tr.className = "atm-row";
    const mk = (txt, cls) => { const td = document.createElement("td"); if (cls) td.className = cls; td.textContent = txt; return td; };
    const tdSt = mk(String(row.strike), "strike-cell");
    if (row.isAtm) { const tag = document.createElement("span"); tag.className = "atm-tag"; tag.textContent = "ATM"; tdSt.appendChild(tag); }
    tr.append(
      mk(formatCompactOI(row.ce.oi), ceItm ? "itm-ce" : ""),
      mk(row.ce.iv.toFixed(1), ceItm ? "itm-ce" : ""),
      mk(formatSignedPct(ceChg), `${ceItm ? "itm-ce " : ""}${ceChg >= 0 ? "pos-text" : "neg-text"}`),
      makeOptionLtpCell(row, "ce", ceItm),
      tdSt,
      makeOptionLtpCell(row, "pe", peItm),
      mk(formatSignedPct(peChg), `${peItm ? "itm-pe " : ""}${peChg >= 0 ? "pos-text" : "neg-text"}`),
      mk(row.pe.iv.toFixed(1), peItm ? "itm-pe" : ""),
      mk(formatCompactOI(row.pe.oi), peItm ? "itm-pe" : "")
    );
    tbody.appendChild(tr);
  });
  document.getElementById("oc-spot-price").textContent = formatPrice(cfg.spot);
  document.getElementById("oc-pcr").textContent = (tCe > 0 ? tPe / tCe : 1).toFixed(2);
  document.getElementById("oc-lot-size").textContent = String(cfg.demoLotSize);
}

function buildSlTpCell(sl, tp) {
  const td = document.createElement("td"); td.className = "sltp-cell";
  if (sl === null && tp === null) { td.textContent = "—"; return td; }
  if (sl !== null) { const s = document.createElement("span"); s.className = "sl-txt"; s.textContent = `SL: ₹${formatPrice(sl)}`; td.appendChild(s); }
  if (tp !== null) { const p = document.createElement("span"); p.className = "tp-txt"; p.textContent = `TP: ₹${formatPrice(tp)}`; td.appendChild(p); }
  return td;
}

function renderBlotter() {
  const dict = t();
  document.getElementById("count-positions").textContent = String(state.positions.length);
  document.getElementById("count-pending").textContent = String(state.pendingOrders.length);
  document.getElementById("count-trades").textContent = String(state.closedTrades.length);
  document.getElementById("btn-close-all").classList.toggle("hidden", !(state.activeTab === "positions" && state.positions.length > 0));

  const pBody = document.getElementById("positions-body"); pBody.innerHTML = "";
  if (state.positions.length === 0) {
    const tr = document.createElement("tr"), td = document.createElement("td"); td.colSpan = 9; td.className = "empty-cell"; td.textContent = dict.empty_positions; tr.appendChild(td); pBody.appendChild(tr);
  } else state.positions.forEach((pos) => {
    const live = getInstrumentInfo(pos.ref), ltp = live ? live.ltp : pos.avgPrice, mtm = round2((ltp - pos.avgPrice) * pos.qty);
    const tr = document.createElement("tr");
    const mk = (txt, cls) => { const td = document.createElement("td"); if (cls) td.className = cls; td.textContent = txt; return td; };
    const tdAct = document.createElement("td"); const grp = document.createElement("div"); grp.className = "act-group";
    const editBtn = document.createElement("button"); editBtn.type = "button"; editBtn.className = "btn-chip"; editBtn.textContent = "SL/TP"; editBtn.addEventListener("click", () => openSlTpModal(pos));
    const exitBtn = document.createElement("button"); exitBtn.type = "button"; exitBtn.className = "btn-chip neg"; exitBtn.textContent = dict.btn_exit; exitBtn.addEventListener("click", () => closeSinglePosition(pos));
    grp.append(editBtn, exitBtn); tdAct.appendChild(grp);
    tr.append(mk(pos.symbol, "align-left"), mk(pos.product), mk(pos.qty > 0 ? `+${pos.qty}` : String(pos.qty), pos.qty > 0 ? "pos-text" : "neg-text"), mk(formatPrice(pos.avgPrice)), mk(formatPrice(ltp)), buildSlTpCell(pos.slPrice ?? null, pos.tpPrice ?? null), mk(formatINR(pos.marginBlocked)), mk(formatINR(mtm, true, 2), mtm > 0 ? "pos-text" : mtm < 0 ? "neg-text" : ""), tdAct);
    pBody.appendChild(tr);
  });

  const pendBody = document.getElementById("pending-body"); pendBody.innerHTML = "";
  if (state.pendingOrders.length === 0) {
    const tr = document.createElement("tr"), td = document.createElement("td"); td.colSpan = 9; td.className = "empty-cell"; td.textContent = dict.empty_pending; tr.appendChild(td); pendBody.appendChild(tr);
  } else state.pendingOrders.forEach((ord) => {
    const live = getInstrumentInfo(ord.ref), tr = document.createElement("tr");
    const mk = (txt, cls) => { const td = document.createElement("td"); if (cls) td.className = cls; td.textContent = txt; return td; };
    const tdSide = document.createElement("td"), bdg = document.createElement("span"); bdg.className = `badge-side ${ord.side === "BUY" ? "buy" : "sell"}`; bdg.textContent = ord.side; tdSide.appendChild(bdg);
    const tdAct = document.createElement("td"), cb = document.createElement("button"); cb.type = "button"; cb.className = "btn-chip"; cb.textContent = dict.btn_cancel;
    cb.addEventListener("click", () => { state.pendingOrders = state.pendingOrders.filter((o) => o.id !== ord.id); persistTradingState(true); setFeedback("info", (d) => d.msg_pending_cancelled); renderAll(); });
    tdAct.appendChild(cb);
    tr.append(mk(ord.symbol, "align-left"), tdSide, mk(ord.product), mk(String(ord.qty)), mk(formatPrice(ord.limitPrice)), buildSlTpCell(ord.slPrice ?? null, ord.tpPrice ?? null), mk(formatPrice(live ? live.ltp : ord.limitPrice)), mk(formatINR(ord.marginBlocked)), tdAct);
    pendBody.appendChild(tr);
  });

  const trBody = document.getElementById("trades-body"); trBody.innerHTML = "";
  if (state.closedTrades.length === 0) {
    const tr = document.createElement("tr"), td = document.createElement("td"); td.colSpan = 10; td.className = "empty-cell"; td.textContent = dict.empty_trades; tr.appendChild(td); trBody.appendChild(tr);
  } else state.closedTrades.forEach((item) => {
    const tr = document.createElement("tr");
    const mk = (txt, cls) => { const td = document.createElement("td"); if (cls) td.className = cls; td.textContent = txt; return td; };
    const tdSym = document.createElement("td"); tdSym.className = "align-left"; tdSym.textContent = item.symbol;
    if (item.tag) { const tg = document.createElement("span"); tg.className = `tag-mini ${item.tag === "SL" || item.tag === "2M-RULE" ? "sl" : item.tag === "TP" ? "tp" : ""}`; tg.textContent = item.tag; tdSym.appendChild(tg); }
    const tdSide = document.createElement("td"), bdg = document.createElement("span"); bdg.className = `badge-side ${item.closeSide === "BUY" ? "buy" : "sell"}`; bdg.textContent = item.closeSide; tdSide.appendChild(bdg);
    tr.append(mk(item.time, "align-left"), tdSym, tdSide, mk(item.product), mk(String(item.qty)), mk(formatPrice(item.entryPrice)), mk(formatPrice(item.exitPrice)), mk(formatINR(item.grossPnl, true, 2), item.grossPnl > 0 ? "pos-text" : item.grossPnl < 0 ? "neg-text" : ""), mk(formatINR(item.charges, false, 2), "neg-text"), mk(formatINR(item.netPnl, true, 2), item.netPnl > 0 ? "pos-text" : item.netPnl < 0 ? "neg-text" : ""));
    trBody.appendChild(tr);
  });

  const cBody = document.getElementById("charges-body"); cBody.innerHTML = "";
  [[dict.lbl_brokerage, state.chargeTotals.brokerage], [dict.lbl_stt, state.chargeTotals.stt], [dict.lbl_exch, state.chargeTotals.exch], [dict.lbl_sebi, state.chargeTotals.sebi], [dict.lbl_stamp, state.chargeTotals.stamp], [dict.lbl_gst, state.chargeTotals.gst]].forEach(([lbl, val]) => {
    const tr = document.createElement("tr"), l = document.createElement("td"), v = document.createElement("td");
    l.className = "align-left"; l.textContent = lbl; v.textContent = formatINR(val, false, 2); tr.append(l, v); cBody.appendChild(tr);
  });
  const tTr = document.createElement("tr"); tTr.className = "charges-total-row";
  const tl = document.createElement("td"), tv = document.createElement("td");
  tl.className = "align-left"; tl.textContent = dict.chg_total_label; tv.textContent = formatINR(state.chargeTotals.total, false, 2); tTr.append(tl, tv); cBody.appendChild(tTr);
}

function updateSimStatusUI() {
  const d = t();
  document.getElementById("sim-status-dot").classList.toggle("running", state.simRunning);
  document.getElementById("sim-status-text").textContent = state.simRunning ? d.sim_live : d.sim_paused;
  document.getElementById("toggle-sim-btn").textContent = state.simRunning ? d.pause_btn : d.resume_btn;
}

function selectInstrument(ref) {
  const prevKind = state.selected ? state.selected.kind : null;
  state.selected = ref;
  const info = getInstrumentInfo(ref);
  if (info && info.kind !== prevKind) {
    state.qtyInput = info.kind === "equity" ? 10 : 1;
    document.getElementById("ord-qty-input").value = String(state.qtyInput);
  }
  if (info) document.getElementById("ord-limit-price").value = info.ltp.toFixed(2);
  document.getElementById("ord-sl-price").value = "";
  document.getElementById("ord-tp-price").value = "";
  populateProductOptions();
  renderQtyChips();
  setFeedback("", null);
  renderAll();
}

function renderAll() {
  renderStageStepper(); renderPlanAndRisk(); drawEquityChart(); renderOrderBox();
  renderFutures(); renderWatchlist(); renderOptionChain(); renderBlotter();
  if (!document.getElementById("cert-modal").classList.contains("hidden")) renderCertModal();
}

function runMarketTick() {
  if (!state.simRunning) return;
  state.stocks.forEach((s) => { s.ltp = round2(Math.max(1, s.ltp * (1 + (Math.random() - 0.5) * 0.004))); });
  Object.keys(INDEX_CONFIG).forEach((k) => {
    const cfg = INDEX_CONFIG[k], d = (Math.random() - 0.5) * (k === "NIFTY" ? 20 : 48);
    cfg.spot = round2(Math.max(cfg.baseSpot * 0.9, Math.min(cfg.baseSpot * 1.1, cfg.spot + d)));
    const atm = Math.round(cfg.spot / cfg.step) * cfg.step;
    ["near", "monthly"].forEach((exp) => {
      state.optionBooks[`${k}:${exp}`].forEach((row) => {
        row.isAtm = row.strike === atm;
        row.ce.ltp = round2(Math.max(0.5, row.ce.ltp * (1 + (Math.random() - 0.5) * 0.025 + (d > 0 ? 0.008 : -0.008))));
        row.pe.ltp = round2(Math.max(0.5, row.pe.ltp * (1 + (Math.random() - 0.5) * 0.025 + (d < 0 ? 0.008 : -0.008))));
        row.ce.oi = Math.max(10000, row.ce.oi + Math.round((Math.random() - 0.5) * 14000));
        row.pe.oi = Math.max(10000, row.pe.oi + Math.round((Math.random() - 0.5) * 14000));
      });
    });
  });
  syncFuturesToSpot(true);
  checkAutoSquareOffIST();
  processPendingOrders();
  processSlTpTriggers();
  checkAccountRisk();
  if (state.positions.length > 0) { recordEquityPoint(false); persistTradingState(false); }
  renderAll();
}

function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "mr";
  localStorage.setItem("indiaPropLang", state.lang);
  const d = t(); document.documentElement.lang = state.lang; document.title = d.page_title;
  document.querySelectorAll("[data-i18n]").forEach((el) => { const k = el.getAttribute("data-i18n"); if (typeof d[k] === "string") el.textContent = d[k]; });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { const k = el.getAttribute("data-i18n-placeholder"); if (d[k]) el.setAttribute("placeholder", d[k]); });
  document.querySelectorAll(".lang-btn").forEach((b) => { const a = b.dataset.lang === state.lang; b.classList.toggle("active", a); b.setAttribute("aria-pressed", String(a)); });
  populateProductOptions(); renderQtyChips(); updateSimStatusUI(); renderFeedback(); renderAll();
}

function initChartTooltip() {
  const canvas = document.getElementById("equity-chart"), tt = document.getElementById("equity-tooltip"), wrap = document.getElementById("equity-chart-wrap");
  canvas.addEventListener("mousemove", (e) => {
    if (state.chartCoords.length === 0) return;
    const mx = e.clientX - canvas.getBoundingClientRect().left;
    let best = 0, dist = Infinity;
    state.chartCoords.forEach((c, i) => { const cd = Math.abs(c.x - mx); if (cd < dist) { dist = cd; best = i; } });
    const item = state.chartCoords[best], d = t(); tt.innerHTML = "";
    const l1 = document.createElement("div"); l1.textContent = item.data.t;
    const l2 = document.createElement("div"); l2.textContent = `${d.tooltip_equity}: ${formatINR(item.data.equity, false, 2)}`;
    const l3 = document.createElement("div"); l3.className = item.data.pnl > 0 ? "pos-text" : item.data.pnl < 0 ? "neg-text" : ""; l3.textContent = `${d.tooltip_pnl}: ${formatINR(item.data.pnl, true, 2)}`;
    tt.append(l1, l2, l3); tt.classList.remove("hidden");
    tt.style.left = `${Math.max(10, Math.min(wrap.clientWidth - tt.offsetWidth - 10, item.x + 12))}px`;
    tt.style.top = `${Math.max(10, item.y - tt.offsetHeight - 10)}px`;
    drawEquityChart(best);
  });
  canvas.addEventListener("mouseleave", () => { tt.classList.add("hidden"); drawEquityChart(-1); });
}

function getEntryRefPrice() {
  const info = getInstrumentInfo(state.selected);
  if (!info) return null;
  const limVal = Number(document.getElementById("ord-limit-price").value);
  return state.orderType === "LIMIT" && limVal > 0 ? limVal : info.ltp;
}

function initEvents() {
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLanguage(b.dataset.lang)));
  document.getElementById("toggle-sim-btn").addEventListener("click", () => { state.simRunning = !state.simRunning; updateSimStatusUI(); });
  document.getElementById("btn-shock-down").addEventListener("click", () => applyMarketShock(-2));
  document.getElementById("btn-shock-up").addEventListener("click", () => applyMarketShock(2));
  document.getElementById("btn-reset-account").addEventListener("click", resetDemoAccount);
  document.getElementById("banner-reset-btn").addEventListener("click", resetDemoAccount);
  document.getElementById("btn-add-demo-day").addEventListener("click", () => {
    if (!OWNER_RULES.allowDemoTestTools) return;
    const dt = recordTradingDay(true);
    persistTradingState(true);
    setFeedback("info", (d) => d.msg_demo_day_added(dt));
    renderAll();
  });
  document.getElementById("btn-promote-stage").addEventListener("click", promoteToNextStage);
  document.getElementById("banner-promote-btn").addEventListener("click", promoteToNextStage);
  document.getElementById("btn-request-payout").addEventListener("click", handleDemoPayout);

  document.getElementById("btn-open-certs").addEventListener("click", () => openCertModal(0));
  document.getElementById("banner-cert-btn").addEventListener("click", () => openCertModal(0));
  document.getElementById("btn-close-cert-modal").addEventListener("click", closeCertModal);
  document.getElementById("cert-modal").addEventListener("click", (e) => { if (e.target.id === "cert-modal") closeCertModal(); });
  document.getElementById("cert-trader-name").addEventListener("input", (e) => { state.traderName = e.target.value; persistTradingState(false); if (state.certificates.length > 0) renderCertificateCanvas(state.certificates[state.activeCertIndex]); });
  document.getElementById("btn-download-cert").addEventListener("click", () => {
    const cert = state.certificates[state.activeCertIndex]; if (!cert) return;
    const link = document.createElement("a"); link.download = `indiaprop-${cert.type.toLowerCase()}-${cert.id.toLowerCase()}.png`;
    link.href = document.getElementById("certificate-canvas").toDataURL("image/png"); link.click();
  });
  document.getElementById("btn-print-cert").addEventListener("click", () => window.print());
  document.getElementById("btn-clear-certs").addEventListener("click", () => { state.certificates = []; state.activeCertIndex = 0; persistTradingState(true); renderCertModal(); renderPlanAndRisk(); });

  document.getElementById("btn-quick-sl").addEventListener("click", () => {
    const info = getInstrumentInfo(state.selected), base = getEntryRefPrice(); if (!info || !base) return;
    const pct = getQuickSlTpPcts(info.kind).sl / 100;
    document.getElementById("ord-sl-price").value = round2(Math.max(0.05, state.orderSide === "BUY" ? base * (1 - pct) : base * (1 + pct))).toFixed(2);
  });
  document.getElementById("btn-quick-tp").addEventListener("click", () => {
    const info = getInstrumentInfo(state.selected), base = getEntryRefPrice(); if (!info || !base) return;
    const pct = getQuickSlTpPcts(info.kind).tp / 100;
    document.getElementById("ord-tp-price").value = round2(Math.max(0.05, state.orderSide === "BUY" ? base * (1 + pct) : base * (1 - pct))).toFixed(2);
  });
  document.getElementById("btn-clear-sltp").addEventListener("click", () => { document.getElementById("ord-sl-price").value = ""; document.getElementById("ord-tp-price").value = ""; });

  document.getElementById("btn-close-sltp-modal").addEventListener("click", closeSlTpModal);
  document.getElementById("sltp-modal").addEventListener("click", (e) => { if (e.target.id === "sltp-modal") closeSlTpModal(); });
  document.getElementById("btn-save-sltp").addEventListener("click", () => {
    if (!state.editingPosRef) return;
    const pos = findPosition(state.editingPosRef.instrumentKey, state.editingPosRef.product); if (!pos) { closeSlTpModal(); return; }
    const live = getInstrumentInfo(pos.ref), refPrice = live ? live.ltp : pos.avgPrice;
    const check = validateSlTp(pos.qty > 0 ? "BUY" : "SELL", refPrice, document.getElementById("sltp-input-sl").value, document.getElementById("sltp-input-tp").value);
    const fb = document.getElementById("sltp-feedback");
    if (!check.ok) { fb.textContent = check.errFn(t()); fb.className = "order-feedback err"; return; }
    pos.slPrice = check.slPrice; pos.tpPrice = check.tpPrice;
    persistTradingState(true); setFeedback("ok", (d) => d.msg_sltp_updated(pos.symbol)); closeSlTpModal(); renderAll();
  });
  document.getElementById("btn-remove-sltp").addEventListener("click", () => {
    if (!state.editingPosRef) return;
    const pos = findPosition(state.editingPosRef.instrumentKey, state.editingPosRef.product); if (!pos) { closeSlTpModal(); return; }
    pos.slPrice = null; pos.tpPrice = null;
    persistTradingState(true); setFeedback("info", (d) => d.msg_sltp_removed(pos.symbol)); closeSlTpModal(); renderAll();
  });

  document.getElementById("side-buy-btn").addEventListener("click", () => { state.orderSide = "BUY"; renderOrderBox(); });
  document.getElementById("side-sell-btn").addEventListener("click", () => { state.orderSide = "SELL"; renderOrderBox(); });
  document.getElementById("ord-order-type").addEventListener("change", (e) => {
    state.orderType = e.target.value;
    const info = getInstrumentInfo(state.selected);
    if (state.orderType === "LIMIT" && info) document.getElementById("ord-limit-price").value = info.ltp.toFixed(2);
    renderOrderBox();
  });
  document.getElementById("ord-product").addEventListener("change", (e) => { state.product = e.target.value; renderOrderBox(); });
  document.getElementById("ord-qty-input").addEventListener("input", renderOrderBox);
  document.getElementById("ord-limit-price").addEventListener("input", renderOrderBox);
  document.getElementById("place-order-btn").addEventListener("click", handlePlaceOrder);
  document.getElementById("btn-close-all").addEventListener("click", closeAllPositions);
  document.getElementById("stock-search").addEventListener("input", (e) => { state.searchQuery = e.target.value; renderWatchlist(); });
  document.getElementById("sector-filter").addEventListener("change", (e) => { state.sectorFilter = e.target.value; renderWatchlist(); });

  const bN = document.getElementById("idx-nifty-btn"), bB = document.getElementById("idx-banknifty-btn");
  [bN, bB].forEach((b) => b.addEventListener("click", () => {
    state.activeIndex = b.dataset.index; bN.classList.toggle("active", state.activeIndex === "NIFTY"); bB.classList.toggle("active", state.activeIndex === "BANKNIFTY"); renderOptionChain();
  }));
  document.getElementById("expiry-select").addEventListener("change", (e) => { state.activeExpiry = e.target.value; renderOptionChain(); });

  document.querySelectorAll(".tab-btn[data-tab]").forEach((btn) => btn.addEventListener("click", () => {
    state.activeTab = btn.dataset.tab;
    document.querySelectorAll(".tab-btn[data-tab]").forEach((b) => { const a = b.dataset.tab === state.activeTab; b.classList.toggle("active", a); b.setAttribute("aria-selected", String(a)); });
    ["positions", "pending", "trades", "charges"].forEach((n) => document.getElementById(`tab-panel-${n}`).classList.toggle("hidden", n !== state.activeTab));
    renderBlotter();
  }));

  window.addEventListener("resize", () => drawEquityChart());
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCertModal(); closeSlTpModal(); } });
}

document.getElementById("ord-qty-input").value = String(state.qtyInput);
const initInfo = getInstrumentInfo(state.selected);
if (initInfo) document.getElementById("ord-limit-price").value = initInfo.ltp.toFixed(2);
initEvents();
initChartTooltip();
applyOwnerUiVisibility();
applyLanguage(state.lang);

// Supabase Cloud Account तयार होताच त्या युजरचा खरा प्लॅन व ट्रेड्स लोड करा
if (window.IPS_CLOUD && window.IPS_CLOUD.ready) {
  window.IPS_CLOUD.ready.then((acc) => {
    if (acc) hydrateFromCloudAccount(acc);
  });
}

state.tickTimer = setInterval(runMarketTick, 1800);