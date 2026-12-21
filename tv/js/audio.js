/* Ballet Practice: counts and simple music, made in the browser (no audio files, nothing downloaded).
 * Plain ES5 (Chrome 76). Placeholder until real recorded accompaniment is chosen.
 *
 * Modes: 'music' (soft chords and a gentle note on each count), 'beat' (a click, stronger on count 1), 'off'.
 * Spoken counts (Dec 18): where the device can speak (iPad yes; the TV may not), the count is also said aloud in a
 * British voice. On/off separately from the music.
 *
 * iPad: sound only starts after a tap, and web sound is silenced in Silent Mode unless the page asks to play as
 * media, so unlock() (called on every tap, click and key) does both.
 */
var BalletAudio = (function () {
  'use strict';

  var ctx = null, master = null, mode = 'music', voiceOn = true, unlocked = false;
  var speech = window.speechSynthesis || null;
  // A calm four-chord pattern (C, A minor, F, G), one chord every four counts.
  var CHORDS = [[130.81, 261.63, 329.63, 392.0], [110.0, 220.0, 261.63, 329.63],
    [87.31, 174.61, 220.0, 261.63], [98.0, 196.0, 246.94, 293.66]];

  function ensure() {
    if (ctx) { return ctx; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.6;
      master.connect(ctx.destination);
    } catch (e) { ctx = null; }
    return ctx;
  }

  function resume() {
    // play as media, so the iPad's Silent Mode doesn't mute it (Safari 16.4+; ignored elsewhere)
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') { navigator.audioSession.type = 'playback'; } } catch (e) { /* ignore */ }
    if (ctx && ctx.state === 'closed') { ctx = null; master = null; }
    if (!ensure()) { return; }
    // iPad: after the app has been in the background the sound is 'interrupted', not just 'suspended',
    // so restart it on any tap whatever state it is in, and play a tiny silent sound inside the tap
    if (ctx.state !== 'running' && ctx.resume) { try { ctx.resume(); } catch (e) { /* ignore */ } }
    try {
      var b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource();
      src.buffer = b; src.connect(ctx.destination); src.start(0);
    } catch (e) { /* ignore */ }
    if (speech && voiceOn) {
      try {
        if (speech.paused) { speech.resume(); } // iPad speech can stick in a paused state after the background
        if (!unlocked && !speech.speaking) { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; speech.speak(u); }
      } catch (e) { /* ignore */ }
    }
    unlocked = true;
  }
  // coming back to the app: the next tap must wake the voice again
  if (document.addEventListener) {
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { unlocked = false; } });
  }

  // Spoken counts. Dec 18 (iPad: beat heard, counts not): the iPad picks its own British voice from the language (a voice
  // chosen from the list can be one that isn't downloaded, which is silent), and a count is only cancelled when another is
  // still waiting (cancelling right before speaking can swallow the new phrase on the iPad).
  // speechState records what the last phrase did, for Parents > Test sound.
  var speechState = 'not tried yet';
  // Dec 20 (the TV listed 7 voices but answered 'synthesis-failed' for en-GB): if a phrase fails, try the next way of
  // speaking and remember the first one that works (localStorage bp_voicePick). Ways, in order: British English by
  // language only (works on the iPad), each British voice, each other English voice, the device's default voice,
  // then no language at all.
  function voiceWays() {
    var list = speech && speech.getVoices ? speech.getVoices() : [], ways = [{ lang: 'en-GB', voice: null, label: 'en-GB' }], i;
    // voices can share a name (the Frame's browser called one just "female"), so a label is number + name + language
    function way(k) { return { lang: list[k].lang, voice: list[k], label: (k + 1) + ' ' + list[k].name + ' ' + list[k].lang }; }
    for (i = 0; i < list.length; i++) { if (/^en[-_]GB/i.test(list[i].lang)) { ways.push(way(i)); } }
    for (i = 0; i < list.length; i++) { if (/^en/i.test(list[i].lang) && !/^en[-_]GB/i.test(list[i].lang)) { ways.push(way(i)); } }
    for (i = 0; i < list.length; i++) { if (list[i]['default'] && !/^en/i.test(list[i].lang)) { ways.push(way(i)); } }
    ways.push({ lang: '', voice: null, label: 'device default' });
    return ways;
  }
  function savedPick() { try { return localStorage.getItem('bp_voicePick') || ''; } catch (e) { return ''; } }
  function wayIndex(ways) {
    var want = savedPick();
    for (var i = 0; i < ways.length; i++) { if (ways[i].label === want) { return i; } }
    return 0;
  }
  // retries: how many more ways to try if this one fails (Test sound tries them all; counts try one more each time)
  function say(text, retries) {
    if (!voiceOn || !speech || !text) { return; }
    try {
      if (speech.pending) { speech.cancel(); }
      if (speech.paused) { speech.resume(); }
      var ways = voiceWays(), idx = wayIndex(ways), way = ways[idx];
      var u = new SpeechSynthesisUtterance(text);
      if (way.lang) { u.lang = way.lang; }
      if (way.voice) { u.voice = way.voice; }
      u.rate = 1.15; u.volume = 1;
      speechState = 'asked, no reply (' + way.label + ')';
      u.onstart = function () { speechState = 'started (' + way.label + ')'; };
      u.onend = function () { speechState = 'finished (' + way.label + ')'; };
      u.onerror = function (e) {
        var why = (e && e.error) || 'unknown';
        speechState = 'error: ' + why + ' (' + way.label + ')';
        if (why === 'interrupted' || why === 'canceled') { return; }
        if (idx + 1 < ways.length) {
          try { localStorage.setItem('bp_voicePick', ways[idx + 1].label); } catch (x) { /* ignore */ }
          if (retries > 0) { say(text, retries - 1); }
        } else {
          speechState = 'error: no voice on this screen works (' + why + ')';
        }
      };
      speech.speak(u);
    } catch (e) { speechState = 'error: ' + e.message; }
  }

  function note(freq, start, length, peak, type) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(peak, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + length);
    o.connect(g); g.connect(master);
    o.start(start); o.stop(start + length + 0.05);
  }

  // Call once on every count. index: count number from 0 within the exercise; bpm: tempo;
  // spoken: the count to say aloud ('5'... '8' in the lead-in, then '1'... '8'), or nothing.
  function count(index, bpm, spoken) {
    say(spoken);
    if (mode === 'off' || !ensure()) { return; }
    var now = ctx.currentTime + 0.01, beat = 60 / bpm, inBar = index % 4;
    if (mode === 'beat') {
      note(inBar === 0 ? 1320 : 880, now, 0.07, inBar === 0 ? 0.35 : 0.2, 'sine');
      return;
    }
    var chord = CHORDS[Math.floor(index / 4) % CHORDS.length];
    if (inBar === 0) {
      note(chord[0], now, beat * 4, 0.22);
      for (var i = 1; i < chord.length; i++) { note(chord[i], now, beat * 3, 0.08); }
    } else {
      note(chord[1 + (inBar % 3)] * 2, now, beat * 0.9, 0.06);
    }
  }

  function chime() {
    if (mode === 'off' || !ensure()) { return; }
    var now = ctx.currentTime + 0.01;
    note(523.25, now, 1.2, 0.15); note(659.25, now + 0.15, 1.2, 0.12); note(783.99, now + 0.3, 1.6, 0.12);
  }

  return {
    resume: resume,
    count: count,
    chime: chime,
    say: function (text) { say(text, 1); }, // a spoken word without music (holds: "Hold", "3 2 1", "And rest")
    setMode: function (m) { mode = m; },
    setVoice: function (on) { voiceOn = !!on; if (!voiceOn && speech) { try { speech.cancel(); } catch (e) { /* ignore */ } } },
    canSpeak: function () { return !!speech; },
    // Parents > Settings: a short chime and a spoken phrase, and what state the sound is in
    test: function () {
      resume();
      var m = mode; mode = mode === 'off' ? 'music' : mode; chime(); mode = m;
      var v = voiceOn; voiceOn = true;
      try { localStorage.removeItem('bp_voicePick'); } catch (e) { /* ignore */ } // a test tries every way again
      say('Sound check. One, two, three.', 20); voiceOn = v;
      return (ctx ? ctx.state : 'none') + (speech ? ', voices ' + (speech.getVoices ? speech.getVoices().length : 0) : ', no voice');
    },
    speechStatus: function () { return speechState; },
    voiceList: function () {
      var list = speech && speech.getVoices ? speech.getVoices() : [], out = [];
      for (var i = 0; i < list.length; i++) { out.push(list[i].name + ' (' + list[i].lang + (list[i]['default'] ? ', default' : '') + ')'); }
      return out.join('; ') || 'none listed';
    },
    soundState: function () { return ctx ? ctx.state : 'not started'; },
    getMode: function () { return mode; }
  };
})();
