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

  function kstDayKey() {
    var d = new Date(Date.now() + 9 * 3600000);
    return d.toISOString().slice(0, 10).replace(/-/g, '');
  }

  function normalizeSource(raw) {
    var s = String(raw || '').toLowerCase().trim();
    if (!s) return '';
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
    for (var i = 0; i < counterKeys.length; i++) {
      hit(counterKeys[i]);
    }
  }

  var api = {
    namespace: NS,
    baseUrl: BASE,
    detectSource: detectSource,
    isExcluded: isExcluded,
    hit: hit,
    trackLandingVisit: function (lang) {
      var src = detectSource();
      var isMob = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
      var l = (lang === 'ko' || lang === 'ja' || lang === 'en') ? lang : 'en';
      var day = kstDayKey();
      hitOncePerSession('sp_v_landing_' + day, [
        'visit_total',
        isMob ? 'visit_mobile' : 'visit_desktop',
        'visit_' + l,
        'src_' + src,
        'day_' + day + '_visits'
      ]);
    },
    trackInlinePreview: function () {
      hitOncePerSession('sp_act_inline_preview', ['act_inline_preview']);
    },
    trackDemoOpen: function () {
      var src = detectSource();
      var day = kstDayKey();
      hitOncePerSession('sp_act_demo_open', ['act_demo_open', 'demo_src_' + src, 'day_' + day + '_demos']);
    },
    trackDemoInteract: function () {
      hitOncePerSession('sp_act_demo_interact', ['act_demo_interact']);
    },
    trackMsStoreClick: function (origin) {
      var src = detectSource();
      var day = kstDayKey();
      var tag = origin === 'demo' ? 'act_msstore_from_demo' : 'act_msstore_landing';
      hitOncePerSession('sp_act_buy_' + origin, [tag, 'act_msstore_total', 'buy_' + src, 'day_' + day + '_msstore']);
    },
    trackExtensionClick: function (browser) {
      hitOncePerSession('sp_act_ext_' + browser, [browser === 'edge' ? 'act_ext_edge' : 'act_ext_chrome']);
    },
    trackSendPc: function () {
      hitOncePerSession('sp_act_send_pc', ['act_send_pc']);
    },
    trackAndroidBeta: function (step) {
      hitOncePerSession('sp_act_android_' + step, [step === 'play' ? 'act_android_play' : 'act_android_group']);
    }
  };

  window.SummonPetFunnel = api;
})();
