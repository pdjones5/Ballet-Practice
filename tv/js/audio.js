/* Ballet Practice: counts and simple music, made in the browser (no audio files, nothing downloaded).
 * Plain ES5 (Chrome 76). Placeholder until real recorded accompaniment is chosen.
 *
 * Modes: 'music' (soft chords and a gentle note on each count), 'beat' (a click, stronger on count 1), 'off'.
 */
var BalletAudio = (function () {
  'use strict';

  var ctx = null, master = null, mode = 'music';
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
    if (ensure() && ctx.state === 'suspended' && ctx.resume) { ctx.resume(); }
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

  // Call once on every count. index: count number from 0 within the exercise; bpm: tempo.
  function count(index, bpm) {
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
    setMode: function (m) { mode = m; },
    getMode: function () { return mode; }
  };
})();
