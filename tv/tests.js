/* Ballet Practice: Stage 0 TV tests (opened from Grown-ups > TV tests).
 * Written for Chrome 76 (installed 2021 Tizen apps): plain ES5 only.
 * No ?. or ??, no arrow functions, no let/const, no classes, no template strings.
 * Check with: node tools/check-tv-syntax.js
 */
(function () {
  'use strict';

  var APP_VERSION = '0.6.32'; // bump this (and config.xml) to test that updates arrive
  var LOG_KEY = 'bp_log';
  var KEYS_KEY = 'bp_keys_seen';

  function $(id) { return document.getElementById(id); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clock(ms) {
    var s = Math.floor(ms / 1000);
    return Math.floor(s / 60) + ':' + pad2(s % 60);
  }
  function stamp(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
      pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }
  function setText(id, text, cls) {
    var el = $(id);
    el.textContent = text;
    if (cls !== undefined) { el.className = cls; }
  }

  // ---------- Saved data and event log (localStorage, on the TV only) ----------
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function log(text) {
    var list = readJSON(LOG_KEY, []);
    list.unshift(stamp() + '  ' + text);
    if (list.length > 200) { list.length = 200; }
    writeJSON(LOG_KEY, list);
    if (current === 'p-log') { showLog(); }
  }
  function showLog() {
    var list = readJSON(LOG_KEY, []);
    var ol = $('g-list');
    ol.innerHTML = '';
    for (var i = 0; i < list.length && i < 18; i++) {
      var li = document.createElement('li');
      li.textContent = list[i];
      ol.appendChild(li);
    }
    if (!list.length) { ol.innerHTML = '<li>Nothing logged yet.</li>'; }
  }

  // ---------- Tizen and Samsung APIs (present only in the installed app) ----------
  var isTizen = typeof window.tizen !== 'undefined';
  var hasWebapis = typeof window.webapis !== 'undefined';

  var EXTRA_KEYS = ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop', 'MediaRewind', 'MediaFastForward',
    'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue',
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  var registered = [];
  if (isTizen && tizen.tvinputdevice) {
    for (var k = 0; k < EXTRA_KEYS.length; k++) {
      try { tizen.tvinputdevice.registerKey(EXTRA_KEYS[k]); registered.push(EXTRA_KEYS[k]); } catch (e) { /* key not on this remote */ }
    }
  }

  var awakeNote = [];
  function keepAwake() {
    awakeNote = [];
    if (isTizen && tizen.power) {
      try { tizen.power.request('SCREEN', 'SCREEN_NORMAL'); awakeNote.push('Tizen screen-on request: accepted'); }
      catch (e) { awakeNote.push('Tizen screen-on request: refused (' + e.name + ')'); }
    } else { awakeNote.push('Tizen power API: not available (browser?)'); }
    if (hasWebapis && webapis.appcommon && webapis.appcommon.setScreenSaver) {
      try {
        webapis.appcommon.setScreenSaver(webapis.appcommon.AppCommonScreenSaverState.SCREEN_SAVER_OFF,
          function () { awakeNote.push('Samsung screen saver off: accepted'); showAwake(); },
          function (err) { awakeNote.push('Samsung screen saver off: refused (' + err.name + ')'); showAwake(); });
      } catch (e) { awakeNote.push('Samsung screen saver call failed (' + e.name + ')'); }
    } else { awakeNote.push('Samsung screen-saver API: not available'); }
    showAwake();
  }
  function showAwake() { $('l-awake').textContent = awakeNote.join(' · '); }

  // ---------- Screens and focus ----------
  var current = 'home';
  var lastFocusHome = null;
  var focused = null;

  function focusables() {
    var scr = $(current);
    var all = scr.querySelectorAll('.focusable');
    var out = [];
    for (var i = 0; i < all.length; i++) { out.push(all[i]); }
    return out;
  }
  function setFocus(el) {
    if (!el) { return; }
    if (focused) { focused.className = focused.className.replace(/\s*focused/g, ''); }
    focused = el;
    el.className += ' focused';
    try { el.focus({ preventScroll: true }); } catch (e) { /* older engines */ }
  }
  function centre(el) {
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  // Move to the nearest focusable item in the arrow's direction.
  function move(dir) {
    var items = focusables();
    if (!focused || items.indexOf(focused) < 0) { setFocus(items[0]); return; }
    var from = centre(focused);
    var best = null, bestScore = Infinity;
    for (var i = 0; i < items.length; i++) {
      if (items[i] === focused) { continue; }
      var c = centre(items[i]);
      var dx = c.x - from.x, dy = c.y - from.y;
      var main, side;
      if (dir === 'left') { main = -dx; side = dy; }
      else if (dir === 'right') { main = dx; side = dy; }
      else if (dir === 'up') { main = -dy; side = dx; }
      else { main = dy; side = dx; }
      if (main <= 1) { continue; }
      var score = main + 2 * Math.abs(side);
      if (score < bestScore) { bestScore = score; best = items[i]; }
    }
    if (best) { setFocus(best); }
  }
  function open(id) {
    if (current === 'home') { lastFocusHome = focused; }
    leave(current);
    $(current).className = 'screen';
    current = id;
    $(id).className = 'screen active';
    enter(id);
    var items = focusables();
    setFocus(id === 'home' && lastFocusHome ? lastFocusHome : items[0]);
  }
  function back() {
    if (current !== 'home') { open('home'); return; }
    window.location.href = 'index.html'; // back to the practice app
  }

  var toastTimer = null;
  function toast(text) {
    var t = $('toast');
    t.textContent = text;
    t.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.style.display = 'none'; }, 3000);
  }

  // ---------- Remote keys ----------
  var KEY_NAMES = {
    37: 'Left', 38: 'Up', 39: 'Right', 40: 'Down', 13: 'OK', 10009: 'Back',
    10252: 'Play/Pause', 415: 'Play', 19: 'Pause', 413: 'Stop', 412: 'Rewind', 417: 'Fast forward',
    403: 'Red', 404: 'Green', 405: 'Yellow', 406: 'Blue',
    8: 'Backspace (computer Back)', 27: 'Escape (computer Back)'
  };
  var MUST_SEE = ['Up', 'Down', 'Left', 'Right', 'OK', 'Back', 'Play/Pause', 'Play', 'Pause', 'Stop',
    'Red', 'Green', 'Yellow', 'Blue', 'Digit'];
  function noteKey(name) {
    var seen = readJSON(KEYS_KEY, {});
    if (!seen[name]) { seen[name] = 1; writeJSON(KEYS_KEY, seen); }
    if (current === 'p-keys') { showKeys(); }
  }
  function showKeys() {
    var seen = readJSON(KEYS_KEY, {});
    var ul = $('k-list');
    ul.innerHTML = '';
    for (var i = 0; i < MUST_SEE.length; i++) {
      var li = document.createElement('li');
      var ok = !!seen[MUST_SEE[i]];
      li.textContent = (ok ? '✓ ' : '• ') + MUST_SEE[i] + (MUST_SEE[i] === 'Digit' ? ' (any number)' : '');
      li.className = ok ? 'ok' : '';
      ul.appendChild(li);
    }
  }

  document.addEventListener('keydown', function (e) {
    var code = e.keyCode;
    var name = KEY_NAMES[code] || (code >= 48 && code <= 57 ? 'Digit' : '');
    setText('k-last', 'Last button: ' + (name || 'unknown') + ' (key "' + (e.key || '') + '", code ' + code + ')');
    if (name === 'Backspace (computer Back)' || name === 'Escape (computer Back)') { name = 'Back'; }
    if (name) { noteKey(name); }

    if (name === 'Left' || name === 'Right' || name === 'Up' || name === 'Down') {
      move(name.toLowerCase()); e.preventDefault(); return;
    }
    if (name === 'OK') {
      if (focused) { focused.click(); }
      e.preventDefault(); return;
    }
    if (name === 'Back') { back(); e.preventDefault(); return; }
    if (name === 'Play/Pause' || name === 'Play' || name === 'Pause') {
      if (current === 'p-video') { togglePlay(); }
      e.preventDefault();
    }
  });

  // ---------- Per-screen behaviour ----------
  function enter(id) {
    if (id === 'p-about') { showAbout(); }
    if (id === 'p-keys') { showKeys(); }
    if (id === 'p-saved') { showSaved(); }
    if (id === 'p-log') { showLog(); }
    if (id === 'p-read') { startFigure(); }
    if (id === 'p-long') { showAwake(); }
  }
  function leave(id) {
    if (id === 'p-read') { stopFigure(); }
    if (id === 'p-video') { $('v').pause(); }
    if (id === 'p-sound') { stopBeat(); }
  }

  // 1. This TV
  function modernSyntax() {
    try { new Function('var a = null; return a?.b;'); return true; } catch (e) { return false; }
  }
  function showAbout() {
    var ua = navigator.userAgent;
    var m = ua.match(/Chrome\/(\d+)/);
    setText('a-version', APP_VERSION);
    setText('a-mode', isTizen ? 'installed Tizen app' : 'web page (not the installed app)', isTizen ? 'ok' : 'meh');
    setText('a-engine', m ? 'Chrome ' + m[1] : 'not stated');
    var modern = modernSyntax();
    setText('a-syntax', modern ? 'supported (newer than Chrome 80)' : 'not supported (older engine, as expected for Chrome 76)');
    setText('a-tizen', 'checking...');
    if (isTizen && tizen.systeminfo) {
      try { setText('a-tizen', String(tizen.systeminfo.getCapability('http://tizen.org/feature/platform.version'))); }
      catch (e) { setText('a-tizen', 'could not read (' + e.name + ')'); }
    } else {
      var t = ua.match(/Tizen\s*([\d.]+)/);
      setText('a-tizen', t ? t[1] + ' (from platform string)' : 'not a Tizen device');
    }
    if (hasWebapis && webapis.productinfo) {
      try { setText('a-model', webapis.productinfo.getModel() + ', firmware ' + webapis.productinfo.getFirmware()); }
      catch (e) { setText('a-model', 'could not read (' + e.name + ')'); }
    } else { setText('a-model', 'Samsung product API not available'); }
    setText('a-screen', window.innerWidth + ' x ' + window.innerHeight + ', pixel ratio ' + window.devicePixelRatio);
    setText('a-online', navigator.onLine ? 'yes' : 'no (offline)', navigator.onLine ? 'ok' : 'meh');
    setText('a-ua', ua);
  }

  // 3. Beat and sound
  var audioCtx = null, beatTimer = null;
  function tick() {
    try {
      if (!audioCtx) { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = 880; g.gain.value = 0.25;
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.06);
    } catch (e) { setText('s-status', 'Sound error: ' + e.name, 'big bad'); }
  }
  function stopBeat() {
    if (beatTimer) { clearInterval(beatTimer); beatTimer = null; }
    $('s-beat').textContent = 'Start beat (100 per minute)';
  }
  $('s-beat').addEventListener('click', function () {
    if (beatTimer) { stopBeat(); setText('s-status', 'Beat stopped.', 'big'); return; }
    tick(); beatTimer = setInterval(tick, 600);
    $('s-beat').textContent = 'Stop beat';
    setText('s-status', 'Beat playing. Can you hear it from the dance space?', 'big');
  });
  $('s-speak').addEventListener('click', function () {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setText('s-status', 'This TV has no built-in speech. Spoken cues will need recorded audio files.', 'big meh');
      return;
    }
    var u = new SpeechSynthesisUtterance('Ready? Stand tall, and we will begin on count one.');
    u.lang = 'en-GB';
    u.onend = function () { setText('s-status', 'Spoken cue finished. Did it sound clear?', 'big'); };
    u.onerror = function (ev) { setText('s-status', 'Speech failed: ' + (ev.error || 'unknown'), 'big bad'); };
    window.speechSynthesis.speak(u);
    setText('s-status', 'Speaking...', 'big');
  });

  // 4. Video
  var v = $('v');
  function togglePlay() { if (v.paused) { v.play(); } else { v.pause(); } }
  $('v-play').addEventListener('click', togglePlay);
  $('v-slow').addEventListener('click', function () { v.playbackRate = 0.5; showVideo(); });
  $('v-normal').addEventListener('click', function () { v.playbackRate = 1; showVideo(); });
  $('v-restart').addEventListener('click', function () { v.currentTime = 0; v.play(); });
  function showVideo() {
    setText('v-status', (v.paused ? 'Paused' : 'Playing') + ' at ' + v.playbackRate + 'x, ' + v.currentTime.toFixed(1) + ' s');
  }
  v.addEventListener('play', showVideo);
  v.addEventListener('pause', showVideo);
  v.addEventListener('ratechange', showVideo);
  v.addEventListener('error', function () { setText('v-status', 'Video error: test.mp4 missing or not playable.', 'bad'); });

  // 5. Readability and figure (placeholder demi-plié shape, not instruction)
  var raf = null, frames = 0, fpsStart = 0, worst = 0, lastT = 0;
  function startFigure() {
    frames = 0; worst = 0; fpsStart = 0; lastT = 0;
    raf = requestAnimationFrame(drawFigure);
  }
  function stopFigure() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
  function line(ctx, a, b, c, d) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
  function drawFigure(t) {
    var cv = $('r-canvas'), ctx = cv.getContext('2d');
    if (!fpsStart) { fpsStart = t; lastT = t; }
    var dt = t - lastT; lastT = t;
    if (dt > worst) { worst = dt; }
    frames++;
    if (t - fpsStart >= 1000) {
      var fps = Math.round(frames * 1000 / (t - fpsStart));
      setText('r-fps', fps + ' frames a second, slowest ' + Math.round(worst) + ' ms', fps >= 50 ? 'big ok' : 'big meh');
      frames = 0; fpsStart = t; worst = 0;
    }
    var cycle = 4800, phase = (t % cycle) / cycle;
    var bend = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    var cx = cv.width / 2, floor = 620, hipY = 360 + bend * 70, kneeOut = 40 + bend * 60, kneeY = (floor + hipY) / 2;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.lineCap = 'round'; ctx.strokeStyle = '#f4f1ea'; ctx.lineWidth = 14;
    line(ctx, cx - 25, hipY, cx - 50 - kneeOut, kneeY); line(ctx, cx - 50 - kneeOut, kneeY, cx - 50, floor);
    line(ctx, cx + 25, hipY, cx + 50 + kneeOut, kneeY); line(ctx, cx + 50 + kneeOut, kneeY, cx + 50, floor);
    line(ctx, cx - 25, hipY, cx + 25, hipY);
    var sh = hipY - 170;
    line(ctx, cx, hipY, cx, sh); line(ctx, cx - 65, sh, cx + 65, sh);
    line(ctx, cx - 65, sh, cx - 95, sh + 100); line(ctx, cx + 65, sh, cx + 95, sh + 100);
    ctx.beginPath(); ctx.arc(cx, sh - 50, 32, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#f0c674'; ctx.font = '56px Arial';
    ctx.fillText('Count ' + (1 + Math.floor(phase * 8)), 30, 80);
    raf = requestAnimationFrame(drawFigure);
  }

  // 6. Long session
  var longStart = 0, longTimer = null;
  $('l-start').addEventListener('click', function () {
    longStart = Date.now();
    keepAwake();
    log('Long-session timer started');
    clearInterval(longTimer);
    longTimer = setInterval(function () {
      var ms = Date.now() - longStart;
      setText('l-time', clock(ms));
      if (ms >= 15 * 60 * 1000) {
        clearInterval(longTimer);
        setText('l-time', '15:00 ✓', 'huge ok');
        log('Long-session timer reached 15 minutes');
      }
    }, 1000);
    $('l-start').textContent = 'Restart timer';
  });

  // 7. Saved data
  var loads = readJSON('bp_loads', 0) + 1;
  var savedOK = writeJSON('bp_loads', loads);
  function showSaved() {
    setText('d-loads', savedOK ? 'This app has opened ' + loads + ' time' + (loads === 1 ? '' : 's') + ' on this TV.' :
      'Saving failed on this TV.', savedOK ? 'big ok' : 'big bad');
    var rec = readJSON('bp_record', null);
    setText('d-record', rec ? 'Test record saved at ' + rec : 'No test record saved yet.', 'big');
  }
  $('d-save').addEventListener('click', function () {
    writeJSON('bp_record', stamp());
    log('Test record saved');
    showSaved();
  });

  // 8. Event log
  $('g-clear').addEventListener('click', function () { writeJSON(LOG_KEY, []); showLog(); });

  // ---------- Wiring ----------
  var opens = document.querySelectorAll('[data-open]');
  for (var i = 0; i < opens.length; i++) {
    opens[i].addEventListener('click', (function (target) {
      return function () { open(target); };
    })(opens[i].getAttribute('data-open')));
  }
  var backs = document.querySelectorAll('[data-back]');
  for (var j = 0; j < backs.length; j++) { backs[j].addEventListener('click', back); }

  document.addEventListener('visibilitychange', function () {
    log(document.hidden ? 'App hidden (standby, input switch or Home)' : 'App shown again');
    if (!document.hidden && longTimer) { keepAwake(); }
  });
  window.addEventListener('online', function () { log('Network: online'); updateStatus(); });
  window.addEventListener('offline', function () { log('Network: offline'); updateStatus(); });

  var startedAt = Date.now();
  function updateStatus() {
    setText('status', 'v' + APP_VERSION + ' · ' + (isTizen ? 'TV app' : 'web page') + ' · ' +
      (navigator.onLine ? 'online' : 'offline') + ' · open ' + clock(Date.now() - startedAt));
  }
  setInterval(updateStatus, 1000);
  updateStatus();

  log('Opened (v' + APP_VERSION + ', ' + (isTizen ? 'TV app' : 'web page') + ', ' +
    (navigator.onLine ? 'online' : 'offline') + (registered.length ? ', ' + registered.length + ' extra keys registered' : '') + ')');
  setFocus(focusables()[0]);
})();
