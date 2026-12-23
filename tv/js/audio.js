/* Ballet Practice: counts and simple music, made in the browser (no audio files, nothing downloaded).
 * Plain ES5 (Chrome 76). Music: short classical phrases played as notes (see PIECES below), or simple chords.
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
      // a gentle limiter, so the louder music (Dec 21) never distorts on small speakers
      if (ctx.createDynamicsCompressor) {
        var comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -12; comp.ratio.value = 6;
        master.connect(comp); comp.connect(ctx.destination);
      } else { master.connect(ctx.destination); }
      loadClips();
      loadPiano();
    } catch (e) { ctx = null; }
    return ctx;
  }

  // ===== recorded counts (Dec 21) =====
  // The Frame's browser lists voices but none will speak, and on the iPad spoken counts seemed to push the music down.
  // So counts are short recordings (audio/voice/*.mp3: a British English voice, "Southern English Female" by the Piper
  // project, trained on OpenSLR 83, CC BY-SA 4.0), played through the same sound as the music. The device's own voice
  // is used only for other phrases, or until the recordings have loaded.
  var CLIP_NAMES = ['1', '2', '3', '4', '5', '6', '7', '8', 'hold', 'rest'];
  var clips = {}, clipsLoaded = 0, clipsAsked = false;
  function loadClips() {
    if (clipsAsked || !ctx || !window.XMLHttpRequest) { return; }
    clipsAsked = true;
    for (var i = 0; i < CLIP_NAMES.length; i++) {
      (function (name) {
        var x = new XMLHttpRequest();
        x.open('GET', 'audio/voice/' + name + '.mp3', true);
        x.responseType = 'arraybuffer';
        x.onload = function () {
          if (x.status !== 200 && x.status !== 0) { return; }
          try {
            ctx.decodeAudioData(x.response, function (buf) { clips[name] = buf; clipsLoaded++; }, function () { /* ignore */ });
          } catch (e) { /* ignore */ }
        };
        try { x.send(); } catch (e) { /* ignore */ }
      })(CLIP_NAMES[i]);
    }
  }
  // ===== piano (Dec 22) =====
  // The music used to be plain electronic tones, which sounded robotic. Now each note is a recorded grand piano note
  // (audio/piano/<midi>.mp3: twelve notes a minor third apart, from the Musyng Kite soundfont via gleitz/midi-js-soundfonts,
  // CC BY-SA 3.0), tuned to the nearest pitch by playing it slightly faster or slower (at most a semitone and a half).
  // Until they have loaded, or if they can't load, the old tones play instead.
  var PIANO_MIDI = [54, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84, 87], piano = {}, pianoLoaded = 0, pianoAsked = false;
  function loadPiano() {
    if (pianoAsked || !ctx || !window.XMLHttpRequest) { return; }
    pianoAsked = true;
    for (var i = 0; i < PIANO_MIDI.length; i++) {
      (function (m) {
        var x = new XMLHttpRequest();
        x.open('GET', 'audio/piano/' + m + '.mp3', true);
        x.responseType = 'arraybuffer';
        x.onload = function () {
          if (x.status !== 200 && x.status !== 0) { return; }
          try { ctx.decodeAudioData(x.response, function (buf) { piano[m] = buf; pianoLoaded++; }, function () { /* ignore */ }); } catch (e) { /* ignore */ }
        };
        try { x.send(); } catch (e) { /* ignore */ }
      })(PIANO_MIDI[i]);
    }
  }
  var PIANO_GAIN = 2.2;
  // one piano note; false if the piano isn't ready (the caller then plays a tone)
  function pianoNote(freq, start, length, peak) {
    if (pianoLoaded < PIANO_MIDI.length) { return false; }
    var midi = 69 + 12 * Math.log(freq / 440) / Math.LN2, best = PIANO_MIDI[0];
    for (var i = 1; i < PIANO_MIDI.length; i++) { if (Math.abs(PIANO_MIDI[i] - midi) < Math.abs(best - midi)) { best = PIANO_MIDI[i]; } }
    try {
      var src = ctx.createBufferSource(), g = ctx.createGain();
      src.buffer = piano[best];
      src.playbackRate.value = Math.pow(2, (midi - best) / 12);
      g.gain.setValueAtTime(peak * PIANO_GAIN, start);
      // let the note ring for its length, then lift the key (a short fade, like a damper)
      g.gain.setTargetAtTime(0.0001, start + Math.max(0.2, length), 0.12);
      src.connect(g); g.connect(master);
      src.start(start); src.stop(start + Math.max(0.2, length) + 0.8);
      return true;
    } catch (e) { return false; }
  }
  // music notes: piano when it's ready, else the old tone
  function tone(freq, start, length, peak, type) {
    if (!pianoNote(freq, start, length, peak)) { note(freq, start, length, peak, type); }
  }

  function clipFor(text) {
    var t = String(text).toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/^\s+|\s+$/g, '');
    if (t === 'and rest') { return clips.rest; }
    return clips[t] || null;
  }
  // true if a recording was played
  function playClip(text) {
    var buf = clipFor(text);
    if (!buf || !ctx) { return false; }
    try {
      var src = ctx.createBufferSource(), g = ctx.createGain();
      src.buffer = buf; g.gain.value = 1.4;
      src.connect(g); g.connect(master);
      src.start(ctx.currentTime + 0.01);
      speechState = 'recorded voice (' + clipsLoaded + ' of ' + CLIP_NAMES.length + ' recordings)';
      return true;
    } catch (e) { return false; }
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
    if (!voiceOn || !text) { return; }
    ensure();
    if (playClip(text)) { return; }
    if (!speech) { return; }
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
  // musicBeat (optional): the beat of the chosen piece to play (see choosePiece), -1 for a lead-in or turn-round pulse.
  // Without it (or with no piece chosen), the simple chords play as before.
  function count(index, bpm, spoken, musicBeat) {
    say(spoken);
    if (mode === 'off' || !ensure()) { return; }
    var now = ctx.currentTime + 0.01, beat = 60 / bpm, inBar = index % 4;
    if (mode === 'beat') {
      note(inBar === 0 ? 1320 : 880, now, 0.07, inBar === 0 ? 0.35 : 0.2, 'sine');
      return;
    }
    if (piece && typeof musicBeat === 'number') { playPiece(musicBeat, now, beat, index); return; }
    var chord = CHORDS[Math.floor(index / 4) % CHORDS.length];
    if (inBar === 0) {
      tone(chord[0] * 2, now, beat * 4, 0.22);
      for (var i = 1; i < chord.length; i++) { tone(chord[i], now, beat * 3, 0.08); }
    } else {
      tone(chord[1 + (inBar % 3)] * 2, now, beat * 0.9, 0.06);
    }
  }

  // ================= classical pieces (Dec 21) =================
  // Short phrases of well-known classical tunes (the compositions are long out of copyright; the notes are played here
  // by the browser, no recordings). Every piece is in 2/4 or 4/4 with one count = one beat, so the movement always
  // lands on the music: the piece follows the exercise's own tempo, and starts again on count 1 of each side.
  // Pieces are lightly simplified (melody plus a simple accompaniment), like a class pianist's version.
  // Notation: melody 'E4/1.5' = note E4 for 1.5 beats, 'r/1' = rest; chords 'Bm/4' = B minor for 4 beats.
  // feel: slow (adagio, pliés, relevés), moderate (tendus, dégagés), lively (jumps, free dance).
  var PIECES = [
    { id: 'canon', name: 'Canon in D', composer: 'Pachelbel', feel: 'slow',
      melody: 'F#5/2 E5/2 D5/2 C#5/2 B4/2 A4/2 B4/2 C#5/2 D5/2 C#5/2 B4/2 A4/2 G4/2 F#4/2 G4/2 E4/2',
      chords: 'D/2 A/2 Bm/2 F#m/2 G/2 D/2 G/2 A/2 D/2 A/2 Bm/2 F#m/2 G/2 D/2 G/2 A/2' },
    { id: 'going-home', name: 'Largo (Going Home), New World Symphony', composer: 'Dvořák', feel: 'slow',
      melody: 'E4/1.5 G4/0.5 G4/2 E4/1.5 D4/0.5 C4/2 D4/1.5 E4/0.5 G4/1.5 E4/0.5 D4/4 ' +
        'E4/1.5 G4/0.5 G4/2 E4/1.5 D4/0.5 C4/2 D4/1.5 E4/0.5 D4/1.5 C4/0.5 C4/4',
      chords: 'C/4 C/2 F/2 G/4 G/4 C/4 C/2 F/2 G/4 C/4' },
    { id: 'swan-lake', name: 'Swan Lake, Act 2 theme', composer: 'Tchaikovsky', feel: 'slow',
      melody: 'F#4/2 B3/0.5 C#4/0.5 D4/0.5 E4/0.5 F#4/1.5 D4/0.5 F#4/1.5 D4/0.5 F#4/1.5 B3/0.5 D4/0.5 B3/0.5 G3/0.5 B3/0.5 D4/1 B3/3 ' +
        'F#4/2 B3/0.5 C#4/0.5 D4/0.5 E4/0.5 F#4/1.5 D4/0.5 F#4/1.5 D4/0.5 F#4/1.5 B3/0.5 D4/0.5 B3/0.5 G3/0.5 B3/0.5 D4/1 B3/3',
      chords: 'Bm/4 Bm/4 G/4 Bm/4 Bm/4 Bm/4 G/4 Bm/4' },
    { id: 'ode-to-joy', name: 'Ode to Joy, Symphony No. 9', composer: 'Beethoven', feel: 'moderate',
      melody: 'E4/1 E4/1 F4/1 G4/1 G4/1 F4/1 E4/1 D4/1 C4/1 C4/1 D4/1 E4/1 E4/1.5 D4/0.5 D4/2 ' +
        'E4/1 E4/1 F4/1 G4/1 G4/1 F4/1 E4/1 D4/1 C4/1 C4/1 D4/1 E4/1 D4/1.5 C4/0.5 C4/2',
      chords: 'C/4 G/4 C/4 G/4 C/4 G/4 C/4 G/2 C/2' },
    { id: 'surprise', name: 'Andante, Surprise Symphony', composer: 'Haydn', feel: 'moderate',
      melody: 'C4/1 C4/1 E4/1 E4/1 G4/1 G4/1 E4/2 F4/1 F4/1 D4/1 D4/1 B3/1 B3/1 G3/2 ' +
        'C4/1 C4/1 E4/1 E4/1 G4/1 G4/1 E4/2 F4/1 F4/1 D4/1 D4/1 B3/1 B3/1 G3/2',
      chords: 'C/2 C/2 C/2 C/2 G/2 G/2 G/2 G/2 C/2 C/2 C/2 C/2 G/2 G/2 G/2 G/2' },
    { id: 'twinkle', name: 'Variations on "Ah, vous dirai-je, maman"', composer: 'Mozart', feel: 'moderate',
      melody: 'C4/1 C4/1 G4/1 G4/1 A4/1 A4/1 G4/2 F4/1 F4/1 E4/1 E4/1 D4/1 D4/1 C4/2 ' +
        'G4/1 G4/1 F4/1 F4/1 E4/1 E4/1 D4/2 G4/1 G4/1 F4/1 F4/1 E4/1 E4/1 D4/2 ' +
        'C4/1 C4/1 G4/1 G4/1 A4/1 A4/1 G4/2 F4/1 F4/1 E4/1 E4/1 D4/1 D4/1 C4/2',
      chords: 'C/2 C/2 F/2 C/2 F/2 C/2 G/2 C/2 C/2 F/2 C/2 G/2 C/2 F/2 C/2 G/2 C/2 C/2 F/2 C/2 F/2 C/2 G/2 C/2' },
    { id: 'nachtmusik', name: 'Eine kleine Nachtmusik', composer: 'Mozart', feel: 'lively',
      melody: 'G4/1 r/0.5 D4/0.5 G4/1 r/0.5 D4/0.5 G4/0.5 D4/0.5 G4/0.5 B4/0.5 D5/2 ' +
        'C5/1 r/0.5 A4/0.5 C5/1 r/0.5 A4/0.5 C5/0.5 A4/0.5 F#4/0.5 A4/0.5 D4/2 ' +
        'G4/1 r/0.5 D4/0.5 G4/1 r/0.5 D4/0.5 G4/0.5 D4/0.5 G4/0.5 B4/0.5 D5/2 ' +
        'C5/1 r/0.5 A4/0.5 C5/1 r/0.5 A4/0.5 C5/0.5 A4/0.5 F#4/0.5 A4/0.5 G4/2',
      chords: 'G/4 G/4 D/4 D/4 G/4 G/4 D/4 D/2 G/2' }
,
    // The Nutcracker (Tchaikovsky, 1892): read from his own piano arrangement of the suite, Op. 71a (Dec 22).
    // March: the opening four bars, top line; a triplet is three notes of a third of a beat.
    { id: 'march', name: 'March, The Nutcracker', composer: 'Tchaikovsky', feel: 'moderate',
      melody: 'D5/0.5 r/0.5 D5/0.3333 D5/0.3333 D5/0.3334 E5/0.5 r/0.5 E5/0.5 r/0.5 F#5/0.5 r/0.5 D5/0.5 r/0.5 E5/2 ' +
        'D5/0.5 r/0.5 D5/0.3333 D5/0.3333 D5/0.3334 E5/0.5 r/0.5 E5/0.5 r/0.5 F#5/0.5 r/0.5 D5/0.5 r/0.5 E5/0.5 D5/0.5 r/1',
      chords: 'G/2 Am/2 D/2 C/2 G/2 Am/2 D/2 C/1 G/1' },
    // Dance of the Sugar Plum Fairy: the celesta tune from bar 5 (top line of the right hand's octaves), 2/4
    { id: 'sugar-plum', name: 'Dance of the Sugar Plum Fairy, The Nutcracker', composer: 'Tchaikovsky', feel: 'moderate',
      melody: 'r/0.5 B5/0.25 G5/0.25 B5/0.5 A#5/0.5 F#5/0.5 G5/0.5 F5/0.25 F5/0.25 F5/0.5 ' +
        'E5/0.25 E5/0.25 E5/0.5 D#5/0.25 D#5/0.25 D#5/0.5 E5/1.5 r/0.5 ' +
        'r/0.5 B5/0.25 G5/0.25 B5/0.5 A#5/0.5 F#5/0.5 G5/0.5 F5/0.25 F5/0.25 F5/0.5 ' +
        'E5/0.25 E5/0.25 E5/0.5 D#5/0.25 D#5/0.25 D#5/0.5 E5/1.5 r/0.5',
      chords: 'Em/2 B/2 Em/1 B/1 Em/2 Em/2 B/2 Em/1 B/1 Em/2' },
    // Trepak (Russian Dance): the opening four bars, top line, 2/4
    { id: 'trepak', name: 'Trepak (Russian Dance), The Nutcracker', composer: 'Tchaikovsky', feel: 'lively',
      melody: 'G5/0.5 G5/0.25 F#5/0.25 G5/0.5 G5/0.5 E5/0.5 D5/0.5 C5/0.25 E5/0.25 r/0.5 ' +
        'D5/0.5 D5/0.25 C#5/0.25 D5/0.5 D5/0.5 B4/0.5 A4/0.5 G4/0.5 B4/0.25 E5/0.25 ' +
        'G5/0.5 G5/0.25 F#5/0.25 G5/0.5 G5/0.5 E5/0.5 D5/0.5 C5/0.25 E5/0.25 r/0.5 ' +
        'D5/0.5 D5/0.25 C#5/0.25 D5/0.5 D5/0.5 B4/0.5 A4/0.5 G4/1',
      chords: 'G/2 C/2 D/2 G/2 G/2 C/2 D/2 G/2' },
    // Dance of the Reed Flutes (Mirlitons): the opening flute tune, bars 3-4 (top line), played twice, 2/4
    { id: 'reed-flutes', name: 'Dance of the Reed Flutes, The Nutcracker', composer: 'Tchaikovsky', feel: 'moderate',
      melody: 'D5/0.25 C#5/0.25 D5/0.25 C#5/0.25 D5/0.5 C#5/0.5 E5/0.5 D5/0.125 F#5/0.125 A5/0.125 D6/0.125 F#6/1 ' +
        'D5/0.25 C#5/0.25 D5/0.25 C#5/0.25 D5/0.5 C#5/0.5 E5/0.5 D5/0.125 F#5/0.125 A5/0.125 D6/0.125 F#6/1',
      chords: 'D/2 A/0.5 D/1.5 D/2 A/0.5 D/1.5' }
  ];
  // which feels suit which tempo, in the order to rotate through (the lively list borrows two cheerful moderate tunes)
  var FEEL_LISTS = { slow: ['canon', 'going-home', 'swan-lake'], moderate: ['ode-to-joy', 'march', 'surprise', 'sugar-plum', 'twinkle', 'reed-flutes'],
    lively: ['nachtmusik', 'trepak', 'twinkle', 'ode-to-joy'] };
  var NOTE_INDEX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function noteFreq(name) {
    var m = /^([A-G])(#|b)?(\d)$/.exec(name);
    if (!m) { return 0; }
    var midi = 12 * (Number(m[3]) + 1) + NOTE_INDEX[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  function midiFreq(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
  function tokens(s) {
    var out = [], parts = s.split(/\s+/);
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) { continue; }
      var kv = parts[i].split('/');
      out.push({ what: kv[0], beats: Number(kv[1]) });
    }
    return out;
  }
  function sum(list) { var t = 0; for (var i = 0; i < list.length; i++) { t += list[i].beats; } return t; }
  // Turn a piece into a list of beats, each with the notes that start in it: { o: offset in beats, f, d: beats, v, type }
  function build(piece) {
    if (piece.beats) { return piece.beats; }
    var mel = tokens(piece.melody), ch = tokens(piece.chords), len = Math.round(sum(mel)), beats = [], i, t;
    for (i = 0; i < len; i++) { beats.push([]); }
    function put(at, ev) { var b = Math.floor(at + 1e-6); if (b < len) { ev.o = at - b; beats[b].push(ev); } }
    for (i = 0, t = 0; i < mel.length; t += mel[i].beats, i++) {
      // slow pieces have long notes that fade on the piano, so their tune is a little louder (Dec 23)
      if (mel[i].what !== 'r') { put(t, { f: noteFreq(mel[i].what), d: mel[i].beats, v: piece.feel === 'slow' ? 0.34 : 0.24, type: 'triangle' }); }
    }
    for (i = 0, t = 0; i < ch.length; t += ch[i].beats, i++) {
      var m = /^([A-G])(#|b)?(m?)$/.exec(ch[i].what);
      if (!m) { continue; }
      var root = 60 + NOTE_INDEX[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); // octave below middle C
      if (root > 66) { root -= 12; } // the octave below middle C up to F#: small speakers can't play lower (Dec 21)
      var third = root + (m[3] ? 3 : 4), fifth = root + 7;
      for (var k = 0; k < ch[i].beats; k++) {
        if (k === 0) {
          put(t, { f: midiFreq(root), d: Math.min(ch[i].beats, 2), v: 0.14, type: 'triangle', bass: true });
          if (piece.feel === 'slow') {
            put(t, { f: midiFreq(third + 12), d: ch[i].beats, v: 0.09, type: 'sine' });
            put(t, { f: midiFreq(fifth + 12), d: ch[i].beats, v: 0.09, type: 'sine' });
          }
        } else if (piece.feel === 'slow') {
          put(t + k, { f: midiFreq(k % 2 ? fifth + 12 : third + 12), d: 0.9, v: 0.08, type: 'sine' }); // gentle pulse on each count
        } else {
          var short = piece.feel === 'lively' ? 0.35 : 0.6;
          put(t + k, { f: midiFreq(third + 12), d: short, v: 0.08, type: 'sine' }); // "oom-pah": chord on the other counts
          put(t + k, { f: midiFreq(fifth + 12), d: short, v: 0.08, type: 'sine' });
        }
      }
    }
    piece.beats = beats;
    return beats;
  }
  function pieceById(id) { for (var i = 0; i < PIECES.length; i++) { if (PIECES[i].id === id) { return PIECES[i]; } } return null; }
  function feelFor(bpm) { return bpm <= 66 ? 'slow' : bpm <= 90 ? 'moderate' : 'lively'; }
  var piece = null;
  // Pick a piece for an exercise at this tempo. turn: a number that changes from exercise to exercise, so a session
  // moves through different pieces.
  function choosePiece(bpm, turn) {
    var list = FEEL_LISTS[feelFor(bpm)];
    piece = pieceById(list[((turn || 0) % list.length + list.length) % list.length]);
    return piece ? piece.name + ' (' + piece.composer + ')' : '';
  }
  // musicBeat: which beat of the piece to play (from 0, restarting on each side), or -1 in the lead-in and the turn
  // round, where only a soft pulse plays so he can feel the speed before count 1.
  function playPiece(musicBeat, now, beat, index, scale) {
    scale = scale || 1;
    var beats = build(piece);
    if (musicBeat < 0) {
      var first = beats[0], bass = null;
      for (var j = 0; j < first.length; j++) { if (first[j].bass) { bass = first[j]; break; } }
      if (bass) { tone(bass.f * 2, now, beat * 0.8, index % 4 === 0 ? 0.12 : 0.08, 'sine'); }
      return;
    }
    var evs = beats[musicBeat % beats.length];
    for (var i = 0; i < evs.length; i++) {
      var e = evs[i];
      tone(e.f, now + e.o * beat, Math.max(0.15, e.d * beat * 0.95), e.v * scale, e.type);
    }
  }

  // a soft tick for the last seconds of the Up next countdown (Dec 22)
  function tick() {
    if (mode === 'off' || !ensure()) { return; }
    note(1046.5, ctx.currentTime + 0.01, 0.12, 0.12, 'sine');
  }

  function chime() {
    if (mode === 'off' || !ensure()) { return; }
    var now = ctx.currentTime + 0.01;
    note(523.25, now, 1.2, 0.15); note(659.25, now + 0.15, 1.2, 0.12); note(783.99, now + 0.3, 1.6, 0.12);
  }

  return {
    resume: resume,
    count: count,
    choosePiece: choosePiece,
    pieces: PIECES,
    pieceBeats: function (id) { var p = pieceById(id); return p ? build(p) : null; },
    chime: chime,
    tick: tick,
    // background music with no count (holds, rests, own-pace parts): one beat of the chosen piece, softer
    music: function (musicBeat, bpm) {
      if (mode !== 'music' || !piece || !ensure()) { return; }
      playPiece(musicBeat, ctx.currentTime + 0.01, 60 / bpm, musicBeat, 0.6);
    },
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
      // the recorded counts if they have loaded (they start loading on the first tap), else the device's voice
      setTimeout(function () {
        if (clips['1'] && clips['2'] && clips['3']) {
          playClip('1'); setTimeout(function () { playClip('2'); }, 600); setTimeout(function () { playClip('3'); }, 1200);
        } else { say('Sound check. One, two, three.', 20); }
      }, 700);
      voiceOn = v;
      return (ctx ? ctx.state : 'none') + (speech ? ', voices ' + (speech.getVoices ? speech.getVoices().length : 0) : ', no voice');
    },
    speechStatus: function () { return speechState; },
    pianoReady: function () { return pianoLoaded + ' of ' + PIANO_MIDI.length; },
    recordings: function () { return clipsLoaded + ' of ' + CLIP_NAMES.length; },
    voiceList: function () {
      var list = speech && speech.getVoices ? speech.getVoices() : [], out = [];
      for (var i = 0; i < list.length; i++) { out.push(list[i].name + ' (' + list[i].lang + (list[i]['default'] ? ', default' : '') + ')'); }
      return out.join('; ') || 'none listed';
    },
    soundState: function () { return ctx ? ctx.state : 'not started'; },
    getMode: function () { return mode; }
  };
})();
