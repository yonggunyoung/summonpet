(function () {
  var NS = 'summonpet-funnel-202612';
  var BASE = 'https://abacus.jasoncameron.dev';

  function isExcluded() {
    try {
      var qs = new URLSearchParams(window.location.search);
      if (qs.get('notrack') === '1') {
        localStorage.setItem('sp_owner_notrack', '1');
        return true;
      }
      if (qs.get('notrack') === '0') {
        localStorage.removeItem('sp_owner_notrack');
      }
      if (localStorage.getItem('sp_owner_notrack') === '1') return true;
    } catch (e) {}
    var ua = (navigator.userAgent || '').toLowerCase();
    if (/bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|twitterbot|kakaotalk-scrap/.test(ua)) {
      return true;
    }
    return false;
  }

  function cleanRefCode(raw) {
    return String(raw || '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '')
      .slice(0, 20);
  }

  function kstDayKey() {
    var d = new Date(Date.now() + 9 * 3600000);
    return d.toISOString().slice(0, 10).replace(/-/g, '');
  }

  function detectRefCode() {
    try {
      var qs = new URLSearchParams(window.location.search);
      var fromUrl = cleanRefCode(qs.get('ref') || qs.get('invite'));
      if (fromUrl && fromUrl.length >= 2) {
        sessionStorage.setItem('sp_ref_code', fromUrl);
        localStorage.setItem('sp_ref_code_30d', JSON.stringify({ code: fromUrl, ts: Date.now() }));
        return fromUrl;
      }
      var sess = cleanRefCode(sessionStorage.getItem('sp_ref_code'));
      if (sess && sess.length >= 2) return sess;
      var savedRaw = localStorage.getItem('sp_ref_code_30d');
      if (savedRaw) {
        var parsed = JSON.parse(savedRaw);
        if (parsed && parsed.code && Date.now() - Number(parsed.ts || 0) < 30 * 86400000) {
          return cleanRefCode(parsed.code);
        }
      }
    } catch (e) {}
    return '';
  }

  function isSelfReferral(code) {
    if (!code) return false;
    try {
      return cleanRefCode(localStorage.getItem('sp_my_ref_code')) === code;
    } catch (e) {
      return false;
    }
  }

  function normalizeSource(raw) {
    var s = String(raw || '').toLowerCase().trim();
    if (!s) return '';
    if (s.indexOf('referral') !== -1 || s === 'ref' || s === 'invite') return 'referral';
    if (s.indexOf('youtube') !== -1 || s === 'yt' || s.indexOf('youtu.be') !== -1) return 'youtube';
    if (s.indexOf('threads') !== -1) return 'threads';
    if (s === 'x' || s.indexOf('twitter') !== -1 || s.indexOf('t.co') !== -1) return 'x';
    if (s.indexOf('meta') !== -1 || s.indexOf('fbads') !== -1 || s.indexOf('ig') !== -1 || s.indexOf('instagram') !== -1) return 'meta';
    if (s.indexOf('facebook') !== -1 || s === 'fb') return 'facebook';
    if (s.indexOf('google') !== -1 || s.indexOf('gads') !== -1 || s.indexOf('gclid') !== -1) return 'google';
    if (s.indexOf('reddit') !== -1) return 'reddit';
    return '';
  }

  function detectSource() {
    try {
      var qs = new URLSearchParams(window.location.search);
      var fromUtm = normalizeSource(qs.get('utm_source'));
      if (!fromUtm && qs.get('gclid')) fromUtm = 'google';
      if (!fromUtm && qs.get('fbclid')) fromUtm = 'meta';
      if (!fromUtm && (qs.get('ref') || qs.get('invite'))) fromUtm = 'referral';
      if (fromUtm) {
        sessionStorage.setItem('sp_funnel_src', fromUtm);
        return fromUtm;
      }
      var saved = sessionStorage.getItem('sp_funnel_src');
      if (saved) return saved;
      var ref = document.referrer || '';
      var fromRef = normalizeSource(ref);
      if (fromRef) {
        sessionStorage.setItem('sp_funnel_src', fromRef);
        return fromRef;
      }
      if (detectRefCode()) return 'referral';
    } catch (e) {}
    return 'direct';
  }

  function hit(key) {
    if (!key || isExcluded()) return;
    try {
      fetch(BASE + '/hit/' + NS + '/' + encodeURIComponent(key), {
        method: 'GET',
        mode: 'cors',
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  function hitOncePerSession(sessionKey, counterKeys) {
    if (isExcluded()) return;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey, '1');
    } catch (e) {}
    // Stagger requests by 280ms so public Abacus counter never rate-limits simultaneous bursts
    for (var i = 0; i < counterKeys.length; i++) {
      (function (k, delay) {
        if (delay === 0) {
          hit(k);
        } else {
          window.setTimeout(function () { hit(k); }, delay);
        }
      })(counterKeys[i], i * 280);
    }
  }

  var api = {
    namespace: NS,
    baseUrl: BASE,
    cleanRefCode: cleanRefCode,
    getRefCode: detectRefCode,
    detectSource: detectSource,
    isExcluded: isExcluded,
    hit: hit,
    trackLandingVisit: function (lang) {
      var src = detectSource();
      var refCode = detectRefCode();
      var isMob = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
      var l = (lang === 'ko' || lang === 'ja' || lang === 'en') ? lang : 'en';
      var day = kstDayKey();
      var keys = [
        'visit_total',
        isMob ? 'visit_mobile' : 'visit_desktop',
        'visit_' + l,
        'src_' + src,
        'day_' + day + '_visits'
      ];
      if (refCode && !isSelfReferral(refCode)) {
        keys.push('ref_total_visits', 'ref_' + refCode + '_visits');
      }
      hitOncePerSession('sp_v_landing_' + day, keys);
    },
    trackInlinePreview: function () {
      var refCode = detectRefCode();
      var keys = ['act_inline_preview'];
      if (refCode && !isSelfReferral(refCode)) {
        keys.push('ref_total_demos', 'ref_' + refCode + '_demos');
      }
      hitOncePerSession('sp_act_inline_preview', keys);
    },
    trackDemoOpen: function () {
      var src = detectSource();
      var refCode = detectRefCode();
      var day = kstDayKey();
      var keys = ['act_demo_open', 'demo_src_' + src, 'day_' + day + '_demos'];
      if (refCode && !isSelfReferral(refCode)) {
        keys.push('ref_total_demos', 'ref_' + refCode + '_demos');
      }
      hitOncePerSession('sp_act_demo_open', keys);
    },
    trackDemoInteract: function () {
      hitOncePerSession('sp_act_demo_interact', ['act_demo_interact']);
    },
    trackMsStoreClick: function (origin) {
      var src = detectSource();
      var refCode = detectRefCode();
      var day = kstDayKey();
      var tag = origin === 'demo' ? 'act_msstore_from_demo' : 'act_msstore_landing';
      var keys = [tag, 'act_msstore_total', 'buy_' + src, 'day_' + day + '_msstore'];
      if (refCode && !isSelfReferral(refCode)) {
        keys.push('ref_total_buys', 'ref_' + refCode + '_buys');
      }
      hitOncePerSession('sp_act_buy_' + origin, keys);
    },
    trackExtensionClick: function (browser) {
      hitOncePerSession('sp_act_ext_' + browser, [browser === 'edge' ? 'act_ext_edge' : 'act_ext_chrome']);
    },
    trackSendPc: function () {
      hitOncePerSession('sp_act_send_pc', ['act_send_pc']);
    },
    trackAndroidBeta: function (step) {
      var refCode = detectRefCode();
      var keys = [step === 'play' ? 'act_android_play' : 'act_android_group'];
      if (refCode && !isSelfReferral(refCode)) {
        keys.push('ref_total_betas', 'ref_' + refCode + '_betas');
      }
      hitOncePerSession('sp_act_android_' + step, keys);
    },
    trackRefCodeCreated: function (code) {
      var c = cleanRefCode(code);
      if (!c) return;
      hitOncePerSession('sp_ref_created_' + c, ['ref_codes_created']);
    }
  };

  window.SummonPetFunnel = api;
})();
