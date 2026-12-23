/* Ballet Practice: the TV app (Stage 1, guided practice). Plain ES5 for Chrome 76.
 * Check with: node tools/check-tv-syntax.js
 *
 * Screens: home, routines, before-you-start, session (exercise, self-check, note, free dance), finish,
 * skills, skill detail, grown-ups (code, settings, safety setup check).
 * Rules built in: draft skills hidden unless Preview is on; jumps and turns locked until the setup check;
 * one session a day; session length capped by the grown-up setting (default 45 minutes); no scores,
 * streaks or notifications.
 */
(function () {
  'use strict';

  var C = window.BALLET_CONTENT, L = BalletLib, F = BalletFigure, A = BalletAudio;
  var VERSION = '0.6.33';

  // ================= storage (this TV only) =================
  function read(key, fallback) {
    try { var v = localStorage.getItem('bp_' + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function write(key, value) { try { localStorage.setItem('bp_' + key, JSON.stringify(value)); } catch (e) { /* full */ } }

  var settings = read('settings', null) || {};
  if (!settings.minutes) { settings.minutes = 45; }
  if (!settings.sound) { settings.sound = 'music'; }
  // Practice speed (Dec 21: tendus and relevés felt too quick to work on form): counts, music and figure slow
  // together. Slower (three-quarter speed) unless a parent changes it.
  var SPEEDS = [1, 0.75, 0.5], SPEED_NAMES = { 1: 'Normal', 0.75: 'Slower (three-quarter speed)', 0.5: 'Very slow (half speed)' };
  if (SPEEDS.indexOf(settings.speed) < 0) { settings.speed = 0.75; }
  // Time to get ready (Dec 22): an "Up next" screen before every part counts down by itself, so he can put the remote
  // down and get into position. Parents can change it.
  var READY_TIMES = [10, 15, 20, 30];
  if (READY_TIMES.indexOf(settings.ready) < 0) { settings.ready = 15; }
  function readyTotalSeconds(plan) { return plan.parts.length * settings.ready; }
  if (settings.preview === undefined) { settings.preview = false; }
  if (settings.pin === undefined) { settings.pin = ''; }
  if (settings.voice === undefined) { settings.voice = true; }
  // Dec 18 (a grown-up's request, for testing before he uses the app): the one-a-day limit can be switched off
  // Dec 18 (a grown-up's request): practice is unlimited until the app is handed over. The limit stays off unless a grown-up
  // turns it on in Parents (oneADayChosen). BEFORE HANDING THE APP OVER: set ONE_A_DAY_DEFAULT back to true.
  var ONE_A_DAY_DEFAULT = false;
  if (!settings.oneADayChosen) { settings.oneADay = ONE_A_DAY_DEFAULT; }
  function saveSettings() { write('settings', settings); A.setMode(settings.sound); A.setVoice(settings.voice); }
  A.setMode(settings.sound); A.setVoice(settings.voice);
  // Sound can only start after a tap, click or key press (iPad above all), so wake it on each one.
  document.addEventListener('touchend', function () { A.resume(); }, true);
  document.addEventListener('click', function () { A.resume(); }, true);

  function setupDone() { var s = read('setup', null); return !!(s && s.done); }
  function opts() { return { preview: !!settings.preview, setupDone: setupDone(), speed: settings.speed }; }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function doneToday() { return settings.oneADay !== false && read('lastSessionDay', '') === today() && read('extraAllowed', '') !== today(); }
  // Daily strength and stretch is on top of practice (his teacher: short daily stretching), so it has its own
  // once-a-day mark and doesn't use up the day's one practice session (Dec 18, a grown-up's decision).
  function stretchDoneToday() { return settings.oneADay !== false && read('lastStretchDay', '') === today() && read('extraStretchAllowed', '') !== today(); }
  function routineDoneToday(r) { return r.onTopOfPractice ? stretchDoneToday() : doneToday(); }
  function clock(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + pad2(s % 60); }

  // Event log: { id, ts, type, skillId?, durationMs?, result? } and nothing personal.
  function logEvent(type, extra) {
    var list = read('events', []);
    var n = read('eventSeq', 0) + 1;
    write('eventSeq', n);
    var e = { id: n, ts: Date.now(), type: type };
    if (extra) { for (var k in extra) { if (extra.hasOwnProperty(k) && extra[k] !== undefined) { e[k] = extra[k]; } } }
    list.push(e);
    if (list.length > 2000) { list = list.slice(list.length - 2000); }
    write('events', list);
  }

  // ================= little DOM helpers =================
  function $(id) { return document.getElementById(id); }
  function h(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text !== undefined && text !== null) { el.textContent = text; }
    return el;
  }
  // Appends children; returns the last one added (so `var grid = add(root, h('div'))` gives the new div).
  function add(parent) {
    var last = parent;
    for (var i = 1; i < arguments.length; i++) { if (arguments[i]) { last = parent.appendChild(arguments[i]); } }
    return last;
  }
  function btn(label, onClick, cls, sub) {
    var b = h('button', 'btn focusable' + (cls ? ' ' + cls : ''));
    b.appendChild(document.createTextNode(label));
    if (sub) { b.appendChild(h('small', null, sub)); }
    b.addEventListener('click', function () { if (!b.disabled) { onClick(); } });
    return b;
  }
  function badge(kind, text) { return h('span', 'badge ' + kind, text); }
  function statusBadge(skill) {
    var st = L.statusOf(skill);
    return badge(st, st === 'placeholder' ? 'Placeholder' : st === 'draft' ? 'Draft: not checked' : 'Ready');
  }
  function setStatus(text) { $('status').textContent = text; }

  var toastTimer = null;
  function toast(text) {
    var t = $('toast');
    t.textContent = text; t.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.style.display = 'none'; }, 3500);
  }

  // ================= problem reports (Dec 20) =================
  // Errors and the last few screens are noted so Parents > Report a problem can list them. Kept on this device only;
  // nothing is sent anywhere. The last 5 errors are kept between openings, so a crash still shows next time.
  var screenTrail = [];
  window.addEventListener('error', function (e) {
    try {
      var list = read('errors', []);
      list.push(new Date().toISOString().slice(0, 16) + ' ' + (e.message || 'error') +
        (e.filename ? ' (' + String(e.filename).split('/').pop().split('?')[0] + ':' + e.lineno + ')' : ''));
      write('errors', list.slice(-5));
    } catch (x) { /* ignore */ }
  });
  function whereRunning() {
    if (IN_LAUNCHER) { return 'TV app (installed, live site)'; }
    if (/Tizen/i.test(navigator.userAgent)) { return location.protocol === 'file:' || location.protocol === 'app:' ? 'TV app (packaged copy)' : 'TV browser'; }
    if (navigator.standalone) { return 'iPad/iPhone home-screen app'; }
    if (TOUCH) { return 'touch-screen browser (Safari?)'; }
    return 'computer browser';
  }
  function problemReport() {
    var errs = read('errors', []);
    return [
      'Ballet Practice problem report',
      'Version: TV app ' + VERSION + ', content ' + C.version,
      'Where: ' + whereRunning(),
      'Screen: ' + window.innerWidth + ' x ' + window.innerHeight + (TOUCH ? ', touch' : ', remote/keyboard'),
      'Sound: ' + settings.sound + ', sound ' + A.soundState() + '; spoken counts ' + (settings.voice ? 'on' : 'off') +
        (A.canSpeak() ? ', voice ' + A.speechStatus() + '\nVoices: ' + A.voiceList() : ', no voice on this screen'),
      'Settings: ' + settings.minutes + ' min, speed ' + settings.speed + ', ready ' + settings.ready + ' s, Preview ' + (settings.preview ? 'on' : 'off') + ', one session a day ' +
        (settings.oneADay !== false ? 'on' : 'off') + ', safety check ' + (setupDone() ? 'done' : 'not done'),
      'Last screens: ' + screenTrail.join(' > '),
      'Recent errors: ' + (errs.length ? '\n  ' + errs.join('\n  ') : 'none'),
      'Time: ' + new Date().toString().slice(0, 24),
      '',
      'What I did:',
      'What I expected:',
      'What happened instead:'
    ].join('\n');
  }
  function goReport() {
    setStatus('Parents · Report a problem');
    var text = problemReport();
    show('report', function (root) {
      add(root, h('h1', null, 'Report a problem'));
      add(root, h('p', 'sub', TOUCH ? 'Copy this, paste it into your message, and fill in the last three lines. Add a screenshot if you can.'
        : 'Take a photo of this screen and send it with a line about what happened.'));
      var box = add(root, h('textarea', 'reporttext'));
      box.value = text; box.readOnly = true;
      var row = add(root, h('div', 'row'));
      var copyBtn = btn('Copy', function () {
        var done = function () { copyBtn.firstChild.nodeValue = 'Copied ✓'; };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, function () { box.select(); document.execCommand('copy'); done(); }); }
          else { box.select(); document.execCommand('copy'); done(); }
        } catch (e) { box.select(); }
      }, 'primary');
      add(row, copyBtn);
      if (navigator.share) { add(row, btn('Share', function () { navigator.share({ text: text }).catch(function () {}); })); }
      add(row, btn('Clear the error list', function () { write('errors', []); goReport(); }));
      add(row, btn('Back', goGrownups));
    }, goGrownups);
  }

  // ================= screens and focus =================
  var screen = { name: '', back: null, key: null };
  var focused = null;

  // On a touch screen (iPad, phone) long screens scroll with a finger; the TV scrolls by moving the highlight.
  var TOUCH = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;
  if (TOUCH) { document.documentElement.className += ' touch'; }

  // The screens are laid out for a 1920 x 1080 TV. On any other screen (iPad, phone, a laptop window) shrink the whole
  // app to fit, whatever the browser does with the viewport setting (iPad Safari doesn't always follow it).
  if (TOUCH) {
    var vp = document.querySelector('meta[name=viewport]');
    if (vp) { vp.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'); }
  }
  function fitToScreen() {
    var w = window.innerWidth, ht = window.innerHeight, st = document.body.style, rs = document.documentElement.style;
    var s = Math.min(w / 1920, ht / 1080);
    if (s > 0.99 && s < 1.01) { st.transform = ''; rs.width = ''; rs.height = ''; return; }
    // Dec 18: use the whole screen height (an iPad is taller than a TV): the layout stays 1920 wide and grows taller,
    // so long screens show more and nothing sits above an empty strip
    var tall = Math.max(1080, Math.floor(ht / s));
    st.transformOrigin = '0 0';
    st.transform = 'scale(' + s + ')';
    st.height = tall + 'px';
    $('main').style.height = (tall - 92) + 'px';
    $('overlay').style.height = tall + 'px';
    // centre it sideways; keep it at the top
    st.marginLeft = Math.max(0, Math.round((w - 1920 * s) / 2)) + 'px';
    rs.width = w + 'px'; rs.height = ht + 'px'; rs.overflow = 'hidden';
  }
  window.addEventListener('resize', fitToScreen);
  window.addEventListener('orientationchange', function () { setTimeout(fitToScreen, 300); });
  fitToScreen();

  function show(name, build, onBack, onKey) {
    stopLoop();
    closeOverlay();
    var main = $('main');
    main.innerHTML = '';
    main.scrollTop = 0;
    var root = h('div', 'screen active');
    main.appendChild(root);
    screen = { name: name, back: onBack || goHome, key: onKey || null };
    main.setAttribute('data-screen', name);
    if (name !== 'report') { screenTrail.push(name); if (screenTrail.length > 6) { screenTrail.shift(); } }
    // the on-screen Back button (touch screens only) does what the remote's Back does; not on the home screen
    $('backbtn').style.display = name === 'home' ? 'none' : '';
    // ...and a Home button (touch screens), except during a session, where Back opens the pause menu instead
    $('homebtn').style.display = /^(home|session|safetynote|selfcheck|note|free|ready)$/.test(name) ? 'none' : '';
    build(root);
    fitScreen(root);
    focusFirst();
    // again once the device's fonts have settled (the TV's font is wider than the one it was designed with)
    setTimeout(function () { if (root.parentNode) { fitScreen(root); } }, 300);
  }

  // Every screen fits the TV, no scrolling (Dec 23: on the Frame the "Before Warm-up" page ran off the bottom, because
  // the TV's font is bigger than the one the layout was checked with). Measured on the device itself, with its own
  // font: if anything runs past the bottom (or the footer line) or the right edge, the whole screen is scaled down.
  function contentEdges(root) {
    var all = root.getElementsByTagName('*'), b = 0, r = 0;
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.closest && el.closest('.foot, .homefoot, .skillfoot, .paused')) { continue; }
      var cs = window.getComputedStyle(el);
      if (cs.position === 'absolute' || cs.display === 'none') { continue; }
      var q = el.getBoundingClientRect();
      if (!q.width || !q.height) { continue; }
      if (q.bottom > b) { b = q.bottom; }
      if (q.right > r) { r = q.right; }
    }
    return { bottom: b, right: r };
  }
  function fitScreen(root) {
    var main = $('main');
    if (!root || !main.contains(root)) { return; }
    var st = root.style, sc = parseFloat(root.getAttribute('data-scale')) || 1;
    for (var i = 0; i < 6; i++) {
      var mr = main.getBoundingClientRect(), limit = mr.bottom - 14, feet = root.querySelectorAll('.foot, .homefoot, .skillfoot');
      for (var f = 0; f < feet.length; f++) { limit = Math.min(limit, feet[f].getBoundingClientRect().top - 14); }
      var e = contentEdges(root), avail = limit - mr.top, need = e.bottom - mr.top;
      var k = Math.min(need > avail ? avail / need : 1, e.right > mr.right - 10 ? (mr.right - 10 - mr.left) / (e.right - mr.left) : 1);
      if (k >= 0.995) { break; }
      sc = Math.max(0.5, sc * k * 0.99);
      // scaled with a transform (zoom measures differently on the TV's older browser); the box is made 1/scale as big,
      // so once scaled it fills the screen exactly and the footer lines stay at the bottom
      st.transformOrigin = '0 0';
      st.transform = 'scale(' + sc + ')';
      st.boxSizing = 'border-box';
      st.width = Math.round(main.clientWidth / sc) + 'px';
      st.height = Math.round(main.clientHeight / sc) + 'px';
      root.setAttribute('data-scale', sc);
      if (sc <= 0.5) { break; }
    }
    main.scrollTop = 0;
  }

  function layer() { return $('overlay').className === 'show' ? $('overlay') : $('main'); }
  function focusables() {
    var all = layer().querySelectorAll('.focusable'), out = [];
    for (var i = 0; i < all.length; i++) { if (!all[i].disabled) { out.push(all[i]); } }
    return out;
  }
  function setFocus(el) {
    if (focused) { focused.className = focused.className.replace(/\s*focused/g, ''); }
    focused = el || null;
    if (el) {
      el.className += ' focused';
      try { el.focus({ preventScroll: true }); } catch (e) { /* old engine */ }
      scrollIntoMain(el);
    }
  }
  // Long screens scroll inside #main as the highlight moves.
  function scrollIntoMain(el) {
    var main = $('main');
    if (!main.contains(el)) { return; }
    var mr = main.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (r.bottom > mr.bottom - 30) { main.scrollTop += r.bottom - mr.bottom + 80; }
    else if (r.top < mr.top + 30) { main.scrollTop = Math.max(0, main.scrollTop - (mr.top - r.top) - 80); }
  }
  function focusFirst() {
    var items = focusables(), pref = null;
    for (var i = 0; i < items.length; i++) { if (/\bprimary\b/.test(items[i].className)) { pref = items[i]; break; } }
    setFocus(pref || items[0]);
  }
  function centre(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  function move(dir) {
    var items = focusables();
    if (!focused || items.indexOf(focused) < 0) { setFocus(items[0]); return; }
    var from = centre(focused), fr = focused.getBoundingClientRect(), best = null, bestScore = Infinity;
    for (var i = 0; i < items.length; i++) {
      if (items[i] === focused) { continue; }
      var c = centre(items[i]), dx = c.x - from.x, dy = c.y - from.y, main, side;
      var r = items[i].getBoundingClientRect();
      var overlapsX = r.left < fr.right && r.right > fr.left;
      if (dir === 'left') { main = -dx; side = dy; } else if (dir === 'right') { main = dx; side = dy; }
      else if (dir === 'up') { main = -dy; side = dx; } else { main = dy; side = dx; }
      if (main <= 1) { continue; }
      // Up/down: the nearest row wins, whatever its width. Left/right: stay on the same row.
      var score = (dir === 'up' || dir === 'down') ? main + (overlapsX ? 0 : 0.4 * Math.abs(side)) : main + 2 * Math.abs(side);
      if (score < bestScore) { bestScore = score; best = items[i]; }
    }
    if (best) { setFocus(best); }
  }

  var overlayBack = null;
  function openOverlay(build, onBack) {
    var o = $('overlay');
    o.innerHTML = '';
    var panel = h('div', 'panel');
    o.appendChild(panel);
    build(panel);
    o.className = 'show';
    overlayBack = onBack;
    focusFirst();
  }
  function closeOverlay() {
    var o = $('overlay');
    if (o.className !== 'show') { return; }
    o.className = ''; o.innerHTML = ''; overlayBack = null;
    focusFirst();
  }

  // ================= keys =================
  var KEY = { 37: 'left', 38: 'up', 39: 'right', 40: 'down', 13: 'ok', 10009: 'back', 8: 'back', 27: 'back',
    10252: 'playpause', 415: 'playpause', 19: 'playpause' };
  if (window.tizen && tizen.tvinputdevice) {
    var extra = ['MediaPlayPause', 'MediaPlay', 'MediaPause', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    for (var ki = 0; ki < extra.length; ki++) { try { tizen.tvinputdevice.registerKey(extra[ki]); } catch (e) { /* not on this remote */ } }
  }
  // Inside the installed TV app the live app runs in the launcher's frame (tv/launch.html): the launcher passes on
  // keys that land on it, and closes the app when asked.
  var IN_LAUNCHER = window.parent !== window && /[?&]in=tv-app/.test(location.search);
  if (IN_LAUNCHER) {
    window.addEventListener('message', function (e) {
      if (e.source !== window.parent || !e.data || e.data.bp !== 'key') { return; }
      onKey({ keyCode: e.data.keyCode, preventDefault: function () {} });
    });
  }
  document.addEventListener('keydown', onKey);
  $('backbtn').addEventListener('click', function () { onKey({ keyCode: 10009, preventDefault: function () {} }); });
  $('homebtn').addEventListener('click', function () { A.resume(); goHome(); });
  function onKey(e) {
    A.resume();
    var k = KEY[e.keyCode];
    if (!k && e.keyCode >= 48 && e.keyCode <= 57) { k = 'digit'; }
    if (!k) { return; }
    e.preventDefault();
    if (!overlayBack && screen.key && screen.key(k, e) === true) { return; }
    if (k === 'left' || k === 'right' || k === 'up' || k === 'down') { move(k); return; }
    if (k === 'ok') { if (focused) { focused.click(); } return; }
    if (k === 'back') {
      if (overlayBack) { overlayBack(); } else if (screen.back) { screen.back(); }
    }
  }

  // ================= home =================
  var exitArmed = false;
  function exitApp() {
    if (IN_LAUNCHER) { window.parent.postMessage({ bp: 'exit' }, '*'); return; }
    if (window.tizen) { try { tizen.application.getCurrentApplication().exit(); return; } catch (e) { /* ignore */ } }
    toast('On the TV this closes Ballet Practice.');
  }
  function homeBack() {
    if (exitArmed) { exitApp(); return; }
    exitArmed = true;
    toast('Press Back again to close Ballet Practice.');
    setTimeout(function () { exitArmed = false; }, 3000);
  }

  function anyRoutineAvailable() {
    for (var i = 0; i < C.routines.length; i++) { if (L.planRoutine(C, C.routines[i].id, opts()).available) { return true; } }
    return false;
  }

  function goHome() {
    setStatus(settings.preview ? 'Preview on: draft content showing' : '');
    show('home', function (root) {
      var hr = new Date().getHours();
      add(root, h('div', 'hello', hr < 12 ? 'Good morning.' : hr < 18 ? 'Good afternoon.' : 'Good evening.'));
      var ready = anyRoutineAvailable(), done = doneToday(), stretchLeft = false;
      for (var ri = 0; ri < C.routines.length; ri++) {
        var rr = C.routines[ri];
        if (rr.onTopOfPractice && !stretchDoneToday() && L.planRoutine(C, rr.id, opts()).available) { stretchLeft = true; }
      }
      var sub = done ? 'That’s today’s practice done. Lovely work. Rest now, and come back tomorrow if you like.'
        : ready ? 'Ready for some practice? Choose what you’d like to do.'
        : 'Your practice is still being prepared. A grown-up can turn on Preview in Parents to try the draft version.';
      add(root, h('p', 'sub', sub));
      var focus = L.focusSkill(C, getProgress(), opts());
      if (focus) { add(root, h('p', 'focusline', 'Something to work on: ' + focus.name)); }
      var tiles = add(root, h('div', 'bigtiles'));
      var p = btn('Practice', goRoutines, 'bigtile primary', done ? (stretchLeft ? 'Practice done for today. Strength and stretch is still there' : 'Done for today')
        : ready ? 'Barre, centre, and a little free dance' : 'Not ready yet');
      p.disabled = (done && !stretchLeft) || !ready;
      add(tiles, p,
        btn('My skills', goSkills, 'bigtile', 'Your levels, the moves and their cues'));
      // Dec 18 (a grown-up's request): the parents' area is a small link at the bottom, beside the version
      var foot = add(root, h('div', 'homefoot'));
      add(foot, btn('Parents', function () { askPin(goGrownups); }, 'linkbtn'), h('span', 'version', 'Version ' + VERSION));
    }, homeBack);
  }

  // ================= routines =================
  function goRoutines() {
    show('routines', function (root) {
      add(root, h('h1', null, 'Choose your practice'));
      var grid = add(root, h('div', 'grid')), anyGrey = false;
      for (var i = 0; i < C.routines.length; i++) {
        (function (r) {
          var plan = L.planRoutine(C, r.id, opts());
          var mins = Math.round((plan.seconds + readyTotalSeconds(plan)) / 60), sub;
          if (plan.available && routineDoneToday(r)) {
            sub = 'Done for today';
          } else if (plan.available) {
            sub = 'About ' + mins + ' minutes' + (mins > settings.minutes ? ' (we’ll stop at ' + settings.minutes + ')' : '');
          } else {
            sub = plan.reason === 'locked' ? 'Needs a grown-up’s safety check first' : 'Not ready yet';
          }
          var b = btn(r.name, function () { goBeforeStart(plan); }, 'tile routine', sub);
          if (!plan.available || routineDoneToday(r)) { b.disabled = true; anyGrey = true; }
          add(grid, b);
        })(C.routines[i]);
      }
      if (anyGrey) { add(root, h('p', 'note', 'Grey ones aren’t available yet, or are done for today.')); }
    });
  }

  function goBeforeStart(plan) {
    show('before', function (root) {
      add(root, h('h1', null, plan.routine.name + ': before we start'));
      add(root, h('p', 'safety', C.safety.stopIfHurts));
      add(root, h('p', 'sub', 'Check you have space around you and a steady barre. ' + (TOUCH ? 'Tap ‹ Back at any time to pause or stop.' : 'Press Back at any time to pause or stop.')));
      if (settings.preview) {
        add(root, h('p', 'warn', 'Preview: this routine uses placeholder and draft content. It is for testing only, not for real practice.'));
      }
      add(root, btn('I’m ready', function () { startSession(plan); }, 'primary'), btn('Not now', goRoutines));
    }, goRoutines);
  }

  // ================= session engine =================
  var S = null;      // the running session
  var rafId = null;

  function stopLoop() { if (rafId) { cancelAnimationFrame(rafId); rafId = null; } }
  function activeMs() {
    var now = Date.now();
    return now - S.startedAt - S.pausedTotal - (S.pauseStart ? now - S.pauseStart : 0);
  }
  function remainingMs() { return S.capMs - activeMs(); }
  function findPart(type) {
    for (var i = S.idx; i < S.parts.length; i++) { if (S.parts[i].type === type) { return i; } }
    return -1;
  }
  function reserveMs(fromIdx) {
    var ms = 0;
    for (var i = fromIdx; i < S.parts.length; i++) {
      if (S.parts[i].type === 'freeDance' || S.parts[i].type === 'reverence') { ms += (L.partSeconds(S.parts[i], C, settings.speed) + settings.ready) * 1000; }
    }
    return ms;
  }

  function startSession(plan) {
    S = { plan: plan, parts: plan.parts, idx: -1, startedAt: Date.now(), pausedTotal: 0, pauseStart: 0,
      capMs: settings.minutes * 60 * 1000, exercisesDone: 0, ended: false, wrapping: false };
    // each allowance from "Allow another session today" is used up by one session of its own kind
    if (plan.routine.onTopOfPractice) { write('lastStretchDay', today()); write('extraStretchAllowed', ''); }
    else { write('lastSessionDay', today()); write('extraAllowed', ''); }
    logEvent('session_start', { result: plan.routine.id });
    A.resume();
    nextPart();
  }

  function nextPart() {
    if (!S || S.ended) { return; }
    S.idx++;
    if (S.idx >= S.parts.length) { finish(S.wrapping ? 'time' : 'completed'); return; }
    var part = S.parts[S.idx];
    // Time check: keep enough time for free dance and reverence.
    if (!S.wrapping && (part.type === 'exercise' || part.type === 'note') && remainingMs() <= reserveMs(S.idx)) {
      S.wrapping = true;
      var j = findPart('freeDance');
      var hasFree = j >= 0;
      if (j < 0) { j = findPart('reverence'); }
      if (j < 0) { finish('time'); return; }
      S.idx = j - 1;
      toast(hasFree ? 'That’s nearly our time for today, so let’s finish with a little free dance.' : 'That’s nearly our time for today. Let’s finish properly.');
      nextPart();
      return;
    }
    // Every part starts with the hands-free "Up next" screen (Dec 22). The self-check questions from the exercise just
    // finished are shown on it too. A note (e.g. moving to the centre) is just an "Up next" screen of its own.
    var checks = S.pendingChecks; S.pendingChecks = null;
    var needsSafety = part.type === 'exercise' && ((L.byId(C.skills, part.skill).safety || []).length ||
        (L.byId(C.skills, part.skill).steps || []).length);
    function go() {
      if (part.type === 'note') { nextPart(); }
      else if (part.type === 'freeDance') { runFreeDance(part); }
      else { runMovement(part); }
    }
    if (needsSafety) {
      // the "how to do it / take care" page needs reading (a grown-up may read it with him), so it waits for OK;
      // the countdown comes after it, so he still has time to get into position
      var safetyThen = function () { runSafety(part, function () { getReady(part, go, null); }); };
      if (checks) { getReady(part, safetyThen, checks, true); } else { safetyThen(); }
    } else {
      getReady(part, go, checks);
    }
  }

  // --- Up next (Dec 22): what comes next, how to start, and a countdown that needs no button ---
  // checksSkill: the exercise just done, whose self-check questions are shown too. beforeSafety: the countdown leads to
  // the reading page rather than straight into the exercise.
  function getReady(part, then, checksSkill, beforeSafety) {
    var skill = part.skill ? L.byId(C.skills, part.skill) : null;
    var name = part.type === 'note' ? 'Getting ready' : part.type === 'freeDance' ? 'Free dance' :
      part.type === 'greeting' ? 'Greeting' : part.type === 'reverence' ? 'Reverence' : skill.name;
    var seconds = settings.ready;
    if (checksSkill) { seconds = Math.max(seconds, L.SELF_CHECK_SECONDS || 20); }
    var ui = {}, ended = false, startedActive = activeMs(), lastLeft = -1;
    var fig = part.type === 'freeDance' ? C.figures[C.freeDance.figure] : skill ? C.figures[skill.figure] : null;
    var figBpm = part.type === 'freeDance' ? C.freeDance.bpm :
      L.practiceBpm((part.bpm || (skill && skill.tempo && skill.tempo.bpm)) || 72, settings.speed);
    function finishReady() { if (ended) { return; } ended = true; stopLoop(); then(); }
    show('ready', function (root) {
      var wrap = add(root, h('div', 'ready'));
      var left = add(wrap, h('div', 'readytext'));
      if (checksSkill && checksSkill.selfChecks && checksSkill.selfChecks.length) {
        var box = add(left, h('div', 'askbox'));
        add(box, h('h2', null, 'Ask yourself'));
        var ul = add(box, h('ul'));
        for (var i = 0; i < checksSkill.selfChecks.length && i < 4; i++) { add(ul, h('li', null, checksSkill.selfChecks[i])); }
      }
      add(left, h('div', 'upnext', 'Up next'));
      add(left, h('div', 'nextname', name));
      var sideText = part.side === 'right-left' ? 'Right side first, then left' : '';
      if (sideText) { add(left, h('div', 'nextside', sideText)); }
      if (part.type === 'note') { add(left, h('p', 'nextcue', part.text)); }
      else if (part.type === 'freeDance') { add(left, h('p', 'nextcue', 'Your turn to dance however the music makes you feel.')); }
      else if (skill && skill.cues && skill.cues.length) {
        // how to start: the first cue (the sourced starting position), and the second if there is room
        add(left, h('p', 'nextcue', skill.cues[0]));
        if (skill.cues[1] && !checksSkill) { add(left, h('p', 'nextcue dim2', skill.cues[1])); }
      }
      if (beforeSafety) { add(left, h('p', 'nextcue dim2', 'First, a few words on how to do it.')); }
      ui.count = add(left, h('div', 'readycount', ''));
      add(left, h('div', 'readyhint', TOUCH ? 'Tap the number to start now  ·  ‹ Back: menu' : 'OK: start now  ·  Back: menu'));
      if (TOUCH) { ui.count.onclick = function () { A.resume(); finishReady(); }; }
      ui.canvas = add(wrap, h('canvas'));
      ui.canvas.width = 640; ui.canvas.height = 640;
      ui.paused = add(root, h('div', 'paused', ''));
    }, function () { pauseMenu(function () { ended = true; stopLoop(); nextPart(); }); }, function (k) {
      if ((k === 'ok' || k === 'playpause') && !S.pauseStart) { finishReady(); return true; }
      if (k === 'ok' && S.pauseStart) { resume(); return true; }
      return false;
    });
    sessionBar('Up next: ' + name);
    A.chime();
    function frame() {
      rafId = requestAnimationFrame(frame);
      if (S.ended) { stopLoop(); return; }
      var paused = !!S.pauseStart;
      ui.paused.textContent = paused && !overlayBack ? 'Paused – press OK to carry on' : '';
      if (paused) { return; }
      var gone = (activeMs() - startedActive) / 1000, leftS = Math.max(0, Math.ceil(seconds - gone));
      if (leftS !== lastLeft) {
        lastLeft = leftS;
        ui.count.textContent = leftS > 0 ? (beforeSafety ? 'In ' : 'Starting in ') + leftS : '';
        if (leftS > 0 && leftS <= 3) { A.tick(); }
      }
      if (fig) { F.draw(ui.canvas.getContext('2d'), 640, 640, F.poseAt(fig, (gone * figBpm / 60) % fig.counts, false)); }
      else { drawFigure(ui.canvas, 640, null); }
      if (gone >= seconds) { finishReady(); }
    }
    rafId = requestAnimationFrame(frame);
  }

  function sessionBar(label) {
    setStatus(S.plan.routine.name + '  ·  ' + label + '  ·  time left ' + clock(remainingMs()));
  }

  // --- pause menu (Back) ---
  function pause() { if (S && !S.pauseStart) { S.pauseStart = Date.now(); } }
  function resume() {
    if (S && S.pauseStart) { S.pausedTotal += Date.now() - S.pauseStart; S.pauseStart = 0; }
  }
  function pauseMenu(onSkip) {
    pause();
    openOverlay(function (p) {
      add(p, h('h1', null, 'Paused'));
      var stack = add(p, h('div', 'stack'));
      add(stack, btn('Carry on', function () { closeOverlay(); resume(); }, 'primary'));
      if (onSkip) { add(stack, btn('Skip this part', function () { closeOverlay(); resume(); onSkip(); })); }
      add(stack, btn('Stop: something hurts', function () { closeOverlay(); finish('hurt'); }));
      add(stack, btn('Stop for today', function () { closeOverlay(); finish('stopped'); }));
    }, function () { closeOverlay(); resume(); });
  }

  // --- the guide figure; some sourced steps have none yet (figure null), so say so instead ---
  function figPose(fig, c, mirrored) { return fig ? F.poseAt(fig, c, mirrored) : null; }
  function drawFigure(canvas, size, pose) {
    if (pose) { F.draw(canvas.getContext('2d'), size, size, pose); return; }
    if (canvas.getAttribute('data-nofig')) { return; }
    canvas.setAttribute('data-nofig', '1');
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#a59fb3'; ctx.textAlign = 'center';
    ctx.font = Math.round(size / 18) + 'px sans-serif';
    ctx.fillText('No guide figure for', canvas.width / 2, canvas.height / 2 - size / 30);
    ctx.fillText('this step yet', canvas.width / 2, canvas.height / 2 + size / 30);
  }

  // --- how to do it (steps, Dec 21) and safety lines from the skill, before the exercise (Dec 18) ---
  function runSafety(part, then) {
    var skill = L.byId(C.skills, part.skill);
    var steps = skill.steps || [], safety = skill.safety || [];
    show('safetynote', function (root) {
      add(root, h('h1', null, 'Before ' + skill.name));
      if (steps.length) {
        add(root, h('h2', null, 'How to do it'));
        var ol = add(root, h('ol', 'steps'));
        for (var s = 0; s < steps.length; s++) { add(ol, h('li', null, steps[s])); }
      }
      if (safety.length && steps.length) { add(root, h('h2', null, 'Take care')); }
      var ul = add(root, h('ul', 'checklist'));
      ul.style.columns = '1';
      for (var i = 0; i < safety.length; i++) { add(ul, h('li', 'safety', safety[i])); }
      add(root, h('p', 'sub', 'A grown-up can read this with you. If anything hurts, stop.'));
      add(root, btn('Carry on', then, 'primary'));
    }, function () { pauseMenu(nextPart); }); // Skip this part skips the exercise too
    sessionBar('Before this exercise');
  }

  // --- an exercise, greeting or reverence ---
  function runMovement(part) {
    var skill = L.byId(C.skills, part.skill);
    if (skill.sequence && skill.sequence.length) { runSequence(part, skill); return; }
    var fig = C.figures[skill.figure];
    var tempo = skill.tempo || {};
    var baseBpm = part.bpm || tempo.bpm || 72, bpm = L.practiceBpm(baseBpm, settings.speed), counts = tempo.counts || (fig ? fig.counts : 8), reps = part.reps || 1;
    var phases = [{ kind: 'lead', beats: L.LEAD_IN, side: part.side === 'right-left' ? 'right' : null }];
    if (part.sections && part.sections.length) {
      // learning a combination in sections: mark each, dance it, join it to the ones before (Dec 17)
      phases = [];
      for (var rp = 0; rp < reps; rp++) {
        var steps = L.sectionSteps(part, counts);
        for (var st = 0; st < steps.length; st++) {
          phases.push({ kind: steps[st].kind === 'lead' ? 'lead' : 'move', step: steps[st].kind, section: steps[st].section,
            beats: steps[st].beats, side: null });
        }
      }
    } else if (part.side === 'right-left') {
      phases.push({ kind: 'move', beats: counts * reps, side: 'right' });
      phases.push({ kind: 'turn', beats: L.TURN_COUNTS, side: 'left' });
      phases.push({ kind: 'move', beats: counts * reps, side: 'left' });
    } else {
      phases.push({ kind: 'move', beats: counts * reps, side: null });
    }
    // Held exercises (Dec 21): seconds instead of counts. A beat is one second; per side, each hold, a rest between
    // holds, and the usual turn round between sides. No music during holds: a chime, "Hold", the last 3 seconds, "And rest".
    var hold = skill.hold && skill.hold.seconds > 0 ? skill.hold : null;
    if (hold) {
      bpm = 60;
      var hTimes = hold.times || 1, hRest = hold.restSeconds || 0;
      var hSides = part.side === 'right-left' ? ['right', 'left'] : [null];
      phases = [{ kind: 'lead', beats: L.LEAD_IN, side: hSides[0] }];
      for (var hs = 0; hs < hSides.length; hs++) {
        if (hs > 0) { phases.push({ kind: 'turn', beats: L.TURN_COUNTS, side: hSides[hs] }); }
        for (var ht = 0; ht < hTimes; ht++) {
          phases.push({ kind: 'hold', beats: hold.seconds, side: hSides[hs], time: ht + 1, times: hTimes });
          if (ht < hTimes - 1 && hRest > 0) { phases.push({ kind: 'rest', beats: hRest, side: hSides[hs] }); }
        }
      }
    }
    // No tempo and no hold (e.g. a sourced warm-up with no counts, Dec 21): he goes at his own pace and carries on
    // when ready. The screen shows the time so far; nothing is counted or timed for him.
    var ownPace = !skill.tempo && !hold && !(part.sections && part.sections.length);
    var exNumber = 0, exTotal = 0;
    for (var i = 0; i < S.parts.length; i++) {
      if (S.parts[i].type === 'exercise') { exTotal++; if (i <= S.idx) { exNumber++; } }
    }
    var title = part.type === 'greeting' ? 'Greeting' : part.type === 'reverence' ? 'Reverence' : skill.name;
    var started = Date.now();
    var ui = {};
    // His teacher's placement checkpoint (Dec 17): at the start of each exercise, at transitions and on the final counts
    var pc = C.placementCheckpoint;
    var showCheckpoint = !!(pc && pc.text && part.type === 'exercise' && (pc.categories || []).indexOf(skill.category) >= 0);
    var words = C.sectionWords || {};

    show('session', function (root) {
      var wrap = add(root, h('div', 'sess'));
      ui.canvas = add(wrap, h('canvas'));
      ui.canvas.width = 860; ui.canvas.height = 860;
      var info = add(wrap, h('div', 'info'));
      var tags = add(info, h('div'));
      if (skill.placeholder) { add(tags, badge('placeholder', 'Placeholder: not real ballet content')); }
      else if (!L.isLive(skill)) { add(tags, badge('draft', 'Draft: not checked yet')); }
      ui.what = add(info, h('div', 'what', title));
      if (settings.preview && skill.slot) { add(info, h('div', 'slot', 'Slot: ' + skill.slot)); }
      ui.side = add(info, h('div', 'side', ''));
      ui.count = add(info, h('div', 'countbig', ''));
      ui.phase = add(info, h('div', 'phase', ''));
      ui.check = add(info, h('div', 'checkpoint', ''));
      for (var c = 0; c < skill.cues.length && c < 2; c++) { add(info, h('div', 'cue', '• ' + skill.cues[c])); }
      if (skill.teacherNote) { add(info, h('div', 'note', skill.teacherNote)); }
      ui.music = add(info, h('div', 'music', ''));
      if (ownPace) { add(info, btn('I’m ready to carry on', function () { done(); }, 'primary')); }
      var foot = add(root, h('div', 'foot'));
      add(foot, h('span', null, 'If anything hurts, stop.'));
      add(foot, h('span', null, TOUCH ? 'Tap ‹ Back to pause' : ownPace ? 'OK: carry on  ·  Back: menu' : 'OK: pause  ·  Back: menu'));
      ui.paused = add(root, h('div', 'paused', ''));
      // the longest words these lines will show, so the screen is fitted to them (the running loop replaces them)
      ui.side.textContent = part.side === 'right-left' || (part.sections && part.sections.length) ? 'Right side' : '';
      ui.count.textContent = '8';
      ui.phase.textContent = part.side === 'right-left' ? 'Turn round for the other side' : 'Get ready…';
      if (showCheckpoint) { ui.check.textContent = pc.text; }
    }, function () { pauseMenu(done); }, function (k) {
      if (ownPace && k === 'ok' && !S.pauseStart) { done(); return true; }
      if (k === 'ok' || k === 'playpause') {
        if (S.pauseStart) { resume(); } else { pause(); }
        return true;
      }
      return false;
    });

    var phaseIdx = 0, phaseStartActive = activeMs(), lastBeat = -1, beatTotal = 0;
    var beatMs = 60000 / bpm;
    // a different classical piece for each exercise, chosen to suit its tempo (Dec 21; audio.js)
    S.musicTurn = (S.musicTurn || 0) + 1;
    var pieceName = A.choosePiece(baseBpm, S.musicTurn); // the piece suits the exercise's own feel, played at practice speed
    // held and own-pace exercises have no counts, so no music plays and none is named
    // held and own-pace exercises play it softly in the background, with no counts (Dec 21)
    if (ui.music) { ui.music.textContent = pieceName ? 'Music: ' + pieceName : ''; }
    fitScreen($('main').firstElementChild); // the music line is filled in after the screen was built
    var bgBeat = 0, bgLast = -1, bgMs = 60000 / (ownPace ? baseBpm : bpm);

    function done() {
      stopLoop();
      if (part.type === 'exercise') {
        S.exercisesDone++;
        logEvent('exercise_done', { skillId: skill.id, durationMs: Date.now() - started });
        if (skill.selfChecks && skill.selfChecks.length) { S.pendingChecks = skill; } // shown on the next Up next screen
      }
      nextPart();
    }

    function frame() {
      rafId = requestAnimationFrame(frame);
      if (S.ended) { stopLoop(); return; }
      var paused = !!S.pauseStart;
      ui.paused.textContent = paused && !overlayBack ? 'Paused – press OK to carry on' : '';
      if (paused) { return; }
      if (part.type === 'exercise' && remainingMs() <= 0 && !S.wrapping) {
        S.wrapping = true;
        var r = findPart('reverence');
        stopLoop();
        if (r < 0) { finish('time'); return; }
        S.idx = r - 1;
        toast('That’s our time for today. Let’s finish properly.');
        nextPart();
        return;
      }
      if (ownPace) {
        var ob = Math.floor((activeMs() - phaseStartActive) / bgMs);
        if (ob !== bgLast) { bgLast = ob; A.music(ob, 60000 / bgMs); }
        var t = clock(activeMs() - phaseStartActive);
        if (ui.count.textContent !== t) { ui.count.textContent = t; }
        ui.phase.textContent = 'At your own pace';
        drawFigure(ui.canvas, 860, figPose(fig, 0, false));
        sessionBar('Exercise ' + exNumber + ' of ' + exTotal);
        return;
      }
      var ph = phases[phaseIdx];
      var beatF = (activeMs() - phaseStartActive) / beatMs;
      if (beatF >= ph.beats) {
        phaseIdx++;
        if (phaseIdx >= phases.length) { done(); return; }
        phaseStartActive += ph.beats * beatMs;
        lastBeat = -1;
        ph = phases[phaseIdx];
        beatF = (activeMs() - phaseStartActive) / beatMs;
      }
      var beat = Math.floor(beatF);
      if (beat !== lastBeat && (ph.kind === 'hold' || ph.kind === 'rest')) {
        lastBeat = beat;
        var left = ph.beats - beat;
        A.music(bgBeat++, bpm);
        if (beat === 0 && ph.kind === 'hold') { A.chime(); A.say('Hold'); }
        else if (beat === 0) { A.say('And rest'); }
      } else if (beat !== lastBeat) {
        lastBeat = beat;
        // spoken count only to get him started (Dec 23): 5 6 7 8 in the lead-in and at the end of the turn round,
        // then the music carries him; the count stays on the screen
        var spoken = ph.kind === 'lead' ? String(5 + beat) :
          ph.kind === 'turn' && ph.beats - beat <= 4 ? String(9 - (ph.beats - beat)) : '';
        A.count(beatTotal++, bpm, spoken, ph.kind === 'move' ? beat : -1);
      }

      var sideText = ph.side === 'right' ? 'Right side' : ph.side === 'left' ? 'Left side' : '';
      if (ph.section) { sideText = ph.step === 'join' ? 'Sections 1 to ' + ph.section : 'Section ' + ph.section; }
      ui.side.textContent = sideText;
      var atCheckpoint = ph.kind === 'lead' || ph.kind === 'turn' || (ph.kind === 'move' && beat >= ph.beats - 4);
      var checkText = showCheckpoint && atCheckpoint ? pc.text : '';
      if (ui.check.textContent !== checkText) { ui.check.textContent = checkText; }
      var pose;
      if (ph.kind === 'lead') {
        ui.count.innerHTML = '';
        ui.count.appendChild(document.createTextNode(String(5 + beat)));
        ui.phase.textContent = ph.section ? 'Get ready for section ' + ph.section + '…' : 'Get ready…';
        pose = figPose(fig, 0, ph.side === 'left');
      } else if (ph.kind === 'turn') {
        ui.count.textContent = '';
        ui.phase.textContent = 'Turn round for the other side';
        pose = figPose(fig, 0, true);
      } else if (ph.kind === 'hold' || ph.kind === 'rest') {
        ui.count.innerHTML = '';
        ui.count.appendChild(document.createTextNode(String(ph.beats - beat)));
        add(ui.count, h('small', null, ph.beats - beat === 1 ? ' second' : ' seconds'));
        ui.phase.textContent = ph.kind === 'rest' ? 'Rest' : 'Hold' + (ph.times > 1 ? ' (' + ph.time + ' of ' + ph.times + ')' : '');
        pose = figPose(fig, 0, ph.side === 'left');
      } else if (ph.section) {
        ui.count.innerHTML = '';
        ui.count.appendChild(document.createTextNode(String(beat + 1)));
        add(ui.count, h('small', null, ' of ' + ph.beats));
        ui.phase.textContent = words[ph.step] || '';
        pose = fig && figPose(fig, beatF % fig.counts, false);
      } else {
        var inPhrase = beat % counts, set = Math.floor(beat / counts) + 1;
        ui.count.innerHTML = '';
        ui.count.appendChild(document.createTextNode(String(inPhrase + 1)));
        add(ui.count, h('small', null, ' of ' + counts));
        ui.phase.textContent = reps > 1 ? 'Time ' + set + ' of ' + reps : '';
        pose = fig && figPose(fig, beatF % fig.counts, ph.side === 'left');
      }
      drawFigure(ui.canvas, 860, pose);
      sessionBar(part.type === 'exercise' ? 'Exercise ' + exNumber + ' of ' + exTotal : title);
    }
    rafId = requestAnimationFrame(frame);
  }

  // --- self-check: questions he answers to himself, nothing recorded ---
  // --- a guided sequence (the warm-up, Dec 23): one step at a time, each with its own countdown, hands-free ---
  function runSequence(part, skill) {
    var seq = skill.sequence, ui = {}, idx = -1, stepStart = 0, started = Date.now(), lastLeft = -1, ended = false;
    var bgBpm = 100, bgMs = 60000 / bgBpm, bgLast = -1, t0 = activeMs();
    S.musicTurn = (S.musicTurn || 0) + 1;
    var pieceName = A.choosePiece(bgBpm, S.musicTurn);
    var MUSIC_CHANGE_MS = 120000; // a new piece every 2 minutes (asked for Dec 23)
    // Steps he has turned off (remembered on this device, by step name)
    var off = settings.warmupOff || {};
    function isOff(n) { return !!off[seq[n].name]; }
    function nextOn(n, dir) { while (n >= 0 && n < seq.length && isOff(n)) { n += dir; } return n; }
    function done() {
      if (ended) { return; }
      ended = true; stopLoop();
      S.exercisesDone++;
      logEvent('exercise_done', { skillId: skill.id, durationMs: Date.now() - started });
      if (skill.selfChecks && skill.selfChecks.length) { S.pendingChecks = skill; }
      nextPart();
    }
    function paint() {
      for (var i = 0; i < ui.rows.length; i++) {
        var r = ui.rows[i], cls = 'seqrow focusable' + (isOff(i) ? ' off' : i < idx ? ' done' : i === idx ? ' now' : '');
        if (/\bfocused\b/.test(r.className)) { cls += ' focused'; }
        r.className = cls;
        r.lastChild.textContent = isOff(i) ? 'off' : seq[i].seconds + ' s';
      }
      var nx = nextOn(idx + 1, 1);
      ui.next.textContent = nx < seq.length ? 'Next: ' + seq[nx].name : 'Next: the barre, starting with pliés';
      ui.back.disabled = nextOn(idx - 1, -1) < 0;
      if (ui.back.disabled && focused === ui.back) { focusFirst(); }
    }
    function go(n, dir) {
      n = nextOn(n, dir || 1);
      if (n < 0) { n = idx; }
      if (n >= seq.length) { done(); return; }
      resume();
      idx = n; stepStart = activeMs(); lastLeft = -1;
      var st = seq[n];
      ui.group.textContent = st.group || '';
      ui.name.textContent = st.name;
      ui.text.textContent = st.text;
      if (ui.text.parentNode) { fitScreen($('main').firstElementChild); } // a longer step can only make it smaller
      paint();
      A.chime();
    }
    function toggle(n) {
      if (off[seq[n].name]) { delete off[seq[n].name]; } else { off[seq[n].name] = true; }
      settings.warmupOff = off; saveSettings();
      if (n === idx && isOff(n)) { go(n + 1); return; }
      paint();
    }
    function togglePause() {
      if (S.pauseStart) { resume(); } else { pause(); }
      ui.pauseBtn.firstChild.nodeValue = S.pauseStart ? 'Carry on' : 'Pause';
    }
    show('session', function (root) {
      var wrap = add(root, h('div', 'seq'));
      var main = add(wrap, h('div', 'seqmain'));
      add(main, h('div', 'seqtitle', skill.name + '  ·  step by step'));
      ui.group = add(main, h('div', 'seqgroup', ''));
      ui.name = add(main, h('div', 'what', ''));
      ui.text = add(main, h('p', 'seqtext', ''));
      ui.count = add(main, h('div', 'seqcount', ''));
      ui.next = add(main, h('div', 'seqnext', ''));
      var ctl = add(main, h('div', 'seqctl'));
      ui.back = add(ctl, btn('‹ Back a step', function () { go(idx - 1, -1); }));
      ui.pauseBtn = add(ctl, btn('Pause', togglePause));
      add(ctl, btn('Skip this step ›', function () { go(idx + 1); }, 'primary'));
      add(ctl, btn('Skip the warm-up', function () { resume(); done(); }));
      ui.music = add(main, h('div', 'music', pieceName ? 'Music: ' + pieceName : ''));
      var list = add(wrap, h('div', 'seqlist'));
      add(list, h('div', 'seqhint', TOUCH ? 'Tap a step to turn it off or on' : 'Choose a step and press OK to turn it off or on'));
      ui.rows = [];
      var lastGroup = '';
      for (var i = 0; i < seq.length; i++) {
        if (seq[i].group && seq[i].group !== lastGroup) { lastGroup = seq[i].group; add(list, h('div', 'seqhead', lastGroup)); }
        var row = add(list, h('div', 'seqrow focusable'));
        row.appendChild(h('span', null, seq[i].name));
        row.appendChild(h('span', 'seqsecs', ''));
        row.addEventListener('click', (function (n) { return function () { toggle(n); }; })(i));
        ui.rows.push(row);
      }
      var foot = add(root, h('div', 'foot'));
      add(foot, h('span', null, 'If anything hurts, stop.'));
      add(foot, h('span', null, TOUCH ? '‹ Back: menu' : 'Back: menu'));
      ui.paused = add(root, h('div', 'paused', ''));
      // fitted to the longest step's words and the longest music name, so the screen never changes size mid-way
      var longest = '';
      for (var w = 0; w < seq.length; w++) { if (seq[w].text.length > longest.length) { longest = seq[w].text; } }
      ui.text.textContent = longest;
      if (ui.music) { ui.music.textContent = 'Music: Dance of the Sugar Plum Fairy, The Nutcracker (Tchaikovsky)'; }
    }, function () { pauseMenu(done); }, function (k) {
      if (k === 'playpause') { togglePause(); return true; }
      return false;
    });
    sessionBar(skill.name);
    idx = 0;
    if (nextOn(0, 1) >= seq.length) { done(); return; }
    go(0);
    if (ui.music) { ui.music.textContent = pieceName ? 'Music: ' + pieceName : ''; } // the real name, after fitting
    function frame() {
      rafId = requestAnimationFrame(frame);
      if (S.ended || ended) { stopLoop(); return; }
      var paused = !!S.pauseStart;
      ui.paused.textContent = paused && !overlayBack ? 'Paused' : '';
      ui.pauseBtn.firstChild.nodeValue = paused ? 'Carry on' : 'Pause';
      if (paused) { return; }
      if (activeMs() - t0 >= MUSIC_CHANGE_MS) {
        t0 = activeMs(); bgLast = -1;
        S.musicTurn++;
        pieceName = A.choosePiece(bgBpm, S.musicTurn);
        ui.music.textContent = pieceName ? 'Music: ' + pieceName : '';
      }
      var ob = Math.floor((activeMs() - t0) / bgMs);
      if (ob !== bgLast) { bgLast = ob; A.music(ob, bgBpm); }
      var gone = (activeMs() - stepStart) / 1000, left = Math.max(0, Math.ceil(seq[idx].seconds - gone));
      if (left !== lastLeft) {
        lastLeft = left;
        ui.count.textContent = clock(left * 1000);
        if (left > 0 && left <= 3) { A.tick(); }
        sessionBar(skill.name + ': step ' + (idx + 1) + ' of ' + seq.length);
      }
      if (gone >= seq[idx].seconds) { go(idx + 1); }
    }
    rafId = requestAnimationFrame(frame);
  }

  // --- free dance ---
  function runFreeDance(part) {
    var fd = C.freeDance, fig = C.figures[fd.figure], bpm = fd.bpm;
    var ms = (part.seconds || fd.seconds) * 1000;
    var revIdx = findPart('reverence');
    var keep = revIdx >= 0 ? L.partSeconds(S.parts[revIdx], C, settings.speed) * 1000 : 0;
    ms = Math.max(30000, Math.min(ms, remainingMs() - keep));
    var ui = {};
    show('free', function (root) {
      var wrap = add(root, h('div', 'sess'));
      ui.canvas = add(wrap, h('canvas')); ui.canvas.width = 860; ui.canvas.height = 860;
      var info = add(wrap, h('div', 'info'));
      add(info, h('div', 'what', 'Free dance'));
      add(info, h('p', 'safety', 'Your turn to dance however the music makes you feel. Use your space, and enjoy it.'));
      ui.count = add(info, h('div', 'countbig', ''));
      ui.music = add(info, h('div', 'music', ''));
      var foot = add(root, h('div', 'foot'));
      add(foot, h('span', null, 'If anything hurts, stop.'));
      add(foot, h('span', null, TOUCH ? 'Tap ‹ Back to pause' : 'OK: pause  ·  Back: menu'));
      ui.paused = add(root, h('div', 'paused', ''));
    }, function () { pauseMenu(finishFree); }, function (k) {
      if (k === 'ok' || k === 'playpause') { if (S.pauseStart) { resume(); } else { pause(); } return true; }
      return false;
    });
    var start = activeMs(), lastBeat = -1, total = 0;
    S.musicTurn = (S.musicTurn || 0) + 1;
    var pieceName = A.choosePiece(bpm, S.musicTurn);
    if (ui.music) { ui.music.textContent = pieceName ? 'Music: ' + pieceName : ''; }
    fitScreen($('main').firstElementChild); // the music line is filled in after the screen was built
    function finishFree() { stopLoop(); nextPart(); }
    function frame() {
      rafId = requestAnimationFrame(frame);
      ui.paused.textContent = S.pauseStart && !overlayBack ? 'Paused – press OK to carry on' : '';
      if (S.pauseStart) { return; }
      var t = activeMs() - start;
      if (t >= ms) { finishFree(); return; }
      var beatF = t / (60000 / bpm), beat = Math.floor(beatF);
      if (beat !== lastBeat) { lastBeat = beat; A.count(total, bpm, undefined, total); total++; }
      ui.count.textContent = clock(ms - t);
      F.draw(ui.canvas.getContext('2d'), 860, 860, F.poseAt(fig, beatF % fig.counts, false));
      sessionBar('Free dance');
    }
    rafId = requestAnimationFrame(frame);
  }

  function finish(result) {
    if (!S || S.ended) { return; }
    S.ended = true;
    stopLoop();
    var mins = Math.max(1, Math.round(activeMs() / 60000));
    logEvent('session_end', { result: result, durationMs: activeMs() });
    A.chime();
    setStatus('');
    show('finish', function (root) {
      if (result === 'hurt') {
        add(root, h('div', 'hello', 'Well done for stopping.'));
        add(root, h('p', 'safety', 'Please tell a grown-up what hurts. Rest now; no more dancing today.'));
      } else if (result === 'stopped') {
        add(root, h('div', 'hello', 'That’s fine. We’ll stop there for today.'));
        add(root, h('p', 'sub', 'That was ' + mins + ' minute' + (mins === 1 ? '' : 's') + ' of practice.'));
      } else {
        add(root, h('div', 'hello', 'Lovely work. That’s today’s practice finished.'));
        add(root, h('p', 'sub', 'That was ' + mins + ' minute' + (mins === 1 ? '' : 's') + ' of practice. Have a drink of water and a rest.'));
      }
      add(root, btn('Back to the start', goHome, 'primary'));
    }, goHome);
    S = null;
  }

  // ================= progress (kept on this TV) =================
  // { skills: { id: { ticks: { criterionText: ts } } }, levels: { id: { ticks } }, currentLevel, focus }
  function getProgress() {
    var p = read('progress', null) || {};
    if (!p.skills) { p.skills = {}; }
    if (!p.levels) { p.levels = {}; }
    if (!p.currentLevel || !L.byId(C.levels, p.currentLevel)) { p.currentLevel = 'level2'; }
    if (p.focus === undefined) { p.focus = ''; }
    return p;
  }
  function saveProgress(p) { write('progress', p); }
  function toggleTick(kind, id, text) {
    var p = getProgress();
    if (!p[kind][id]) { p[kind][id] = { ticks: {} }; }
    var t = p[kind][id].ticks;
    if (t[text]) { delete t[text]; } else { t[text] = Date.now(); }
    saveProgress(p);
    logEvent(t[text] ? 'readiness_ticked' : 'readiness_unticked', kind === 'skills' ? { skillId: id } : { result: id });
  }
  function practiceStats() {
    var ev = read('events', []), out = { sessions: 0, minutes: 0, skills: {} };
    for (var i = 0; i < ev.length; i++) {
      var e = ev[i];
      if (e.type === 'session_end') { out.sessions++; out.minutes += (e.durationMs || 0) / 60000; }
      if (e.type === 'exercise_done' && e.skillId) {
        var s = out.skills[e.skillId] || (out.skills[e.skillId] = { count: 0, last: 0 });
        s.count++; if (e.ts > s.last) { s.last = e.ts; }
      }
    }
    return out;
  }
  function shortDate(ts) { var d = new Date(ts); return d.getDate() + '/' + (d.getMonth() + 1); }
  function levelName(id) { var l = L.byId(C.levels, id); return l ? l.name : id; }

  // ================= his skill map =================
  function levelOrder(cur) {
    var out = [cur];
    for (var i = 0; i < C.levels.length; i++) { if (C.levels[i].id !== cur) { out.push(C.levels[i].id); } }
    return out;
  }
  function goSkills() {
    var p = getProgress(), focus = L.focusSkill(C, p, opts()), stats = practiceStats();
    show('skills', function (root) {
      add(root, h('h1', null, 'My skills'));
      var anyVisible = false;
      for (var i = 0; i < C.skills.length; i++) { if (L.isMapSkill(C.skills[i]) && L.visible(C.skills[i], opts())) { anyVisible = true; } }
      if (!anyVisible) {
        add(root, h('p', 'sub', 'The skills are still being written and checked. They’ll appear here when they’re ready.'));
        add(root, btn('Back', goHome, 'primary'));
        return;
      }
      var summary = 'You’re working on ' + levelName(p.currentLevel) + '.';
      if (stats.sessions) { summary += '  Practice so far: ' + stats.sessions + ' session' + (stats.sessions === 1 ? '' : 's') + '.'; }
      add(root, h('p', 'sub', summary));
      if (focus) {
        add(root, h('h2', 'maph', 'Something to work on'));
        add(add(root, h('div', 'skillgrid')), btn(focus.name, function () { goSkill(focus, goSkills); }, 'primary focusskill',
          settings.preview && focus.slot ? focus.slot : 'Have a look at the cues'));
      }
      var order = levelOrder(p.currentLevel);
      for (var lv = 0; lv < order.length; lv++) {
        var group = [], skills = L.levelSkills(C, order[lv]);
        for (var j = 0; j < skills.length; j++) { if (L.visible(skills[j], opts())) { group.push(skills[j]); } }
        if (!group.length) { continue; }
        add(root, h('h2', 'maph', levelName(order[lv]) + (order[lv] === p.currentLevel ? '  ·  this year' : '')));
        var row = add(root, h('div', 'skillgrid'));
        for (var k = 0; k < group.length; k++) {
          (function (s) {
            var secure = L.isSecure(s, p);
            var sub = (secure ? 'Secure ✓' : 'Learning') + (s.lockedUntilSetup && !setupDone() ? '  ·  locked' : '');
            add(row, btn(s.name, function () { goSkill(s, goSkills); }, secure ? 'secure' : null, sub));
          })(group[k]);
        }
      }
      add(root, btn('Back', goHome));
    });
  }

  // Skill page (Dec 22: fits on one screen, no scrolling). The figure and what he needs while dancing (take care,
  // how to do it, cues, things to watch for) are here, sized to fit; body checks, "when it's secure" and the sources
  // are one press away under More details.
  function fitText(box, max, min) {
    var size = max;
    box.style.fontSize = size + 'px';
    while (box.scrollHeight > box.clientHeight + 1 && size > min) { size -= 1; box.style.fontSize = size + 'px'; }
    return box.scrollHeight <= box.clientHeight + 1;
  }
  function list(parent, title, items, cls) {
    if (!items || !items.length) { return; }
    add(parent, h('h2', null, title));
    var ul = add(parent, h(cls === 'steps' ? 'ol' : 'ul', cls || null));
    for (var i = 0; i < items.length; i++) { add(ul, h('li', null, items[i])); }
  }
  function watchItems(skill) {
    var out = [];
    for (var j = 0; j < skill.commonMistakes.length; j++) {
      out.push(skill.commonMistakes[j].mistake + ' → ' + skill.commonMistakes[j].fix);
    }
    return out;
  }
  function goSkill(skill, backTo) {
    var ui = {};
    backTo = backTo || goSkills;
    var watchHere = true;
    show('skill', function (root) {
      var head = add(root, h('div', 'skillhead'));
      add(head, h('h1', null, skill.name + (settings.preview && skill.slot ? '  ·  ' + skill.slot : '')));
      add(head, statusBadge(skill));
      if (L.isSecure(skill, getProgress())) { add(head, badge('live', 'Secure ✓')); }
      if (skill.lockedUntilSetup && !setupDone()) { add(head, badge('lock', 'Needs the safety check')); }
      var body = add(root, h('div', 'skillbody'));
      var c1 = add(body, h('div', 'skillfig'));
      ui.canvas = add(c1, h('canvas'));
      ui.canvas.width = 520; ui.canvas.height = 520;
      ui.canvas.style.width = '520px'; ui.canvas.style.height = '520px';
      add(c1, h('p', 'note', skill.demoRef ? 'Demo clip available' : C.figures[skill.figure] ?
        'A moving guide only: it faces you like a mirror. Follow the words for the details.' :
        'No guide figure yet. Follow the words.'));
      var box = add(body, h('div', 'skilltext'));
      function fill(withWatch) {
        box.innerHTML = '';
        if (skill.teacherNote) { add(box, h('p', 'tnote', skill.teacherNote)); }
        list(box, 'Take care', skill.safety);
        list(box, 'How to do it', skill.steps, 'steps');
        list(box, 'Cues', skill.cues);
        if (withWatch) { list(box, 'Things to watch for', watchItems(skill)); }
      }
      fill(true);
      var foot = add(root, h('div', 'skillfoot'));
      add(foot, btn('More details', function () { goSkillMore(skill, backTo, watchHere); }, 'primary'));
      add(foot, btn('Back', backTo));
      // sized after it is on screen: shrink the words until they fit; if even the smallest size is too big, the
      // "things to watch for" move to More details
      if (!fitText(box, 34, 27)) { watchHere = false; fill(false); fitText(box, 34, 20); }
    }, backTo);
    var fig = C.figures[skill.figure], bpm = L.practiceBpm((skill.tempo && skill.tempo.bpm) || 72, settings.speed), t0 = Date.now();
    function frame() {
      rafId = requestAnimationFrame(frame);
      var beatF = (Date.now() - t0) / (60000 / bpm);
      drawFigure(ui.canvas, 520, fig && F.poseAt(fig, beatF % fig.counts, false));
    }
    rafId = requestAnimationFrame(frame);
  }
  function goSkillMore(skill, backTo, watchShown) {
    var p = getProgress();
    function back() { goSkill(skill, backTo); }
    show('skillmore', function (root) {
      add(root, h('h1', null, skill.name + ': more details'));
      var cols = add(root, h('div', 'skillmore'));
      var boxes = [];
      if (!watchShown) { var cw = add(cols, h('div')); list(cw, 'Things to watch for', watchItems(skill)); boxes.push(cw); }
      var c1 = add(cols, h('div'));
      list(c1, 'Check your body', skill.bodyCheckpoints);
      var ticks = (p.skills[skill.id] && p.skills[skill.id].ticks) || {};
      if (skill.readinessCriteria.length) {
        add(c1, h('h2', null, 'When it’s secure'));
        var ul = add(c1, h('ul'));
        for (var n = 0; n < skill.readinessCriteria.length; n++) {
          var c = skill.readinessCriteria[n];
          add(ul, h('li', ticks[c] ? 'ok' : null, (ticks[c] ? '✓ ' : '') + c));
        }
      }
      boxes.push(c1);
      var c2 = add(cols, h('div'));
      add(c2, h('h2', null, 'Sources'));
      var ul4 = add(c2, h('ul'));
      if (!skill.sources.length) { add(ul4, h('li', 'warn', 'None yet')); }
      for (var m = 0; m < skill.sources.length; m++) { add(ul4, h('li', null, skill.sources[m].name)); }
      boxes.push(c2);
      var foot = add(root, h('div', 'skillfoot'));
      add(foot, btn('Back', back, 'primary'));
      for (var b = 0; b < boxes.length; b++) { fitText(boxes[b], 30, 18); }
    }, back);
  }

  // ================= grown-ups =================
  function askPin(then) {
    var entered = '', creating = !settings.pin, first = '';
    var ui = {};
    function refresh() {
      var dots = '';
      for (var i = 0; i < 4; i++) { dots += i < entered.length ? '●' : '○'; }
      ui.dots.textContent = dots;
    }
    function digit(d) {
      if (entered.length >= 4) { return; }
      entered += d; refresh();
      if (entered.length < 4) { return; }
      setTimeout(function () {
        if (!creating) {
          if (entered === settings.pin) { then(); return; }
          ui.msg.textContent = 'That code isn’t right. Try again.'; entered = ''; refresh(); return;
        }
        if (!first) { first = entered; entered = ''; ui.msg.textContent = 'Type the same code again to confirm.'; refresh(); return; }
        if (entered === first) { settings.pin = entered; saveSettings(); then(); return; }
        first = ''; entered = ''; ui.msg.textContent = 'The codes didn’t match. Choose a 4-number code.'; refresh();
      }, 200);
    }
    show('pin', function (root) {
      add(root, h('h1', null, 'Parents'));
      ui.msg = add(root, h('p', 'sub', creating ? 'Choose a 4-number code for the parents’ area.' : 'Type the parents’ code.'));
      ui.dots = add(root, h('div', 'dots', ''));
      var pad = add(root, h('div', 'pad'));
      var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', 'Cancel'];
      for (var i = 0; i < keys.length; i++) {
        (function (kk) {
          add(pad, btn(kk, function () {
            if (kk === 'Clear') { entered = ''; refresh(); }
            else if (kk === 'Cancel') { goHome(); }
            else { digit(kk); }
          }, i === 0 ? 'primary' : null));
        })(keys[i]);
      }
      refresh();
    }, goHome, function (k, e) {
      if (k === 'digit') { digit(String(e.keyCode - 48)); return true; }
      return false;
    });
  }

  function goGrownups() {
    setStatus('Parents');
    show('grownups', function (root) {
      add(root, h('h1', null, 'Parents'));
      add(root, h('p', 'sub', 'Only you see this part. Everything here is kept on this ' + (TOUCH ? 'device.' : 'TV.')));
      var grid = add(root, h('div', 'grid'));
      add(grid,
        btn('Progress and levels', goParentProgress, 'tile wide primary', 'His level, readiness, the thing to work on, practice per skill'),
        btn('Settings and safety', goSettings, 'tile wide', 'Practice length and speed, sound, safety setup check, Preview, today'),
        btn('Practice log', goLog, 'tile wide', 'Every session: when, which routine, how long, how it ended'),
        btn('Report a problem', goReport, 'tile wide', 'The details to send with a problem: version, sound, errors'));
      // the TV tests page is made for the TV remote only, so it isn't offered on a touch screen
      if (!TOUCH) { add(grid, btn('TV tests', function () { window.location.href = 'tests.html'; }, 'tile wide', 'The Stage 0 checks for this TV')); }
      add(root, h('p', 'note', 'Ballet Practice ' + VERSION + ' · content ' + C.version));
    });
  }

  function goSettings() {
    setStatus('Parents · Settings and safety');
    show('settings', function (root) {
      add(root, h('h1', null, 'Settings and safety'));
      var rows = add(root, h('div', 'rows'));
      function row(label, button) { var r = add(rows, h('div', 'rowline')); add(r, h('span', 'label', label), button); }
      var lengths = [20, 30, 45, 60];
      row('Practice length', btn(settings.minutes + ' minutes (OK to change)', function () {
        var i = lengths.indexOf(settings.minutes);
        settings.minutes = lengths[(i + 1) % lengths.length]; saveSettings(); refocus(goSettings, 'len');
      }, 'primary len'));
      row('Time to get ready', btn(settings.ready + ' seconds before each exercise', function () {
        settings.ready = READY_TIMES[(READY_TIMES.indexOf(settings.ready) + 1) % READY_TIMES.length]; saveSettings(); refocus(goSettings, 'rdy');
      }, 'rdy'));
      row('Practice speed', btn(SPEED_NAMES[settings.speed], function () {
        settings.speed = SPEEDS[(SPEEDS.indexOf(settings.speed) + 1) % SPEEDS.length]; saveSettings(); refocus(goSettings, 'spd');
      }, 'spd'));
      var sounds = { music: 'Music and counts', beat: 'Beat only', off: 'No sound' }, order = ['music', 'beat', 'off'];
      row('Sound', btn(sounds[settings.sound], function () {
        settings.sound = order[(order.indexOf(settings.sound) + 1) % order.length]; saveSettings(); refocus(goSettings, 'snd');
      }, 'snd'));
      row('Spoken counts', btn(!A.canSpeak() ? 'Not available on this screen' : settings.voice ? 'On (OK to turn off)' : 'Off (OK to turn on)', function () {
        settings.voice = !settings.voice; saveSettings(); refocus(goSettings, 'voice');
      }, 'voice'));
      row('Test sound', btn('Play a chime and say “one, two, three”', function (ev) {
        var st = A.test(); var el = $('main').querySelector('.sndtest');
        if (el) { el.textContent = 'Playing… (sound ' + st + ')'; }
        setTimeout(function () {
          var e2 = $('main').querySelector('.sndtest');
          if (e2) { e2.textContent = 'Sound ' + st + '; voice ' + A.speechStatus() + '. Nothing? Check the volume and Silent Mode, then tap again.'; }
          var vl = $('main').querySelector('.voicelist');
          if (vl) { vl.textContent = 'Voices on this screen: ' + A.voiceList(); }
        }, 6000);
      }, 'sndtest'));
      add(rows, h('p', 'note voicelist', ''));
      row('Safety setup check', btn(setupDone() ? 'Done ✓ (OK to redo)' : 'Not done yet: start it', goSetupCheck, 'chk'));
      row('Preview draft content', btn(settings.preview ? 'On: drafts showing (OK to turn off)' : 'Off (OK to turn on)', function () {
        settings.preview = !settings.preview; saveSettings(); refocus(goSettings, 'prev');
      }, 'prev'));
      var extraOk = read('extraAllowed', '') === today();
      var anyDone = doneToday() || stretchDoneToday();
      var another = btn(anyDone ? 'Allow another session today' : (extraOk ? 'Allowed ✓' : 'Not needed: today is still free'), function () {
        write('extraAllowed', today()); write('extraStretchAllowed', today()); refocus(goSettings, 'again');
      }, 'again');
      another.disabled = !anyDone;
      row('Today', another);
      row('One session a day', btn(settings.oneADay !== false ? 'On (OK to turn off for testing)' : 'Off: unlimited for now (OK to turn on)', function () {
        settings.oneADay = settings.oneADay === false; settings.oneADayChosen = true; saveSettings(); refocus(goSettings, 'oneday');
      }, 'oneday'));
      row('Parents’ code', btn('Change the code', function () { settings.pin = ''; saveSettings(); askPin(goSettings); }, 'pinb'));
      add(root, btn('Back', goGrownups));
    }, goGrownups);
  }
  function refocus(screenFn, cls) {
    screenFn();
    var el = $('main').querySelector('.' + cls);
    if (el) { setFocus(el); }
  }

  // ----- parent view: progress and levels -----
  function goParentProgress() {
    var p = getProgress(), focus = L.focusSkill(C, p, opts());
    setStatus('Parents · Progress and levels');
    show('pprogress', function (root) {
      add(root, h('h1', null, 'Progress and levels'));
      var rows = add(root, h('div', 'rows'));
      function row(label, button) { var r = add(rows, h('div', 'rowline')); add(r, h('span', 'label', label), button); }
      row('His level', btn(levelName(p.currentLevel) + ' (OK to change)', function () {
        var q = getProgress(), i = 0;
        for (var k = 0; k < C.levels.length; k++) { if (C.levels[k].id === q.currentLevel) { i = k; } }
        q.currentLevel = C.levels[(i + 1) % C.levels.length].id;
        saveProgress(q);
        logEvent('level_changed', { result: q.currentLevel });
        refocus(goParentProgress, 'lvl');
      }, 'primary lvl'));
      row('Something to work on', btn(focus ? focus.name + (p.focus === focus.id ? '' : ' (chosen automatically)') : 'Nothing to show yet', goChooseFocus, 'foc'));
      for (var i = 0; i < C.levels.length; i++) {
        (function (lv) {
          var st = L.levelStatus(C, lv.id, p);
          var text = st.secure + ' of ' + st.total + ' skills secure · level checks ' + st.criteriaTicked + ' of ' + st.criteriaTotal +
            (st.live < st.total ? ' · ' + (st.total - st.live) + ' not live yet' : '') + (st.ready ? ' · READY' : '');
          row(lv.name, btn(text, function () { goParentLevel(lv.id); }, 'lv-' + lv.id));
        })(C.levels[i]);
      }
      var clips = btn('Kept on the iPad (film and look back page); mirror it to this TV with AirPlay', function () {}, 'clips');
      clips.disabled = true;
      row('Filmed clips', clips);
      add(root, h('p', 'note', 'Tick a readiness criterion only when you have seen him do it yourself. Nothing the camera measures ' +
        'changes his level or ticks anything.'));
      add(root, btn('Back', goGrownups));
    }, goGrownups);
  }

  function goChooseFocus() {
    var p = getProgress();
    show('pfocus', function (root) {
      add(root, h('h1', null, 'Something to work on'));
      add(root, h('p', 'sub', 'He sees one thing to work on at a time. Choose one, or let the app pick the first skill in his level ' +
        'that isn’t secure yet.'));
      var grid = add(root, h('div', 'skillgrid'));
      add(grid, btn('Choose automatically', function () { var q = getProgress(); q.focus = ''; saveProgress(q); goParentProgress(); },
        p.focus ? null : 'primary'));
      for (var i = 0; i < C.skills.length; i++) {
        (function (s) {
          if (!L.isMapSkill(s) || !L.visible(s, opts())) { return; }
          add(grid, btn(s.name, function () {
            var q = getProgress(); q.focus = s.id; saveProgress(q); logEvent('focus_set', { skillId: s.id }); goParentProgress();
          }, p.focus === s.id ? 'primary' : null, levelName(s.level) + (L.isSecure(s, p) ? ' · secure' : '')));
        })(C.skills[i]);
      }
      if (!settings.preview) { add(root, h('p', 'note', 'Only live skills are listed. Draft skills appear here when Preview is on.')); }
      add(root, btn('Back', goParentProgress));
    }, goParentProgress);
  }

  function goParentLevel(levelId) {
    var p = getProgress(), st = L.levelStatus(C, levelId, p), stats = practiceStats();
    var level = L.byId(C.levels, levelId);
    show('plevel', function (root) {
      add(root, h('h1', null, level.name + ': readiness'));
      if (level.description) { add(root, h('p', 'sub', level.description)); }
      if (st.ready) {
        var idx = 0;
        for (var k = 0; k < C.levels.length; k++) { if (C.levels[k].id === levelId) { idx = k; } }
        var next = C.levels[idx + 1];
        add(root, h('p', 'safety ok', 'Every skill is secure and every level check is ticked.'));
        if (next && p.currentLevel === levelId) {
          add(root, btn('Move him on to ' + next.name, function () {
            var q = getProgress(); q.currentLevel = next.id; saveProgress(q);
            logEvent('level_changed', { result: next.id }); toast('He is now working on ' + next.name + '.'); goParentProgress();
          }, 'primary'));
        }
      }
      add(root, h('h2', 'maph', 'Skills'));
      var rows = add(root, h('div', 'rows'));
      var skills = L.levelSkills(C, levelId);
      for (var i = 0; i < skills.length; i++) {
        (function (s) {
          var r = L.skillReadiness(s, p), ps = stats.skills[s.id];
          var text = (r.secure ? 'Secure ✓' : r.ticked + ' of ' + r.total + ' ticked') + ' · ' +
            (ps ? 'in ' + ps.count + ' session' + (ps.count === 1 ? '' : 's') + ', last ' + shortDate(ps.last) : 'not in a session yet');
          var line = add(rows, h('div', 'rowline'));
          add(line, h('span', 'label', s.name), btn(text, function () { goParentSkill(s, levelId); }, 'sk-' + s.id));
          if (L.statusOf(s) !== 'live') { add(line, statusBadge(s)); }
        })(skills[i]);
      }
      add(root, h('h2', 'maph', 'Level checks'));
      var crit = level.readinessCriteria || [], ticks = (p.levels[levelId] && p.levels[levelId].ticks) || {};
      var stack = add(root, h('div', 'stack narrow'));
      if (!crit.length) { add(root, h('p', 'note', 'No level checks written yet.')); }
      for (var c = 0; c < crit.length; c++) {
        (function (text, n) {
          add(stack, btn((ticks[text] ? '✓  ' : '○  ') + text, function () {
            toggleTick('levels', levelId, text); refocus(function () { goParentLevel(levelId); }, 'lc-' + n);
          }, 'lc-' + n));
        })(crit[c], c);
      }
      add(root, btn('Back', goParentProgress));
    }, goParentProgress);
  }

  function goParentSkill(skill, levelId) {
    var p = getProgress(), stats = practiceStats(), ps = stats.skills[skill.id];
    var canTick = L.isLive(skill) || settings.preview;
    show('pskill', function (root) {
      var head = add(root, h('div'));
      add(head, statusBadge(skill));
      add(root, h('h1', null, skill.name + (skill.slot ? '  ·  ' + skill.slot : '')));
      add(root, h('p', 'sub', ps ? 'In ' + ps.count + ' practice session' + (ps.count === 1 ? '' : 's') + ', last on ' + shortDate(ps.last) + '.' :
        'Not in a practice session yet.'));
      if (skill.safety && skill.safety.length) {
        add(root, h('h2', 'maph', 'Safety notes (shown to him before this exercise)'));
        var ulP = add(root, h('ul'));
        for (var sn = 0; sn < skill.safety.length; sn++) { add(ulP, h('li', null, skill.safety[sn])); }
      }
      if (skill.teacherNote) { add(root, h('p', 'note', skill.teacherNote)); }
      add(root, h('h2', 'maph', 'Readiness criteria (tick what you have seen him do)'));
      var stack = add(root, h('div', 'stack narrow'));
      var ticks = (p.skills[skill.id] && p.skills[skill.id].ticks) || {};
      for (var c = 0; c < skill.readinessCriteria.length; c++) {
        (function (text, n) {
          var b = btn((ticks[text] ? '✓  ' : '○  ') + text, function () {
            toggleTick('skills', skill.id, text); refocus(function () { goParentSkill(skill, levelId); }, 'sc-' + n);
          }, 'sc-' + n + (n === 0 ? ' primary' : ''));
          b.disabled = !canTick;
          add(stack, b);
        })(skill.readinessCriteria[c], c);
      }
      if (!canTick) { add(root, h('p', 'note', 'This skill isn’t live yet, so it can’t be ticked (turn on Preview to test).')); }
      add(root, btn(p.focus === skill.id ? 'This is the thing to work on ✓' : 'Make this the thing to work on', function () {
        var q = getProgress(); q.focus = skill.id; saveProgress(q); logEvent('focus_set', { skillId: skill.id });
        refocus(function () { goParentSkill(skill, levelId); }, 'mkfocus');
      }, 'mkfocus'), btn('Back', function () { goParentLevel(levelId); }));
    }, function () { goParentLevel(levelId); });
  }

  function goSetupCheck() {
    var ticks = {};
    show('setup', function (root) {
      add(root, h('h1', null, 'Safety setup check'));
      add(root, h('p', 'sub', 'Please check each one in the room where he dances. Jumps and turns stay locked until all three are ticked.'));
      var stack = add(root, h('div', 'stack'));
      var items = C.safety.setupCheck, confirm;
      function allTicked() { for (var i = 0; i < items.length; i++) { if (!ticks[items[i].id]) { return false; } } return true; }
      for (var i = 0; i < items.length; i++) {
        (function (it) {
          var b = btn('○  ' + it.text, function () {
            ticks[it.id] = !ticks[it.id];
            b.firstChild.nodeValue = (ticks[it.id] ? '✓  ' : '○  ') + it.text;
            confirm.disabled = !allTicked();
          }, i === 0 ? 'primary' : null);
          add(stack, b);
        })(items[i]);
      }
      confirm = btn('All checked: unlock jumps and turns', function () {
        write('setup', { done: true, ts: Date.now() });
        logEvent('setup_check_done');
        toast('Thank you. Jumps and turns are now unlocked.');
        goSettings();
      });
      confirm.disabled = true;
      add(stack, confirm);
      add(root, btn('Cancel', goSettings));
      if (setupDone()) {
        add(root, btn('Lock jumps and turns again', function () { write('setup', { done: false }); goSettings(); }));
      }
    }, goSettings);
  }

  function goLog() {
    show('log', function (root) {
      add(root, h('h1', null, 'Practice log'));
      var list = read('events', []), shown = 0;
      var ol = add(root, h('ol', 'log2'));
      var names = {};
      for (var r = 0; r < C.routines.length; r++) { names[C.routines[r].id] = C.routines[r].name; }
      var startName = '';
      var lines = [];
      for (var j = 0; j < list.length; j++) {
        var e = list[j];
        if (e.type === 'session_start') { startName = names[e.result] || e.result; }
        if (e.type === 'session_end') {
          var d = new Date(e.ts);
          var how = { completed: 'finished', stopped: 'stopped early', hurt: 'stopped: something hurt', time: 'reached the time limit' }[e.result] || e.result;
          lines.push(d.getDate() + '/' + (d.getMonth() + 1) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + '  ' +
            startName + ', ' + Math.round((e.durationMs || 0) / 60000) + ' min, ' + how);
        }
      }
      for (var k = lines.length - 1; k >= 0 && shown < 14; k--, shown++) { add(ol, h('li', null, lines[k])); }
      if (!shown) { add(root, h('p', 'sub', 'No practice yet.')); }
      add(root, btn('Back', goGrownups, 'primary'));
    }, goGrownups);
  }

  // ================= start =================
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && S && !S.ended) { pause(); }
    if (!document.hidden) { checkForNewerVersion(); } // the TV keeps the page open for days: look again when it's back
  });
  // and every 15 minutes while it sits open (it never reloads in the middle of a session)
  setInterval(function () { checkForNewerVersion(); }, 15 * 60 * 1000);
  if (window.tizen && tizen.power) { try { tizen.power.request('SCREEN', 'SCREEN_NORMAL'); } catch (e) { /* ignore */ } }
  if (window.webapis && webapis.appcommon && webapis.appcommon.setScreenSaver) {
    try { webapis.appcommon.setScreenSaver(webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF); } catch (e) { /* ignore */ }
  }
  logEvent('app_open');
  goHome();
  checkForNewerVersion();

  // Browsers (iPad Safari above all) can keep showing a saved copy of the app. On the website, ask the server which
  // version is live (version.txt, written when the site is built) and, if it's different, reload once to get it.
  function checkForNewerVersion() {
    if (!/^https?:$/.test(location.protocol)) { return; }
    var tried = false;
    try { tried = sessionStorage.getItem('bp_reloadedFor') !== null; } catch (e) { /* ignore */ }
    var x = new XMLHttpRequest();
    x.onreadystatechange = function () {
      if (x.readyState !== 4 || x.status !== 200) { return; }
      var live = (x.responseText || '').replace(/\s+/g, '');
      if (!/^\d+\.\d+\.\d+$/.test(live) || live === VERSION) { return; }
      if (S && !S.ended) { return; } // never in the middle of a session (a later check tries again)
      var m = document.getElementById('main');
      if (m && m.getAttribute('data-screen') !== 'home') { return; } // only from the home screen
      try { if (sessionStorage.getItem('bp_reloadedFor') === live) { return; } sessionStorage.setItem('bp_reloadedFor', live); } catch (e) { if (tried) { return; } }
      var q = location.search.replace(/([?&])r=\d+&?/, '$1').replace(/[?&]$/, '');
      location.replace(location.pathname + (q ? q + '&' : '?') + 'r=' + new Date().getTime());
    };
    x.open('GET', 'version.txt?t=' + new Date().getTime(), true);
    try { x.send(); } catch (e) { /* ignore */ }
  }
})();
