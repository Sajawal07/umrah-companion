(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var D = window.MahiData || {};
  var photos = D.placeImages || {
    makkah: './assets/images/makkah.jpg',
    madinah: './assets/images/madinah.jpg'
  };
  var KEY = 'umrah-companion-v2';
  var LEGACY_KEY = 'mahi-umrah-companion-v1';
  var WELCOMED_KEY = 'umrah-companion-welcomed';
  var REQUIRED_OFFLINE_ASSETS = [
    './',
    './index.html',
    './offline.html',
    './manifest.json',
    './style.css',
    './app-v2.js',
    './app.js',
    './data/locations.js',
    './data/duas.js',
    './data/guide.js',
    './assets/icon.svg',
    './assets/icon-192.svg',
    './assets/icon-512.svg',
    './assets/icon-maskable.svg',
    './assets/icon-192.png',
    './assets/icon-512.png',
    './assets/icon-maskable-192.png',
    './assets/icon-maskable-512.png',
    './assets/apple-touch-icon.png',
    './assets/fonts/fonts.css',
    './assets/fonts/amiri-00-J7aRnpd8CGxBHpUrtLMA7w.woff2',
    './assets/fonts/amiri-01-J7aRnpd8CGxBHpUgtLMA7w.woff2',
    './assets/fonts/amiri-02-J7aRnpd8CGxBHpUutLM.woff2',
    './assets/fonts/amiri-03-J7acnpd8CGxBHp2VkaY6zp5yGw.woff2',
    './assets/fonts/amiri-04-J7acnpd8CGxBHp2VkaYxzp5yGw.woff2',
    './assets/fonts/amiri-05-J7acnpd8CGxBHp2VkaY_zp4.woff2',
    './assets/fonts/dmserifdisplay-06--nFnOHM81r4j6k0gjAW3mujVU2B2G_5x0ujy.woff2',
    './assets/fonts/dmserifdisplay-07--nFnOHM81r4j6k0gjAW3mujVU2B2G_Bx0g.woff2',
    './assets/fonts/manrope-08-xn7gYHE41ni1AdIRggqxSuXd.woff2',
    './assets/fonts/manrope-09-xn7gYHE41ni1AdIRggOxSuXd.woff2',
    './assets/fonts/manrope-10-xn7gYHE41ni1AdIRggSxSuXd.woff2',
    './assets/fonts/manrope-11-xn7gYHE41ni1AdIRggixSuXd.woff2',
    './assets/fonts/manrope-12-xn7gYHE41ni1AdIRggmxSuXd.woff2',
    './assets/fonts/manrope-13-xn7gYHE41ni1AdIRggexSg.woff2',
    './assets/fonts/notonastaliqurdu-14-LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3SvoMC9Y.woff2',
    './assets/fonts/notonastaliqurdu-15-LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3QfoMC9Y.woff2',
    './assets/fonts/notonastaliqurdu-16-LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3T_oM.woff2',
    './assets/vendor/leaflet/leaflet.css',
    './assets/vendor/leaflet/leaflet.js',
    './assets/vendor/leaflet/images/layers-2x.png',
    './assets/vendor/leaflet/images/layers.png',
    './assets/vendor/leaflet/images/marker-icon-2x.png',
    './assets/vendor/leaflet/images/marker-icon.png',
    './assets/vendor/leaflet/images/marker-shadow.png',
    './assets/images/welcome.jpg',
    './assets/images/hero.jpg',
    './assets/images/makkah.jpg',
    './assets/images/madinah.jpg'
  ];

  var dbReady = null;
  var hadLocalData = false;
  var route = 'home';
  var guideStep = 'ihram';
  var toolTab = 'tawaf';
  var placeCity = 'makkah';
  var placeSort = 'recommended';
  var duaCategory = 'all';
  var placeQuery = '';
  var duaQuery = '';
  var phraseQuery = '';
  var phraseCategory = 'greetings';
  var map = null;
  var confirmAction = null;
  var toastTimer = null;
  var offlineBannerTimer = null;
  var tapLock = { tawaf: 0, sai: 0, tasbeeh: 0 };
  var installPrompt = null;
  var initialised = false;
  var modalDepth = 0;
  var awaitingModalPop = false;
  var offlineStatus = { state: 'checking', cached: 0, total: REQUIRED_OFFLINE_ASSETS.length, error: '' };

  function defaults() {
    return {
      savedAt: 0, lang: 'en', theme: 'light', fontScale: 100,
      arabic: true, largeArabic: false, roman: true, haptics: true,
      favourites: [], completed: [], checks: {}, guideChecks: {}, checklist: {},
      tawaf: 0, sai: 0,
      tasbeeh: { dhikr: 'subhanallah', target: 33, counts: {} },
      personal: [], emergency: {},
      journeyDates: { start: '', end: '' },
      location: { status: 'idle', lat: null, lng: null }
    };
  }

  function clamp(num, min, max, fallback) {
    var n = Number(num);
    return isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  }

  function cleanStr(v, maxLen) {
    return typeof v === 'string' ? v.slice(0, maxLen || 2500) : '';
  }

  function normalizeState(saved) {
    var base = defaults();
    if (!saved || typeof saved !== 'object') return base;
    var result = defaults();
    result.savedAt = clamp(saved.savedAt, 0, Number.MAX_SAFE_INTEGER, 0);
    result.lang = saved.lang === 'ur' ? 'ur' : 'en';
    result.theme = ['light', 'sepia', 'dark'].indexOf(saved.theme) >= 0 ? saved.theme : 'light';
    result.fontScale = clamp(saved.fontScale, 90, 125, 100);
    result.arabic = saved.arabic !== false;
    result.largeArabic = Boolean(saved.largeArabic);
    result.roman = saved.roman !== false;
    result.haptics = saved.haptics !== false;

    result.favourites = Array.isArray(saved.favourites) ? saved.favourites.filter(function (x) { return typeof x === 'string'; }).slice(0, 200) : [];
    var rawCompleted = Array.isArray(saved.completed) ? saved.completed : (saved.guide && Array.isArray(saved.guide.completed) ? saved.guide.completed : []);
    result.completed = rawCompleted.filter(function (x) { return typeof x === 'string'; }).slice(0, 20);

    var rawGuideChecks = saved.guideChecks || (saved.guide && saved.guide.checks) || {};
    if (rawGuideChecks && typeof rawGuideChecks === 'object') {
      Object.keys(rawGuideChecks).forEach(function (k) { result.guideChecks[cleanStr(k, 80)] = Boolean(rawGuideChecks[k]); });
    }
    if (saved.checklist && typeof saved.checklist === 'object') {
      Object.keys(saved.checklist).forEach(function (k) { result.checklist[cleanStr(k, 80)] = Boolean(saved.checklist[k]); });
    }

    var oldCounter = (saved.counters && typeof saved.counters === 'object') ? saved.counters : {};
    result.tawaf = clamp(Object.prototype.hasOwnProperty.call(saved, 'tawaf') ? saved.tawaf : oldCounter.tawaf, 0, 7, 0);
    result.sai = clamp(Object.prototype.hasOwnProperty.call(saved, 'sai') ? saved.sai : oldCounter.sai, 0, 7, 0);

    var rawTasbeeh = (oldCounter.tasbeeh || saved.tasbeeh || {});
    if (rawTasbeeh && typeof rawTasbeeh === 'object') {
      result.tasbeeh.dhikr = cleanStr(rawTasbeeh.dhikr, 40) || 'subhanallah';
      result.tasbeeh.target = clamp(rawTasbeeh.target, 0, 100000, 33);
      if (rawTasbeeh.counts && typeof rawTasbeeh.counts === 'object') {
        Object.keys(rawTasbeeh.counts).forEach(function (k) {
          result.tasbeeh.counts[cleanStr(k, 40)] = clamp(rawTasbeeh.counts[k], 0, 10000000, 0);
        });
      }
    }

    var rawPersonal = Array.isArray(saved.personal) ? saved.personal : (Array.isArray(saved.personalDuas) ? saved.personalDuas : []);
    result.personal = rawPersonal.filter(function (p) { return p && typeof p === 'object' && typeof p.title === 'string' && typeof p.text === 'string'; }).slice(0, 200).map(function (p, idx) {
      return {
        id: cleanStr(String(p.id || (Date.now() + '-' + idx)), 60).replace(/[^a-zA-Z0-9_-]/g, ''),
        title: cleanStr(p.title, 80),
        text: cleanStr(p.text, 2500),
        created: clamp(p.created, 0, Number.MAX_SAFE_INTEGER, Date.now())
      };
    });

    if (saved.emergency && typeof saved.emergency === 'object') {
      ['hotelName', 'hotelAddress', 'roomNumber', 'groupLeader', 'travelAgent', 'personalContact'].forEach(function (f) {
        if (typeof saved.emergency[f] === 'string') result.emergency[f] = cleanStr(saved.emergency[f], 300);
      });
    }

    if (saved.journeyDates && typeof saved.journeyDates === 'object') {
      result.journeyDates = {
        start: /^\d{4}-\d{2}-\d{2}$/.test(saved.journeyDates.start || '') ? saved.journeyDates.start : '',
        end: /^\d{4}-\d{2}-\d{2}$/.test(saved.journeyDates.end || '') ? saved.journeyDates.end : ''
      };
    }

    if (saved.location && typeof saved.location === 'object') {
      var st = ['idle', 'loading', 'granted', 'denied'].indexOf(saved.location.status) >= 0 ? saved.location.status : 'idle';
      var lat = typeof saved.location.lat === 'number' && isFinite(saved.location.lat) ? saved.location.lat : null;
      var lng = typeof saved.location.lng === 'number' && isFinite(saved.location.lng) ? saved.location.lng : null;
      result.location = { status: (st === 'granted' && (lat === null || lng === null)) ? 'idle' : st, lat: lat, lng: lng };
    }
    return result;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY) || localStorage.getItem(LEGACY_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          hadLocalData = true;
          return normalizeState(parsed);
        }
      }
    } catch (e) {}
    return defaults();
  }

  var state = load();

  function openDb() {
    if (!('indexedDB' in window)) return Promise.resolve(null);
    if (!dbReady) {
      dbReady = new Promise(function (resolve) {
        try {
          var req = indexedDB.open('umrah-companion-db', 1);
          req.onupgradeneeded = function () {
            if (!req.result.objectStoreNames.contains('private')) req.result.createObjectStore('private');
          };
          req.onsuccess = function () { resolve(req.result); };
          req.onerror = function () { resolve(null); };
        } catch (e) { resolve(null); }
      });
    }
    return dbReady;
  }

  function loadFromIndexedDb() {
    return openDb().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        try {
          var req = db.transaction('private', 'readonly').objectStore('private').get('state');
          req.onsuccess = function () { resolve(req.result || null); };
          req.onerror = function () { resolve(null); };
        } catch (e) { resolve(null); }
      });
    });
  }

  function save() {
    state.savedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    openDb().then(function (db) {
      if (!db) return;
      try { db.transaction('private', 'readwrite').objectStore('private').put(state, 'state'); } catch (e) {}
    }).catch(function () {});
  }

  function lang() { return state.lang === 'ur'; }
  function B(en, ur) { return lang() ? ur : en; }
  function L(item) { return typeof item === 'string' ? item : (item && (item[state.lang] || item.en)) || ''; }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function nf(n) { return new Intl.NumberFormat(lang() ? 'ur-PK' : 'en-GB').format(n); }
  function df(d) {
    var value = d instanceof Date && !isNaN(d.getTime()) ? d : new Date();
    try { return new Intl.DateTimeFormat(lang() ? 'ur-PK' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(value); }
    catch (e) { return value.toDateString(); }
  }
  function toast(message) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }
  function haptic(pattern) {
    if (state.haptics && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
      try { navigator.vibrate(pattern || 18); } catch (e) {}
    }
  }

  var ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10M9.5 20v-6h5v6"/>',
    guide: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H11v18H6.5A2.5 2.5 0 0 0 4 22V4.5ZM20 4.5A2.5 2.5 0 0 0 17.5 2H13v18h4.5A2.5 2.5 0 0 1 20 22V4.5Z"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    dua: '<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V11M16 11V8a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-7 7-3 0-5-1.5-6.5-4L3 13a1.7 1.7 0 0 1 2.5-2.2L7 12"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    locate: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    undo: '<path d="m9 7-5 5 5 5M4 12h10a6 6 0 0 1 6 6"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
    counter: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    tasbeeh: '<circle cx="12" cy="5" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="19" cy="15" r="2"/><circle cx="14" cy="20" r="2"/><circle cx="7" cy="19" r="2"/><circle cx="4" cy="13" r="2"/><circle cx="6" cy="7" r="2"/>',
    checklist: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9h3M14 15h3"/>',
    phrase: '<path d="M4 4h16v12H8l-4 4V4Z"/><path d="M8 8h8M8 12h5"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
    navigation: '<path d="m3 11 18-8-8 18-2-8-8-2Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
    install: '<path d="M12 3v12M7 10l5 5 5-5M5 16v5h14v-5"/>',
    trash: '<path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-5"/>',
    mosque: '<path d="M3 21h18M5 21V10h14v11M8 10a4 4 0 0 1 8 0M12 2v2M9 21v-5a3 3 0 0 1 6 0v5"/>',
    mountain: '<path d="m2 20 8-15 4 7 2-4 6 12H2Z"/>',
    cave: '<path d="M3 21V12a9 9 0 0 1 18 0v9H3Z"/><path d="M8 21v-7a4 4 0 0 1 8 0v7"/>',
    cemetery: '<path d="M3 21h18M6 21V9a6 6 0 0 1 12 0v12M12 5v9M9 9h6"/>',
    landmark: '<path d="M3 21h18M5 21V9M9 21V9M15 21V9M19 21V9M3 9h18L12 3 3 9Z"/>',
    kaaba: '<path d="m4 7 8-4 8 4v12l-8 2-8-2V7Z"/><path d="m4 10 8 2 8-2M12 5v16"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>'
  };
  function ico(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.info) + '</svg>';
  }

  function parseIsoDate(s) {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    var p = s.split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function journey() {
    var dep = parseIsoDate(state.journeyDates && state.journeyDates.start);
    var ret = parseIsoDate(state.journeyDates && state.journeyDates.end);
    var totalSteps = (D.guide || []).length || 7;
    if (!dep) {
      var pct = Math.round((state.completed.length / totalSteps) * 100);
      return { configured: false, status: 'ready', number: state.completed.length + '/' + totalSteps, unit: B('guide steps completed', 'رہنما مراحل مکمل'), percent: pct };
    }
    var now = new Date();
    var end = ret && ret >= dep ? new Date(ret.getFullYear(), ret.getMonth(), ret.getDate(), 23, 59, 59) : new Date(dep.getFullYear(), dep.getMonth(), dep.getDate(), 23, 59, 59);
    var totalDays = Math.max(1, Math.round((end - dep) / 86400000) + 1);
    if (now < dep) {
      return { configured: true, dep: dep, end: end, status: 'before', number: Math.ceil((dep - now) / 86400000), unit: B('days until departure', 'دن روانگی میں باقی'), percent: 0 };
    }
    if (now <= end) {
      var day = Math.floor((now - dep) / 86400000) + 1;
      return { configured: true, dep: dep, end: end, status: 'during', number: day, unit: B('day of your journey', 'آپ کے سفر کا دن'), percent: Math.min(100, Math.max(1, ((now - dep) / Math.max(1, end - dep)) * 100)) };
    }
    return { configured: true, dep: dep, end: end, status: 'after', number: totalDays, unit: B('journey days completed', 'سفری دن مکمل'), percent: 100 };
  }

  function locationLine() {
    if (state.location.status === 'granted') {
      return B('GPS ready', 'جی پی ایس تیار') + ' • ' + Number(state.location.lat).toFixed(3) + ', ' + Number(state.location.lng).toFixed(3);
    }
    if (state.location.status === 'denied') return B('Permission not granted', 'اجازت نہیں ملی');
    if (state.location.status === 'loading') return B('Finding your location…', 'مقام معلوم کیا جا رہا ہے…');
    return B('Location off', 'مقام بند ہے');
  }

  function distance(p) {
    if (state.location.status !== 'granted' || state.location.lat == null) return null;
    var r = Math.PI / 180;
    var dLat = (p.lat - state.location.lat) * r;
    var dLng = (p.lng - state.location.lng) * r;
    var a = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(state.location.lat * r) * Math.cos(p.lat * r) * Math.pow(Math.sin(dLng / 2), 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function heroHtml(j) {
    var title = !j.configured
      ? B('Prepare your heart for the <em>House of Allah.</em>', 'بیت اللہ کے سفر کے لیے <em>دل کو تیار کریں۔</em>')
      : j.status === 'before'
        ? B('Your sacred journey is <em>getting closer.</em>', 'آپ کا مقدس سفر <em>قریب آ رہا ہے۔</em>')
        : j.status === 'during'
          ? B('May Allah accept every <em>step of your Umrah.</em>', 'اللہ آپ کے عمرے کا ہر <em>قدم قبول فرمائے۔</em>')
          : B('May the peace of the <em>Haram stay with you.</em>', 'حرم کا سکون <em>ہمیشہ آپ کے ساتھ رہے۔</em>');
    var msg = B('Authentic step-by-step Umrah guidance, verified Qur’anic and Prophetic duas, worship counters and Ziyarat context—designed to work offline.', 'مستند مرحلہ وار عمرہ رہنمائی، قرآنی و مسنون دعائیں، عبادت کے کاؤنٹر اور زیارات کی معلومات—مکمل آف لائن سہولت کے ساتھ۔');
    var cardTop = j.configured
      ? '<span class="live-pill">' + B(j.status === 'before' ? 'Countdown' : 'Journey mode', j.status === 'before' ? 'روانگی کا شمار' : 'سفر جاری ہے') + '</span><span class="hijri-label">' + df(j.dep) + '</span>'
      : '<span class="live-pill">' + B('Umrah readiness', 'عمرہ تیاری') + '</span><button class="text-link" style="color:var(--gold-light);padding:0;font-size:.66rem" data-route="settings">' + B('Set travel dates', 'تاریخ مقرر کریں') + '</button>';
    var dateFooter = j.configured
      ? '<div class="date-pair"><div><small>' + B('Departure', 'روانگی') + '</small><strong>' + df(j.dep) + '</strong></div><div><small>' + B('Return', 'واپسی') + '</small><strong>' + (j.end ? df(j.end) : B('Not set', 'طے نہیں')) + '</strong></div></div>'
      : '<div class="date-pair"><div><small>' + B('Offline status', 'آف لائن حالت') + '</small><strong>' + (offlineStatus.state === 'ready' ? B('Offline Ready', 'آف لائن تیار') : B('Online / Checking', 'آن لائن / جانچ')) + '</strong></div><div><small>' + B('Duas saved', 'پسندیدہ دعائیں') + '</small><strong>' + nf(state.favourites.length) + '</strong></div></div>';

    return '<section class="journey-hero" id="journeyHero"><div class="hero-media" aria-hidden="true"></div><div class="hero-pattern" aria-hidden="true"></div><div class="hero-inner">' +
      '<div class="hero-copy"><p class="eyebrow">' + B('Bismillah • Sacred Journey Companion', 'بسم اللہ • رفیقِ سفرِ عمرہ') + '</p><h1>' + title + '</h1><p class="hero-message">' + msg + '</p><div class="hero-actions">' +
      '<button class="primary-button" data-route="guide">' + B('Open Umrah guide', 'عمرہ رہنما کھولیں') + ' ' + ico('arrow') + '</button>' +
      '<button class="secondary-button" data-route="duas">' + ico('dua') + ' ' + B('Dua library', 'دعاؤں کا ذخیرہ') + '</button></div></div>' +
      '<div class="hero-countdown"><div class="countdown-top">' + cardTop + '</div>' +
      '<div><div class="count-number">' + (j.configured ? nf(j.number) : esc(j.number)) + '</div><div class="count-unit">' + j.unit + '</div></div>' +
      dateFooter +
      '<div class="journey-progress"><div class="progress-label"><span>' + B(j.configured ? 'Journey progress' : 'Guide progress', j.configured ? 'سفر کی پیش رفت' : 'رہنما کی پیش رفت') + '</span><span>' + Math.round(j.percent) + '%</span></div><div class="progress-track"><div class="progress-fill" style="--progress:' + j.percent + '%"></div></div></div></div>' +
      '</div></section>';
  }

  function actionCard(routeName, tool, iconName, title, sub, value) {
    return '<button class="action-card" data-route="' + routeName + '"' + (tool ? ' data-tool="' + tool + '"' : '') + '><span class="action-icon">' + ico(iconName) + '</span><span class="mini-value">' + value + '</span><h3>' + title + '</h3><p>' + sub + '</p></button>';
  }

  function placeCard(p) {
    var d = distance(p);
    var dist = d == null ? '' : '<span class="distance">' + nf(d < 10 ? d.toFixed(1) : Math.round(d)) + ' ' + B('km straight-line', 'کلومیٹر سیدھے فاصلے پر') + '</span>';
    return '<button class="card place-card" data-place="' + p.id + '"><span class="place-glyph">' + ico(p.kind) + '</span><span><h3>' + (lang() ? p.ur : p.name) + '</h3><p class="place-urdu" lang="ur" dir="rtl">' + (lang() ? p.name : p.ur) + '</p><span class="place-meta"><span class="badge">' + p.label + '</span>' + dist + '</span></span><span class="place-open">' + ico('arrow') + '</span></button>';
  }

  function rulingLabel(r) {
    if (r === 'sunnah') return B('Sunnah', 'مسنون');
    if (r === 'quran') return B('Qur’anic', 'قرآنی');
    if (r === 'recommended') return B('Recommended', 'مستحب');
    return B('General dua', 'عام دعا');
  }

  function homeView() {
    var j = journey();
    var guideTotal = (D.guide || []).length || 7;
    var phraseTotal = (D.phrases || []).length;
    var done = Object.keys(state.checklist).filter(function (k) { return state.checklist[k]; }).length;
    var total = (D.checklist || []).reduce(function (n, g) { return n + g.items.length; }, 0);
    var dua = (D.duas || [])[new Date().getDate() % (D.duas || [{}]).length] || (D.duas || [])[0];
    var nearby = (D.locations || []).slice().sort(function (a, b) {
      if (state.location.status === 'granted') return distance(a) - distance(b);
      return (D.locations || []).indexOf(a) - (D.locations || []).indexOf(b);
    }).slice(0, 3);
    var tools = '';
    tools += actionCard('guide', '', 'guide', B('Umrah guide', 'عمرہ رہنما'), B('Step-by-step rites, rulings & mistakes', 'مناسک، احکام اور غلطیوں سے بچاؤ'), state.completed.length + '/' + guideTotal);
    tools += actionCard('places', '', 'pin', B('Nearby Ziyarat', 'قریبی زیارات'), B('Makkah & Madinah with map links', 'مکہ و مدینہ مقامات اور نقشے'), (D.locations || []).length);
    tools += actionCard('duas', '', 'dua', B('Dua library', 'دعاؤں کا ذخیرہ'), B('Arabic, Urdu, transliteration & sources', 'عربی، اردو، تلفظ اور مستند حوالے'), state.favourites.length);
    tools += actionCard('counters', 'tawaf', 'repeat', B('Tawaf counter', 'طواف کاؤنٹر'), B('Seven circuits, saved automatically', 'سات چکر، خودکار محفوظ'), state.tawaf + '/7');
    tools += actionCard('counters', 'sai', 'counter', B('Sa’i counter', 'سعی کاؤنٹر'), B('Safa and Marwah, one-way legs', 'صفا و مروہ، یک طرفہ چکر'), state.sai + '/7');
    tools += actionCard('counters', 'tasbeeh', 'tasbeeh', B('Digital Tasbeeh', 'ڈیجیٹل تسبیح'), B('Quiet dhikr with a chosen target', 'ہدف کے ساتھ پرسکون ذکر'), (state.tasbeeh.counts[state.tasbeeh.dhikr] || 0));
    tools += actionCard('checklist', '', 'checklist', B('Journey checklist', 'سفر کی فہرست'), B('Documents, Umrah and Madinah', 'کاغذات، عمرہ اور مدینہ'), (total ? Math.round(done / total * 100) : 0) + '%');
    tools += actionCard('phrases', '', 'phrase', B('Useful Arabic', 'مفید عربی'), B('Practical phrases and pronunciation', 'عملی جملے اور تلفظ'), String(phraseTotal));
    tools += actionCard('emergency', '', 'phone', B('Emergency & hotel', 'ہنگامی معلومات و ہوٹل'), B('Saudi numbers and private hotel card', 'سعودی نمبر اور نجی ہوٹل کارڈ'), '911');

    var nearbyHtml = nearby.map(placeCard).join('');
    var dailyHtml = '';
    if (dua) {
      dailyHtml = '<section><div class="section-heading"><div><p class="eyebrow">' + B('Featured supplication', 'منتخب دعا') + '</p><h2>' + L(dua.title) + '</h2></div><button class="text-link" data-dua="' + dua.id + '">' + B('Read all translations', 'تمام ترجمے پڑھیں') + ' ' + ico('arrow') + '</button></div><div class="card phrase-card"><p class="arabic" lang="ar" dir="rtl">' + dua.arabic + '</p><p class="roman">' + dua.roman + '</p><p class="translation ' + (lang() ? 'urdu' : '') + '">' + (lang() ? dua.urdu : dua.english) + '</p><p class="reference">' + dua.ref + '</p></div></section>';
    }

    return '<div class="home-page">' + heroHtml(j) + '<div class="home-content">' +
      '<div class="greeting-strip"><div><h2>' + B('Assalamu alaikum', 'السلام علیکم') + '</h2><p>' + B('Everything you need for Umrah, kept offline on your device.', 'عمرے کی تمام ضروری رہنمائی، آپ کے آلے پر آف لائن محفوظ۔') + '</p></div><button class="location-chip" data-route="places">' + ico('locate') + '<span>' + locationLine() + '</span></button></div>' +
      '<div class="section-heading"><div><p class="eyebrow">' + B('Two holy cities', 'دو مقدس شہر') + '</p><h2>' + B('Explore Makkah & Madinah', 'مکہ اور مدینہ کی معلومات') + '</h2></div></div>' +
      '<div class="city-grid"><button class="city-card" data-route="places" data-city="makkah"><img src="' + photos.makkah + '" alt="Masjid al-Haram"><span class="city-arabic" lang="ar">مكة المكرمة</span><h3>' + B('Makkah', 'مکہ مکرمہ') + '</h3><p>' + B('The Haram, Umrah places and optional historical Ziyarat.', 'حرم، عمرے کے مقامات اور اختیاری تاریخی زیارات۔') + '</p><div class="city-action"><span>' + B('Explore the sacred city', 'مقدس شہر دیکھیں') + '</span><span>' + ico('arrow') + '</span></div></button>' +
      '<button class="city-card" data-route="places" data-city="madinah"><img src="' + photos.madinah + '" alt="Masjid an-Nabawi"><span class="city-arabic" lang="ar">المدينة المنورة</span><h3>' + B('Madinah', 'مدینہ منورہ') + '</h3><p>' + B('The Prophet’s Mosque, Rawdah guidance and Seerah places.', 'مسجد نبوی، روضہ کی رہنمائی اور سیرت کے مقامات۔') + '</p><div class="city-action"><span>' + B('Explore the city of light', 'نور کے شہر دیکھیں') + '</span><span>' + ico('arrow') + '</span></div></button></div>' +
      '<div class="section-heading"><div><p class="eyebrow">' + (state.location.status === 'granted' ? B('Nearest to your last GPS', 'آپ کے آخری جی پی ایس کے قریب تر') : B('Sacred places', 'مقدس مقامات')) + '</p><h2>' + B('Key landmarks', 'اہم مقامات') + '</h2></div><button class="text-link" data-route="places">' + B('View all', 'سب دیکھیں') + ' ' + ico('arrow') + '</button></div><div class="place-list">' + nearbyHtml + '</div>' +
      '<div class="section-heading"><div><p class="eyebrow">' + B('At your fingertips', 'آپ کی سہولت کے لیے') + '</p><h2>' + B('Your journey tools', 'سفر کے آلات') + '</h2></div></div><div class="action-grid">' + tools + '</div>' +
      '<section class="personal-banner"><p class="eyebrow">' + B('Private dua notebook', 'ذاتی دعاؤں کی ڈائری') + '</p><blockquote lang="ur" dir="rtl">رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ — اے ہمارے رب! ہم سے قبول فرما، بے شک تو ہی سننے والا اور جاننے والا ہے۔</blockquote><div class="personal-banner-footer"><small>' + B('Keep personal prayers for parents, family and the Ummah saved privately on this device.', 'والدین، اہلِ خانہ اور امتِ مسلمہ کے لیے اپنی دعائیں اس آلے پر نجی محفوظ رکھیں۔') + '</small><button class="secondary-button" data-route="personal">' + B('Open personal duas', 'ذاتی دعائیں کھولیں') + ' ' + ico('arrow') + '</button></div></section>' +
      dailyHtml +
      '<div class="info-note gold">' + ico('shield') + '<p>' + B('An educational Umrah companion—not a replacement for official Nusuk permits, local authorities or a qualified scholar. Access rules can change.', 'یہ تعلیمی عمرہ رہنما ہے؛ سرکاری نسک اجازت نامے، مقامی حکام یا مستند عالم کا متبادل نہیں۔ رسائی کے قواعد بدل سکتے ہیں۔') + '</p></div>' +
      '</div></div>';
  }

  function riteLabel(tag) {
    if (tag === 'core') return B('Core pillar (Rukn)', 'بنیادی رکن');
    if (tag === 'required') return B('Obligatory / Essential rule', 'واجب / ضروری حکم');
    if (tag === 'recommended') return B('Sunnah / Recommended', 'سنت / مستحب');
    return B('Optional / General', 'اختیاری / عمومی');
  }

  function guideView() {
    var list = D.guide || [];
    var totalSteps = list.length || 1;
    var step = list.filter(function (s) { return s.id === guideStep; })[0] || list[0];
    if (!step) return '<div class="view-page"><div class="empty-state"><h3>' + B('Guide data unavailable', 'رہنما دستیاب نہیں') + '</h3></div></div>';
    var isDone = state.completed.indexOf(step.id) >= 0;
    var nav = list.map(function (s) {
      var done = state.completed.indexOf(s.id) >= 0;
      return '<button data-step="' + s.id + '" class="' + (s.id === step.id ? 'active ' : '') + (done ? 'done' : '') + '"><span class="step-mini">' + (done ? ico('check') : nf(s.number)) + '</span><span>' + L(s.title) + '</span></button>';
    }).join('');
    var rites = (step.rites || []).map(function (r) {
      return '<section class="rite-block"><span class="badge ' + (r.tag === 'recommended' || r.tag === 'optional' ? 'gold' : r.tag === 'required' ? 'required' : '') + '">' + riteLabel(r.tag) + '</span><h3>' + L(r.title) + '</h3><p class="' + (lang() ? 'urdu' : '') + '">' + L(r.body) + '</p></section>';
    }).join('');
    var checks = (step.checks || []).map(function (c, i) {
      var key = step.id + '-' + i;
      return '<label class="check-row ' + (lang() ? 'urdu' : '') + '"><input type="checkbox" data-guide-check="' + key + '" ' + (state.guideChecks[key] ? 'checked' : '') + '><span class="custom-check">' + ico('check') + '</span><span>' + L(c) + '</span></label>';
    }).join('');
    var phrase = step.phrase ? (D.duas || []).filter(function (d) { return d.id === step.phrase; })[0] : null;
    var phraseHtml = '';
    if (phrase) {
      phraseHtml = '<div class="phrase-card"><p class="eyebrow">' + L(phrase.title) + '</p><p class="arabic" lang="ar" dir="rtl">' + phrase.arabic + '</p><p class="roman">' + phrase.roman + '</p><p class="translation urdu" lang="ur" dir="rtl">' + phrase.urdu + '</p><p class="translation">' + phrase.english + '</p><p class="reference">' + phrase.ref + '</p><button class="text-link" data-dua="' + phrase.id + '">' + B('Open every translation', 'تمام ترجمے کھولیں') + ' ' + ico('arrow') + '</button></div>';
    }
    var next = step.number < list.length ? '<button class="text-link" data-step="' + list[step.number].id + '" style="margin-top:12px">' + B('Next step', 'اگلا مرحلہ') + ': ' + L(list[step.number].title) + ' ' + ico('arrow') + '</button>' : '';
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Complete Umrah guide', 'مکمل عمرہ رہنما') + '</p><h1>' + B('One sacred step at a time', 'ایک وقت میں ایک مقدس قدم') + '</h1><p>' + B('Clear Urdu and English guidance separating pillars (Rukn), obligatory acts (Wajib) and Sunnah practices.', 'ارکان، واجبات اور سنتوں کے واضح فرق کے ساتھ اردو و انگریزی رہنمائی۔') + '</p></div></div>' +
      '<div class="info-note gold">' + ico('info') + '<p>' + B('Ihram and Tawaf are pillars across schools; Sa’i and Halq/Taqsir are pillars or obligatory depending on your school of fiqh. Consult a qualified scholar for personal circumstances.', 'احرام اور طواف تمام مسالک میں رکن ہیں؛ سعی اور حلق/قصر فقہی مسلک کے مطابق رکن یا واجب ہیں۔ ذاتی مسائل میں مستند عالم سے رجوع کریں۔') + '</p></div>' +
      '<div class="guide-overview"><aside><div class="card guide-progress-box"><span class="eyebrow">' + B('Your progress', 'آپ کی پیش رفت') + '</span><br><strong>' + nf(state.completed.length) + ' / ' + nf(totalSteps) + '</strong><div class="progress-track"><div class="progress-fill" style="--progress:' + Math.round(state.completed.length / totalSteps * 100) + '%"></div></div></div><nav class="card guide-nav">' + nav + '</nav></aside>' +
      '<article class="card guide-step"><div class="guide-step-head"><span class="step-number">' + nf(step.number) + '</span><div><span class="badge">' + L(step.status) + '</span><h2>' + L(step.title) + '</h2><p>' + L(step.subtitle) + '</p></div></div>' + rites + phraseHtml +
      '<div class="guide-checks"><p class="eyebrow">' + B('Step verification notes', 'مرحلے کی یاددہانی') + '</p>' + checks + '</div>' +
      '<button class="primary-button step-complete ' + (isDone ? 'completed' : '') + '" data-complete-step="' + step.id + '">' + ico(isDone ? 'check' : 'plus') + ' ' + (isDone ? B('Step complete — tap to undo', 'مرحلہ مکمل — واپس کے لیے دبائیں') : B('Mark this step complete', 'یہ مرحلہ مکمل نشان زد کریں')) + '</button>' + next + '</article></div></div>';
  }

  function filteredPlaces() {
    var q = placeQuery.toLowerCase();
    var list = (D.locations || []).filter(function (p) {
      return p.city === placeCity && (!q || (p.name + ' ' + p.ar + ' ' + p.ur + ' ' + p.label).toLowerCase().indexOf(q) >= 0);
    });
    if (placeSort === 'nearest' && state.location.status === 'granted') list.sort(function (a, b) { return distance(a) - distance(b); });
    else if (placeSort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function placeListHtml() {
    var list = filteredPlaces();
    if (!list.length) return '<div class="empty-state">' + ico('search') + '<h3>' + B('No places match', 'کوئی مقام نہیں ملا') + '</h3><p>' + B('Try another name or clear the search.', 'دوسرا نام لکھیں یا تلاش صاف کریں۔') + '</p></div>';
    return list.map(placeCard).join('');
  }

  function placesView() {
    var makkahCount = (D.locations || []).filter(function (p) { return p.city === 'makkah'; }).length;
    var madinahCount = (D.locations || []).filter(function (p) { return p.city === 'madinah'; }).length;
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Makkah & Madinah Ziyarat', 'مکہ و مدینہ زیارات') + '</p><h1>' + B('Sacred & historical places', 'مقدس اور تاریخی مقامات') + '</h1><p>' + B('Trilingual place names, historical context, access notes and reference coordinates.', 'تین زبانوں میں نام، تاریخی پس منظر، رسائی کی ہدایات اور نقشے کے حوالے۔') + '</p></div><button class="primary-button" data-gps>' + ico('locate') + ' ' + B('Use my location', 'میرا مقام استعمال کریں') + '</button></div>' +
      '<div class="pill-tabs"><button class="pill-tab ' + (placeCity === 'makkah' ? 'active' : '') + '" data-city="makkah">' + B('Makkah • ' + makkahCount + ' places', 'مکہ • ' + nf(makkahCount) + ' مقامات') + '</button><button class="pill-tab ' + (placeCity === 'madinah' ? 'active' : '') + '" data-city="madinah">' + B('Madinah • ' + madinahCount + ' places', 'مدینہ • ' + nf(madinahCount) + ' مقامات') + '</button></div>' +
      '<div class="info-note">' + ico('info') + '<p>' + B('Ziyarat is optional and is not part of Umrah. Mina, Arafat and Muzdalifah are Hajj sites. The distance shown is straight-line only—never road or walking distance.', 'زیارت اختیاری ہے، عمرے کا حصہ نہیں۔ منیٰ، عرفات و مزدلفہ حج کے مقامات ہیں۔ دکھایا گیا فاصلہ صرف سیدھی لکیر کا ہے—سڑک یا پیدل فاصلہ نہیں۔') + '</p></div>' +
      '<div class="places-layout"><div><div class="toolbar"><div class="search-wrap">' + ico('search') + '<input id="placeSearch" class="search-input" type="search" value="' + esc(placeQuery) + '" placeholder="' + B('Search a place…', 'مقام تلاش کریں…') + '"></div><select id="placeSort" class="select-input"><option value="recommended" ' + (placeSort === 'recommended' ? 'selected' : '') + '>' + B('Guide order', 'رہنما ترتیب') + '</option><option value="nearest" ' + (placeSort === 'nearest' ? 'selected' : '') + '>' + B('Nearest first', 'قریب ترین پہلے') + '</option><option value="name" ' + (placeSort === 'name' ? 'selected' : '') + '>' + B('Name A–Z', 'نام الف تا ی') + '</option></select></div><div class="place-list" id="placeList">' + placeListHtml() + '</div></div>' +
      '<aside class="card map-panel"><div id="map"></div><button class="gps-button" data-gps>' + ico('locate') + ' ' + B('Show me & sort by nearest', 'میرا مقام اور قریب ترین ترتیب') + '</button><div class="map-status"><span>' + B('Live tiles need internet', 'لائیو نقشے کے لیے انٹرنیٹ') + '</span><span>' + B('Straight-line only', 'صرف سیدھا فاصلہ') + '</span></div></aside></div>' +
      '<div class="info-note gold">' + ico('shield') + '<p>' + B('Coordinates are useful reference points, not guaranteed entrances. Access, opening arrangements and women’s routes can change. Follow Nusuk, mosque staff and local authorities; never enter restricted areas.', 'نقاط نقشے کے حوالے ہیں، یقینی دروازے نہیں۔ رسائی، اوقات اور خواتین کے راستے بدل سکتے ہیں۔ نسک، مسجد عملے اور مقامی حکام کی پیروی کریں؛ پابند جگہوں میں نہ جائیں۔') + '</p></div></div>';
  }

  function duaCard(d) {
    var cat = (D.duaCategories || []).filter(function (c) { return c.id === d.category; })[0];
    var fav = state.favourites.indexOf(d.id) >= 0;
    return '<article class="card dua-card"><div class="dua-card-top"><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge gold">' + L(cat || { en: d.category, ur: d.category }) + '</span><span class="ruling-badge ' + esc(d.ruling || 'general') + '">' + rulingLabel(d.ruling) + '</span></div><button class="icon-button ' + (fav ? 'active' : '') + '" data-fav="' + d.id + '" aria-pressed="' + fav + '" aria-label="' + B('Favourite', 'پسندیدہ') + '">' + ico('heart') + '</button></div><h3>' + L(d.title) + '</h3><p class="arabic" lang="ar" dir="rtl">' + d.arabic + '</p><p class="dua-preview ' + (lang() ? 'urdu' : '') + '">' + (lang() ? d.urdu : d.english) + '</p><div class="dua-card-actions"><button class="text-link" data-dua="' + d.id + '">' + B('Read & reflect', 'پڑھیں اور غور کریں') + ' ' + ico('arrow') + '</button><button class="icon-button" data-copy-dua="' + d.id + '" aria-label="' + B('Copy dua', 'دعا نقل کریں') + '">' + ico('copy') + '</button></div></article>';
  }

  function filteredDuas() {
    var q = duaQuery.toLowerCase();
    return (D.duas || []).filter(function (d) {
      var cat = duaCategory === 'all' || (duaCategory === 'favourites' ? state.favourites.indexOf(d.id) >= 0 : d.category === duaCategory);
      var text = [L(d.title), d.arabic, d.roman, d.urdu, d.english, d.ref].join(' ').toLowerCase();
      return cat && (!q || text.indexOf(q) >= 0);
    });
  }

  function duaGridHtml() {
    var list = filteredDuas();
    if (!list.length) return '<div class="empty-state" style="grid-column:1/-1">' + ico('dua') + '<h3>' + B('No duas found', 'کوئی دعا نہیں ملی') + '</h3><p>' + B('Try another category or clear your search.', 'دوسرا زمرہ یا تلاش تبدیل کریں۔') + '</p></div>';
    return list.map(duaCard).join('');
  }

  function duasView() {
    var cats = (D.duaCategories || []).map(function (c) {
      return '<button class="pill-tab ' + (duaCategory === c.id ? 'active' : '') + '" data-dua-cat="' + c.id + '">' + L(c) + (c.id === 'favourites' ? ' (' + state.favourites.length + ')' : '') + '</button>';
    }).join('');
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Authentic supplications', 'مستند دعائیں') + '</p><h1>' + B('Words for the heart', 'دل کے لیے کلمات') + '</h1><p>' + B('Arabic with diacritics, Urdu translation, transliteration, English meaning and verified source.', 'اعراب کے ساتھ عربی، اردو ترجمہ، تلفظ، انگریزی مفہوم اور مستند ماخذ۔') + '</p></div><button class="primary-button" data-route="personal">' + ico('heart') + ' ' + B('My personal duas', 'میری ذاتی دعائیں') + '</button></div>' +
      '<div class="toolbar"><div class="search-wrap">' + ico('search') + '<input id="duaSearch" class="search-input" type="search" value="' + esc(duaQuery) + '" placeholder="' + B('Search Arabic, Urdu, English or source…', 'عربی، اردو، انگریزی یا ماخذ تلاش…') + '"></div></div>' +
      '<div class="pill-tabs">' + cats + '</div>' +
      '<div class="info-note gold">' + ico('info') + '<p>' + B('For Tawaf and Sa’i there is no separate fixed dua for every round. Recite Qur’an, authentic adhkar, and ask Allah sincerely in your own language. No audio is included so every asset remains lightweight and offline-verified.', 'طواف و سعی میں ہر چکر کی الگ مقرر دعا نہیں۔ قرآن، ثابت اذکار اور اپنی زبان میں دل سے دعائیں کریں۔ ایپ کو ہلکا اور مکمل آف لائن رکھنے کے لیے آڈیو شامل نہیں۔') + '</p></div>' +
      '<div class="dua-grid" id="duaGrid">' + duaGridHtml() + '</div></div>';
  }

  function ring(count, total) {
    var circumference = 867.08;
    var fraction = total ? Math.min(1, count / total) : 0;
    var label = total ? '<span class="counter-total">' + B('of ', 'میں سے ') + nf(total) + '</span>' : '';
    return '<div class="counter-ring"><svg viewBox="0 0 300 300" aria-hidden="true"><circle class="ring-base" cx="150" cy="150" r="138" fill="none"/><circle class="ring-progress" cx="150" cy="150" r="138" fill="none" stroke-dasharray="' + circumference + '" stroke-dashoffset="' + (circumference * (1 - fraction)) + '"/></svg><div class="counter-number">' + nf(count) + '</div>' + label + '</div>';
  }

  function rerenderKeep() {
    var active = document.activeElement;
    var focusSelector = null;
    if (active && active.dataset) {
      if (active.dataset.add) focusSelector = '[data-add="' + active.dataset.add + '"]';
      else if (active.dataset.undo) focusSelector = '[data-undo="' + active.dataset.undo + '"]';
      else if (active.dataset.completeStep) focusSelector = '[data-complete-step="' + active.dataset.completeStep + '"]';
      else if (active.dataset.fav) focusSelector = '[data-fav="' + active.dataset.fav + '"]';
    }
    var y = window.scrollY;
    document.body.classList.add('no-page-anim');
    render();
    window.scrollTo(0, y);
    if (focusSelector) {
      var target = $(focusSelector);
      if (target && !target.disabled) target.focus({ preventScroll: true });
    }
    requestAnimationFrame(function () { document.body.classList.remove('no-page-anim'); });
  }

  function counterPanel() {
    if (toolTab === 'tasbeeh') {
      var list = D.dhikr || [];
      var selected = list.filter(function (d) { return d.id === state.tasbeeh.dhikr; })[0] || list[0] || { id: 'subhanallah', en: 'SubhanAllah', ur: 'سبحان اللہ', arabic: 'سُبْحَانَ اللَّهِ', roman: 'SubhaanAllaah', meaning: { en: 'Glory be to Allah', ur: 'اللہ پاک ہے' } };
      var count = state.tasbeeh.counts[selected.id] || 0;
      var target = Number(state.tasbeeh.target) || 0;
      var options = list.map(function (d) { return '<option value="' + esc(d.id) + '" ' + (d.id === selected.id ? 'selected' : '') + '>' + (lang() ? d.ur : d.en) + '</option>'; }).join('');
      return '<div class="card counter-card"><p class="counter-kicker">' + B('Quiet remembrance', 'پرسکون ذکر') + '</p><div class="dhikr-select"><select id="dhikrSelect" class="select-input">' + options + '</select></div><p class="dhikr-arabic" lang="ar" dir="rtl">' + selected.arabic + '</p><p class="roman">' + selected.roman + ' • ' + L(selected.meaning) + '</p>' + ring(count, target) +
        '<div class="target-row"><label for="dhikrTarget">' + B('Target (0 = none)', 'ہدف (0 = نہیں)') + '</label><input id="dhikrTarget" type="number" min="0" max="100000" value="' + target + '"></div>' +
        (target && count >= target ? '<div class="completion-state">' + B('Target complete, Alhamdulillah.', 'الحمد للہ، ہدف مکمل۔') + '</div>' : '') +
        '<button class="counter-tap" data-add="tasbeeh">' + ico('plus') + ' ' + B('Tap for dhikr', 'ذکر کے لیے دبائیں') + '</button><div class="counter-controls"><button class="soft-button" data-undo="tasbeeh" ' + (count ? '' : 'disabled') + '>' + ico('undo') + ' ' + B('Undo', 'واپس') + '</button><button class="soft-button" data-reset="tasbeeh">' + ico('reset') + ' ' + B('Reset', 'صفر کریں') + '</button></div></div>';
    }
    var isSai = toolTab === 'sai';
    var c = isSai ? state.sai : state.tawaf;
    var done = c >= 7;
    var at = c % 2 === 0 ? 'Safa' : 'Marwah';
    var next = at === 'Safa' ? 'Marwah' : 'Safa';
    var dots = '';
    for (var i = 0; i < 7; i++) dots += '<span class="circuit-dot ' + (i < c ? 'done' : i === c ? 'current' : '') + '">' + (i < c ? ico('check') : nf(i + 1)) + '</span>';
    var sai = isSai ? '<div class="sai-direction"><span class="sai-point ' + (at === 'Safa' ? 'active' : '') + '">' + B('Safa', 'صفا') + '<small>الصفا</small></span><span class="sai-arrow">' + ico('arrow') + '</span><span class="sai-point ' + (at === 'Marwah' ? 'active' : '') + '">' + B('Marwah', 'مروہ') + '<small>المروة</small></span></div><p>' + (done ? B('Seven legs complete at Marwah.', 'سات چکر مروہ پر مکمل۔') : B('You are at ' + at + '. The next leg ends at ' + next + '.', 'آپ ' + (at === 'Safa' ? 'صفا' : 'مروہ') + ' پر ہیں۔ اگلا چکر ' + (next === 'Safa' ? 'صفا' : 'مروہ') + ' پر ختم ہوگا۔')) + '</p>' : '';
    return '<div class="card counter-card"><p class="counter-kicker">' + (isSai ? B('Seven one-way legs', 'سات یک طرفہ چکر') : B('Seven circuits around the Kaaba', 'کعبہ کے سات چکر')) + '</p>' + ring(c, 7) + '<div class="circuit-dots">' + dots + '</div>' + sai +
      (done ? '<div class="completion-state"><strong>' + (isSai ? B('Sa’i complete at Marwah.', 'سعی مروہ پر مکمل۔') : B('Seven circuits complete.', 'سات چکر مکمل۔')) + '</strong><br>' + B('Continue with the next guidance in the Umrah guide.', 'آگے کے مرحلے کے لیے عمرہ رہنما دیکھیں۔') + '</div>' : '') +
      '<button class="counter-tap" data-add="' + toolTab + '" ' + (done ? 'disabled' : '') + '>' + (done ? B('Completed', 'مکمل') : B('Complete ', 'مکمل کریں ') + B(isSai ? 'leg ' : 'circuit ', 'چکر ') + nf(c + 1)) + '</button>' +
      '<div class="counter-controls"><button class="soft-button" data-undo="' + toolTab + '" ' + (c ? '' : 'disabled') + '>' + ico('undo') + ' ' + B('Undo', 'واپس') + '</button><button class="soft-button" data-reset="' + toolTab + '" ' + (c ? '' : 'disabled') + '>' + ico('reset') + ' ' + B('Reset', 'صفر کریں') + '</button></div></div>' +
      '<div class="info-note gold">' + ico('info') + '<p>' + (isSai ? B('Safa → Marwah is one leg; Marwah → Safa is another. Seven legs end at Marwah. The app counts only your taps.', 'صفا سے مروہ ایک چکر، مروہ سے صفا دوسرا۔ ساتواں چکر مروہ پر ختم ہوتا ہے۔ ایپ صرف آپ کے دباؤ کا شمار کرتی ہے۔') : B('This counter is a memory aid only. Begin Tawaf at the Hajar al-Aswad green line, keep the Kaaba on your left, stay outside the Hijr, and follow qualified guidance.', 'یہ کاؤنٹر صرف یاددہانی ہے۔ طواف حجرِ اسود کی سبز لکیر سے شروع کریں، کعبہ بائیں رکھیں، حطیم کے باہر رہیں اور مستند رہنمائی کی پیروی کریں۔')) + '</p></div>';
  }

  function countersView() {
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Worship counters', 'عبادت کے کاؤنٹر') + '</p><h1>' + B('Keep count, keep presence', 'شمار رکھیں، حضورِ قلب رکھیں') + '</h1><p>' + B('Your taps save automatically. Reset always asks first.', 'ہر دباؤ خودکار محفوظ ہوتا ہے۔ صفر کرنے سے پہلے اجازت ضروری ہے۔') + '</p></div></div><div class="counter-tabs">' +
      '<button class="' + (toolTab === 'tawaf' ? 'active' : '') + '" data-tool-tab="tawaf">' + B('Tawaf', 'طواف') + '</button><button class="' + (toolTab === 'sai' ? 'active' : '') + '" data-tool-tab="sai">' + B('Sa’i', 'سعی') + '</button><button class="' + (toolTab === 'tasbeeh' ? 'active' : '') + '" data-tool-tab="tasbeeh">' + B('Tasbeeh', 'تسبیح') + '</button></div><div class="counter-panel">' + counterPanel() + '</div></div>';
  }

  function checklistView() {
    var all = (D.checklist || []).reduce(function (a, g) { return a.concat(g.items); }, []);
    var done = all.filter(function (it) { return state.checklist[it.id]; }).length;
    var groups = (D.checklist || []).map(function (g) {
      var gd = g.items.filter(function (it) { return state.checklist[it.id]; }).length;
      var rows = g.items.map(function (it) {
        return '<label class="check-row ' + (lang() ? 'urdu' : '') + '"><input type="checkbox" data-checklist="' + it.id + '" ' + (state.checklist[it.id] ? 'checked' : '') + '><span class="custom-check">' + ico('check') + '</span><span>' + L(it) + '</span></label>';
      }).join('');
      return '<section class="card checklist-group" data-group-id="' + g.id + '"><div class="checklist-group-head"><h2>' + L(g.title) + '</h2><span class="group-done-count">' + nf(gd) + ' / ' + nf(g.items.length) + ' ' + B('done', 'مکمل') + '</span></div><div class="checklist-items">' + rows + '</div></section>';
    }).join('');
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Prepared with peace of mind', 'ذہنی سکون کے ساتھ تیاری') + '</p><h1>' + B('Umrah journey checklist', 'عمرہ سفری فہرست') + '</h1><p>' + B('Check and uncheck freely. Every change is saved offline on this device.', 'آزادانہ نشان لگائیں۔ ہر تبدیلی اسی آلے پر آف لائن محفوظ ہے۔') + '</p></div><button class="secondary-button" data-reset-checklist>' + ico('reset') + ' ' + B('Reset checklist', 'فہرست صفر کریں') + '</button></div><div class="card progress-summary"><strong id="checklistDoneTotal">' + nf(done) + ' / ' + nf(all.length) + '</strong><div class="progress-track"><div id="checklistDoneBar" class="progress-fill" style="--progress:' + (all.length ? Math.round(done / all.length * 100) : 0) + '%"></div></div><small id="checklistDonePct">' + (all.length ? Math.round(done / all.length * 100) : 0) + '% ' + B('prepared', 'تیاری') + '</small></div>' + groups + '</div>';
  }

  function updateChecklistProgressInPlace() {
    var all = (D.checklist || []).reduce(function (a, g) { return a.concat(g.items); }, []);
    var done = all.filter(function (it) { return state.checklist[it.id]; }).length;
    var pct = all.length ? Math.round(done / all.length * 100) : 0;
    var tot = $('#checklistDoneTotal'); if (tot) tot.textContent = nf(done) + ' / ' + nf(all.length);
    var bar = $('#checklistDoneBar'); if (bar) bar.style.setProperty('--progress', pct + '%');
    var pctEl = $('#checklistDonePct'); if (pctEl) pctEl.textContent = pct + '% ' + B('prepared', 'تیاری');
    (D.checklist || []).forEach(function (g) {
      var gd = g.items.filter(function (it) { return state.checklist[it.id]; }).length;
      var span = $('[data-group-id="' + g.id + '"] .group-done-count');
      if (span) span.textContent = nf(gd) + ' / ' + nf(g.items.length) + ' ' + B('done', 'مکمل');
    });
  }

  function phraseCard(p) {
    return '<article class="card phrase-item"><div class="phrase-item-head"><span class="badge gold">' + B('Arabic phrase', 'عربی جملہ') + '</span><button class="icon-button" data-copy-phrase="' + p.id + '" aria-label="' + B('Copy phrase', 'جملہ نقل کریں') + '">' + ico('copy') + '</button></div><p class="arabic" lang="ar" dir="rtl">' + p.arabic + '</p><p class="roman">' + p.roman + '</p><p class="meaning urdu" lang="ur" dir="rtl">' + p.ur + '</p><p class="meaning">' + p.en + '</p></article>';
  }

  function phrasesView() {
    var q = phraseQuery.toLowerCase();
    var cats = (D.phraseCategories || []).map(function (c) {
      return '<button class="pill-tab ' + (phraseCategory === c.id ? 'active' : '') + '" data-phrase-cat="' + c.id + '">' + L(c) + '</button>';
    }).join('');
    var list = (D.phrases || []).filter(function (p) {
      return p.category === phraseCategory && (!q || (p.arabic + ' ' + p.roman + ' ' + p.ur + ' ' + p.en).toLowerCase().indexOf(q) >= 0);
    });
    var cards = list.length ? list.map(phraseCard).join('') : '<div class="empty-state" style="grid-column:1/-1"><h3>' + B('No phrase found', 'کوئی جملہ نہیں ملا') + '</h3></div>';
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Everyday Arabic', 'روزمرہ عربی') + '</p><h1>' + B('Say it with confidence', 'اعتماد سے کہیں') + '</h1><p>' + B('Arabic, pronunciation, Urdu meaning and English meaning.', 'عربی، تلفظ، اردو اور انگریزی معنی۔') + '</p></div></div><div class="toolbar"><div class="search-wrap">' + ico('search') + '<input id="phraseSearch" class="search-input" type="search" value="' + esc(phraseQuery) + '" placeholder="' + B('Search within this category…', 'اسی زمرے میں تلاش…') + '"></div></div><div class="pill-tabs">' + cats + '</div><div class="phrase-list" id="phraseList">' + cards + '</div></div>';
  }

  function personalView() {
    var cards = state.personal.length ? state.personal.map(function (d) {
      var safeId = esc(d.id);
      return '<article class="card saved-dua"><div><h3>' + esc(d.title) + '</h3><p class="' + (lang() ? 'urdu' : '') + '">' + esc(d.text) + '</p><small>' + df(new Date(d.created || Date.now())) + '</small></div><div class="dua-actions-group"><button class="icon-button" data-personal-edit="' + safeId + '" aria-label="' + B('Edit', 'ترمیم') + '">' + ico('edit') + '</button><button class="icon-button" data-personal-copy="' + safeId + '" aria-label="' + B('Copy', 'نقل') + '">' + ico('copy') + '</button><button class="icon-button" data-personal-delete="' + safeId + '" aria-label="' + B('Delete', 'مٹائیں') + '">' + ico('trash') + '</button></div></article>';
    }).join('') : '<div class="empty-state">' + ico('heart') + '<h3>' + B('A quiet space for your duas', 'آپ کی دعاؤں کے لیے پرسکون جگہ') + '</h3><p>' + B('Write personal duas for your parents, family and the Ummah so you never forget them during Tawaf and Sa’i.', 'اپنے والدین، اہلِ خانہ اور امت کے لیے ذاتی دعائیں لکھیں تاکہ طواف و سعی میں بھولیں نہیں۔') + '</p><button class="secondary-button" data-personal-add>' + ico('plus') + ' ' + B('Write my first dua', 'پہلی دعا لکھیں') + '</button></div>';
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Private dua list', 'نجی دعاؤں کی فہرست') + '</p><h1>' + B('My Personal Duas', 'میری ذاتی دعائیں') + '</h1><p>' + B('Saved privately on this device—never uploaded anywhere.', 'صرف اسی آلے پر نجی محفوظ—کہیں بھی بھیجی نہیں جاتیں۔') + '</p></div><button class="primary-button" data-personal-add>' + ico('plus') + ' ' + B('Add my own dua', 'اپنی دعا شامل کریں') + '</button></div>' +
      '<section class="personal-hero"><div class="gold-frame"><div class="arabic-ornament" lang="ar">رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ</div><p class="eyebrow" style="color:var(--gold);text-align:center">' + B('Qur’an 2:127', 'قرآن 2:127') + '</p><p class="personal-message" lang="ur" dir="rtl">اے ہمارے رب! ہم سے یہ عبادت قبول فرما، بے شک تو ہی سب کچھ سننے والا اور جاننے والا ہے۔ حرمِ مکہ اور مدینہ منورہ میں اپنے والدین، اہلِ خانہ اور تمام مسلمانوں کے لیے دل سے دعا کریں۔</p><div class="personal-signature"><span>' + B('Saved locally on this device', 'اسی آلے پر محفوظ') + '</span><strong>' + B('Accessible anytime offline', 'ہمیشہ آف لائن دستیاب') + '</strong></div></div></section>' +
      '<div class="section-heading"><div><p class="eyebrow">' + B('Saved only on this device', 'صرف اسی آلے پر محفوظ') + '</p><h2>' + B('My personal duas', 'میری ذاتی دعائیں') + '</h2></div></div><div id="personalList">' + cards + '</div></div>';
  }

  function emergencyView() {
    var fields = [['hotelName', 'Hotel name', 'ہوٹل کا نام'], ['hotelAddress', 'Hotel address', 'ہوٹل کا پتہ'], ['roomNumber', 'Room number', 'کمرے کا نمبر'], ['groupLeader', 'Group leader contact', 'گروپ لیڈر رابطہ'], ['travelAgent', 'Travel agent contact', 'ٹریول ایجنٹ رابطہ'], ['personalContact', 'Personal emergency contact', 'ذاتی ہنگامی رابطہ']];
    var inputs = fields.map(function (f) {
      return '<label class="field"><span>' + B(f[1], f[2]) + '</span><input name="' + f[0] + '" value="' + esc(state.emergency[f[0]] || '') + '"></label>';
    }).join('');
    var saved = fields.filter(function (f) { return state.emergency[f[0]]; });
    var id = saved.length ? '<div class="emergency-id"><h3>' + B('My travel identification', 'میری سفری شناخت') + '</h3>' + saved.map(function (f) { return '<p><strong>' + B(f[1], f[2]) + ':</strong> ' + esc(state.emergency[f[0]]) + '</p>'; }).join('') + '<button class="text-link" data-copy-emergency>' + ico('copy') + ' ' + B('Copy my details', 'تفصیلات نقل کریں') + '</button></div>' : '';
    var numbers = [['911', 'Unified emergency', 'متحدہ ہنگامی', 'Makkah & Madinah'], ['999', 'Police', 'پولیس', 'Direct'], ['997', 'Ambulance', 'ایمبولینس', 'Red Crescent'], ['998', 'Civil Defence', 'سول ڈیفنس', 'Fire & rescue']];
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Safety, saved close', 'حفاظت، ساتھ محفوظ') + '</p><h1>' + B('Emergency & travel care', 'ہنگامی معلومات اور سفری حفاظت') + '</h1><p>' + B('Saudi emergency numbers and your private hotel details.', 'سعودی ہنگامی نمبر اور آپ کے ہوٹل کی نجی تفصیلات۔') + '</p></div></div><div class="info-note warning">' + ico('info') + '<p><strong>' + B('Verify all details before travel.', 'سفر سے پہلے تمام تفصیلات کی تصدیق کریں۔') + '</strong><br>' + B('911 is the unified emergency number in Makkah and Madinah. Local coverage and access can change; confirm with official sources.', 'مکہ و مدینہ میں 911 متحدہ ہنگامی نمبر ہے۔ علاقائی دائرہ اور رسائی بدل سکتی ہے؛ سرکاری ذرائع سے تصدیق کریں۔') + '</p></div>' +
      '<div class="emergency-call-grid">' + numbers.map(function (n) { return '<a class="card emergency-number" href="tel:' + n[0] + '">' + ico(n[0] === '997' ? 'plus' : 'shield') + '<strong>' + n[0] + '</strong><span>' + B(n[1], n[2]) + '</span><small>' + B(n[3], n[3]) + '</small></a>'; }).join('') + '</div>' +
      '<div class="info-note">' + ico('phone') + '<p>' + B('State your exact location, Haram gate or hotel name and what happened. Ask hotel staff or a local Arabic speaker to assist. Do not delay urgent medical help.', 'اپنا قطعی مقام، حرم کا گیٹ یا ہوٹل اور واقعہ بتائیں۔ ہوٹل عملے یا عربی بولنے والے سے مدد لیں۔ فوری طبی مدد میں تاخیر نہ کریں۔') + '</p></div>' +
      '<section class="card emergency-form"><div class="section-heading" style="margin-top:0"><div><p class="eyebrow">' + B('Private on this device', 'اسی آلے پر نجی') + '</p><h2>' + B('My hotel & emergency card', 'میرا ہوٹل اور ہنگامی کارڈ') + '</h2></div></div><form id="emergencyForm"><div class="form-grid">' + inputs + '</div><button class="primary-button" type="submit">' + ico('check') + ' ' + B('Save private details', 'نجی تفصیلات محفوظ کریں') + '</button></form>' + id + '</section>' +
      '<div class="settings-actions"><a class="soft-button" href="https://www.nusuk.sa/" target="_blank" rel="noopener">' + B('Official Nusuk', 'سرکاری نسک') + '</a><a class="soft-button" href="tel:937">' + B('937 — Health advice', '937 — طبی مشورہ') + '</a></div></div>';
  }

  function offlineStatusSummaryHtml() {
    if (offlineStatus.state === 'ready') {
      return '<div class="info-note"><strong>' + B('Offline Ready', 'آف لائن تیار') + '</strong><p>' + B('All ' + offlineStatus.total + ' required app files, Arabic/Urdu fonts, Leaflet and images are cached and controlled by the service worker. You can now use the app without internet.', 'تمام ' + nf(offlineStatus.total) + ' ضروری فائلیں، عربی و اردو فونٹس، نقشے کی لائبریری اور تصاویر محفوظ ہو چکی ہیں۔ اب آپ انٹرنیٹ کے بغیر ایپ استعمال کر سکتے ہیں۔') + '</p></div>';
    }
    if (offlineStatus.state === 'error') {
      return '<div class="info-note warning"><div><strong>' + B('Offline setup incomplete', 'آف لائن تیاری نامکمل') + '</strong><p>' + esc(offlineStatus.error || B('Caching did not complete. Connect to the internet and tap Retry.', 'کیشنگ مکمل نہیں ہو سکی۔ انٹرنیٹ سے منسلک ہو کر دوبارہ کوشش کریں۔')) + '</p></div></div>';
    }
    return '<div class="info-note gold"><div><strong>' + B('Preparing offline setup…', 'آف لائن تیاری جاری ہے…') + '</strong><p>' + B('Please keep this page open while essential resources (' + offlineStatus.cached + '/' + offlineStatus.total + ') are cached.', 'ضروری فائلیں (' + nf(offlineStatus.cached) + '/' + nf(offlineStatus.total) + ') محفوظ ہونے تک براہِ کرم یہ صفحہ کھلا رکھیں۔') + '</p></div></div>';
  }

  function settingsView() {
    var jStart = esc((state.journeyDates && state.journeyDates.start) || '');
    var jEnd = esc((state.journeyDates && state.journeyDates.end) || '');
    return '<div class="view-page"><div class="page-heading"><div><p class="eyebrow">' + B('Make it yours', 'اپنی پسند کے مطابق') + '</p><h1>' + B('Settings & offline status', 'ترتیبات اور آف لائن حالت') + '</h1><p>' + B('Language, reading comfort, optional travel dates, offline verification and local data control.', 'زبان، مطالعہ کی سہولت، سفری تاریخیں، آف لائن تصدیق اور مقامی معلومات کا کنٹرول۔') + '</p></div></div><div class="settings-layout">' +
      '<section class="card settings-card"><h2>' + B('Language & reading', 'زبان اور مطالعہ') + '</h2><div class="setting-row"><label for="languageSelect">' + B('Interface language', 'انٹرفیس زبان') + '</label><select id="languageSelect" class="select-input"><option value="en" ' + (state.lang === 'en' ? 'selected' : '') + '>English</option><option value="ur" ' + (state.lang === 'ur' ? 'selected' : '') + '>اردو</option></select></div><div class="setting-row"><label for="fontScale">' + B('Text size', 'متن کا حجم') + '<small id="fontScaleLabel">' + state.fontScale + '%</small></label><input id="fontScale" class="range-input" type="range" min="90" max="125" step="5" value="' + state.fontScale + '"></div><div class="setting-row"><label for="showArabic">' + B('Show Arabic', 'عربی دکھائیں') + '</label><label class="switch"><input id="showArabic" type="checkbox" ' + (state.arabic ? 'checked' : '') + '><span></span></label></div><div class="setting-row"><label for="showRoman">' + B('Pronunciation transliteration', 'تلفظ (رومن)') + '</label><label class="switch"><input id="showRoman" type="checkbox" ' + (state.roman ? 'checked' : '') + '><span></span></label></div><div class="setting-row"><label for="largeArabic">' + B('Larger Arabic', 'بڑا عربی متن') + '</label><label class="switch"><input id="largeArabic" type="checkbox" ' + (state.largeArabic ? 'checked' : '') + '><span></span></label></div></section>' +
      '<section class="card settings-card"><h2>' + B('Appearance & install', 'ظاہری انداز اور انسٹالیشن') + '</h2><div class="setting-row"><label for="themeSelect">' + B('Theme', 'رنگ') + '</label><select id="themeSelect" class="select-input"><option value="light" ' + (state.theme === 'light' ? 'selected' : '') + '>' + B('Soft light', 'نرم روشن') + '</option><option value="sepia" ' + (state.theme === 'sepia' ? 'selected' : '') + '>' + B('Warm cream', 'گرم کریم') + '</option><option value="dark" ' + (state.theme === 'dark' ? 'selected' : '') + '>' + B('Emerald night', 'سبز رات') + '</option></select></div><div class="setting-row"><label for="haptics">' + B('Haptic feedback', 'کمپن') + '</label><label class="switch"><input id="haptics" type="checkbox" ' + (state.haptics ? 'checked' : '') + '><span></span></label></div><div class="setting-row"><label>' + B('Install companion', 'ایپ انسٹال کریں') + '<small>' + B('Add to home screen on Android/desktop', 'موبائل یا کمپیوٹر ہوم اسکرین پر شامل کریں') + '</small></label><button class="soft-button" data-install>' + ico('install') + ' ' + B('Install', 'انسٹال') + '</button></div><p class="install-status">' + B('Supported browsers (such as Android Chrome over HTTPS) show an install prompt when available; otherwise open your browser menu and select “Install app” or “Add to Home screen”.', 'حمایت یافتہ براؤزرز (مثلاً اینڈرائیڈ کروم HTTPS پر) میں خودکار پیغام آتا ہے؛ ورنہ براؤزر مینیو سے Install app یا Add to Home screen منتخب کریں۔') + '</p></section>' +
      '<section class="card settings-card"><h2>' + B('Offline readiness', 'آف لائن تیاری') + '</h2>' + offlineStatusSummaryHtml() + '<div class="settings-actions"><button class="soft-button" data-verify-offline>' + ico('shield') + ' ' + B('Verify / retry offline cache', 'آف لائن کیش کی تصدیق / دوبارہ کوشش') + '</button></div></section>' +
      '<section class="card settings-card"><h2>' + B('Optional journey dates', 'اختیاری سفری تاریخیں') + '</h2><p>' + B('Set your personal departure and return dates to display a live countdown on the home screen (stored only on this device).', 'اپنی روانگی اور واپسی کی تاریخیں درج کریں تاکہ ہوم اسکرین پر شمار نظر آئے (صرف اسی آلے پر محفوظ)۔') + '</p><form id="datesForm"><div class="date-config-grid"><label class="field"><span>' + B('Departure', 'روانگی') + '</span><input type="date" name="start" value="' + jStart + '"></label><label class="field"><span>' + B('Return', 'واپسی') + '</span><input type="date" name="end" value="' + jEnd + '"></label></div><div class="settings-actions"><button class="soft-button" type="submit">' + ico('check') + ' ' + B('Save dates', 'تاریخیں محفوظ کریں') + '</button><button class="soft-button" type="button" data-clear-dates>' + B('Clear dates', 'تاریخیں صاف کریں') + '</button></div></form></section>' +
      '<section class="card settings-card"><h2>' + B('Backup & sharing', 'بیک اپ اور شیئرنگ') + '</h2><p>' + B('Backups can include private hotel details and personal duas. Keep the exported JSON file safe.', 'بیک اپ میں ہوٹل کی نجی تفصیلات اور ذاتی دعائیں شامل ہو سکتی ہیں۔ فائل محفوظ رکھیں۔') + '</p><div class="settings-actions"><button class="soft-button" data-export>' + ico('download') + ' ' + B('Export backup', 'بیک اپ ڈاؤن لوڈ') + '</button><button class="soft-button" data-import>' + ico('upload') + ' ' + B('Import backup', 'بیک اپ بحال') + '</button><button class="soft-button" data-share>' + ico('share') + ' ' + B('Share summary', 'خلاصہ شیئر') + '</button></div><input id="importFile" type="file" accept="application/json,.json" hidden></section>' +
      '<section class="card settings-card"><h2>' + B('Clear local data', 'مقامی معلومات مٹائیں') + '</h2><p>' + B('Counters, favourites, checklist, guide progress, personal duas, dates, GPS and emergency fields will be removed.', 'کاؤنٹر، پسندیدہ، فہرست، پیش رفت، ذاتی دعائیں، تاریخیں، جی پی ایس اور ہنگامی خانے مٹ جائیں گے۔') + '</p><button class="danger-button" data-clear>' + ico('trash') + ' ' + B('Clear everything', 'سب مٹائیں') + '</button></section>' +
      '<section class="card settings-card about-box"><h2>' + B('About Umrah Companion', 'عمرہ کمپینین کے بارے میں') + '</h2><p>' + B('A free, ad-free, offline-first educational Umrah companion for Muslim pilgrims. No accounts, tracking or analytics.', 'مسلمان زائرین کے لیے اشتہارات اور ٹریکنگ سے پاک، آف لائن تعلیمی عمرہ رہنما۔ کوئی اکاؤنٹ یا ڈیٹا کلیکشن نہیں۔') + '</p><ul><li>' + B('All Arabic & Urdu fonts, Leaflet library and essential images are hosted locally inside the app.', 'تمام عربی و اردو فونٹس، نقشے کی لائبریری اور ضروری تصاویر ایپ کے اندر مقامی طور پر محفوظ ہیں۔') + '</li><li>' + B('GPS is requested only when you tap a location button and stays on your device.', 'جی پی ایس صرف آپ کے دبانے پر مانگا جاتا ہے اور آپ کے آلے پر ہی رہتا ہے۔') + '</li><li>' + B('Live OpenStreetMap tiles and Google Maps directions require internet; everything else works offline once “Offline Ready” appears.', 'لائیو نقشے کے ٹائلز اور گوگل میپس نیویگیشن کے لیے انٹرنیٹ درکار ہے؛ باقی پورا مواد ”آف لائن تیار“ کے بعد بغیر انٹرنیٹ کام کرتا ہے۔') + '</li></ul></section></div></div>';
  }

  var views = { home: homeView, guide: guideView, places: placesView, duas: duasView, counters: countersView, checklist: checklistView, phrases: phrasesView, personal: personalView, emergency: emergencyView, settings: settingsView };

  function updateOfflineUi() {
    var pill = $('#headerOfflinePill');
    var pillLabel = $('#headerOfflineLabel');
    var banner = $('#offlineSetupBanner');
    var text = $('#offlineSetupText');
    var retry = $('#offlineRetryBtn');
    var dismiss = $('#offlineDismissBtn');
    if (pill && pillLabel) {
      pill.classList.remove('ready', 'error');
      if (offlineStatus.state === 'ready') {
        pill.classList.add('ready');
        pillLabel.textContent = B('Offline Ready', 'آف لائن تیار');
      } else if (offlineStatus.state === 'error') {
        pill.classList.add('error');
        pillLabel.textContent = B('Offline Incomplete', 'آف لائن نامکمل');
      } else {
        pillLabel.textContent = B('Caching…', 'تیاری…');
      }
    }
    if (!banner || !text) return;
    banner.classList.remove('is-preparing', 'is-ready', 'is-error');
    if (offlineStatus.state === 'ready') {
      banner.classList.add('is-ready');
      text.textContent = B('Offline Ready. You can now use the app without internet.', 'آف لائن موڈ تیار ہے۔ اب آپ انٹرنیٹ کے بغیر ایپ استعمال کر سکتے ہیں۔');
      if (retry) retry.hidden = true;
      if (dismiss) dismiss.hidden = false;
      if (!banner.dataset.dismissedReady) {
        banner.hidden = false;
        clearTimeout(offlineBannerTimer);
        offlineBannerTimer = setTimeout(function () { banner.hidden = true; }, 8000);
      }
    } else if (offlineStatus.state === 'error') {
      banner.classList.add('is-error');
      text.textContent = B('Offline setup incomplete. ', 'آف لائن سیٹ اپ نامکمل ہے۔ ') + (offlineStatus.error || B('Tap Retry while online.', 'آن لائن ہو کر دوبارہ کوشش کریں۔'));
      if (retry) retry.hidden = false;
      if (dismiss) dismiss.hidden = false;
      banner.hidden = false;
    } else {
      banner.classList.add('is-preparing');
      var pctText = offlineStatus.total ? ' (' + nf(offlineStatus.cached) + '/' + nf(offlineStatus.total) + ')' : '';
      text.textContent = B('Preparing your offline Umrah app. Please keep this page open until setup is complete.', 'آپ کی آف لائن عمرہ ایپ تیار ہو رہی ہے۔ سیٹ اپ مکمل ہونے تک براہِ کرم یہ صفحہ کھلا رکھیں۔') + pctText;
      if (retry) retry.hidden = true;
      if (dismiss) dismiss.hidden = true;
      banner.hidden = false;
    }
  }

  function verifyOfflineReadiness() {
    if (!('serviceWorker' in navigator) || !('caches' in window)) {
      offlineStatus = { state: 'error', cached: 0, total: REQUIRED_OFFLINE_ASSETS.length, error: B('Offline storage is unavailable in this browser.', 'اس براؤزر میں آف لائن اسٹوریج دستیاب نہیں۔') };
      updateOfflineUi();
      return Promise.resolve(false);
    }
    if (!(location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      offlineStatus = { state: 'error', cached: 0, total: REQUIRED_OFFLINE_ASSETS.length, error: B('Open over HTTPS or localhost for offline caching.', 'آف لائن کیشنگ کے لیے HTTPS یا localhost ضروری ہے۔') };
      updateOfflineUi();
      return Promise.resolve(false);
    }
    return Promise.all(REQUIRED_OFFLINE_ASSETS.map(function (url) {
      return caches.match(url, { ignoreSearch: true }).then(function (hit) { return Boolean(hit); });
    })).then(function (results) {
      var cachedCount = results.filter(Boolean).length;
      var hasController = Boolean(navigator.serviceWorker.controller);
      if (cachedCount === REQUIRED_OFFLINE_ASSETS.length && hasController) {
        offlineStatus = { state: 'ready', cached: cachedCount, total: REQUIRED_OFFLINE_ASSETS.length, error: '' };
        updateOfflineUi();
        if (route === 'settings') rerenderKeep();
        return true;
      }
      offlineStatus = { state: 'checking', cached: cachedCount, total: REQUIRED_OFFLINE_ASSETS.length, error: '' };
      updateOfflineUi();
      return false;
    }).catch(function () {
      offlineStatus = { state: 'error', cached: 0, total: REQUIRED_OFFLINE_ASSETS.length, error: B('Could not verify offline cache.', 'آف لائن کیش کی تصدیق نہ ہو سکی۔') };
      updateOfflineUi();
      return false;
    });
  }

  function setupServiceWorker() {
    if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      verifyOfflineReadiness();
      return;
    }
    var banner = $('#offlineSetupBanner');
    if (banner) delete banner.dataset.dismissedReady;
    updateOfflineUi();

    navigator.serviceWorker.addEventListener('controllerchange', function () {
      verifyOfflineReadiness();
    });
    navigator.serviceWorker.addEventListener('message', function (ev) {
      if (!ev.data) return;
      if (ev.data.type === 'PRECACHE_PROGRESS') {
        offlineStatus.cached = ev.data.done || 0;
        offlineStatus.total = ev.data.total || REQUIRED_OFFLINE_ASSETS.length;
        updateOfflineUi();
      } else if (ev.data.type === 'SW_ACTIVATED') {
        verifyOfflineReadiness();
      }
    });

    navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' }).then(function (reg) {
      if (reg.installing) {
        reg.installing.addEventListener('statechange', function (ev) {
          if (ev.target.state === 'redundant') {
            offlineStatus = { state: 'error', cached: 0, total: REQUIRED_OFFLINE_ASSETS.length, error: B('Offline download failed. Check connection and tap Retry.', 'آف لائن ڈاؤن لوڈ ناکام رہا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔') };
            updateOfflineUi();
          } else if (ev.target.state === 'activated') {
            verifyOfflineReadiness();
          }
        });
      }
      reg.addEventListener('updatefound', function () {
        var nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', function () {
          if (nw.state === 'activated') verifyOfflineReadiness();
          if (nw.state === 'redundant') {
            offlineStatus = { state: 'error', cached: offlineStatus.cached, total: REQUIRED_OFFLINE_ASSETS.length, error: B('Update download failed. Tap Retry.', 'اپ ڈیٹ ڈاؤن لوڈ ناکام رہا۔ دوبارہ کوشش کریں۔') };
            updateOfflineUi();
          }
        });
      });
      return navigator.serviceWorker.ready;
    }).then(function () {
      return verifyOfflineReadiness().then(function (ok) {
        if (!ok && !navigator.onLine) {
          offlineStatus = { state: 'error', cached: offlineStatus.cached, total: REQUIRED_OFFLINE_ASSETS.length, error: B('No internet during initial setup. Reconnect and tap Retry.', 'پہلے سیٹ اپ کے دوران انٹرنیٹ منقطع ہے۔ جڑ کر دوبارہ کوشش کریں۔') };
          updateOfflineUi();
        }
      });
    }).catch(function () {
      offlineStatus = { state: 'error', cached: 0, total: REQUIRED_OFFLINE_ASSETS.length, error: B('Service worker registration failed. Tap Retry.', 'سروس ورکر رجسٹریشن ناکام رہی۔ دوبارہ کوشش کریں۔') };
      updateOfflineUi();
    });
  }

  function retryOfflineSetup() {
    offlineStatus = { state: 'checking', cached: 0, total: REQUIRED_OFFLINE_ASSETS.length, error: '' };
    var banner = $('#offlineSetupBanner');
    if (banner) delete banner.dataset.dismissedReady;
    updateOfflineUi();
    if (!('serviceWorker' in navigator)) { verifyOfflineReadiness(); return; }
    navigator.serviceWorker.getRegistration('./').then(function (reg) {
      if (reg) {
        return reg.unregister().then(function () { setupServiceWorker(); });
      }
      setupServiceWorker();
    }).catch(function () { setupServiceWorker(); });
  }

  function applyInterface() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = lang() ? 'rtl' : 'ltr';
    document.body.dataset.theme = state.theme;
    document.documentElement.style.setProperty('--font-scale', state.fontScale / 100);
    document.body.classList.toggle('hide-arabic', !state.arabic);
    document.body.classList.toggle('hide-roman', !state.roman);
    document.body.classList.toggle('large-arabic', state.largeArabic);
    var hl = $('#headerLang'); if (hl) hl.textContent = lang() ? 'EN' : 'اردو';
    var wl = $('#welcomeLang'); if (wl) wl.textContent = lang() ? 'EN' : 'اردو';

    var wEyebrow = $('.welcome-top .eyebrow'); if (wEyebrow) wEyebrow.textContent = B('Bismillah — Sacred Journey Companion', 'بسم اللہ — رفیقِ سفرِ عمرہ');
    var kicker = $('.welcome-kicker span'); if (kicker) kicker.textContent = B('Authentic Guidance for the House of Allah', 'بیت اللہ کے سفر کے لیے مستند رہنمائی');
    var wTitle = $('#welcomeName span'); if (wTitle) wTitle.textContent = B('Umrah Companion', 'رفیقِ عمرہ');
    var subtitle = $('.welcome-subtitle span'); if (subtitle) subtitle.textContent = B('Step-by-Step Rites, Verified Duas & Worship Counters', 'مرحلہ وار مناسک، مستند دعائیں اور عبادت کے کاؤنٹر');
    var welcomeNote = $('.welcome-note'); if (welcomeNote) welcomeNote.textContent = B('Keep this page open briefly on your first visit until “Offline Ready” appears so every dua, guide and font stays available without internet.', 'پہلی بار اس صفحے کو چند لمحے کھلا رکھیں یہاں تک کہ ”آف لائن تیار“ ظاہر ہو جائے، تاکہ ہر دعا، رہنما اور عربی/اردو فونٹ بغیر انٹرنیٹ چلے۔');
    var welcomeEnter = $('#enterApp span'); if (welcomeEnter) welcomeEnter.textContent = B('Begin Your Journey', 'سفر کا آغاز کریں');
    var welcomeFrom = $('.welcome-from'); if (welcomeFrom) welcomeFrom.textContent = B('Qur’an 2:196 • Works offline after initial setup', 'قرآن 2:196 • ابتدائی سیٹ اپ کے بعد مکمل آف لائن');

    var netText = $('#networkStatusText'); if (netText) netText.textContent = B('You are offline. Guide, duas, counters and local fonts work offline; live map tiles need internet.', 'آپ آف لائن ہیں۔ رہنما، دعائیں، کاؤنٹر اور فونٹس آف لائن دستیاب ہیں؛ لائیو نقشے کے لیے انٹرنیٹ ضروری ہے۔');
    var retryBtn = $('#offlineRetryBtn'); if (retryBtn) retryBtn.textContent = B('Retry', 'دوبارہ کوشش');

    var labels = { navHome: ['Home', 'مرکز'], navGuide: ['Guide', 'رہنما'], navPlaces: ['Ziyarat', 'زیارات'], navDuas: ['Duas', 'دعائیں'], navMore: ['More', 'مزید'], yourCompanion: ['Your companion', 'آپ کا ساتھی'], everythingForJourney: ['Everything for your journey', 'سفر کے تمام آلات'], madeFor: ['Offline-ready Umrah guidance, duas and worship tools.', 'آف لائن عمرہ رہنمائی، دعائیں اور عبادت کے آلات۔'], cancel: ['Cancel', 'منسوخ'], confirm: ['Confirm', 'تصدیق'] };
    Object.keys(labels).forEach(function (k) {
      var el = $('[data-i18n="' + k + '"]');
      if (el) el.textContent = B(labels[k][0], labels[k][1]);
    });
    $$('[data-route]').forEach(function (b) { b.classList.toggle('active', b.classList.contains('nav-item') && b.dataset.route === route); });
    updateOfflineUi();
  }

  function render() {
    if (!views[route]) route = 'home';
    if (map) { try { map.remove(); } catch (e) {} map = null; }
    var view = $('#view');
    if (view) view.innerHTML = views[route]();
    applyInterface();
    var more = $('#moreButton');
    if (more) more.classList.toggle('active', ['home', 'guide', 'places', 'duas'].indexOf(route) < 0);
    var welcome = $('#welcome');
    var app = $('#app');
    if (app && welcome && welcome.hasAttribute('hidden')) {
      app.classList.add('ready');
      app.setAttribute('aria-hidden', 'false');
      app.removeAttribute('inert');
    }
    window.scrollTo(0, 0);
    if (route === 'places') setTimeout(initMap, 60);
  }

  function navigate(next, params) {
    var sheet = $('#moreSheet');
    var hadSheet = sheet && sheet.open;
    if (hadSheet) {
      sheet.classList.remove('closing');
      sheet.close();
      document.body.classList.remove('modal-open');
      modalDepth = Math.max(0, modalDepth - 1);
    }
    if (awaitingModalPop) {
      setTimeout(function () { navigate(next, params); }, 35);
      return;
    }
    if (params && params.city) placeCity = params.city;
    if (params && params.tool) toolTab = params.tool;
    route = next;
    try {
      if (hadSheet && history.replaceState && history.state && history.state.umrahModal) {
        history.replaceState(null, '', '#' + next);
        render();
      } else if (location.hash !== '#' + next) {
        location.hash = next;
      } else {
        render();
      }
    } catch (e) { render(); }
  }

  function initMap() {
    var holder = $('#map');
    if (!holder) return;
    if (!window.L) {
      holder.innerHTML = '<div class="empty-state" style="padding:24px"><p>' + B('Map library unavailable. Place details and Google Maps links still work.', 'نقشہ دستیاب نہیں۔ مقامات اور گوگل روابط پھر بھی کام کریں گے۔') + '</p></div>';
      return;
    }
    try {
      var Leaflet = window.L;
      map = Leaflet.map('map', { scrollWheelZoom: false });
      map.setView(placeCity === 'makkah' ? [21.4225, 39.8262] : [24.4672, 39.6111], placeCity === 'makkah' ? 12 : 13);
      Leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
      (D.locations || []).filter(function (p) { return p.city === placeCity; }).forEach(function (p) {
        var marker = Leaflet.marker([p.lat, p.lng], { icon: Leaflet.divIcon({ className: 'custom-map-pin', iconSize: [28, 28], iconAnchor: [14, 28] }) }).addTo(map);
        marker.on('click', function () { showPlace(p.id); });
        marker.bindPopup('<strong>' + esc(p.name) + '</strong>');
      });
      if (state.location.status === 'granted' && state.location.lat != null) {
        Leaflet.marker([state.location.lat, state.location.lng], { icon: Leaflet.divIcon({ className: 'user-map-pin', iconSize: [20, 20], iconAnchor: [10, 10] }) }).addTo(map);
      }
      setTimeout(function () { if (map) map.invalidateSize(); }, 100);
    } catch (e) {
      holder.innerHTML = '<div class="empty-state"><p>' + B('Map unavailable right now.', 'نقشہ ابھی دستیاب نہیں۔') + '</p></div>';
    }
  }

  function showPlace(id) {
    var p = (D.locations || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var d = distance(p);
    var q = encodeURIComponent(p.lat + ',' + p.lng);
    var dist = d == null ? '' : '<div class="info-note gold">' + ico('locate') + '<p><strong>' + nf(d < 10 ? d.toFixed(1) : Math.round(d)) + ' ' + B('km straight-line', 'کلومیٹر سیدھے فاصلے پر') + '</strong><br>' + B('Haversine estimate from your last GPS; not road or walking distance.', 'آپ کے آخری جی پی ایس سے اندازہ؛ سڑک یا پیدل فاصلہ نہیں۔') + '</p></div>';
    var html = '<div class="detail-hero"><button class="close-button" data-close="detailDialog" aria-label="' + B('Close', 'بند کریں') + '">×</button><span class="badge gold">' + p.label + '</span><p class="arabic" lang="ar" dir="rtl">' + p.ar + '</p><h2>' + p.name + '</h2><p class="urdu-name" lang="ur">' + p.ur + '</p></div><div class="detail-body">' + dist +
      '<div class="detail-section"><h3>' + B('Historical background', 'تاریخی پس منظر') + '</h3><p class="' + (lang() ? 'urdu' : '') + '">' + L(p.history) + '</p></div>' +
      '<div class="detail-section"><h3>' + B('Significance', 'اہمیت') + '</h3><p class="' + (lang() ? 'urdu' : '') + '">' + L(p.significance) + '</p></div>' +
      '<div class="detail-section"><h3>' + B('Visitor information', 'زائرین کے لیے') + '</h3><p class="' + (lang() ? 'urdu' : '') + '">' + L(p.visit) + '</p></div>' +
      '<div class="detail-section"><h3>' + B('Access & safety', 'رسائی اور حفاظت') + '</h3><p class="' + (lang() ? 'urdu' : '') + '">' + L(p.access) + '</p></div>' +
      '<p class="reference">' + B('Source / context', 'ماخذ') + ': ' + p.ref + '</p><div class="coordinate-box"><span>' + B('Reference coordinates', 'نقشے کے نقاط') + '</span><strong dir="ltr">' + p.lat.toFixed(6) + ', ' + p.lng.toFixed(6) + '</strong></div>' +
      '<div class="detail-actions"><a class="secondary-button" href="https://www.google.com/maps/search/?api=1&query=' + q + '" target="_blank" rel="noopener">' + ico('map') + ' ' + B('Open Google Maps', 'گوگل نقشہ') + '</a><a class="primary-button" href="https://www.google.com/maps/dir/?api=1&destination=' + q + '" target="_blank" rel="noopener">' + ico('navigation') + ' ' + B('Directions', 'نیویگیشن') + '</a></div><p class="no-audio-note">' + B('Google Maps needs internet. Access and openings can change; follow local staff and Nusuk.', 'گوگل نقشے کے لیے انٹرنیٹ ضروری ہے۔ رسائی و اوقات بدل سکتے ہیں؛ مقامی عملے اور نسک کی پیروی کریں۔') + '</p></div>';
    $('#detailContent').innerHTML = html;
    openDialog($('#detailDialog'));
  }

  function showDua(id) {
    var d = (D.duas || []).filter(function (x) { return x.id === id; })[0];
    if (!d) return;
    var fav = state.favourites.indexOf(d.id) >= 0;
    var cat = (D.duaCategories || []).filter(function (c) { return c.id === d.category; })[0];
    var html = '<div class="detail-hero"><button class="close-button" data-close="detailDialog" aria-label="' + B('Close', 'بند کریں') + '">×</button><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge gold">' + L(cat || { en: d.category, ur: d.category }) + '</span><span class="ruling-badge ' + esc(d.ruling || 'general') + '">' + rulingLabel(d.ruling) + '</span></div><h2>' + L(d.title) + '</h2></div><div class="detail-body"><p class="dua-detail-arabic" lang="ar" dir="rtl">' + d.arabic + '</p>' +
      '<div class="dua-detail-block roman"><h4>' + B('Transliteration', 'تلفظ (رومن)') + '</h4><p>' + d.roman + '</p></div>' +
      '<div class="dua-detail-block"><h4>' + B('Urdu translation', 'اردو ترجمہ') + '</h4><p class="urdu" lang="ur" dir="rtl">' + d.urdu + '</p></div>' +
      '<div class="dua-detail-block"><h4>' + B('English translation', 'انگریزی ترجمہ') + '</h4><p>' + d.english + '</p></div>' +
      '<div class="info-note">' + ico('info') + '<p><strong>' + B('Authentic source', 'مستند ماخذ') + '</strong><br>' + d.ref + '</p></div>' +
      (d.note ? '<div class="info-note gold">' + ico('info') + '<p class="' + (lang() ? 'urdu' : '') + '">' + L(d.note) + '</p></div>' : '') +
      '<div class="detail-actions"><button class="secondary-button" data-copy-dua="' + d.id + '">' + ico('copy') + ' ' + B('Copy all', 'سب نقل کریں') + '</button><button class="primary-button ' + (fav ? 'active' : '') + '" data-fav="' + d.id + '" aria-pressed="' + fav + '">' + ico('heart') + ' ' + (fav ? B('Favourited', 'پسندیدہ') : B('Add to favourites', 'پسندیدہ بنائیں')) + '</button></div></div>';
    $('#detailContent').innerHTML = html;
    openDialog($('#detailDialog'));
  }

  function openDialog(d) {
    if (!d || d.open) return;
    d.classList.remove('closing');
    d.showModal();
    document.body.classList.add('modal-open');
    try {
      if (history.pushState) {
        modalDepth++;
        history.pushState({ umrahModal: d.id, depth: modalDepth }, '');
      }
    } catch (e) {}
  }

  function closeDialog(d, fromPopState) {
    if (!d || !d.open) return;
    d.classList.remove('closing');
    d.close();
    if (!$$('dialog[open]').length) document.body.classList.remove('modal-open');
    if (!fromPopState && modalDepth > 0) {
      modalDepth--;
      try {
        if (history.state && history.state.umrahModal) {
          awaitingModalPop = true;
          history.back();
          setTimeout(function () { awaitingModalPop = false; }, 120);
        }
      } catch (e) {}
    }
  }

  function confirmBox(title, text, action) {
    $('#confirmTitle').textContent = title;
    $('#confirmText').textContent = text;
    confirmAction = action;
    openDialog($('#confirmDialog'));
  }

  function copyText(text, message) {
    function fallback() {
      var area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); toast(message || B('Copied.', 'نقل ہو گیا۔')); } catch (e) { toast(B('Copy was blocked.', 'نقل نہیں ہو سکی۔')); }
      area.remove();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(message || B('Copied.', 'نقل ہو گیا۔')); }).catch(fallback);
    } else fallback();
  }

  function openPersonal(id) {
    var item = state.personal.filter(function (p) { return p.id === id; })[0];
    var title = item ? item.title : '';
    var text = item ? item.text : '';
    $('#formContent').innerHTML = '<h2>' + (item ? B('Edit your dua', 'دعا میں ترمیم') : B('Write a personal dua', 'ذاتی دعا لکھیں')) + '</h2><p>' + B('Saved privately in this browser.', 'اسی براؤزر میں نجی محفوظ۔') + '</p><form id="personalForm" data-id="' + (item ? esc(item.id) : '') + '"><label class="field"><span>' + B('Title', 'عنوان') + '</span><input name="title" required maxlength="80" value="' + esc(title) + '"></label><label class="field"><span>' + B('Your dua or note', 'آپ کی دعا یا یاددہانی') + '</span><textarea name="text" required maxlength="2500">' + esc(text) + '</textarea></label><div class="dialog-actions"><button type="button" class="secondary-button" data-close="formDialog">' + B('Cancel', 'منسوخ') + '</button><button type="submit" class="primary-button">' + ico('check') + ' ' + B('Save privately', 'نجی محفوظ کریں') + '</button></div></form>';
    openDialog($('#formDialog'));
  }

  function addCounter(tool) {
    var now = Date.now();
    if (now - (tapLock[tool] || 0) < 420) return;
    tapLock[tool] = now;
    if (tool === 'tasbeeh') {
      var dh = state.tasbeeh.dhikr;
      state.tasbeeh.counts[dh] = (state.tasbeeh.counts[dh] || 0) + 1;
    } else {
      if (tool === 'tawaf') state.tawaf = Math.min(7, state.tawaf + 1);
      if (tool === 'sai') state.sai = Math.min(7, state.sai + 1);
    }
    save(); haptic(18); rerenderKeep();
  }
  function undoCounter(tool) {
    if (tool === 'tasbeeh') {
      var dh = state.tasbeeh.dhikr;
      state.tasbeeh.counts[dh] = Math.max(0, (state.tasbeeh.counts[dh] || 0) - 1);
    } else if (tool === 'tawaf') state.tawaf = Math.max(0, state.tawaf - 1);
    else if (tool === 'sai') state.sai = Math.max(0, state.sai - 1);
    save(); haptic(8); rerenderKeep();
  }
  function resetCounter(tool) {
    var label = tool === 'tasbeeh' ? B('this dhikr count', 'اس ذکر کا شمار') : tool === 'tawaf' ? B('Tawaf count', 'طواف شمار') : B('Sa’i count', 'سعی شمار');
    confirmBox(B('Reset ' + label + '?', label + ' صفر کریں؟'), B('This cannot be undone. Other counters stay unchanged.', 'اسے واپس نہیں لیا جا سکتا۔ دیگر شمار محفوظ رہیں گے۔'), function () {
      if (tool === 'tasbeeh') state.tasbeeh.counts[state.tasbeeh.dhikr] = 0;
      else if (tool === 'tawaf') state.tawaf = 0;
      else if (tool === 'sai') state.sai = 0;
      save(); render(); toast(B('Counter reset.', 'شمار صفر ہو گیا۔'));
    });
  }

  function requestLocation() {
    if (!navigator.geolocation) { toast(B('GPS is not supported by this browser.', 'یہ براؤزر جی پی ایس کی حمایت نہیں کرتا۔')); return; }
    state.location.status = 'loading';
    toast(B('Requesting your location…', 'مقام کی اجازت مانگی جا رہی ہے…'));
    navigator.geolocation.getCurrentPosition(function (pos) {
      state.location = { status: 'granted', lat: pos.coords.latitude, lng: pos.coords.longitude };
      placeSort = 'nearest';
      save(); render();
      toast(B('Location ready. Distances are straight-line only.', 'مقام تیار۔ فاصلے صرف سیدھی لکیر کے ہیں۔'));
    }, function () {
      state.location = { status: 'denied', lat: null, lng: null };
      save(); render();
      toast(B('Location was not available. All places and map links still work.', 'مقام دستیاب نہیں ہوا۔ تمام مقامات اور نقشے کے روابط دستیاب ہیں۔'));
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 });
  }

  function exportBackup() {
    var blob = new Blob([JSON.stringify({ app: 'Umrah Companion', version: 2, exportedAt: new Date().toISOString(), data: state }, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'umrah-companion-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast(B('Backup downloaded. Keep it safe.', 'بیک اپ ڈاؤن لوڈ ہو گیا۔ محفوظ رکھیں۔'));
  }

  function importBackup(file) {
    if (!file) return;
    file.text().then(function (text) {
      var parsed = JSON.parse(text);
      var incoming = parsed && parsed.data ? parsed.data : parsed;
      if (!incoming || typeof incoming !== 'object') throw new Error('invalid');
      var sanitized = normalizeState(incoming);
      confirmBox(B('Import this backup?', 'یہ بیک اپ بحال کریں؟'), B('Your current local data will be replaced. Backups may contain private contacts.', 'موجودہ مقامی معلومات کی جگہ یہ بحال ہوں گی۔ بیک اپ میں نجی روابط ہو سکتے ہیں۔'), function () {
        state = sanitized;
        save();
        route = 'settings'; render(); applyInterface();
        toast(B('Backup restored.', 'بیک اپ بحال ہو گیا۔'));
      });
    }).catch(function () { toast(B('That file is not a valid companion backup.', 'یہ درست بیک اپ فائل نہیں ہے۔')); });
  }

  async function shareJourney() {
    var j = journey();
    var text = B('Umrah Companion — Authentic Guide, Duas & Counters', 'رفیقِ عمرہ — مستند رہنمائی، دعائیں اور کاؤنٹر') + (j.configured ? '\n' + j.unit + ': ' + j.number : '');
    if (navigator.share) {
      try { await navigator.share({ title: B('Umrah Companion', 'رفیقِ عمرہ'), text: text }); } catch (e) { if (e.name !== 'AbortError') copyText(text); }
    } else copyText(text, B('Summary copied for sharing.', 'شیئرنگ کے لیے خلاصہ نقل ہو گیا۔'));
  }

  function clearEverything() {
    confirmBox(B('Clear every saved item?', 'تمام محفوظ معلومات مٹائیں؟'), B('This clears all progress, personal duas, dates, emergency fields and settings on this browser. This cannot be undone.', 'اس براؤزر سے تمام پیش رفت، ذاتی دعائیں، تاریخیں، ہنگامی خانے اور ترتیبات مٹ جائیں گی۔ واپسی ممکن نہیں۔'), function () {
      try { localStorage.removeItem(KEY); localStorage.removeItem(LEGACY_KEY); } catch (e) {}
      state = defaults();
      save(); render(); applyInterface();
      toast(B('All local data cleared.', 'تمام مقامی معلومات مٹ گئیں۔'));
    });
  }

  function installApp() {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt = null;
      return;
    }
    toast(B('Open your browser menu and choose Install app or Add to Home screen.', 'براؤزر مینیو سے Install app یا Add to Home screen منتخب کریں۔'));
  }

  function applySettingsAction(e) {
    var t = e.target;
    if (t.id === 'languageSelect') { state.lang = t.value === 'ur' ? 'ur' : 'en'; save(); applyInterface(); render(); return; }
    if (t.id === 'themeSelect') { state.theme = ['light', 'sepia', 'dark'].indexOf(t.value) >= 0 ? t.value : 'light'; save(); applyInterface(); return; }
    if (t.id === 'showArabic') { state.arabic = t.checked; save(); applyInterface(); return; }
    if (t.id === 'showRoman') { state.roman = t.checked; save(); applyInterface(); return; }
    if (t.id === 'largeArabic') { state.largeArabic = t.checked; save(); applyInterface(); return; }
    if (t.id === 'haptics') { state.haptics = t.checked; save(); return; }
    if (t.id === 'dhikrSelect') { state.tasbeeh.dhikr = t.value; save(); rerenderKeep(); return; }
    if (t.id === 'dhikrTarget') { state.tasbeeh.target = clamp(t.value, 0, 100000, 33); save(); rerenderKeep(); return; }
    if (t.id === 'placeSort') {
      placeSort = t.value;
      if (placeSort === 'nearest' && state.location.status !== 'granted') {
        toast(B('Enable your location to sort by straight-line distance.', 'سیدھے فاصلے کے لیے مقام فعال کریں۔'));
        requestLocation();
      } else {
        var placeBox = $('#placeList');
        if (placeBox) placeBox.innerHTML = placeListHtml();
      }
      return;
    }
    if (t.dataset.guideCheck !== undefined) { state.guideChecks[t.dataset.guideCheck] = t.checked; save(); return; }
    if (t.dataset.checklist) {
      state.checklist[t.dataset.checklist] = t.checked;
      save();
      updateChecklistProgressInPlace();
      return;
    }
    if (t.id === 'importFile' && t.files && t.files[0]) importBackup(t.files[0]);
  }

  function onInput(e) {
    var t = e.target;
    if (t.id === 'placeSearch') { placeQuery = t.value; var pl = $('#placeList'); if (pl) pl.innerHTML = placeListHtml(); return; }
    if (t.id === 'duaSearch') { duaQuery = t.value; var dg = $('#duaGrid'); if (dg) dg.innerHTML = duaGridHtml(); return; }
    if (t.id === 'phraseSearch') {
      phraseQuery = t.value;
      var q = phraseQuery.toLowerCase();
      var list = (D.phrases || []).filter(function (p) { return p.category === phraseCategory && (!q || (p.arabic + ' ' + p.roman + ' ' + p.ur + ' ' + p.en).toLowerCase().indexOf(q) >= 0); });
      var box = $('#phraseList');
      if (box) box.innerHTML = list.length ? list.map(phraseCard).join('') : '<div class="empty-state"><h3>' + B('No phrase found', 'کوئی جملہ نہیں ملا') + '</h3></div>';
      return;
    }
    if (t.id === 'fontScale') { state.fontScale = clamp(t.value, 90, 125, 100); save(); applyInterface(); var lab = $('#fontScaleLabel'); if (lab) lab.textContent = state.fontScale + '%'; }
  }

  function onSubmit(e) {
    if (e.target.id === 'personalForm') {
      e.preventDefault();
      var title = e.target.elements.title.value.trim().slice(0, 80);
      var text = e.target.elements.text.value.trim().slice(0, 2500);
      if (!title || !text) return;
      var id = e.target.dataset.id;
      if (id) {
        state.personal = state.personal.map(function (p) { return p.id === id ? Object.assign({}, p, { title: title, text: text }) : p; });
      } else {
        state.personal.unshift({ id: String(Date.now()), title: title, text: text, created: Date.now() });
      }
      save(); closeDialog($('#formDialog')); render();
      toast(B('Your dua is saved privately.', 'آپ کی دعا نجی محفوظ ہو گئی۔'));
      return;
    }
    if (e.target.id === 'emergencyForm') {
      e.preventDefault();
      var fields = ['hotelName', 'hotelAddress', 'roomNumber', 'groupLeader', 'travelAgent', 'personalContact'];
      fields.forEach(function (f) {
        var input = e.target.elements[f];
        state.emergency[f] = input ? input.value.trim().slice(0, 300) : '';
      });
      save(); render();
      toast(B('Private travel details saved.', 'نجی سفری تفصیلات محفوظ ہو گئیں۔'));
      return;
    }
    if (e.target.id === 'datesForm') {
      e.preventDefault();
      var s = e.target.elements.start.value;
      var en = e.target.elements.end.value;
      state.journeyDates = { start: /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '', end: /^\d{4}-\d{2}-\d{2}$/.test(en) ? en : '' };
      save(); render();
      toast(B('Journey dates saved locally.', 'سفر کی تاریخیں محفوظ ہو گئیں۔'));
    }
  }

  function onClick(e) {
    if (e.target.id === 'offlineRetryBtn') { retryOfflineSetup(); return; }
    if (e.target.id === 'offlineDismissBtn') {
      var b = $('#offlineSetupBanner');
      if (b) { b.hidden = true; b.dataset.dismissedReady = '1'; }
      return;
    }
    if (e.target.closest('[data-verify-offline]')) { retryOfflineSetup(); return; }
    if (e.target.closest('[data-clear-dates]')) {
      state.journeyDates = { start: '', end: '' };
      save(); render();
      toast(B('Journey dates cleared.', 'سفری تاریخیں صاف ہو گئیں۔'));
      return;
    }
    var routeButton = e.target.closest('[data-route]');
    if (routeButton) {
      if (routeButton.id === 'enterApp') return;
      navigate(routeButton.dataset.route, { city: routeButton.dataset.city, tool: routeButton.dataset.tool });
      return;
    }
    if (e.target.closest('#moreButton')) {
      var grid = $('#moreGrid');
      var items = [['counters', 'Worship counters', 'عبادت کے شمار'], ['checklist', 'Travel checklist', 'سفری فہرست'], ['phrases', 'Arabic phrases', 'عربی جملے'], ['personal', 'My personal duas', 'میری ذاتی دعائیں'], ['emergency', 'Emergency', 'ہنگامی معلومات'], ['settings', 'Settings', 'ترتیبات']];
      if (grid) grid.innerHTML = items.map(function (it) { return '<button data-route="' + it[0] + '">' + ico(it[0] === 'settings' ? 'settings' : it[0] === 'personal' ? 'heart' : it[0] === 'emergency' ? 'phone' : it[0] === 'phrases' ? 'phrase' : it[0] === 'checklist' ? 'checklist' : 'counter') + '<span>' + B(it[1], it[2]) + '</span></button>'; }).join('');
      openDialog($('#moreSheet')); return;
    }
    var close = e.target.closest('[data-close]');
    if (close) { closeDialog($('#' + close.dataset.close)); return; }
    var place = e.target.closest('[data-place]');
    if (place) { showPlace(place.dataset.place); return; }
    var dua = e.target.closest('[data-dua]');
    if (dua) { showDua(dua.dataset.dua); return; }
    var fav = e.target.closest('[data-fav]');
    if (fav) {
      var id = fav.dataset.fav;
      var i = state.favourites.indexOf(id);
      if (i < 0) state.favourites.push(id); else state.favourites.splice(i, 1);
      save(); haptic(8); rerenderKeep();
      if ($('#detailDialog') && $('#detailDialog').open) {
        fav.classList.toggle('active', i < 0);
        fav.setAttribute('aria-pressed', String(i < 0));
        fav.innerHTML = ico('heart') + ' ' + (i < 0 ? B('Favourited', 'پسندیدہ') : B('Add to favourites', 'پسندیدہ بنائیں'));
      }
      toast(i < 0 ? B('Saved to favourites.', 'پسندیدہ میں محفوظ۔') : B('Removed from favourites.', 'پسندیدہ سے ہٹا دیا۔'));
      return;
    }
    var copy = e.target.closest('[data-copy-dua]');
    if (copy) {
      var d = (D.duas || []).filter(function (x) { return x.id === copy.dataset.copyDua; })[0];
      if (d) copyText(d.title.en + '\n\n' + d.arabic + '\n\n' + d.roman + '\n\n' + d.urdu + '\n\n' + d.english + '\n\n' + d.ref);
      return;
    }
    if (e.target.closest('[data-copy-phrase]')) {
      var ph = (D.phrases || []).filter(function (x) { return x.id === e.target.closest('[data-copy-phrase]').dataset.copyPhrase; })[0];
      if (ph) copyText(ph.arabic + '\n' + ph.roman + '\n' + ph.ur + '\n' + ph.en);
      return;
    }
    if (e.target.closest('[data-copy-emergency]')) {
      var ef = [['hotelName', 'Hotel name'], ['hotelAddress', 'Hotel address'], ['roomNumber', 'Room number'], ['groupLeader', 'Group leader'], ['travelAgent', 'Travel agent'], ['personalContact', 'Personal contact']];
      copyText(ef.filter(function (x) { return state.emergency[x[0]]; }).map(function (x) { return x[1] + ': ' + state.emergency[x[0]]; }).join('\n'));
      return;
    }
    if (e.target.closest('[data-gps]')) { requestLocation(); return; }
    var city = e.target.closest('[data-city]');
    if (city) { placeCity = city.dataset.city; placeQuery = ''; render(); return; }
    var dc = e.target.closest('[data-dua-cat]');
    if (dc) { duaCategory = dc.dataset.duaCat; render(); return; }
    var step = e.target.closest('[data-step]');
    if (step) { guideStep = step.dataset.step; render(); return; }
    var complete = e.target.closest('[data-complete-step]');
    if (complete) {
      var cid = complete.dataset.completeStep;
      var index = state.completed.indexOf(cid);
      if (index < 0) state.completed.push(cid); else state.completed.splice(index, 1);
      save(); haptic(12); rerenderKeep(); return;
    }
    var tab = e.target.closest('[data-tool-tab]');
    if (tab) { toolTab = tab.dataset.toolTab; render(); return; }
    var add = e.target.closest('[data-add]');
    if (add) { addCounter(add.dataset.add); return; }
    var undo = e.target.closest('[data-undo]');
    if (undo) { undoCounter(undo.dataset.undo); return; }
    var reset = e.target.closest('[data-reset]');
    if (reset) { resetCounter(reset.dataset.reset); return; }
    var pc = e.target.closest('[data-phrase-cat]');
    if (pc) { phraseCategory = pc.dataset.phraseCat; phraseQuery = ''; render(); return; }
    if (e.target.closest('[data-personal-add]')) { openPersonal(); return; }
    var edit = e.target.closest('[data-personal-edit]');
    if (edit) { openPersonal(edit.dataset.personalEdit); return; }
    var pdel = e.target.closest('[data-personal-delete]');
    if (pdel) {
      confirmBox(B('Delete this dua?', 'یہ دعا مٹائیں؟'), B('This cannot be undone.', 'واپسی ممکن نہیں۔'), function () {
        state.personal = state.personal.filter(function (p) { return p.id !== pdel.dataset.personalDelete; });
        save(); render();
      });
      return;
    }
    var pcopy = e.target.closest('[data-personal-copy]');
    if (pcopy) {
      var pd = state.personal.filter(function (p) { return p.id === pcopy.dataset.personalCopy; })[0];
      if (pd) copyText(pd.title + '\n\n' + pd.text);
      return;
    }
    if (e.target.closest('[data-reset-checklist]')) {
      confirmBox(B('Reset the checklist?', 'فہرست صفر کریں؟'), B('All checklist ticks will be removed.', 'فہرست کے تمام نشان ہٹ جائیں گے۔'), function () { state.checklist = {}; save(); render(); });
      return;
    }
    if (e.target.closest('[data-install]')) { installApp(); return; }
    if (e.target.closest('[data-export]')) { exportBackup(); return; }
    if (e.target.closest('[data-import]')) { var f = $('#importFile'); if (f) f.click(); return; }
    if (e.target.closest('[data-share]')) { shareJourney(); return; }
    if (e.target.closest('[data-clear]')) { clearEverything(); return; }
  }

  function bind() {
    if (initialised) return;
    initialised = true;
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('change', applySettingsAction);
    document.addEventListener('submit', onSubmit);
    var hl = $('#headerLang');
    if (hl) hl.addEventListener('click', function () { state.lang = lang() ? 'en' : 'ur'; save(); applyInterface(); render(); });
    var wl = $('#welcomeLang');
    if (wl) wl.addEventListener('click', function () { state.lang = lang() ? 'en' : 'ur'; save(); applyInterface(); });
    var cancel = $('#confirmCancel');
    if (cancel) cancel.addEventListener('click', function () { confirmAction = null; closeDialog($('#confirmDialog')); });
    var accept = $('#confirmAccept');
    if (accept) accept.addEventListener('click', function () {
      var action = confirmAction;
      confirmAction = null;
      closeDialog($('#confirmDialog'));
      if (action) action();
    });
    $$('dialog').forEach(function (d) {
      d.addEventListener('cancel', function (ev) { ev.preventDefault(); closeDialog(d); });
      d.addEventListener('click', function (ev) { if (ev.target === d) closeDialog(d); });
    });
    window.addEventListener('popstate', function () {
      awaitingModalPop = false;
      var open = $$('dialog[open]');
      if (open.length) {
        modalDepth = Math.max(0, modalDepth - 1);
        closeDialog(open[open.length - 1], true);
      }
    });
    window.addEventListener('hashchange', function () {
      var next = location.hash.replace('#', '') || 'home';
      route = views[next] ? next : 'home';
      render();
    });
    window.addEventListener('online', function () { updateNetwork(); verifyOfflineReadiness(); });
    window.addEventListener('offline', updateNetwork);
    window.addEventListener('beforeinstallprompt', function (ev) { ev.preventDefault(); installPrompt = ev; });
    window.addEventListener('appinstalled', function () { toast(B('Installed on your home screen.', 'ہوم اسکرین پر انسٹال ہو گیا۔')); });
    setupServiceWorker();
    updateNetwork();
    setInterval(function () {
      if (route === 'home' && !$$('dialog[open]').length && state.journeyDates && state.journeyDates.start) {
        var current = document.querySelector('.count-number');
        if (current) { var j = journey(); current.textContent = j.configured ? nf(j.number) : j.number; }
      }
    }, 60000);
  }

  function updateNetwork() {
    var el = $('#networkStatus');
    if (el) el.hidden = navigator.onLine;
  }

  function boot() {
    bind();
    try {
      var initialHash = location.hash.replace('#', '');
      route = views[initialHash] ? initialHash : 'home';
      if (history.replaceState) history.replaceState(null, '', '#' + route);
    } catch (e) { route = 'home'; }
    render();
    applyInterface();
    var welcomed = false;
    try { welcomed = localStorage.getItem(WELCOMED_KEY) === '1'; } catch (e) {}
    var deepShortcut = route !== 'home';
    if ((welcomed || deepShortcut) && window.openCompanion) window.openCompanion();
    if (!hadLocalData) {
      loadFromIndexedDb().then(function (idbState) {
        if (idbState && typeof idbState === 'object') {
          state = normalizeState(idbState);
          try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
          applyInterface();
          render();
        }
      });
    }
  }

  try {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
    window.MahiCompanionReady = true;
  } catch (error) {
    window.MahiCompanionError = error;
    var banner = document.getElementById('jsErrorBanner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'jsErrorBanner';
      banner.style.cssText = 'position:fixed;left:12px;right:12px;bottom:88px;z-index:2500;background:#4B2320;color:#fff;padding:12px;border-radius:12px;font:12px/1.5 system-ui';
      document.body.appendChild(banner);
    }
    banner.textContent = 'Companion startup error: ' + (error && error.message ? error.message : 'unknown') + '. Please reload.';
    if (window.openCompanion) window.openCompanion();
  }
})();
