// =======================================================
// १. मराठी आणि English शब्दकोश (Translation Dictionary)
// =======================================================
const DASH_I18N = {
  mr: {
    page_title: "IndiaProp Sim | ट्रेडर डॅशबोर्ड (डेमो)",
    badge_demo: "फक्त डेमो / सिम्युलेटर",
    nav_plans: "चॅलेंज प्लॅन्स",
    nav_dashboard: "डॅशबोर्ड",
    default_banner_text:
      "सेव्ह केलेला प्लॅन सापडला नाही, त्यामुळे डिफॉल्ट ₹5,00,000 (2-Step) डेमो प्लॅन लोड केला आहे.",
    default_banner_link: "प्लॅन निवडा →",
    dash_heading: "ट्रेडर डॅशबोर्ड",
    dash_subheading:
      "Equity Curve, Phase प्रमोशन, ट्रेडिंग डेज ट्रॅकर, सर्टिफिकेट, ऑर्डर बॉक्स आणि Option Chain",
    btn_edit_plan: "प्लॅन बदला",
    btn_reset_account: "अकाउंट रीसेट करा",
    btn_certificates: "सर्टिफिकेट्स",
    btn_view_cert: "सर्टिफिकेट पहा",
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
    chart_sub_fmt: (stage, pts) => `${stage} · नोंदवलेले पॉईंट्स: ${pts}`,
    lg_equity: "इक्विटी",
    lg_target: "टार्गेट",
    lg_base: "मूळ भांडवल",
    lg_dd: "मॅक्स DD",
    tooltip_equity: "इक्विटी",
    tooltip_pnl: "Net P&L",
    stage_PHASE1: "Phase 1 इव्हॅल्युएशन",
    stage_PHASE2: "Phase 2 व्हेरिफिकेशन",
    stage_FUNDED: "Funded अकाउंट (डेमो)",
    stage_sub_eval: (pct) => `टार्गेट: +${pct}%`,
    stage_sub_funded: (split) => `${split}% प्रॉफिट स्प्लिट`,
    stage_chip_current: "चालू",
    stage_chip_done: "उत्तीर्ण",
    stage_chip_locked: "लॉक",
    stage_chip_funded: "सक्रिय",
    risk_panel_title: "प्रॉफिट टार्गेट आणि ड्रॉडाऊन मीटर्स",
    status_active: "सक्रिय",
    status_warning: "सावध (75%+ वापर)",
    status_breached: "अकाउंट ब्रीच झाले",
    status_passed: "प्रमोशनसाठी पात्र!",
    status_wait_days: "टार्गेट पूर्ण — दिवस बाकी",
    status_funded: "Funded (डेमो)",
    meter_target_title: (stageName) => `${stageName} टार्गेट प्रगती (Net P&L)`,
    meter_daily_title: "डेली ड्रॉडाऊन वापर",
    meter_max_title: "मॅक्स ड्रॉडाऊन वापर",
    reached_word: "पूर्ण",
    used_word: "वापर",
    remaining_word: "शिल्लक",
    funded_box_title: "फंडेड अकाउंट — डेमो पेआउट (सिम्युलेटेड)",
    funded_split_fmt: (pct) => `${pct}% स्प्लिट`,
    funded_current_profit: "चालू Net नफा",
    funded_trader_share: "पात्र डेमो पेआउट हिस्सा",
    funded_total_logged: "आतापर्यंत नोंदवलेले डेमो पेआउट्स",
    btn_log_payout: "डेमो पेआउट नोंदवा आणि सर्टिफिकेट घ्या",
    days_tracker_title: "डेली ट्रेडिंग डेज ट्रॅकर",
    days_sub_zero: "0 दिवस आवश्यक — टार्गेट पूर्ण होताच लगेच पात्र.",
    days_sub_fmt: (done, req) => `${done} / ${req} दिवस पूर्ण`,
    btn_add_demo_day: "+1 डेमो दिवस",
    days_empty: "अजून कोणताही ट्रेडिंग दिवस नोंदवलेला नाही. एक ऑर्डर टाका किंवा +1 डेमो दिवस दाबा.",
    day_sim_tag: "डेमो",
    promote_to_PHASE2: "Phase 2 वर प्रमोट व्हा →",
    promote_to_FUNDED: "Funded अकाउंटवर प्रमोट व्हा →",
    lbl_model: "मॉडेल",
    lbl_stage: "सध्याचा टप्पा",
    lbl_split: "प्रॉफिट स्प्लिट",
    lbl_fee: "डेमो रजिस्ट्रेशन फी",
    model_2step_name: "2-Step चॅलेंज",
    model_1step_name: "1-Step चॅलेंज",
    order_panel_title: "ऑर्डर बॉक्स (डेमो)",
    sel_empty_hint: "वॉचलिस्ट किंवा Option Chain मधून शेअर / स्ट्राइक निवडा.",
    type_equity: "इक्विटी (NSE सॅम्पल)",
    type_option_ce: "CALL ऑप्शन (CE)",
    type_option_pe: "PUT ऑप्शन (PE)",
    btn_side_buy: "BUY (खरेदी)",
    btn_side_sell: "SELL (विक्री)",
    lbl_order_type: "ऑर्डर प्रकार",
    opt_market: "Market (चालू भाव)",
    opt_limit: "Limit (ठराविक भाव)",
    lbl_product: "प्रॉडक्ट प्रकार",
    prod_mis_eq: "MIS (इंट्राडे ~5x लिव्हरेज)",
    prod_cnc_eq: "CNC (डिलिव्हरी 1x कॅश)",
    prod_mis_opt: "MIS (इंट्राडे ऑप्शन)",
    prod_nrml_opt: "NRML (पोझिशनल ऑप्शन)",
    lbl_qty_shares: "प्रमाण (शेअर्स)",
    lbl_qty_lots: "प्रमाण (लॉट्स)",
    lbl_limit_price: "Limit किंमत (₹)",
    lot_qty_hint: (lots, lotSize, total) => `${lots} लॉट × ${lotSize} = ${total} एकूण युनिट्स (डेमो मर्यादा: 20 लॉट)`,
    eq_qty_hint: (qty) => `${qty} शेअर`,
    lbl_order_value: "ऑर्डर व्हॅल्यू (Turnover)",
    lbl_req_margin: "लागणारे अतिरिक्त मार्जिन",
    lbl_avail_margin_inline: "उपलब्ध मार्जिन",
    lbl_est_brokerage: "अंदाजे ब्रोकरेज",
    lbl_est_taxes: "अंदाजे STT + कर + GST",
    lbl_est_total_charges: "एकूण अंदाजे ऑर्डर चार्जेस",
    details_charge_breakdown: "चार्जेसचा तपशील पहा",
    lbl_brokerage: "ब्रोकरेज",
    lbl_stt: "STT (डेमो अंदाज)",
    lbl_exch: "एक्सचेंज शुल्क",
    lbl_sebi: "SEBI फी",
    lbl_stamp: "स्टॅम्प ड्युटी",
    lbl_gst: "GST (18%)",
    charge_note: "हे फक्त डेमो/अंदाजे दर आहेत; प्रत्यक्ष नियम आणि दर बदलू शकतात.",
    place_btn_fmt: (side, symbol) => `${side === "BUY" ? "BUY (खरेदी)" : "SELL (विक्री)"} — ${symbol}`,
    place_btn_idle: "आधी शेअर / स्ट्राइक निवडा",
    place_btn_breached: "अकाउंट ब्रीच — ऑर्डर बंद",
    msg_select_first: "कृपया आधी वॉचलिस्ट किंवा Option Chain मधून शेअर / स्ट्राइक निवडा.",
    msg_breached_block: "अकाउंट ब्रीच झाल्यामुळे नवीन ऑर्डर टाकता येत नाही. पुन्हा तपासण्यासाठी रीसेट करा.",
    msg_invalid_qty: "कृपया वैध प्रमाण (किमान 1) टाका.",
    msg_max_lots: "एका डेमो ऑर्डरमध्ये कमाल 20 लॉट्स टाकता येतात.",
    msg_invalid_limit: "कृपया वैध Limit किंमत टाका.",
    msg_cnc_short_block: "CNC मध्ये फक्त खरेदी केलेले शेअर्स विकता येतात. शॉर्ट सेलिंगसाठी MIS निवडा.",
    msg_insufficient_margin: (req, avail) => `अपुरे मार्जिन! आवश्यक: ${req}, उपलब्ध: ${avail}`,
    msg_order_filled: (side, symbol, qty, price) =>
      `${side} ऑर्डर पूर्ण: ${symbol} (${qty} @ ₹${price})`,
    msg_limit_placed: (side, symbol, qty, limit) =>
      `Limit ऑर्डर पेंडिंग: ${side} ${symbol} (${qty} @ ₹${limit})`,
    msg_limit_filled_auto: (side, symbol, qty, price) =>
      `पेंडिंग Limit ऑर्डर ट्रिगर झाली: ${side} ${symbol} (${qty} @ ₹${price})`,
    msg_pos_closed: (symbol) => `${symbol} पोझिशन बंद झाली.`,
    msg_all_closed: "सर्व ओपन पोझिशन्स मार्केट भावावर बंद केल्या.",
    msg_pending_cancelled: "पेंडिंग ऑर्डर रद्द केली.",
    msg_reset_done: "डेमो अकाउंट Phase 1 वर नव्याने रीसेट झाले.",
    msg_shock_applied: (pct) => `मार्केटमध्ये ${pct > 0 ? "+" : ""}${pct}% डेमो शॉक दिला — MTM अपडेट झाले.`,
    msg_demo_day_added: (dt) => `चाचणीसाठी डेमो ट्रेडिंग दिवस जोडला: ${dt}`,
    msg_promoted: (nextStage) => `अभिनंदन! तुम्ही ${nextStage} टप्प्यात प्रमोट झालात आणि सर्टिफिकेट तयार झाले.`,
    msg_payout_need_profit: "डेमो पेआउट नोंदवण्यासाठी अकाउंटमध्ये धन (positive) Net नफा आवश्यक आहे.",
    msg_payout_logged: (amt) => `डेमो पेआउट नोंदवले: ${amt} — सर्टिफिकेट तयार झाले!`,
    alert_breached_daily: "डेली ड्रॉडाऊन मर्यादा ओलांडली! सर्व ओपन पोझिशन्स आपोआप बंद केल्या गेल्या आणि पेंडिंग ऑर्डर्स रद्द झाल्या.",
    alert_breached_max: "मॅक्स ड्रॉडाऊन मर्यादा ओलांडली! सर्व ओपन पोझिशन्स आपोआप बंद केल्या गेल्या आणि पेंडिंग ऑर्डर्स रद्द झाल्या.",
    alert_ready_promote: (cur, next) => `${cur} चे टार्गेट आणि ट्रेडिंग दिवस पूर्ण झाले! आता ${next} वर प्रमोट होऊ शकता.`,
    alert_wait_days: (cur, left) => `${cur} टार्गेट पूर्ण झाले आहे, पण प्रमोशनसाठी अजून ${left} ट्रेडिंग दिवस बाकी आहेत (+1 डेमो दिवस बटणाने टेस्ट करता येईल).`,
    watchlist_title: "Nifty 50 वॉचलिस्ट (सॅम्पल ५० शेअर्स)",
    watchlist_note: "डेमो किंमती — ऑर्डर बॉक्समध्ये लोड करण्यासाठी शेअरवर क्लिक करा.",
    search_placeholder: "शेअर शोधा (उदा. RELIANCE, TCS)...",
    sector_all: "सर्व सेक्टर्स",
    sector_bank: "बँकिंग आणि फायनान्स",
    sector_it: "IT आणि टेलिकॉम",
    sector_auto: "ऑटो",
    sector_energy: "एनर्जी, इन्फ्रा आणि डिफेन्स",
    sector_fmcg: "FMCG, फार्मा आणि रिटेल",
    sector_metals: "धातू, सिमेंट आणि पेंट्स",
    th_symbol: "शेअर",
    th_ltp: "भाव (₹)",
    th_change: "बदल",
    empty_watchlist: "या शोध/सेक्टरनुसार कोणताही शेअर सापडला नाही.",
    oc_title: "Option Chain (डेमो)",
    oc_note: "CE किंवा PE भावावर क्लिक करून ऑर्डर बॉक्समध्ये निवडा.",
    exp_near: "जवळची एक्सपायरी (डेमो)",
    exp_monthly: "मासिक एक्सपायरी (डेमो)",
    oc_spot_label: "सॅम्पल स्पॉट",
    oc_pcr_label: "PCR (OI)",
    oc_lot_label: "डेमो लॉट साईज",
    oc_calls: "CALLS (CE)",
    oc_strike: "STRIKE",
    oc_puts: "PUTS (PE)",
    th_oi: "OI",
    th_iv: "IV%",
    th_chg_pct: "बदल%",
    th_ltp_short: "LTP",
    tab_positions: "ओपन पोझिशन्स",
    tab_pending: "पेंडिंग ऑर्डर्स",
    tab_trades: "ट्रेड हिस्ट्री",
    tab_charges: "चार्जेस सारांश",
    btn_close_all: "सर्व पोझिशन्स बंद करा",
    btn_exit: "बंद करा",
    btn_cancel: "रद्द करा",
    th_pos_symbol: "इन्स्ट्रुमेंट",
    th_pos_prod: "प्रॉडक्ट",
    th_pos_qty: "Net Qty",
    th_pos_avg: "सरासरी भाव",
    th_pos_ltp: "LTP",
    th_pos_margin: "मार्जिन",
    th_pos_mtm: "लाइव्ह MTM",
    th_action: "कृती",
    th_pend_symbol: "इन्स्ट्रुमेंट",
    th_pend_side: "बाजू",
    th_pend_type: "प्रकार",
    th_pend_prod: "प्रॉडक्ट",
    th_pend_qty: "Qty",
    th_pend_limit: "Limit भाव",
    th_pend_ltp: "सध्याचा LTP",
    th_pend_margin: "राखीव मार्जिन",
    th_tr_time: "वेळ",
    th_tr_symbol: "इन्स्ट्रुमेंट",
    th_tr_action: "क्लोज बाजू",
    th_tr_prod: "प्रॉडक्ट",
    th_tr_qty: "Qty",
    th_tr_entry: "एंट्री",
    th_tr_exit: "एक्झिट",
    th_tr_gross: "Gross P&L",
    th_tr_chg: "चार्जेस",
    th_tr_net: "Net P&L",
    empty_positions: "सध्या कोणतीही ओपन पोझिशन नाही. वरून Buy किंवा Sell ऑर्डर टाका.",
    empty_pending: "कोणतीही पेंडिंग Limit ऑर्डर नाही.",
    empty_trades: "अजून कोणताही ट्रेड क्लोज झालेला नाही.",
    chg_col_component: "चार्जचा प्रकार",
    chg_col_amount: "अंदाजे रक्कम (₹)",
    chg_total_label: "एकूण अंदाजे चार्जेस",
    charges_disclaimer:
      "टीप: ब्रोकरेज, STT, एक्सचेंज शुल्क, SEBI फी, स्टॅम्प ड्युटी आणि GST हे सर्व आकडे फक्त सिम्युलेशनसाठी अंदाजे आहेत.",
    cert_modal_title: "ट्रेडर सर्टिफिकेट (डेमो)",
    cert_modal_sub: "प्रोटोटाइप प्रिव्ह्यू — यावर स्पष्ट DEMO वॉटरमार्क आहे.",
    cert_name_label: "सर्टिफिकेटवरील ट्रेडरचे नाव",
    cert_name_placeholder: "तुमचे नाव लिहा...",
    cert_default_trader: "डेमो ट्रेडर",
    cert_empty_msg:
      "अजून कोणतेही सर्टिफिकेट अनलॉक झालेले नाही. Phase 1 किंवा Phase 2 उत्तीर्ण झाल्यावर किंवा Funded पेआउट नोंदवल्यावर सर्टिफिकेट इथे तयार होईल.",
    btn_download_png: "PNG डाउनलोड करा",
    btn_print_cert: "प्रिंट करा",
    btn_clear_certs: "सर्व सर्टिफिकेट्स पुसा",
    cert_tab_PHASE1_PASS: "Phase 1 पास",
    cert_tab_PHASE2_PASS: "Phase 2 पास",
    cert_tab_DEMO_PAYOUT: "डेमो पेआउट",
    cert_title_PHASE1_PASS: "PHASE 1 उत्तीर्ण प्रमाणपत्र",
    cert_title_PHASE2_PASS: "PHASE 2 उत्तीर्ण प्रमाणपत्र",
    cert_title_DEMO_PAYOUT: "डेमो पेआउट प्रमाणपत्र",
    cert_subtitle: "हे प्रमाणित करण्यात येते की",
    cert_body_pass: (stage, model, capital, pnl, days) =>
      `${model} (${capital}) मधील ${stage} टप्पा ${days} दिवसांत ${pnl} Net नफ्यासह पूर्ण केला (सिम्युलेशन).`,
    cert_body_payout: (capital, payout, split, gross) =>
      `${capital} Funded डेमो अकाउंटवरील ${gross} नफ्यातून ${split}% स्प्लिटनुसार ${payout} डेमो पेआउट नोंदवले.`,
    cert_label_date: "दिनांक",
    cert_label_id: "डेमो ID",
    cert_label_sign: "जारीकर्ता",
    cert_sign_value: "IndiaProp Sim (Demo Engine)",
    footer_note:
      "डेमो प्रोटोटाइप: सर्व किमती, OI, IV, लॉट साईज, चार्जेस आणि सर्टिफिकेट्स फक्त सॉफ्टवेअर डिझाइन चाचणीसाठी काल्पनिक आहेत.",
    meta_equity: (name) => `${name} · NSE सॅम्पल`,
    meta_option: (index, expLabel, lot, oi, iv) =>
      `${index} (${expLabel}) · लॉट: ${lot} · OI: ${oi} · IV: ${iv}%`
  },
  en: {
    page_title: "IndiaProp Sim | Trader Dashboard (Demo)",
    badge_demo: "Demo / Simulator Only",
    nav_plans: "Challenge Plans",
    nav_dashboard: "Dashboard",
    default_banner_text:
      "No saved plan found, so a default ₹5,00,000 (2-Step) demo plan has been loaded.",
    default_banner_link: "Choose a Plan →",
    dash_heading: "Trader Dashboard",
    dash_subheading:
      "Equity Curve, Phase promotion, trading days tracker, certificates, Order Box & Option Chain",
    btn_edit_plan: "Change Plan",
    btn_reset_account: "Reset Account",
    btn_certificates: "Certificates",
    btn_view_cert: "View Certificate",
    shock_minus: "Market -2%",
    shock_plus: "Market +2%",
    sim_live: "Demo tick live",
    sim_paused: "Demo tick paused",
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
    chart_sub_fmt: (stage, pts) => `${stage} · Recorded points: ${pts}`,
    lg_equity: "Equity",
    lg_target: "Target",
    lg_base: "Starting Capital",
    lg_dd: "Max DD",
    tooltip_equity: "Equity",
    tooltip_pnl: "Net P&L",
    stage_PHASE1: "Phase 1 Evaluation",
    stage_PHASE2: "Phase 2 Verification",
    stage_FUNDED: "Funded Account (Demo)",
    stage_sub_eval: (pct) => `Target: +${pct}%`,
    stage_sub_funded: (split) => `${split}% Profit Split`,
    stage_chip_current: "Current",
    stage_chip_done: "Passed",
    stage_chip_locked: "Locked",
    stage_chip_funded: "Active",
    risk_panel_title: "Profit Target & Drawdown Meters",
    status_active: "Active",
    status_warning: "Warning (75%+ used)",
    status_breached: "Account Breached",
    status_passed: "Eligible for Promotion!",
    status_wait_days: "Target Hit — Days Left",
    status_funded: "Funded (Demo)",
    meter_target_title: (stageName) => `${stageName} Target Progress (Net P&L)`,
    meter_daily_title: "Daily Drawdown Used",
    meter_max_title: "Max Drawdown Used",
    reached_word: "reached",
    used_word: "used",
    remaining_word: "remaining",
    funded_box_title: "Funded Account — Demo Payout (Simulated)",
    funded_split_fmt: (pct) => `${pct}% Split`,
    funded_current_profit: "Current Net Profit",
    funded_trader_share: "Eligible Demo Payout Share",
    funded_total_logged: "Total Demo Payouts Logged",
    btn_log_payout: "Log Demo Payout & Get Certificate",
    days_tracker_title: "Daily Trading Days Tracker",
    days_sub_zero: "0 days required — eligible immediately on hitting target.",
    days_sub_fmt: (done, req) => `${done} / ${req} days completed`,
    btn_add_demo_day: "+1 Demo Day",
    days_empty: "No trading days recorded yet. Place an order or click +1 Demo Day to test.",
    day_sim_tag: "Demo",
    promote_to_PHASE2: "Promote to Phase 2 →",
    promote_to_FUNDED: "Promote to Funded →",
    lbl_model: "Model",
    lbl_stage: "Current Stage",
    lbl_split: "Profit Split",
    lbl_fee: "Demo Registration Fee",
    model_2step_name: "2-Step Challenge",
    model_1step_name: "1-Step Challenge",
    order_panel_title: "Order Box (Demo)",
    sel_empty_hint: "Select a stock or CE/PE strike from the Watchlist or Option Chain.",
    type_equity: "Equity (NSE Sample)",
    type_option_ce: "CALL Option (CE)",
    type_option_pe: "PUT Option (PE)",
    btn_side_buy: "BUY",
    btn_side_sell: "SELL",
    lbl_order_type: "Order Type",
    opt_market: "Market",
    opt_limit: "Limit",
    lbl_product: "Product Type",
    prod_mis_eq: "MIS (Intraday ~5x Leverage)",
    prod_cnc_eq: "CNC (Delivery 1x Cash)",
    prod_mis_opt: "MIS (Intraday Option)",
    prod_nrml_opt: "NRML (Carry-forward Option)",
    lbl_qty_shares: "Quantity (Shares)",
    lbl_qty_lots: "Quantity (Lots)",
    lbl_limit_price: "Limit Price (₹)",
    lot_qty_hint: (lots, lotSize, total) => `${lots} lots × ${lotSize} = ${total} units (demo cap: 20 lots)`,
    eq_qty_hint: (qty) => `${qty} shares`,
    lbl_order_value: "Order Value (Turnover)",
    lbl_req_margin: "Additional Margin Required",
    lbl_avail_margin_inline: "Available Margin",
    lbl_est_brokerage: "Est. Brokerage",
    lbl_est_taxes: "Est. STT + Taxes + GST",
    lbl_est_total_charges: "Total Est. Order Charges",
    details_charge_breakdown: "View charge breakdown",
    lbl_brokerage: "Brokerage",
    lbl_stt: "STT (Demo Est.)",
    lbl_exch: "Exchange Txn Fee",
    lbl_sebi: "SEBI Fee",
    lbl_stamp: "Stamp Duty",
    lbl_gst: "GST (18%)",
    charge_note: "These are approximate demo rates; actual statutory and broker fees may vary.",
    place_btn_fmt: (side, symbol) => `${side} — ${symbol}`,
    place_btn_idle: "Select a Stock / Strike First",
    place_btn_breached: "Account Breached — Orders Locked",
    msg_select_first: "Please select a stock or CE/PE strike first.",
    msg_breached_block: "New orders are locked after account breach. Reset demo account to test again.",
    msg_invalid_qty: "Please enter a valid quantity (min 1).",
    msg_max_lots: "Demo freeze limit: maximum 20 lots per option order.",
    msg_invalid_limit: "Please enter a valid Limit price.",
    msg_cnc_short_block: "CNC sells only existing long holdings. Switch to MIS for intraday shorting.",
    msg_insufficient_margin: (req, avail) => `Insufficient margin! Required: ${req}, Available: ${avail}`,
    msg_order_filled: (side, symbol, qty, price) =>
      `${side} filled: ${symbol} (${qty} @ ₹${price})`,
    msg_limit_placed: (side, symbol, qty, limit) =>
      `Limit order pending: ${side} ${symbol} (${qty} @ ₹${limit})`,
    msg_limit_filled_auto: (side, symbol, qty, price) =>
      `Pending Limit filled: ${side} ${symbol} (${qty} @ ₹${price})`,
    msg_pos_closed: (symbol) => `Closed position in ${symbol}.`,
    msg_all_closed: "All open positions were closed at market price.",
    msg_pending_cancelled: "Pending order cancelled.",
    msg_reset_done: "Demo account reset to Phase 1.",
    msg_shock_applied: (pct) => `Applied ${pct > 0 ? "+" : ""}${pct}% demo market shock — MTM updated.`,
    msg_demo_day_added: (dt) => `Added simulated trading day: ${dt}`,
    msg_promoted: (nextStage) => `Congratulations! Promoted to ${nextStage} and certificate generated.`,
    msg_payout_need_profit: "You need positive Net profit to log a demo payout.",
    msg_payout_logged: (amt) => `Demo payout logged: ${amt} — certificate generated!`,
    alert_breached_daily: "Daily Drawdown limit breached! All open positions were auto-closed and pending orders cancelled.",
    alert_breached_max: "Max Drawdown limit breached! All open positions were auto-closed and pending orders cancelled.",
    alert_ready_promote: (cur, next) => `${cur} target and minimum trading days met! You can promote to ${next}.`,
    alert_wait_days: (cur, left) => `${cur} target reached, but ${left} more trading day(s) required (use +1 Demo Day to test).`,
    watchlist_title: "Nifty 50 Watchlist (50 Sample Stocks)",
    watchlist_note: "Demo prices — click any stock to load it into the Order Box.",
    search_placeholder: "Search stock (e.g., RELIANCE, TCS)...",
    sector_all: "All Sectors",
    sector_bank: "Banking & Finance",
    sector_it: "IT & Telecom",
    sector_auto: "Auto",
    sector_energy: "Energy, Infra & Defence",
    sector_fmcg: "FMCG, Pharma & Retail",
    sector_metals: "Metals, Cement & Paints",
    th_symbol: "Stock",
    th_ltp: "LTP (₹)",
    th_change: "Change",
    empty_watchlist: "No stocks match your search or sector filter.",
    oc_title: "Option Chain (Demo)",
    oc_note: "Click any CE or PE LTP to load it into the Order Box.",
    exp_near: "Nearest Expiry (Demo)",
    exp_monthly: "Monthly Expiry (Demo)",
    oc_spot_label: "Sample Spot",
    oc_pcr_label: "PCR (OI)",
    oc_lot_label: "Demo Lot Size",
    oc_calls: "CALLS (CE)",
    oc_strike: "STRIKE",
    oc_puts: "PUTS (PE)",
    th_oi: "OI",
    th_iv: "IV%",
    th_chg_pct: "Chg%",
    th_ltp_short: "LTP",
    tab_positions: "Open Positions",
    tab_pending: "Pending Orders",
    tab_trades: "Trade History",
    tab_charges: "Charges Summary",
    btn_close_all: "Close All Positions",
    btn_exit: "Exit",
    btn_cancel: "Cancel",
    th_pos_symbol: "Instrument",
    th_pos_prod: "Product",
    th_pos_qty: "Net Qty",
    th_pos_avg: "Avg Price",
    th_pos_ltp: "LTP",
    th_pos_margin: "Margin",
    th_pos_mtm: "Live MTM",
    th_action: "Action",
    th_pend_symbol: "Instrument",
    th_pend_side: "Side",
    th_pend_type: "Type",
    th_pend_prod: "Product",
    th_pend_qty: "Qty",
    th_pend_limit: "Limit Price",
    th_pend_ltp: "Current LTP",
    th_pend_margin: "Blocked Margin",
    th_tr_time: "Time",
    th_tr_symbol: "Instrument",
    th_tr_action: "Close Side",
    th_tr_prod: "Product",
    th_tr_qty: "Qty",
    th_tr_entry: "Entry",
    th_tr_exit: "Exit",
    th_tr_gross: "Gross P&L",
    th_tr_chg: "Charges",
    th_tr_net: "Net P&L",
    empty_positions: "No open positions right now. Place a Buy or Sell order above.",
    empty_pending: "No pending Limit orders.",
    empty_trades: "No closed trades yet.",
    chg_col_component: "Charge Component",
    chg_col_amount: "Est. Amount (₹)",
    chg_total_label: "Total Est. Charges",
    charges_disclaimer:
      "Note: Brokerage, STT, exchange fees, SEBI fee, stamp duty, and GST are approximate demo figures for simulation.",
    cert_modal_title: "Trader Certificate (Demo)",
    cert_modal_sub: "Prototype preview — clearly stamped as DEMO / SIMULATOR.",
    cert_name_label: "Trader Name on Certificate",
    cert_name_placeholder: "Enter your name...",
    cert_default_trader: "Demo Trader",
    cert_empty_msg:
      "No certificates unlocked yet. Pass Phase 1 or Phase 2, or log a Funded demo payout to generate one.",
    btn_download_png: "Download PNG",
    btn_print_cert: "Print",
    btn_clear_certs: "Clear All Certificates",
    cert_tab_PHASE1_PASS: "Phase 1 Passed",
    cert_tab_PHASE2_PASS: "Phase 2 Passed",
    cert_tab_DEMO_PAYOUT: "Demo Payout",
    cert_title_PHASE1_PASS: "PHASE 1 PASSED CERTIFICATE",
    cert_title_PHASE2_PASS: "PHASE 2 PASSED CERTIFICATE",
    cert_title_DEMO_PAYOUT: "DEMO PAYOUT CERTIFICATE",
    cert_subtitle: "This is to proudly certify that",
    cert_body_pass: (stage, model, capital, pnl, days) =>
      `Completed ${stage} in the ${model} (${capital}) with ${pnl} Net Profit across ${days} day(s) (Simulation).`,
    cert_body_payout: (capital, payout, split, gross) =>
      `Logged a ${payout} demo payout (${split}% split of ${gross} profit) on a ${capital} Funded demo account.`,
    cert_label_date: "Date",
    cert_label_id: "Demo ID",
    cert_label_sign: "Issued By",
    cert_sign_value: "IndiaProp Sim (Demo Engine)",
    footer_note:
      "Demo prototype: All prices, OI, IV, lot sizes, charges, and certificates are fictional placeholders for software design testing.",
    meta_equity: (name) => `${name} · NSE Sample`,
    meta_option: (index, expLabel, lot, oi, iv) =>
      `${index} (${expLabel}) · Lot: ${lot} · OI: ${oi} · IV: ${iv}%`
  }
};

// =======================================================
// २. डेमो कॉन्फिगरेशन
// =======================================================
const DEFAULT_PLAN = {
  modelKey: "2step",
  modelNameKey: "model_2step_name",
  capital: 500000,
  phase1TargetAmt: 40000,
  phase1Pct: 8,
  phase2TargetAmt: 25000,
  phase2Pct: 5,
  dailyDdAmt: 20000,
  dailyDdPct: 4,
  maxDdAmt: 40000,
  maxDdPct: 8,
  minDays: 5,
  profitSplit: 80,
  totalFee: 3999,
  savedAt: null
};

const CHARGE_RATES = {
  equityCncBrokerageFlat: 0,
  equityMisBrokerageFlat: 20,
  optionBrokerageFlat: 20,
  sttEquityCncBoth: 0.001,
  sttEquityMisSell: 0.00025,
  sttOptionSell: 0.001,
  exchEquity: 0.0000297,
  exchOption: 0.00035,
  sebiTurnover: 0.000001,
  stampEquityCncBuy: 0.00015,
  stampEquityMisBuy: 0.00003,
  stampOptionBuy: 0.00003,
  gstRate: 0.18
};

const MAX_DEMO_LOTS_PER_ORDER = 20;
const EQUITY_MIS_LEVERAGE = 5;
const OPTION_SELL_MARGIN_PCT_NRML = 0.06;
const OPTION_SELL_MARGIN_PCT_MIS = 0.035;
const MAX_EQUITY_POINTS = 100;
const STORAGE_KEY_TRADING = "indiaPropTradingState_v4";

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
  NIFTY: {
    baseSpot: 24000,
    spot: 24000,
    step: 50,
    demoLotSize: 75,
    baseAtmPremium: 145,
    baseIV: 13.5,
    baseOI: 1650000
  },
  BANKNIFTY: {
    baseSpot: 52000,
    spot: 52000,
    step: 100,
    demoLotSize: 30,
    baseAtmPremium: 360,
    baseIV: 15.8,
    baseOI: 920000
  }
};

// =======================================================
// ३. स्टेट आणि मार्केट डेटा इनिशियलायझेशन
// =======================================================
function loadSavedPlan() {
  try {
    const raw = localStorage.getItem("indiaPropSelectedPlan");
    if (!raw) return { plan: { ...DEFAULT_PLAN }, isDefault: true };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.capital !== "number" || parsed.capital <= 0) {
      return { plan: { ...DEFAULT_PLAN }, isDefault: true };
    }
    return { plan: { ...DEFAULT_PLAN, ...parsed }, isDefault: false };
  } catch {
    return { plan: { ...DEFAULT_PLAN }, isDefault: true };
  }
}

function getPlanSignature(p) {
  return `${p.capital}_${p.modelKey}_${p.savedAt || "default"}`;
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function nowTimeShort() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
}

function initStocks() {
  return SAMPLE_STOCKS_BASE.map((s, idx) => {
    const seedDrift = ((idx % 7) - 3) * 0.004;
    const ltp = Number((s.base * (1 + seedDrift)).toFixed(2));
    return { symbol: s.symbol, name: s.name, sector: s.sector, prevClose: s.base, ltp };
  });
}

function buildOptionBook(indexKey, expiryKey) {
  const cfg = INDEX_CONFIG[indexKey];
  const expMult = expiryKey === "monthly" ? 1.4 : 1.0;
  const atmStrike = Math.round(cfg.baseSpot / cfg.step) * cfg.step;
  const rows = [];

  for (let i = -8; i <= 8; i++) {
    const strike = atmStrike + i * cfg.step;
    const dist = Math.abs(i);
    const timeVal = Math.max(8, cfg.baseAtmPremium * Math.exp(-dist / 4.0)) * expMult;
    const ceIntrinsic = Math.max(0, cfg.spot - strike);
    const peIntrinsic = Math.max(0, strike - cfg.spot);
    const ceBase = Number((ceIntrinsic + timeVal).toFixed(2));
    const peBase = Number((peIntrinsic + timeVal).toFixed(2));
    const ceOi = Math.round(cfg.baseOI * Math.exp(-dist / 3.4) * (strike >= cfg.spot ? 1.25 : 0.72));
    const peOi = Math.round(cfg.baseOI * Math.exp(-dist / 3.4) * (strike <= cfg.spot ? 1.28 : 0.74));
    const iv = Number((cfg.baseIV + dist * 0.4 * (i < 0 ? 1.15 : 1)).toFixed(1));

    rows.push({
      strike,
      isAtm: strike === atmStrike,
      ce: { baseLtp: ceBase, ltp: ceBase, oi: ceOi, iv, timeVal },
      pe: { baseLtp: peBase, ltp: peBase, oi: peOi, iv, timeVal }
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

function emptyChargeTotals() {
  return { brokerage: 0, stt: 0, exch: 0, sebi: 0, stamp: 0, gst: 0, total: 0 };
}

function freshEquityHistory(capital) {
  return [{ t: nowTimeShort(), equity: capital, pnl: 0 }];
}

function loadTradingState(sig) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TRADING);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.planSignature !== sig) return null;
    return parsed;
  } catch {
    return null;
  }
}

const loaded = loadSavedPlan();
const planSig = getPlanSignature(loaded.plan);
const savedTrading = loadTradingState(planSig);
const savedLang = localStorage.getItem("indiaPropLang");

const state = {
  lang: savedLang === "en" ? "en" : "mr",
  plan: loaded.plan,
  isDefaultPlan: loaded.isDefault,
  planSignature: planSig,
  stage: savedTrading && savedTrading.stage ? savedTrading.stage : "PHASE1",
  stocks: initStocks(),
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
  equityHistory:
    savedTrading && Array.isArray(savedTrading.equityHistory) && savedTrading.equityHistory.length > 0
      ? savedTrading.equityHistory
      : freshEquityHistory(loaded.plan.capital),
  certificates: savedTrading && Array.isArray(savedTrading.certificates) ? savedTrading.certificates : [],
  demoPayouts: savedTrading && Array.isArray(savedTrading.demoPayouts) ? savedTrading.demoPayouts : [],
  traderName: savedTrading && typeof savedTrading.traderName === "string" ? savedTrading.traderName : "",
  activeCertIndex: 0,
  chartCoords: [],
  feedback: { type: "", textFn: null },
  simRunning: true,
  tickTimer: null
};

function persistTradingState() {
  const payload = {
    planSignature: state.planSignature,
    stage: state.stage,
    positions: state.positions,
    pendingOrders: state.pendingOrders,
    closedTrades: state.closedTrades,
    realizedGrossPnl: state.realizedGrossPnl,
    chargeTotals: state.chargeTotals,
    breached: state.breached,
    breachReason: state.breachReason,
    tradingDays: state.tradingDays,
    equityHistory: state.equityHistory,
    certificates: state.certificates,
    demoPayouts: state.demoPayouts,
    traderName: state.traderName
  };
  try {
    localStorage.setItem(STORAGE_KEY_TRADING, JSON.stringify(payload));
  } catch {
    // स्टोरेज भरले असल्यास दुर्लक्ष करा
  }
}

// =======================================================
// ४. फॉर्मॅटिंग आणि स्टेज नियम हेल्पर्स
// =======================================================
function t() {
  return DASH_I18N[state.lang];
}

function round2(n) {
  return Number(Number(n).toFixed(2));
}

function formatINR(amount, withSign = false, decimals = 0) {
  const abs = Math.abs(amount).toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
  if (amount < 0) return `-₹${abs}`;
  if (withSign && amount > 0) return `+₹${abs}`;
  return `₹${abs}`;
}

function formatCompactINR(amount) {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)}L`;
  if (abs >= 1000) return `${sign}₹${(abs / 1000).toFixed(1)}K`;
  return `${sign}₹${Math.round(abs)}`;
}

function formatPrice(val) {
  return Number(val).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatCompactOI(val) {
  if (val >= 100000) return (val / 100000).toFixed(2) + "L";
  if (val >= 1000) return (val / 1000).toFixed(1) + "K";
  return String(val);
}

function formatSignedPct(val) {
  return `${val > 0 ? "+" : ""}${val.toFixed(2)}%`;
}

function getStageRules() {
  const p = state.plan;
  if (state.stage === "PHASE1") {
    return {
      stageKey: "PHASE1",
      targetAmt: p.phase1TargetAmt,
      targetPct: p.phase1Pct,
      dailyDdAmt: p.dailyDdAmt,
      maxDdAmt: p.maxDdAmt,
      minDays: p.minDays,
      nextStage: p.phase2Pct > 0 ? "PHASE2" : "FUNDED",
      hasTarget: true
    };
  }
  if (state.stage === "PHASE2") {
    return {
      stageKey: "PHASE2",
      targetAmt: p.phase2TargetAmt,
      targetPct: p.phase2Pct,
      dailyDdAmt: p.dailyDdAmt,
      maxDdAmt: p.maxDdAmt,
      minDays: p.minDays,
      nextStage: "FUNDED",
      hasTarget: true
    };
  }
  return {
    stageKey: "FUNDED",
    targetAmt: 0,
    targetPct: 0,
    dailyDdAmt: p.dailyDdAmt,
    maxDdAmt: p.maxDdAmt,
    minDays: 0,
    nextStage: null,
    hasTarget: false
  };
}

function setFeedback(type, textFn) {
  state.feedback = { type, textFn };
  renderFeedback();
}

function renderFeedback() {
  const el = document.getElementById("order-feedback");
  if (!state.feedback.textFn) {
    el.textContent = "";
    el.className = "order-feedback";
    return;
  }
  el.textContent = state.feedback.textFn(t());
  el.className = `order-feedback ${state.feedback.type}`;
}

function getInstrumentInfo(ref) {
  if (!ref) return null;
  if (ref.kind === "equity") {
    const stock = state.stocks.find((s) => s.symbol === ref.symbol);
    if (!stock) return null;
    const chg = stock.ltp - stock.prevClose;
    const chgPct = (chg / stock.prevClose) * 100;
    return {
      kind: "equity",
      instrumentKey: `EQ:${stock.symbol}`,
      symbol: stock.symbol,
      name: stock.name,
      ltp: stock.ltp,
      prevClose: stock.prevClose,
      chg,
      chgPct,
      lotSize: 1,
      spot: stock.ltp
    };
  }
  const bookKey = ref.bookKey || `${ref.index}:${ref.expiry}`;
  const book = state.optionBooks[bookKey];
  if (!book) return null;
  const row = book.find((r) => r.strike === ref.strike);
  if (!row) return null;
  const opt = row[ref.side];
  const cfg = INDEX_CONFIG[ref.index];
  const chgPct = ((opt.ltp - opt.baseLtp) / opt.baseLtp) * 100;
  const expShort = ref.expiry === "monthly" ? "M" : "W";
  return {
    kind: "option",
    instrumentKey: `OPT:${ref.index}:${ref.expiry}:${ref.strike}:${ref.side}`,
    bookKey,
    index: ref.index,
    expiry: ref.expiry,
    strike: ref.strike,
    side: ref.side,
    symbol: `${ref.index} ${expShort} ${ref.strike} ${ref.side.toUpperCase()}`,
    ltp: opt.ltp,
    baseLtp: opt.baseLtp,
    chgPct,
    oi: opt.oi,
    iv: opt.iv,
    lotSize: cfg.demoLotSize,
    spot: cfg.spot
  };
}

// =======================================================
// ५. चार्जेस, मार्जिन, ट्रेडिंग डेज आणि इक्विटी ट्रॅकिंग
// =======================================================
function calculateCharges({ kind, product, side, price, qty }) {
  const turnover = Math.max(0, price * qty);
  let brokerage = 0;
  let stt = 0;
  let exch = 0;
  let stamp = 0;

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
  } else {
    brokerage = CHARGE_RATES.optionBrokerageFlat;
    stt = side === "SELL" ? turnover * CHARGE_RATES.sttOptionSell : 0;
    exch = turnover * CHARGE_RATES.exchOption;
    stamp = side === "BUY" ? turnover * CHARGE_RATES.stampOptionBuy : 0;
  }

  const sebi = turnover * CHARGE_RATES.sebiTurnover;
  const b = round2(brokerage);
  const s = round2(stt);
  const e = round2(exch);
  const sb = round2(sebi);
  const st = round2(stamp);
  const gst = round2((b + e + sb) * CHARGE_RATES.gstRate);
  const total = round2(b + s + e + sb + st + gst);

  return { turnover: round2(turnover), brokerage: b, stt: s, exch: e, sebi: sb, stamp: st, gst, total };
}

function getPerUnitMargin({ kind, product, side, price, spot }) {
  if (kind === "equity") return product === "CNC" ? price : price / EQUITY_MIS_LEVERAGE;
  if (side === "BUY") return price;
  const pct = product === "MIS" ? OPTION_SELL_MARGIN_PCT_MIS : OPTION_SELL_MARGIN_PCT_NRML;
  return spot * pct;
}

function findPosition(instrumentKey, product) {
  return state.positions.find((p) => p.instrumentKey === instrumentKey && p.product === product);
}

function calculateExtraMargin(info, product, side, price, totalUnits) {
  const existing = findPosition(info.instrumentKey, product);
  const signedOrder = side === "BUY" ? totalUnits : -totalUnits;
  let openingQty = totalUnits;

  if (existing && Math.sign(existing.qty) !== Math.sign(signedOrder)) {
    const closingQty = Math.min(Math.abs(existing.qty), totalUnits);
    openingQty = Math.max(0, totalUnits - closingQty);
  }

  if (openingQty <= 0) return 0;
  return round2(
    getPerUnitMargin({ kind: info.kind, product, side, price, spot: info.spot }) * openingQty
  );
}

function computeAccountMetrics() {
  let unrealizedPnl = 0;
  let posMargin = 0;

  state.positions.forEach((pos) => {
    const live = getInstrumentInfo(pos.ref);
    const ltp = live ? live.ltp : pos.avgPrice;
    pos.liveLtp = ltp;
    pos.unrealizedPnl = round2((ltp - pos.avgPrice) * pos.qty);
    unrealizedPnl += pos.unrealizedPnl;
    posMargin += pos.marginBlocked;
  });

  const pendingMargin = state.pendingOrders.reduce((sum, ord) => sum + ord.marginBlocked, 0);
  const usedMargin = round2(posMargin + pendingMargin);
  const totalCharges = round2(state.chargeTotals.total);
  const realizedNetClosed = round2(
    state.closedTrades.reduce((sum, tr) => sum + tr.netPnl, 0)
  );
  const netPnl = round2(state.realizedGrossPnl + unrealizedPnl - totalCharges);
  const equity = round2(state.plan.capital + netPnl);
  const effectiveBalance =
    state.plan.capital + state.realizedGrossPnl - totalCharges + Math.min(0, unrealizedPnl);
  const availableMargin = round2(Math.max(0, effectiveBalance - usedMargin));

  return {
    unrealizedPnl: round2(unrealizedPnl),
    realizedNetClosed,
    totalCharges,
    netPnl,
    equity,
    usedMargin,
    availableMargin
  };
}

function recordTradingDay(simulated = false) {
  let targetDate;
  if (!simulated) {
    targetDate = getTodayISO();
  } else {
    let base = new Date(getTodayISO() + "T00:00:00");
    if (state.tradingDays.length > 0) {
      const last = new Date(state.tradingDays[state.tradingDays.length - 1].date + "T00:00:00");
      if (!Number.isNaN(last.getTime()) && last >= base) base = last;
    }
    base.setDate(base.getDate() + 1);
    const y = base.getFullYear();
    const m = String(base.getMonth() + 1).padStart(2, "0");
    const d = String(base.getDate()).padStart(2, "0");
    targetDate = `${y}-${m}-${d}`;
  }
  if (!state.tradingDays.some((item) => item.date === targetDate)) {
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
  if (state.equityHistory.length > MAX_EQUITY_POINTS) {
    // पहिला बेसलाईन पॉईंट नेहमी जपून ठेवा
    state.equityHistory.splice(1, 1);
  }
}

function addChargesToTotals(c) {
  state.chargeTotals.brokerage = round2(state.chargeTotals.brokerage + c.brokerage);
  state.chargeTotals.stt = round2(state.chargeTotals.stt + c.stt);
  state.chargeTotals.exch = round2(state.chargeTotals.exch + c.exch);
  state.chargeTotals.sebi = round2(state.chargeTotals.sebi + c.sebi);
  state.chargeTotals.stamp = round2(state.chargeTotals.stamp + c.stamp);
  state.chargeTotals.gst = round2(state.chargeTotals.gst + c.gst);
  state.chargeTotals.total = round2(state.chargeTotals.total + c.total);
}

// =======================================================
// ६. ऑर्डर एक्झिक्युशन, रिस्क ब्रीच, प्रमोशन आणि पेआउट
// =======================================================
function fillOrder({ ref, side, product, qty, fillPrice, autoClose = false }) {
  const info = getInstrumentInfo(ref);
  if (!info) return;

  const charges = calculateCharges({ kind: info.kind, product, side, price: fillPrice, qty });
  addChargesToTotals(charges);
  if (!autoClose) recordTradingDay(false);

  const signedQty = side === "BUY" ? qty : -qty;
  const posIdx = state.positions.findIndex(
    (p) => p.instrumentKey === info.instrumentKey && p.product === product
  );
  const nowStr = new Date().toLocaleTimeString(state.lang === "mr" ? "mr-IN" : "en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  if (posIdx === -1) {
    const perUnit = getPerUnitMargin({ kind: info.kind, product, side, price: fillPrice, spot: info.spot });
    state.positions.push({
      instrumentKey: info.instrumentKey,
      symbol: info.symbol,
      kind: info.kind,
      ref: { ...ref },
      product,
      qty: signedQty,
      avgPrice: round2(fillPrice),
      marginBlocked: round2(perUnit * qty),
      entryCharges: charges.total,
      liveLtp: fillPrice,
      unrealizedPnl: 0
    });
  } else {
    const pos = state.positions[posIdx];
    const absOld = Math.abs(pos.qty);

    if (Math.sign(pos.qty) === Math.sign(signedQty)) {
      const perUnit = getPerUnitMargin({ kind: info.kind, product, side, price: fillPrice, spot: info.spot });
      const newQty = absOld + qty;
      pos.avgPrice = round2((absOld * pos.avgPrice + qty * fillPrice) / newQty);
      pos.qty += signedQty;
      pos.marginBlocked = round2(pos.marginBlocked + perUnit * qty);
      pos.entryCharges = round2(pos.entryCharges + charges.total);
    } else {
      const closingQty = Math.min(absOld, qty);
      const grossPnl = round2(
        pos.qty > 0 ? (fillPrice - pos.avgPrice) * closingQty : (pos.avgPrice - fillPrice) * closingQty
      );
      const entryShare = round2(pos.entryCharges * (closingQty / absOld));
      const exitShare = round2(charges.total * (closingQty / qty));
      const tradeCharges = round2(entryShare + exitShare);
      const netPnl = round2(grossPnl - tradeCharges);

      state.realizedGrossPnl = round2(state.realizedGrossPnl + grossPnl);
      state.closedTrades.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        time: nowStr,
        symbol: pos.symbol,
        closeSide: side,
        product,
        qty: closingQty,
        entryPrice: pos.avgPrice,
        exitPrice: round2(fillPrice),
        grossPnl,
        charges: tradeCharges,
        netPnl,
        autoClose
      });

      const marginReleased = pos.marginBlocked * (closingQty / absOld);
      pos.marginBlocked = round2(Math.max(0, pos.marginBlocked - marginReleased));
      pos.entryCharges = round2(Math.max(0, pos.entryCharges - entryShare));
      const leftoverSigned = pos.qty + signedQty;

      if (leftoverSigned === 0) {
        state.positions.splice(posIdx, 1);
      } else if (Math.sign(leftoverSigned) === Math.sign(pos.qty)) {
        pos.qty = leftoverSigned;
      } else {
        const flipQty = Math.abs(leftoverSigned);
        const perUnit = getPerUnitMargin({ kind: info.kind, product, side, price: fillPrice, spot: info.spot });
        pos.qty = leftoverSigned;
        pos.avgPrice = round2(fillPrice);
        pos.marginBlocked = round2(perUnit * flipQty);
        pos.entryCharges = round2(charges.total - exitShare);
      }
    }
  }

  recordEquityPoint(true);
  persistTradingState();
  if (!autoClose) checkAccountRisk();
}

function forceCloseAllOpenInternal() {
  state.pendingOrders = [];
  const toClose = [...state.positions];
  toClose.forEach((pos) => {
    const live = getInstrumentInfo(pos.ref);
    const ltp = live ? live.ltp : pos.avgPrice;
    fillOrder({
      ref: pos.ref,
      side: pos.qty > 0 ? "SELL" : "BUY",
      product: pos.product,
      qty: Math.abs(pos.qty),
      fillPrice: ltp,
      autoClose: true
    });
  });
}

function checkAccountRisk() {
  if (state.breached) return;
  const metrics = computeAccountMetrics();
  const loss = Math.max(0, -metrics.netPnl);

  if (loss >= state.plan.dailyDdAmt || loss >= state.plan.maxDdAmt) {
    state.breached = true;
    state.breachReason = loss >= state.plan.maxDdAmt ? "max" : "daily";
    forceCloseAllOpenInternal();
    recordEquityPoint(true);
    persistTradingState();
  }
}

function canPromoteStage(metrics) {
  const rules = getStageRules();
  if (state.breached || !rules.hasTarget) return false;
  return metrics.netPnl >= rules.targetAmt && state.tradingDays.length >= rules.minDays;
}

function makeCertId() {
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `IPS-DEMO-${code}`;
}

function promoteToNextStage() {
  const rules = getStageRules();
  if (!rules.nextStage || state.breached) return;

  // ओपन पोझिशन्स बंद करून फायनल Net नफा मोजा
  forceCloseAllOpenInternal();
  const finalMetrics = computeAccountMetrics();

  if (finalMetrics.netPnl < rules.targetAmt || state.tradingDays.length < rules.minDays) {
    renderAll();
    return;
  }

  const certType = rules.stageKey === "PHASE1" ? "PHASE1_PASS" : "PHASE2_PASS";
  const cert = {
    id: makeCertId(),
    type: certType,
    stageKey: rules.stageKey,
    capital: state.plan.capital,
    netPnl: finalMetrics.netPnl,
    profitSplit: state.plan.profitSplit,
    tradingDaysCount: state.tradingDays.length,
    modelNameKey: state.plan.modelNameKey === "model_1step_name" ? "model_1step_name" : "model_2step_name",
    issuedAt: getTodayISO()
  };

  state.certificates.unshift(cert);
  state.activeCertIndex = 0;

  // पुढील टप्प्यासाठी फ्रेश अकाउंट सेट करा
  state.stage = rules.nextStage;
  state.positions = [];
  state.pendingOrders = [];
  state.closedTrades = [];
  state.realizedGrossPnl = 0;
  state.chargeTotals = emptyChargeTotals();
  state.tradingDays = [];
  state.equityHistory = freshEquityHistory(state.plan.capital);
  state.breached = false;
  state.breachReason = null;

  persistTradingState();
  setFeedback("ok", (dict) => dict.msg_promoted(dict[`stage_${state.stage}`]));
  renderAll();
  openCertModal(0);
}

function handleDemoPayout() {
  if (state.stage !== "FUNDED" || state.breached) return;
  forceCloseAllOpenInternal();
  const m = computeAccountMetrics();

  if (m.netPnl <= 0) {
    setFeedback("err", (dict) => dict.msg_payout_need_profit);
    renderAll();
    return;
  }

  const payoutAmt = round2((m.netPnl * state.plan.profitSplit) / 100);
  const certId = makeCertId();

  state.demoPayouts.unshift({
    id: certId,
    amount: payoutAmt,
    grossProfit: m.netPnl,
    splitPct: state.plan.profitSplit,
    date: getTodayISO()
  });

  state.certificates.unshift({
    id: certId,
    type: "DEMO_PAYOUT",
    stageKey: "FUNDED",
    capital: state.plan.capital,
    netPnl: m.netPnl,
    payoutAmt,
    profitSplit: state.plan.profitSplit,
    tradingDaysCount: state.tradingDays.length,
    modelNameKey: state.plan.modelNameKey === "model_1step_name" ? "model_1step_name" : "model_2step_name",
    issuedAt: getTodayISO()
  });
  state.activeCertIndex = 0;

  // पुढच्या पेआउट सायकलसाठी अकाउंट मूळ भांडवलावर रीसेट
  state.positions = [];
  state.pendingOrders = [];
  state.closedTrades = [];
  state.realizedGrossPnl = 0;
  state.chargeTotals = emptyChargeTotals();
  state.tradingDays = [];
  state.equityHistory = freshEquityHistory(state.plan.capital);

  persistTradingState();
  setFeedback("ok", (dict) => dict.msg_payout_logged(formatINR(payoutAmt, false, 2)));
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
    const triggered =
      (ord.side === "BUY" && info.ltp <= ord.limitPrice) ||
      (ord.side === "SELL" && info.ltp >= ord.limitPrice);

    if (triggered) {
      fillOrder({ ref: ord.ref, side: ord.side, product: ord.product, qty: ord.qty, fillPrice: info.ltp });
      filledOne = { side: ord.side, symbol: info.symbol, qty: ord.qty, price: formatPrice(info.ltp) };
    } else {
      remaining.push(ord);
    }
  });

  state.pendingOrders = remaining;
  if (filledOne) {
    persistTradingState();
    setFeedback("ok", (dict) =>
      dict.msg_limit_filled_auto(filledOne.side, filledOne.symbol, filledOne.qty, filledOne.price)
    );
  }
}

function handlePlaceOrder() {
  if (state.breached) {
    setFeedback("err", (dict) => dict.msg_breached_block);
    return;
  }
  const info = getInstrumentInfo(state.selected);
  if (!info) {
    setFeedback("err", (dict) => dict.msg_select_first);
    return;
  }

  const rawQty = Math.floor(Number(document.getElementById("ord-qty-input").value));
  if (!Number.isFinite(rawQty) || rawQty < 1) {
    setFeedback("err", (dict) => dict.msg_invalid_qty);
    return;
  }
  if (info.kind === "option" && rawQty > MAX_DEMO_LOTS_PER_ORDER) {
    setFeedback("err", (dict) => dict.msg_max_lots);
    return;
  }

  const totalUnits = info.kind === "option" ? rawQty * info.lotSize : rawQty;
  const orderType = state.orderType;
  let execPrice = info.ltp;

  if (orderType === "LIMIT") {
    const lp = Number(document.getElementById("ord-limit-price").value);
    if (!Number.isFinite(lp) || lp <= 0) {
      setFeedback("err", (dict) => dict.msg_invalid_limit);
      return;
    }
    execPrice = round2(lp);
  }

  if (info.kind === "equity" && state.product === "CNC" && state.orderSide === "SELL") {
    const existing = findPosition(info.instrumentKey, "CNC");
    const heldQty = existing && existing.qty > 0 ? existing.qty : 0;
    const pendingSellQty = state.pendingOrders
      .filter((o) => o.ref.kind === "equity" && o.ref.symbol === info.symbol && o.product === "CNC" && o.side === "SELL")
      .reduce((sum, o) => sum + o.qty, 0);
    if (totalUnits > Math.max(0, heldQty - pendingSellQty)) {
      setFeedback("err", (dict) => dict.msg_cnc_short_block);
      return;
    }
  }

  const extraMargin = calculateExtraMargin(info, state.product, state.orderSide, execPrice, totalUnits);
  const metrics = computeAccountMetrics();

  if (extraMargin > 0 && extraMargin > metrics.availableMargin) {
    setFeedback("err", (dict) =>
      dict.msg_insufficient_margin(formatINR(extraMargin), formatINR(metrics.availableMargin))
    );
    return;
  }

  const isMarketableLimit =
    orderType === "LIMIT" &&
    ((state.orderSide === "BUY" && execPrice >= info.ltp) ||
      (state.orderSide === "SELL" && execPrice <= info.ltp));

  if (orderType === "MARKET" || isMarketableLimit) {
    fillOrder({ ref: { ...state.selected }, side: state.orderSide, product: state.product, qty: totalUnits, fillPrice: info.ltp });
    const usedSide = state.orderSide;
    const usedPrice = formatPrice(info.ltp);
    setFeedback("ok", (dict) => dict.msg_order_filled(usedSide, info.symbol, totalUnits, usedPrice));
  } else {
    state.pendingOrders.unshift({
      id: `ORD_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      ref: { ...state.selected },
      symbol: info.symbol,
      side: state.orderSide,
      orderType: "LIMIT",
      product: state.product,
      qty: totalUnits,
      limitPrice: execPrice,
      marginBlocked: extraMargin
    });
    persistTradingState();
    const usedSide = state.orderSide;
    const usedLimit = formatPrice(execPrice);
    setFeedback("info", (dict) => dict.msg_limit_placed(usedSide, info.symbol, totalUnits, usedLimit));
  }

  renderAll();
}

function closeSinglePosition(pos) {
  const live = getInstrumentInfo(pos.ref);
  fillOrder({
    ref: pos.ref,
    side: pos.qty > 0 ? "SELL" : "BUY",
    product: pos.product,
    qty: Math.abs(pos.qty),
    fillPrice: live ? live.ltp : pos.avgPrice
  });
  setFeedback("ok", (dict) => dict.msg_pos_closed(pos.symbol));
  renderAll();
}

function closeAllPositions() {
  if (state.positions.length === 0) return;
  const snapshot = [...state.positions];
  snapshot.forEach((pos) => {
    const live = getInstrumentInfo(pos.ref);
    fillOrder({
      ref: pos.ref,
      side: pos.qty > 0 ? "SELL" : "BUY",
      product: pos.product,
      qty: Math.abs(pos.qty),
      fillPrice: live ? live.ltp : pos.avgPrice
    });
  });
  setFeedback("ok", (dict) => dict.msg_all_closed);
  renderAll();
}

function resetDemoAccount() {
  state.stage = "PHASE1";
  state.positions = [];
  state.pendingOrders = [];
  state.closedTrades = [];
  state.realizedGrossPnl = 0;
  state.chargeTotals = emptyChargeTotals();
  state.breached = false;
  state.breachReason = null;
  state.tradingDays = [];
  state.demoPayouts = [];
  state.stocks = initStocks();
  INDEX_CONFIG.NIFTY.spot = INDEX_CONFIG.NIFTY.baseSpot;
  INDEX_CONFIG.BANKNIFTY.spot = INDEX_CONFIG.BANKNIFTY.baseSpot;
  state.optionBooks = initAllOptionBooks();
  state.equityHistory = freshEquityHistory(state.plan.capital);
  persistTradingState();
  setFeedback("info", (dict) => dict.msg_reset_done);
  renderAll();
}

function applyMarketShock(pct) {
  const factor = 1 + pct / 100;
  state.stocks.forEach((s) => {
    s.ltp = round2(Math.max(1, s.ltp * factor));
  });

  Object.keys(INDEX_CONFIG).forEach((idxKey) => {
    const cfg = INDEX_CONFIG[idxKey];
    cfg.spot = round2(Math.max(cfg.baseSpot * 0.9, Math.min(cfg.baseSpot * 1.1, cfg.spot * factor)));
    const atm = Math.round(cfg.spot / cfg.step) * cfg.step;

    ["near", "monthly"].forEach((exp) => {
      const book = state.optionBooks[`${idxKey}:${exp}`];
      book.forEach((row) => {
        row.isAtm = row.strike === atm;
        const ceIntr = Math.max(0, cfg.spot - row.strike);
        const peIntr = Math.max(0, row.strike - cfg.spot);
        row.ce.ltp = round2(Math.max(0.5, ceIntr + row.ce.timeVal * (pct < 0 ? 1.05 : 0.96)));
        row.pe.ltp = round2(Math.max(0.5, peIntr + row.pe.timeVal * (pct < 0 ? 1.08 : 0.94)));
      });
    });
  });

  processPendingOrders();
  checkAccountRisk();
  recordEquityPoint(true);
  persistTradingState();
  setFeedback("info", (dict) => dict.msg_shock_applied(pct));
  renderAll();
}

// =======================================================
// ७. Equity Curve चार्ट (Pure HTML5 Canvas)
// =======================================================
function drawEquityChart(hoverIndex = -1) {
  const wrap = document.getElementById("equity-chart-wrap");
  const canvas = document.getElementById("equity-chart");
  if (!wrap || !canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(300, wrap.clientWidth);
  const height = Math.max(180, wrap.clientHeight);

  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const rules = getStageRules();
  const baseCap = state.plan.capital;
  const ddFloor = baseCap - rules.maxDdAmt;
  const targetLine = rules.hasTarget ? baseCap + rules.targetAmt : null;
  const pts = state.equityHistory;

  const vals = pts.map((p) => p.equity);
  vals.push(baseCap, ddFloor);
  if (targetLine !== null) vals.push(targetLine);

  const rawMin = Math.min(...vals);
  const rawMax = Math.max(...vals);
  const span = Math.max(1000, rawMax - rawMin);
  const padY = span * 0.14;
  const yMin = rawMin - padY;
  const yMax = rawMax + padY;

  const margin = { top: 18, right: 20, bottom: 26, left: 74 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;

  const xOf = (idx) => {
    if (pts.length <= 1) return margin.left + plotW * 0.04;
    return margin.left + (idx / (pts.length - 1)) * plotW;
  };
  const yOf = (val) => margin.top + ((yMax - val) / (yMax - yMin)) * plotH;

  // हॉरिझॉन्टल ग्रिड लाईन्स आणि Y अक्ष लेबल्स
  ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const gridLines = 4;
  for (let i = 0; i <= gridLines; i++) {
    const val = yMin + ((yMax - yMin) * i) / gridLines;
    const y = yOf(val);
    ctx.strokeStyle = "rgba(51, 65, 85, 0.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margin.left, y);
    ctx.lineTo(width - margin.right, y);
    ctx.stroke();
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(formatCompactINR(val), margin.left - 8, y);
  }

  function drawRefLine(val, color, label) {
    const y = yOf(val);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(margin.left, y);
    ctx.lineTo(width - margin.right, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillText(label, width - margin.right - 2, y - 3);
    ctx.restore();
  }

  const dict = t();
  drawRefLine(baseCap, "#64748b", dict.lg_base);
  drawRefLine(ddFloor, "#f87171", `${dict.lg_dd} (${formatCompactINR(ddFloor)})`);
  if (targetLine !== null) {
    drawRefLine(targetLine, "#22c55e", `${dict.lg_target} (${formatCompactINR(targetLine)})`);
  }

  // इक्विटी कर्व्ह एरिया + लाईन
  const latestEq = pts[pts.length - 1].equity;
  const lineColor = latestEq >= baseCap ? "#22c55e" : "#f87171";

  state.chartCoords = pts.map((p, i) => ({ x: xOf(i), y: yOf(p.equity), data: p }));

  if (state.chartCoords.length > 1) {
    const grad = ctx.createLinearGradient(0, margin.top, 0, height - margin.bottom);
    if (latestEq >= baseCap) {
      grad.addColorStop(0, "rgba(34, 197, 94, 0.28)");
      grad.addColorStop(1, "rgba(34, 197, 94, 0.0)");
    } else {
      grad.addColorStop(0, "rgba(248, 113, 113, 0.28)");
      grad.addColorStop(1, "rgba(248, 113, 113, 0.0)");
    }

    ctx.beginPath();
    ctx.moveTo(state.chartCoords[0].x, yOf(yMin));
    state.chartCoords.forEach((c) => ctx.lineTo(c.x, c.y));
    ctx.lineTo(state.chartCoords[state.chartCoords.length - 1].x, yOf(yMin));
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    state.chartCoords.forEach((c, idx) => {
      if (idx === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  // शेवटचा पॉईंट हायलाईट
  const lastC = state.chartCoords[state.chartCoords.length - 1];
  ctx.beginPath();
  ctx.arc(lastC.x, lastC.y, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = lineColor;
  ctx.fill();
  ctx.strokeStyle = "#0a1122";
  ctx.lineWidth = 2;
  ctx.stroke();

  // X अक्ष पहिली व शेवटची वेळ
  ctx.fillStyle = "#64748b";
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.fillText(pts[0].t, margin.left, height - margin.bottom + 7);
  if (pts.length > 1) {
    ctx.textAlign = "right";
    ctx.fillText(pts[pts.length - 1].t, width - margin.right, height - margin.bottom + 7);
  }

  // हॉवर इंडिकेटर
  if (hoverIndex >= 0 && hoverIndex < state.chartCoords.length) {
    const hc = state.chartCoords[hoverIndex];
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(hc.x, margin.top);
    ctx.lineTo(hc.x, height - margin.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(hc.x, hc.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#38bdf8";
    ctx.fill();
    ctx.restore();
  }

  document.getElementById("chart-subtitle").textContent = dict.chart_sub_fmt(
    dict[`stage_${state.stage}`],
    pts.length
  );
  document.getElementById("lg-target-wrap").classList.toggle("hidden", !rules.hasTarget);
}

// =======================================================
// ८. ट्रेडर सर्टिफिकेट (Canvas PNG जनरेटर)
// =======================================================
function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function renderCertificateCanvas(cert) {
  const canvas = document.getElementById("certificate-canvas");
  if (!canvas || !cert) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const dict = t();

  // बॅकग्राउंड
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, "#071022");
  bgGrad.addColorStop(0.5, "#0d1b36");
  bgGrad.addColorStop(1, "#061124");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, H * 0.35, 30, W / 2, H * 0.35, 480);
  if (cert.type === "DEMO_PAYOUT") {
    glow.addColorStop(0, "rgba(250, 204, 21, 0.16)");
  } else {
    glow.addColorStop(0, "rgba(34, 197, 94, 0.16)");
  }
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // बाहेरील आणि आतील गोल्ड फ्रेम
  const accent = cert.type === "DEMO_PAYOUT" ? "#facc15" : "#4ade80";
  ctx.strokeStyle = "rgba(250, 204, 21, 0.72)";
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 34, 34, W - 68, H - 68, 22);
  ctx.stroke();

  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, 50, 50, W - 100, H - 100, 16);
  ctx.stroke();

  // स्पष्ट DEMO वॉटरमार्क
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate(-0.32);
  ctx.font = "800 84px system-ui, sans-serif";
  ctx.fillStyle = "rgba(148, 163, 184, 0.065)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("DEMO / SIMULATOR", 0, 0);
  ctx.restore();

  // टॉप ब्रँड बॅज
  ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
  drawRoundedRect(ctx, W / 2 - 190, 92, 380, 42, 21);
  ctx.fill();
  ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = "#bae6fd";
  ctx.font = '700 18px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("INDIAPROP SIM • DEMO PROTOTYPE", W / 2, 113);

  // टायटल
  ctx.fillStyle = accent;
  ctx.font = '800 44px "Noto Sans Devanagari", "Segoe UI", system-ui, sans-serif';
  ctx.fillText(dict[`cert_title_${cert.type}`], W / 2, 198);

  // सबटायटल
  ctx.fillStyle = "#94a3b8";
  ctx.font = '500 22px "Noto Sans Devanagari", "Segoe UI", system-ui, sans-serif';
  ctx.fillText(dict.cert_subtitle, W / 2, 268);

  // ट्रेडरचे नाव
  const displayName = (state.traderName || "").trim() || dict.cert_default_trader;
  ctx.fillStyle = "#f8fafc";
  ctx.font = '800 58px "Noto Sans Devanagari", "Segoe UI", system-ui, sans-serif';
  ctx.fillText(displayName, W / 2, 344);

  // नावाखाली गोल्ड रेघ
  ctx.strokeStyle = "rgba(250, 204, 21, 0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 260, 388);
  ctx.lineTo(W / 2 + 260, 388);
  ctx.stroke();

  // मुख्य अचिव्हमेंट रक्कम
  const heroVal =
    cert.type === "DEMO_PAYOUT"
      ? formatINR(cert.payoutAmt || 0, false, 2)
      : formatINR(cert.netPnl || 0, true, 0);
  ctx.fillStyle = accent;
  ctx.font = '800 48px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(heroVal, W / 2, 456);

  // वर्णन (ओळ तुटून बसण्यासाठी wrap)
  const modelName = dict[cert.modelNameKey || "model_2step_name"];
  const bodyText =
    cert.type === "DEMO_PAYOUT"
      ? dict.cert_body_payout(
          formatINR(cert.capital),
          formatINR(cert.payoutAmt || 0, false, 2),
          cert.profitSplit,
          formatINR(cert.netPnl || 0, false, 2)
        )
      : dict.cert_body_pass(
          dict[`stage_${cert.stageKey}`],
          modelName,
          formatINR(cert.capital),
          formatINR(cert.netPnl || 0, true, 2),
          cert.tradingDaysCount
        );

  ctx.fillStyle = "#cbd5e1";
  ctx.font = '500 22px "Noto Sans Devanagari", "Segoe UI", system-ui, sans-serif';
  wrapCanvasText(ctx, bodyText, W / 2, 514, 920, 32);

  // फूटर तपशील
  ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(110, 606);
  ctx.lineTo(W - 110, 606);
  ctx.stroke();

  const cols = [
    [dict.cert_label_date, cert.issuedAt, 230],
    [dict.cert_label_id, cert.id, W / 2],
    [dict.cert_label_sign, dict.cert_sign_value, W - 230]
  ];
  cols.forEach(([lbl, val, x]) => {
    ctx.fillStyle = "#94a3b8";
    ctx.font = '600 16px "Noto Sans Devanagari", "Segoe UI", system-ui, sans-serif';
    ctx.fillText(lbl, x, 636);
    ctx.fillStyle = "#f1f5f9";
    ctx.font = '700 20px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(val, x, 668);
  });
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, curY);
      line = words[i] + " ";
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, curY);
}

function renderCertModal() {
  document.getElementById("cert-count").textContent = String(state.certificates.length);
  const nameInput = document.getElementById("cert-trader-name");
  if (document.activeElement !== nameInput) {
    nameInput.value = state.traderName;
  }

  const tabsEl = document.getElementById("cert-tabs");
  const emptyEl = document.getElementById("cert-empty-state");
  const printWrap = document.getElementById("certificate-print-area");
  const actBar = document.getElementById("cert-actions-bar");

  tabsEl.innerHTML = "";
  if (state.certificates.length === 0) {
    emptyEl.classList.remove("hidden");
    printWrap.classList.add("hidden");
    actBar.classList.add("hidden");
    return;
  }

  emptyEl.classList.add("hidden");
  printWrap.classList.remove("hidden");
  actBar.classList.remove("hidden");

  if (state.activeCertIndex >= state.certificates.length) {
    state.activeCertIndex = 0;
  }

  const dict = t();
  state.certificates.forEach((c, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab-btn" + (idx === state.activeCertIndex ? " active" : "");
    btn.textContent = `${dict[`cert_tab_${c.type}`]} (#${state.certificates.length - idx})`;
    btn.addEventListener("click", () => {
      state.activeCertIndex = idx;
      renderCertModal();
    });
    tabsEl.appendChild(btn);
  });

  renderCertificateCanvas(state.certificates[state.activeCertIndex]);
}

function openCertModal(index = 0) {
  state.activeCertIndex = index;
  document.getElementById("cert-modal").classList.remove("hidden");
  renderCertModal();
}

function closeCertModal() {
  document.getElementById("cert-modal").classList.add("hidden");
}

// =======================================================
// ९. UI रेंडरिंग फंक्शन्स
// =======================================================
function renderStageStepper() {
  const dict = t();
  const p = state.plan;
  const wrap = document.getElementById("stage-stepper");
  wrap.innerHTML = "";

  const steps =
    p.phase2Pct > 0
      ? [
          { key: "PHASE1", title: dict.stage_PHASE1, sub: dict.stage_sub_eval(p.phase1Pct) },
          { key: "PHASE2", title: dict.stage_PHASE2, sub: dict.stage_sub_eval(p.phase2Pct) },
          { key: "FUNDED", title: dict.stage_FUNDED, sub: dict.stage_sub_funded(p.profitSplit) }
        ]
      : [
          { key: "PHASE1", title: dict.stage_PHASE1, sub: dict.stage_sub_eval(p.phase1Pct) },
          { key: "FUNDED", title: dict.stage_FUNDED, sub: dict.stage_sub_funded(p.profitSplit) }
        ];

  const orderIdx = steps.findIndex((s) => s.key === state.stage);

  steps.forEach((s, idx) => {
    const card = document.createElement("div");
    let cls = "stage-step";
    let chipCls = "stage-chip locked";
    let chipText = dict.stage_chip_locked;

    if (idx < orderIdx) {
      cls += " done";
      chipCls = "stage-chip done";
      chipText = dict.stage_chip_done;
    } else if (idx === orderIdx) {
      if (s.key === "FUNDED") {
        cls += " funded-now";
        chipCls = "stage-chip funded";
        chipText = dict.stage_chip_funded;
      } else {
        cls += " current";
        chipCls = "stage-chip current";
        chipText = dict.stage_chip_current;
      }
    }

    card.className = cls;
    const left = document.createElement("div");
    left.className = "stage-step-left";
    const strong = document.createElement("strong");
    strong.textContent = s.title;
    const small = document.createElement("small");
    small.textContent = s.sub;
    left.append(strong, small);

    const chip = document.createElement("span");
    chip.className = chipCls;
    chip.textContent = chipText;

    card.append(left, chip);
    wrap.appendChild(card);
  });
}

function renderPlanAndRisk() {
  const dict = t();
  const p = state.plan;
  const rules = getStageRules();
  const metrics = computeAccountMetrics();

  document.getElementById("default-plan-banner").classList.toggle("hidden", !state.isDefaultPlan);
  document.getElementById("cert-count").textContent = String(state.certificates.length);

  document.getElementById("kpi-capital").textContent = formatINR(p.capital);
  document.getElementById("kpi-equity").textContent = formatINR(metrics.equity);
  document.getElementById("kpi-margin").textContent = formatINR(metrics.availableMargin);
  document.getElementById("kpi-used-margin").textContent = `${dict.used_margin_prefix} ${formatINR(metrics.usedMargin)}`;
  document.getElementById("kpi-charges").textContent = formatINR(metrics.totalCharges, false, 2);

  const unEl = document.getElementById("kpi-unrealized-pnl");
  unEl.textContent = formatINR(metrics.unrealizedPnl, true);
  unEl.className = "kpi-value" + (metrics.unrealizedPnl > 0 ? " pos-text" : metrics.unrealizedPnl < 0 ? " neg-text" : "");

  const rlEl = document.getElementById("kpi-realized-pnl");
  rlEl.textContent = formatINR(metrics.realizedNetClosed, true);
  rlEl.className = "kpi-value" + (metrics.realizedNetClosed > 0 ? " pos-text" : metrics.realizedNetClosed < 0 ? " neg-text" : "");

  // टार्गेट किंवा Funded पेआउट बॉक्स
  const targetBlock = document.getElementById("target-meter-block");
  const fundedBox = document.getElementById("funded-payout-box");
  let targetPct = 0;

  if (rules.hasTarget) {
    targetBlock.classList.remove("hidden");
    fundedBox.classList.add("hidden");
    const profitAmt = Math.max(0, metrics.netPnl);
    targetPct = Math.min(100, (profitAmt / rules.targetAmt) * 100);
    document.getElementById("meter-target-title").textContent = dict.meter_target_title(dict[`stage_${state.stage}`]);
    document.getElementById("meter-target-label").textContent = `${formatINR(profitAmt)} / ${formatINR(rules.targetAmt)}`;
    document.getElementById("meter-target-fill").style.width = `${targetPct}%`;
    document.getElementById("meter-target-pct").textContent = `${targetPct.toFixed(1)}% ${dict.reached_word}`;
  } else {
    targetBlock.classList.add("hidden");
    fundedBox.classList.remove("hidden");
    const eligibleShare = metrics.netPnl > 0 ? round2((metrics.netPnl * p.profitSplit) / 100) : 0;
    const totalLogged = round2(state.demoPayouts.reduce((s, x) => s + x.amount, 0));
    document.getElementById("funded-split-badge").textContent = dict.funded_split_fmt(p.profitSplit);
    document.getElementById("funded-net-profit").textContent = formatINR(metrics.netPnl, true, 2);
    document.getElementById("funded-share-amt").textContent = formatINR(eligibleShare, false, 2);
    document.getElementById("funded-total-payouts").textContent = formatINR(totalLogged, false, 2);
    document.getElementById("btn-request-payout").disabled = state.breached || metrics.netPnl <= 0;
  }

  // ड्रॉडाऊन मीटर्स
  const lossAmt = Math.max(0, -metrics.netPnl);
  const dailyPct = Math.min(100, (lossAmt / rules.dailyDdAmt) * 100);
  const maxPct = Math.min(100, (lossAmt / rules.maxDdAmt) * 100);

  const dailyFill = document.getElementById("meter-daily-fill");
  dailyFill.style.width = `${dailyPct}%`;
  dailyFill.className = "meter-fill " + (dailyPct >= 100 ? "danger" : dailyPct >= 75 ? "warn" : "safe");
  document.getElementById("meter-daily-label").textContent = `${formatINR(lossAmt)} / ${formatINR(rules.dailyDdAmt)}`;
  document.getElementById("meter-daily-pct").textContent =
    `${dailyPct.toFixed(1)}% ${dict.used_word} · ${formatINR(Math.max(0, rules.dailyDdAmt - lossAmt))} ${dict.remaining_word}`;

  const maxFill = document.getElementById("meter-max-fill");
  maxFill.style.width = `${maxPct}%`;
  maxFill.className = "meter-fill " + (maxPct >= 100 ? "danger" : maxPct >= 75 ? "warn" : "safe");
  document.getElementById("meter-max-label").textContent = `${formatINR(lossAmt)} / ${formatINR(rules.maxDdAmt)}`;
  document.getElementById("meter-max-pct").textContent =
    `${maxPct.toFixed(1)}% ${dict.used_word} · ${formatINR(Math.max(0, rules.maxDdAmt - lossAmt))} ${dict.remaining_word}`;

  // डेली ट्रेडिंग डेज ट्रॅकर
  const daysDone = state.tradingDays.length;
  const reqDays = rules.minDays;
  const daysFill = document.getElementById("meter-days-fill");
  if (reqDays === 0) {
    document.getElementById("days-tracker-sub").textContent = dict.days_sub_zero;
    daysFill.style.width = "100%";
  } else {
    document.getElementById("days-tracker-sub").textContent = dict.days_sub_fmt(daysDone, reqDays);
    daysFill.style.width = `${Math.min(100, (daysDone / reqDays) * 100)}%`;
  }

  const pillsWrap = document.getElementById("trading-days-pills");
  pillsWrap.innerHTML = "";
  if (state.tradingDays.length === 0) {
    const empty = document.createElement("span");
    empty.className = "day-empty";
    empty.textContent = dict.days_empty;
    pillsWrap.appendChild(empty);
  } else {
    state.tradingDays.forEach((d) => {
      const span = document.createElement("span");
      span.className = "day-pill" + (d.simulated ? " sim" : "");
      span.textContent = d.simulated ? `${d.date} (${dict.day_sim_tag})` : d.date;
      pillsWrap.appendChild(span);
    });
  }

  // बॅज, अलर्ट बॅनर आणि प्रमोशन बटण
  const badge = document.getElementById("account-status-badge");
  const alertBanner = document.getElementById("account-alert-banner");
  const alertText = document.getElementById("account-alert-text");
  const bannerPromote = document.getElementById("banner-promote-btn");
  const bannerCert = document.getElementById("banner-cert-btn");
  const promoteCta = document.getElementById("btn-promote-stage");

  bannerPromote.classList.add("hidden");
  bannerCert.classList.add("hidden");
  promoteCta.classList.add("hidden");

  const eligible = canPromoteStage(metrics);
  if (state.breached) {
    badge.className = "status-badge breached";
    badge.textContent = dict.status_breached;
    alertBanner.className = "alert-banner breached";
    alertText.textContent = state.breachReason === "max" ? dict.alert_breached_max : dict.alert_breached_daily;
  } else if (eligible) {
    badge.className = "status-badge passed";
    badge.textContent = dict.status_passed;
    alertBanner.className = "alert-banner passed";
    alertText.textContent = dict.alert_ready_promote(dict[`stage_${state.stage}`], dict[`stage_${rules.nextStage}`]);
    bannerPromote.textContent = dict[`promote_to_${rules.nextStage}`];
    bannerPromote.classList.remove("hidden");
    promoteCta.textContent = dict[`promote_to_${rules.nextStage}`];
    promoteCta.classList.remove("hidden");
  } else if (rules.hasTarget && metrics.netPnl >= rules.targetAmt && daysDone < reqDays) {
    badge.className = "status-badge warning";
    badge.textContent = dict.status_wait_days;
    alertBanner.className = "alert-banner waiting";
    alertText.textContent = dict.alert_wait_days(dict[`stage_${state.stage}`], reqDays - daysDone);
  } else if (state.stage === "FUNDED") {
    badge.className = "status-badge funded";
    badge.textContent = dict.status_funded;
    if (state.certificates.length > 0) {
      alertBanner.className = "alert-banner passed";
      alertText.textContent = `${dict.stage_FUNDED} — ${dict.funded_split_fmt(p.profitSplit)}`;
      bannerCert.classList.remove("hidden");
    } else {
      alertBanner.className = "alert-banner hidden";
    }
  } else if (dailyPct >= 75 || maxPct >= 75) {
    badge.className = "status-badge warning";
    badge.textContent = dict.status_warning;
    alertBanner.className = "alert-banner hidden";
  } else {
    badge.className = "status-badge active";
    badge.textContent = dict.status_active;
    alertBanner.className = "alert-banner hidden";
  }

  const modelKey = p.modelNameKey === "model_1step_name" ? "model_1step_name" : "model_2step_name";
  document.getElementById("plan-model-name").textContent = dict[modelKey];
  document.getElementById("plan-stage-name").textContent = dict[`stage_${state.stage}`];
  document.getElementById("plan-split-text").textContent = `${p.profitSplit}%`;
  document.getElementById("plan-fee-text").textContent = formatINR(p.totalFee);
}

function populateProductOptions() {
  const dict = t();
  const sel = document.getElementById("ord-product");
  const info = getInstrumentInfo(state.selected);
  const isOpt = info && info.kind === "option";

  const validValues = isOpt ? ["MIS", "NRML"] : ["MIS", "CNC"];
  if (!validValues.includes(state.product)) state.product = "MIS";

  sel.innerHTML = "";
  const opts = isOpt
    ? [
        { value: "MIS", label: dict.prod_mis_opt },
        { value: "NRML", label: dict.prod_nrml_opt }
      ]
    : [
        { value: "MIS", label: dict.prod_mis_eq },
        { value: "CNC", label: dict.prod_cnc_eq }
      ];

  opts.forEach((o) => {
    const el = document.createElement("option");
    el.value = o.value;
    el.textContent = o.label;
    sel.appendChild(el);
  });
  sel.value = state.product;
}

function renderQtyChips() {
  const info = getInstrumentInfo(state.selected);
  const isOpt = info && info.kind === "option";
  const presets = isOpt ? [1, 2, 5, 10] : [1, 10, 50, 100];
  const container = document.getElementById("qty-chips");
  container.innerHTML = "";

  presets.forEach((val) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-chip";
    btn.textContent = isOpt ? `${val} lot` : `${val}`;
    btn.addEventListener("click", () => {
      state.qtyInput = val;
      document.getElementById("ord-qty-input").value = String(val);
      renderOrderBox();
    });
    container.appendChild(btn);
  });
}

function renderOrderBox() {
  const dict = t();
  const info = getInstrumentInfo(state.selected);
  const metrics = computeAccountMetrics();

  document.getElementById("side-buy-btn").classList.toggle("active", state.orderSide === "BUY");
  document.getElementById("side-sell-btn").classList.toggle("active", state.orderSide === "SELL");
  const limitInput = document.getElementById("ord-limit-price");
  limitInput.disabled = state.orderType !== "LIMIT";

  const btn = document.getElementById("place-order-btn");
  btn.className = `place-order-btn ${state.orderSide === "BUY" ? "buy" : "sell"}`;

  if (!info) {
    document.getElementById("ord-symbol").textContent = "—";
    document.getElementById("ord-type-tag").textContent = "—";
    document.getElementById("ord-ltp").textContent = "—";
    document.getElementById("ord-chg").textContent = "—";
    document.getElementById("ord-meta").textContent = dict.sel_empty_hint;
    btn.textContent = dict.place_btn_idle;
    btn.disabled = true;
    return;
  }

  document.getElementById("ord-symbol").textContent = info.symbol;
  document.getElementById("ord-type-tag").textContent =
    info.kind === "equity" ? dict.type_equity : info.side === "ce" ? dict.type_option_ce : dict.type_option_pe;
  document.getElementById("ord-ltp").textContent = `₹${formatPrice(info.ltp)}`;
  const chgEl = document.getElementById("ord-chg");
  chgEl.textContent = formatSignedPct(info.chgPct);
  chgEl.className = info.chgPct >= 0 ? "pos-text" : "neg-text";

  if (info.kind === "equity") {
    document.getElementById("ord-meta").textContent = dict.meta_equity(info.name);
    document.getElementById("ord-qty-label").textContent = dict.lbl_qty_shares;
  } else {
    const expLbl = info.expiry === "monthly" ? dict.exp_monthly : dict.exp_near;
    document.getElementById("ord-meta").textContent = dict.meta_option(
      info.index,
      expLbl,
      info.lotSize,
      formatCompactOI(info.oi),
      info.iv.toFixed(1)
    );
    document.getElementById("ord-qty-label").textContent = dict.lbl_qty_lots;
  }

  const rawQty = Math.max(0, Math.floor(Number(document.getElementById("ord-qty-input").value) || 0));
  const totalUnits = info.kind === "option" ? rawQty * info.lotSize : rawQty;
  document.getElementById("ord-qty-hint").textContent =
    info.kind === "option" ? dict.lot_qty_hint(rawQty, info.lotSize, totalUnits) : dict.eq_qty_hint(totalUnits);

  const previewPrice =
    state.orderType === "LIMIT" && Number(limitInput.value) > 0 ? Number(limitInput.value) : info.ltp;

  const extraMargin =
    totalUnits > 0 ? calculateExtraMargin(info, state.product, state.orderSide, previewPrice, totalUnits) : 0;
  const chg = calculateCharges({
    kind: info.kind,
    product: state.product,
    side: state.orderSide,
    price: previewPrice,
    qty: totalUnits
  });
  const taxesOnly = round2(chg.total - chg.brokerage);

  document.getElementById("prev-value").textContent = formatINR(chg.turnover);
  const reqEl = document.getElementById("prev-margin");
  reqEl.textContent = formatINR(extraMargin);
  reqEl.className = extraMargin > metrics.availableMargin ? "neg-text" : "";
  document.getElementById("prev-avail-margin").textContent = formatINR(metrics.availableMargin);
  document.getElementById("prev-brokerage").textContent = formatINR(chg.brokerage, false, 2);
  document.getElementById("prev-taxes").textContent = formatINR(taxesOnly, false, 2);
  document.getElementById("prev-total-charges").textContent = formatINR(chg.total, false, 2);

  document.getElementById("det-stt").textContent = formatINR(chg.stt, false, 2);
  document.getElementById("det-exch").textContent = formatINR(chg.exch, false, 2);
  document.getElementById("det-sebi").textContent = formatINR(chg.sebi, false, 2);
  document.getElementById("det-stamp").textContent = formatINR(chg.stamp, false, 2);
  document.getElementById("det-gst").textContent = formatINR(chg.gst, false, 2);

  if (state.breached) {
    btn.textContent = dict.place_btn_breached;
    btn.disabled = true;
  } else {
    btn.textContent = dict.place_btn_fmt(state.orderSide, info.symbol);
    btn.disabled = false;
  }
}

function renderWatchlist() {
  const dict = t();
  const tbody = document.getElementById("watchlist-body");
  tbody.innerHTML = "";

  const q = state.searchQuery.trim().toLowerCase();
  const filtered = state.stocks.filter((s) => {
    const matchesSector = state.sectorFilter === "all" || s.sector === state.sectorFilter;
    const matchesText = !q || s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q);
    return matchesSector && matchesText;
  });

  document.getElementById("watchlist-count").textContent = `${filtered.length} / ${state.stocks.length}`;

  if (filtered.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 3;
    td.className = "empty-cell";
    td.textContent = dict.empty_watchlist;
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach((stock) => {
    const chg = stock.ltp - stock.prevClose;
    const chgPct = (chg / stock.prevClose) * 100;
    const isSel =
      state.selected && state.selected.kind === "equity" && state.selected.symbol === stock.symbol;

    const tr = document.createElement("tr");
    tr.className = "stock-row" + (isSel ? " selected" : "");
    tr.addEventListener("click", () => selectInstrument({ kind: "equity", symbol: stock.symbol }));

    const tdSym = document.createElement("td");
    tdSym.className = "align-left";
    const symSpan = document.createElement("span");
    symSpan.className = "stock-sym";
    symSpan.textContent = stock.symbol;
    const nameSpan = document.createElement("span");
    nameSpan.className = "stock-name";
    nameSpan.textContent = stock.name;
    tdSym.append(symSpan, nameSpan);

    const tdLtp = document.createElement("td");
    tdLtp.textContent = formatPrice(stock.ltp);

    const tdChg = document.createElement("td");
    tdChg.className = chg >= 0 ? "pos-text" : "neg-text";
    tdChg.textContent = `${chg >= 0 ? "+" : ""}${chg.toFixed(2)} (${formatSignedPct(chgPct)})`;

    tr.append(tdSym, tdLtp, tdChg);
    tbody.appendChild(tr);
  });
}

function makeOptionLtpCell(row, side, isItm) {
  const td = document.createElement("td");
  if (isItm) td.className = side === "ce" ? "itm-ce" : "itm-pe";
  const opt = row[side];

  const isSel =
    state.selected &&
    state.selected.kind === "option" &&
    state.selected.index === state.activeIndex &&
    state.selected.expiry === state.activeExpiry &&
    state.selected.strike === row.strike &&
    state.selected.side === side;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ltp-btn" + (isSel ? " selected" : "");
  btn.textContent = formatPrice(opt.ltp);
  btn.addEventListener("click", () =>
    selectInstrument({
      kind: "option",
      index: state.activeIndex,
      expiry: state.activeExpiry,
      bookKey: `${state.activeIndex}:${state.activeExpiry}`,
      strike: row.strike,
      side
    })
  );
  td.appendChild(btn);
  return td;
}

function renderOptionChain() {
  const cfg = INDEX_CONFIG[state.activeIndex];
  const book = state.optionBooks[`${state.activeIndex}:${state.activeExpiry}`];
  const tbody = document.getElementById("oc-body");
  tbody.innerHTML = "";

  let totalCeOi = 0;
  let totalPeOi = 0;

  book.forEach((row) => {
    totalCeOi += row.ce.oi;
    totalPeOi += row.pe.oi;

    const ceItm = row.strike < cfg.spot;
    const peItm = row.strike > cfg.spot;
    const ceChgPct = ((row.ce.ltp - row.ce.baseLtp) / row.ce.baseLtp) * 100;
    const peChgPct = ((row.pe.ltp - row.pe.baseLtp) / row.pe.baseLtp) * 100;

    const tr = document.createElement("tr");
    if (row.isAtm) tr.className = "atm-row";

    const tdCeOi = document.createElement("td");
    tdCeOi.textContent = formatCompactOI(row.ce.oi);
    if (ceItm) tdCeOi.className = "itm-ce";

    const tdCeIv = document.createElement("td");
    tdCeIv.textContent = row.ce.iv.toFixed(1);
    if (ceItm) tdCeIv.className = "itm-ce";

    const tdCeChg = document.createElement("td");
    tdCeChg.textContent = formatSignedPct(ceChgPct);
    tdCeChg.className = `${ceItm ? "itm-ce " : ""}${ceChgPct >= 0 ? "pos-text" : "neg-text"}`;

    const tdCeLtp = makeOptionLtpCell(row, "ce", ceItm);

    const tdStrike = document.createElement("td");
    tdStrike.className = "strike-cell";
    tdStrike.textContent = String(row.strike);
    if (row.isAtm) {
      const atm = document.createElement("span");
      atm.className = "atm-tag";
      atm.textContent = "ATM";
      tdStrike.appendChild(atm);
    }

    const tdPeLtp = makeOptionLtpCell(row, "pe", peItm);

    const tdPeChg = document.createElement("td");
    tdPeChg.textContent = formatSignedPct(peChgPct);
    tdPeChg.className = `${peItm ? "itm-pe " : ""}${peChgPct >= 0 ? "pos-text" : "neg-text"}`;

    const tdPeIv = document.createElement("td");
    tdPeIv.textContent = row.pe.iv.toFixed(1);
    if (peItm) tdPeIv.className = "itm-pe";

    const tdPeOi = document.createElement("td");
    tdPeOi.textContent = formatCompactOI(row.pe.oi);
    if (peItm) tdPeOi.className = "itm-pe";

    tr.append(tdCeOi, tdCeIv, tdCeChg, tdCeLtp, tdStrike, tdPeLtp, tdPeChg, tdPeIv, tdPeOi);
    tbody.appendChild(tr);
  });

  document.getElementById("oc-spot-price").textContent = formatPrice(cfg.spot);
  const pcr = totalCeOi > 0 ? totalPeOi / totalCeOi : 1;
  document.getElementById("oc-pcr").textContent = pcr.toFixed(2);
  document.getElementById("oc-lot-size").textContent = String(cfg.demoLotSize);
}

function renderBlotter() {
  const dict = t();
  document.getElementById("count-positions").textContent = String(state.positions.length);
  document.getElementById("count-pending").textContent = String(state.pendingOrders.length);
  document.getElementById("count-trades").textContent = String(state.closedTrades.length);

  document.getElementById("btn-close-all").classList.toggle(
    "hidden",
    !(state.activeTab === "positions" && state.positions.length > 0)
  );

  const posBody = document.getElementById("positions-body");
  posBody.innerHTML = "";
  if (state.positions.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 8;
    td.className = "empty-cell";
    td.textContent = dict.empty_positions;
    tr.appendChild(td);
    posBody.appendChild(tr);
  } else {
    state.positions.forEach((pos) => {
      const live = getInstrumentInfo(pos.ref);
      const ltp = live ? live.ltp : pos.avgPrice;
      const mtm = round2((ltp - pos.avgPrice) * pos.qty);
      const tr = document.createElement("tr");

      const tdSym = document.createElement("td");
      tdSym.className = "align-left";
      tdSym.textContent = pos.symbol;

      const tdProd = document.createElement("td");
      tdProd.textContent = pos.product;

      const tdQty = document.createElement("td");
      tdQty.className = pos.qty > 0 ? "pos-text" : "neg-text";
      tdQty.textContent = pos.qty > 0 ? `+${pos.qty}` : String(pos.qty);

      const tdAvg = document.createElement("td");
      tdAvg.textContent = formatPrice(pos.avgPrice);

      const tdLtp = document.createElement("td");
      tdLtp.textContent = formatPrice(ltp);

      const tdMar = document.createElement("td");
      tdMar.textContent = formatINR(pos.marginBlocked);

      const tdMtm = document.createElement("td");
      tdMtm.className = mtm > 0 ? "pos-text" : mtm < 0 ? "neg-text" : "";
      tdMtm.textContent = formatINR(mtm, true, 2);

      const tdAct = document.createElement("td");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip neg";
      btn.textContent = dict.btn_exit;
      btn.addEventListener("click", () => closeSinglePosition(pos));
      tdAct.appendChild(btn);

      tr.append(tdSym, tdProd, tdQty, tdAvg, tdLtp, tdMar, tdMtm, tdAct);
      posBody.appendChild(tr);
    });
  }

  const pendBody = document.getElementById("pending-body");
  pendBody.innerHTML = "";
  if (state.pendingOrders.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 9;
    td.className = "empty-cell";
    td.textContent = dict.empty_pending;
    tr.appendChild(td);
    pendBody.appendChild(tr);
  } else {
    state.pendingOrders.forEach((ord) => {
      const live = getInstrumentInfo(ord.ref);
      const ltp = live ? live.ltp : ord.limitPrice;
      const tr = document.createElement("tr");

      const tdSym = document.createElement("td");
      tdSym.className = "align-left";
      tdSym.textContent = ord.symbol;

      const tdSide = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `badge-side ${ord.side === "BUY" ? "buy" : "sell"}`;
      badge.textContent = ord.side;
      tdSide.appendChild(badge);

      const tdType = document.createElement("td");
      tdType.textContent = ord.orderType;

      const tdProd = document.createElement("td");
      tdProd.textContent = ord.product;

      const tdQty = document.createElement("td");
      tdQty.textContent = String(ord.qty);

      const tdLim = document.createElement("td");
      tdLim.textContent = formatPrice(ord.limitPrice);

      const tdLtp = document.createElement("td");
      tdLtp.textContent = formatPrice(ltp);

      const tdMar = document.createElement("td");
      tdMar.textContent = formatINR(ord.marginBlocked);

      const tdAct = document.createElement("td");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip";
      btn.textContent = dict.btn_cancel;
      btn.addEventListener("click", () => {
        state.pendingOrders = state.pendingOrders.filter((o) => o.id !== ord.id);
        persistTradingState();
        setFeedback("info", (d) => d.msg_pending_cancelled);
        renderAll();
      });
      tdAct.appendChild(btn);

      tr.append(tdSym, tdSide, tdType, tdProd, tdQty, tdLim, tdLtp, tdMar, tdAct);
      pendBody.appendChild(tr);
    });
  }

  const trBody = document.getElementById("trades-body");
  trBody.innerHTML = "";
  if (state.closedTrades.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 10;
    td.className = "empty-cell";
    td.textContent = dict.empty_trades;
    tr.appendChild(td);
    trBody.appendChild(tr);
  } else {
    state.closedTrades.forEach((item) => {
      const tr = document.createElement("tr");

      const tdTime = document.createElement("td");
      tdTime.className = "align-left";
      tdTime.textContent = item.time;

      const tdSym = document.createElement("td");
      tdSym.className = "align-left";
      tdSym.textContent = item.autoClose ? `${item.symbol} [AUTO]` : item.symbol;

      const tdSide = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `badge-side ${item.closeSide === "BUY" ? "buy" : "sell"}`;
      badge.textContent = item.closeSide;
      tdSide.appendChild(badge);

      const tdProd = document.createElement("td");
      tdProd.textContent = item.product;

      const tdQty = document.createElement("td");
      tdQty.textContent = String(item.qty);

      const tdEn = document.createElement("td");
      tdEn.textContent = formatPrice(item.entryPrice);

      const tdEx = document.createElement("td");
      tdEx.textContent = formatPrice(item.exitPrice);

      const tdGross = document.createElement("td");
      tdGross.className = item.grossPnl > 0 ? "pos-text" : item.grossPnl < 0 ? "neg-text" : "";
      tdGross.textContent = formatINR(item.grossPnl, true, 2);

      const tdChg = document.createElement("td");
      tdChg.className = "neg-text";
      tdChg.textContent = formatINR(item.charges, false, 2);

      const tdNet = document.createElement("td");
      tdNet.className = item.netPnl > 0 ? "pos-text" : item.netPnl < 0 ? "neg-text" : "";
      tdNet.textContent = formatINR(item.netPnl, true, 2);

      tr.append(tdTime, tdSym, tdSide, tdProd, tdQty, tdEn, tdEx, tdGross, tdChg, tdNet);
      trBody.appendChild(tr);
    });
  }

  const chgBody = document.getElementById("charges-body");
  chgBody.innerHTML = "";
  const rows = [
    [dict.lbl_brokerage, state.chargeTotals.brokerage],
    [dict.lbl_stt, state.chargeTotals.stt],
    [dict.lbl_exch, state.chargeTotals.exch],
    [dict.lbl_sebi, state.chargeTotals.sebi],
    [dict.lbl_stamp, state.chargeTotals.stamp],
    [dict.lbl_gst, state.chargeTotals.gst]
  ];
  rows.forEach(([label, val]) => {
    const tr = document.createElement("tr");
    const tdL = document.createElement("td");
    tdL.className = "align-left";
    tdL.textContent = label;
    const tdV = document.createElement("td");
    tdV.textContent = formatINR(val, false, 2);
    tr.append(tdL, tdV);
    chgBody.appendChild(tr);
  });
  const totTr = document.createElement("tr");
  totTr.className = "charges-total-row";
  const totL = document.createElement("td");
  totL.className = "align-left";
  totL.textContent = dict.chg_total_label;
  const totV = document.createElement("td");
  totV.textContent = formatINR(state.chargeTotals.total, false, 2);
  totTr.append(totL, totV);
  chgBody.appendChild(totTr);
}

function updateSimStatusUI() {
  const dict = t();
  document.getElementById("sim-status-dot").classList.toggle("running", state.simRunning);
  document.getElementById("sim-status-text").textContent = state.simRunning
    ? dict.sim_live
    : dict.sim_paused;
  document.getElementById("toggle-sim-btn").textContent = state.simRunning
    ? dict.pause_btn
    : dict.resume_btn;
}

function selectInstrument(ref) {
  const prevKind = state.selected ? state.selected.kind : null;
  state.selected = ref;
  const info = getInstrumentInfo(ref);

  if (info && info.kind !== prevKind) {
    state.qtyInput = info.kind === "option" ? 1 : 10;
    document.getElementById("ord-qty-input").value = String(state.qtyInput);
  }
  if (info) {
    document.getElementById("ord-limit-price").value = info.ltp.toFixed(2);
  }

  populateProductOptions();
  renderQtyChips();
  setFeedback("", null);
  renderAll();
}

function renderAll() {
  renderStageStepper();
  renderPlanAndRisk();
  drawEquityChart();
  renderOrderBox();
  renderWatchlist();
  renderOptionChain();
  renderBlotter();
  if (!document.getElementById("cert-modal").classList.contains("hidden")) {
    renderCertModal();
  }
}

// =======================================================
// १०. लाइव्ह मार्केट टिक लूप
// =======================================================
function runMarketTick() {
  if (!state.simRunning) return;

  state.stocks.forEach((s) => {
    const move = (Math.random() - 0.5) * 0.004;
    s.ltp = round2(Math.max(1, s.ltp * (1 + move)));
  });

  Object.keys(INDEX_CONFIG).forEach((idxKey) => {
    const cfg = INDEX_CONFIG[idxKey];
    const delta = (Math.random() - 0.5) * (idxKey === "NIFTY" ? 20 : 48);
    cfg.spot = round2(Math.max(cfg.baseSpot * 0.9, Math.min(cfg.baseSpot * 1.1, cfg.spot + delta)));
    const atm = Math.round(cfg.spot / cfg.step) * cfg.step;

    ["near", "monthly"].forEach((exp) => {
      const book = state.optionBooks[`${idxKey}:${exp}`];
      book.forEach((row) => {
        row.isAtm = row.strike === atm;
        const ceShift = (Math.random() - 0.5) * 0.025 + (delta > 0 ? 0.008 : -0.008);
        const peShift = (Math.random() - 0.5) * 0.025 + (delta < 0 ? 0.008 : -0.008);
        row.ce.ltp = round2(Math.max(0.5, row.ce.ltp * (1 + ceShift)));
        row.pe.ltp = round2(Math.max(0.5, row.pe.ltp * (1 + peShift)));
        row.ce.oi = Math.max(10000, row.ce.oi + Math.round((Math.random() - 0.5) * 14000));
        row.pe.oi = Math.max(10000, row.pe.oi + Math.round((Math.random() - 0.5) * 14000));
      });
    });
  });

  processPendingOrders();
  checkAccountRisk();
  if (state.positions.length > 0) {
    recordEquityPoint(false);
    persistTradingState();
  }
  renderAll();
}

// =======================================================
// ११. भाषा स्विचिंग आणि इव्हेंट बाइंडिंग
// =======================================================
function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "mr";
  localStorage.setItem("indiaPropLang", state.lang);

  const dict = t();
  document.documentElement.lang = state.lang;
  document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] && typeof dict[key] === "string") el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === state.lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  populateProductOptions();
  renderQtyChips();
  updateSimStatusUI();
  renderFeedback();
  renderAll();
}

function initChartTooltip() {
  const canvas = document.getElementById("equity-chart");
  const tooltip = document.getElementById("equity-tooltip");
  const wrap = document.getElementById("equity-chart-wrap");

  canvas.addEventListener("mousemove", (e) => {
    if (state.chartCoords.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    let nearest = 0;
    let bestDist = Infinity;
    state.chartCoords.forEach((c, idx) => {
      const d = Math.abs(c.x - mx);
      if (d < bestDist) {
        bestDist = d;
        nearest = idx;
      }
    });

    const item = state.chartCoords[nearest];
    const dict = t();
    tooltip.innerHTML = "";
    const line1 = document.createElement("div");
    line1.textContent = `${item.data.t}`;
    const line2 = document.createElement("div");
    line2.textContent = `${dict.tooltip_equity}: ${formatINR(item.data.equity, false, 2)}`;
    const line3 = document.createElement("div");
    line3.className = item.data.pnl > 0 ? "pos-text" : item.data.pnl < 0 ? "neg-text" : "";
    line3.textContent = `${dict.tooltip_pnl}: ${formatINR(item.data.pnl, true, 2)}`;
    tooltip.append(line1, line2, line3);
    tooltip.classList.remove("hidden");

    const maxLeft = wrap.clientWidth - tooltip.offsetWidth - 10;
    tooltip.style.left = `${Math.max(10, Math.min(maxLeft, item.x + 12))}px`;
    tooltip.style.top = `${Math.max(10, item.y - tooltip.offsetHeight - 10)}px`;
    drawEquityChart(nearest);
  });

  canvas.addEventListener("mouseleave", () => {
    tooltip.classList.add("hidden");
    drawEquityChart(-1);
  });
}

function initEvents() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById("toggle-sim-btn").addEventListener("click", () => {
    state.simRunning = !state.simRunning;
    updateSimStatusUI();
  });

  document.getElementById("btn-shock-down").addEventListener("click", () => applyMarketShock(-2));
  document.getElementById("btn-shock-up").addEventListener("click", () => applyMarketShock(2));
  document.getElementById("btn-reset-account").addEventListener("click", resetDemoAccount);
  document.getElementById("banner-reset-btn").addEventListener("click", resetDemoAccount);

  document.getElementById("btn-add-demo-day").addEventListener("click", () => {
    const dt = recordTradingDay(true);
    persistTradingState();
    setFeedback("info", (dict) => dict.msg_demo_day_added(dt));
    renderAll();
  });

  document.getElementById("btn-promote-stage").addEventListener("click", promoteToNextStage);
  document.getElementById("banner-promote-btn").addEventListener("click", promoteToNextStage);
  document.getElementById("btn-request-payout").addEventListener("click", handleDemoPayout);

  document.getElementById("btn-open-certs").addEventListener("click", () => openCertModal(0));
  document.getElementById("banner-cert-btn").addEventListener("click", () => openCertModal(0));
  document.getElementById("btn-close-cert-modal").addEventListener("click", closeCertModal);
  document.getElementById("cert-modal").addEventListener("click", (e) => {
    if (e.target.id === "cert-modal") closeCertModal();
  });

  document.getElementById("cert-trader-name").addEventListener("input", (e) => {
    state.traderName = e.target.value;
    persistTradingState();
    if (state.certificates.length > 0) {
      renderCertificateCanvas(state.certificates[state.activeCertIndex]);
    }
  });

  document.getElementById("btn-download-cert").addEventListener("click", () => {
    const cert = state.certificates[state.activeCertIndex];
    if (!cert) return;
    const canvas = document.getElementById("certificate-canvas");
    const link = document.createElement("a");
    link.download = `indiaprop-${cert.type.toLowerCase()}-${cert.id.toLowerCase()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  document.getElementById("btn-print-cert").addEventListener("click", () => window.print());

  document.getElementById("btn-clear-certs").addEventListener("click", () => {
    state.certificates = [];
    state.activeCertIndex = 0;
    persistTradingState();
    renderCertModal();
    renderPlanAndRisk();
  });

  document.getElementById("side-buy-btn").addEventListener("click", () => {
    state.orderSide = "BUY";
    renderOrderBox();
  });
  document.getElementById("side-sell-btn").addEventListener("click", () => {
    state.orderSide = "SELL";
    renderOrderBox();
  });

  document.getElementById("ord-order-type").addEventListener("change", (e) => {
    state.orderType = e.target.value;
    const info = getInstrumentInfo(state.selected);
    if (state.orderType === "LIMIT" && info) {
      document.getElementById("ord-limit-price").value = info.ltp.toFixed(2);
    }
    renderOrderBox();
  });

  document.getElementById("ord-product").addEventListener("change", (e) => {
    state.product = e.target.value;
    renderOrderBox();
  });

  document.getElementById("ord-qty-input").addEventListener("input", renderOrderBox);
  document.getElementById("ord-limit-price").addEventListener("input", renderOrderBox);
  document.getElementById("place-order-btn").addEventListener("click", handlePlaceOrder);
  document.getElementById("btn-close-all").addEventListener("click", closeAllPositions);

  document.getElementById("stock-search").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderWatchlist();
  });

  document.getElementById("sector-filter").addEventListener("change", (e) => {
    state.sectorFilter = e.target.value;
    renderWatchlist();
  });

  const btnNifty = document.getElementById("idx-nifty-btn");
  const btnBank = document.getElementById("idx-banknifty-btn");
  [btnNifty, btnBank].forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeIndex = btn.dataset.index;
      btnNifty.classList.toggle("active", state.activeIndex === "NIFTY");
      btnBank.classList.toggle("active", state.activeIndex === "BANKNIFTY");
      renderOptionChain();
    });
  });

  document.getElementById("expiry-select").addEventListener("change", (e) => {
    state.activeExpiry = e.target.value;
    renderOptionChain();
  });

  document.querySelectorAll(".tab-btn[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn[data-tab]").forEach((b) => {
        const active = b.dataset.tab === state.activeTab;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      ["positions", "pending", "trades", "charges"].forEach((name) => {
        document.getElementById(`tab-panel-${name}`).classList.toggle("hidden", name !== state.activeTab);
      });
      renderBlotter();
    });
  });

  window.addEventListener("resize", () => drawEquityChart());
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCertModal();
  });
}

// इनिशियलायझेशन
document.getElementById("ord-qty-input").value = String(state.qtyInput);
const initialInfo = getInstrumentInfo(state.selected);
if (initialInfo) {
  document.getElementById("ord-limit-price").value = initialInfo.ltp.toFixed(2);
}
initEvents();
initChartTooltip();
applyLanguage(state.lang);
state.tickTimer = setInterval(runMarketTick, 1800);