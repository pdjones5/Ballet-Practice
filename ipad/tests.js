/* Ballet Practice: the grown-ups' test list for the iPad page (Dec 17).
 * Each test says what to film (or what to note), which skill and view to analyse it as, what the page checks by
 * itself, and a few questions for the grown-up. Results and the numbers (no video) go into one report that is
 * sent in one go, so nothing has to go back and forth.
 * Pure data and functions: also loaded by tools/test-analysis.js in Node.
 */
(function (root) {
  'use strict';

  var SIDE_SETUP = 'iPad side-on to him, lens at hip height, about 3 to 4 metres away, landscape, his whole body in the picture.';
  var FRONT_SETUP = 'iPad facing him, lens at hip height, about 3 to 4 metres away, his whole body in the picture.';

  function r(n) { return n === null || n === undefined ? '-' : Math.round(n); }
  function ok(text) { return { kind: 'ok', text: text }; }
  function warn(text) { return { kind: 'warn', text: text }; }
  function info(text) { return { kind: 'info', text: text }; }

  function clearLine(rep) {
    return rep.clearPct >= 80 ? ok('I could see ' + rep.clearPct + '% of it clearly.') :
      warn('I could only see ' + rep.clearPct + '% of it clearly. If you can, film it again: whole body in the picture, good light.');
  }
  function nearLine(rep, want) {
    if (rep.clearPct < 50) { return info('I couldn’t see enough to tell which side was nearer.'); }
    if (rep.view !== 'side') { return warn('This looked like it was filmed from ' + (rep.view === 'front' ? 'the front' : 'an angle') + ', not side-on.'); }
    return rep.near === want ? ok('His ' + want + ' side was nearer the iPad, as planned.') :
      warn('The page thinks his ' + rep.near + ' side was nearer, not his ' + want + '. Was this the right clip?');
  }
  function straightLines(rep, which) {
    var out = [];
    which.forEach(function (side) {
      var k = rep.straight && rep.straight[side];
      if (!k || k.standing === null) { out.push(warn('I couldn’t read his ' + side + ' knee standing still at the start.')); return; }
      out.push(info('His ' + side + ' knee read ' + k.standing + '\u00b0 standing still at the start, and ' + k.straightest +
        '\u00b0 at its straightest (180\u00b0 = dead straight; from the front, straight knees read 172 to 175\u00b0).'));
    });
    return out;
  }
  function bendDepths(rep) { return (rep.bends || []).map(function (b) { return b.clear ? r(b.depth) : 'unclear'; }); }
  function placementLines(rep) {
    if (!rep.placement || !rep.placement.rows.length) { return [warn('I couldn’t compare the start with the end (not enough seen clearly).')]; }
    var segs = rep.placement.segments;
    return rep.placement.rows.map(function (row) {
      return info(row.label + ': changed by up to ' + r(row.drift) + '\u00b0 from the ' + segs[0] + ' (largest at the ' + segs[row.at] + ').');
    });
  }

  var LEG_Q = { id: 'leg', q: 'Which leg did the tendus?', options: ['The leg nearer the iPad', 'The leg further away', 'Both'] };
  var STRAIGHT_Q = { id: 'straightByEye', q: 'By eye, were both knees straight when he stood still?', options: ['Yes', 'No', 'Not sure'] };

  var TESTS = [
    { id: 'knee-side-right', group: 'film', title: 'Straight knees, side-on (right side nearer)',
      why: 'Straight working and supporting legs are on his teacher’s list. This tells me if the page can judge “straight” from the side.',
      skill: 'ph-f3', view: 'side',
      film: [SIDE_SETUP, 'His RIGHT side nearer the iPad.', 'He stands still in first position for 3 seconds.',
        '4 slow tendus to the front, then he stands still for 2 seconds.'],
      auto: function (rep) { return [nearLine(rep, 'right'), clearLine(rep)].concat(straightLines(rep, ['right', 'left'])); },
      questions: [STRAIGHT_Q, LEG_Q] },
    { id: 'knee-side-left', group: 'film', title: 'Straight knees, side-on (left side nearer)',
      why: 'The same with the other side nearer, so both legs are read close up.',
      skill: 'ph-f3', view: 'side',
      film: [SIDE_SETUP, 'His LEFT side nearer the iPad.', 'He stands still in first position for 3 seconds.',
        '4 slow tendus to the front, then he stands still for 2 seconds.'],
      auto: function (rep) { return [nearLine(rep, 'left'), clearLine(rep)].concat(straightLines(rep, ['left', 'right'])); },
      questions: [STRAIGHT_Q, LEG_Q] },
    { id: 'knee-front', group: 'film', title: 'Straight knees, from the front',
      why: 'The same day, from the front, so the side readings have something to compare with.',
      skill: 'ph-f3', view: 'front',
      film: [FRONT_SETUP, 'He stands still in first position for 3 seconds.', '4 slow tendus to the side with each leg, then he stands still for 2 seconds.'],
      auto: function (rep) {
        return [rep.view === 'front' ? ok('Filmed from the front, as planned.') : warn('This didn’t look like it was filmed from the front.'), clearLine(rep)]
          .concat(straightLines(rep, ['left', 'right']));
      },
      questions: [STRAIGHT_Q] },
    { id: 'fondu-side-left', group: 'film', title: 'Fondu, side-on (left side nearer)',
      why: 'The other side from your earlier side fondu clip, so the standing leg is the near one.',
      skill: 'ph-l2', view: 'side',
      film: [SIDE_SETUP, 'His LEFT side nearer the iPad.', 'Still for 2 seconds, 4 fondus as before, still for 2 seconds.'],
      auto: function (rep) {
        var d = bendDepths(rep), out = [nearLine(rep, 'left'), clearLine(rep)];
        out.push((rep.bends || []).length === 4 ? ok('I counted 4 fondus.') : warn('I counted ' + (rep.bends || []).length + ' fondus (you planned 4).'));
        if (d.length) { out.push(info('Depth of each fondu at the nearer knee: ' + d.join(', ') + '\u00b0 (smaller = deeper).')); }
        return out;
      },
      questions: [{ id: 'shallowest', q: 'Watching the video, which fondu looked least deep?', options: ['1', '2', '3', '4', 'All about the same', 'Not sure'] },
        { id: 'standing', q: 'Which leg was he standing on?', options: ['Left (nearer)', 'Right (further)'] }] },
    { id: 'placement-front', group: 'film', title: 'Placement through a combination, from the front',
      why: 'His teacher’s main point: keeping placement from the first count to the last. This checks the new start-middle-end comparison.',
      skill: 'ph-combo', view: 'front',
      film: [FRONT_SETUP, 'In the centre (no barre in front of him).', 'Still for 2 seconds, a short combination he knows from class (about 20 to 40 seconds), still for 2 seconds.'],
      auto: function (rep) {
        return [rep.view === 'front' ? ok('Filmed from the front, as planned.') : warn('This didn’t look like it was filmed from the front.'), clearLine(rep)].concat(placementLines(rep));
      },
      questions: [{ id: 'what', q: 'What was the combination, roughly?', text: true },
        { id: 'drift', q: 'By eye, did his placement change from the start to the end?', options: ['No', 'A little', 'Yes, clearly', 'Not sure'] },
        { id: 'where', q: 'If it changed: what, and when?', text: true }] },
    { id: 'placement-side', group: 'film', title: 'Placement through a combination, side-on',
      why: 'The same from the side, where the page compares how upright he stays.',
      skill: 'ph-combo', view: 'side',
      film: [SIDE_SETUP, 'At the barre or in the centre.', 'Still for 2 seconds, a short combination he knows from class (about 20 to 40 seconds), still for 2 seconds.'],
      auto: function (rep) { return [rep.view === 'side' ? ok('Filmed side-on, as planned.') : warn('This didn’t look side-on.'), clearLine(rep)].concat(placementLines(rep)); },
      questions: [{ id: 'what', q: 'What was the combination, roughly?', text: true },
        { id: 'drift', q: 'By eye, did he stay as upright at the end as at the start?', options: ['Yes', 'Mostly', 'No', 'Not sure'] }] },
    { id: 'changement-side', group: 'film', title: 'Changements, side-on', needsSetup: true,
      why: 'Tests the jump finder and landings (the jump settings are still provisional).',
      skill: 'ph-l3', view: 'side',
      film: [SIDE_SETUP, 'Only after the safety setup check (floor, space).', 'Still for 2 seconds, 4 to 6 small changements in place, still for 2 seconds.'],
      auto: function (rep) {
        var j = rep.jumps || [], lands = j.filter(function (x) { return x.clear && x.landingBend !== null; }).map(function (x) { return r(x.landingBend); });
        return [rep.view === 'side' ? ok('Filmed side-on, as planned.') : warn('This didn’t look side-on.'), clearLine(rep),
          info('I found ' + j.length + ' jump' + (j.length === 1 ? '' : 's') + '.'),
          info(lands.length ? 'Deeper knee on each clear landing: ' + lands.join(', ') + '\u00b0.' : 'I couldn’t see any landing clearly.')];
      },
      questions: [{ id: 'count', q: 'How many changements did he do?', options: ['3', '4', '5', '6', '7', '8'] }] },
    { id: 'temps-leve-side', group: 'film', title: 'Temps levés, side-on', needsSetup: true,
      why: 'One-leg jumps: does the tracker hold onto the leg, and are the take-offs found?',
      skill: 'ph-l4', view: 'side',
      film: [SIDE_SETUP, 'Only after the safety setup check (floor, space).', 'Still for 2 seconds, 4 temps levés on one leg, still for 2 seconds.'],
      auto: function (rep) {
        var j = rep.jumps || [];
        return [rep.view === 'side' ? ok('Filmed side-on, as planned.') : warn('This didn’t look side-on.'), clearLine(rep),
          info('I found ' + j.length + ' jump' + (j.length === 1 ? '' : 's') + '.')];
      },
      questions: [{ id: 'count', q: 'How many temps levés did he do?', options: ['2', '3', '4', '5', '6'] },
        { id: 'leg', q: 'Which leg was he on?', options: ['The leg nearer the iPad', 'The leg further away'] }] },

    { id: 'earlier-clips', group: 'notes', title: 'Your earlier clips (no filming)',
      why: 'Two questions left over from the first clips.',
      questions: [{ id: 'clip4', q: 'Clip 4 (Dec 12, the mixed phrase, about 22 s): what did he do, roughly when? (e.g. “0-8 s grand plié in first; 9-12 s fondu…”)', text: true },
        { id: 'clips12', q: 'Clips 1 and 2 (pliés): demi or grand pliés, and in which position?', text: true }] },
    { id: 'airplay', group: 'notes', title: 'AirPlay: iPad to the TV',
      why: 'How the results reach the TV.',
      steps: ['TV: Settings > General > Apple AirPlay Settings > AirPlay On.',
        'iPad: swipe down from the top-right corner > Screen Mirroring > choose the Frame, type the code the TV shows.',
        'Tap “Show the lag clock” below. With your phone, take one photo showing both the iPad and the TV. The two times differ by the lag. Do it three times.',
        'Then play any video with sound on the iPad, and leave it mirroring for 10 minutes.'],
      lagClock: true,
      questions: [{ id: 'lag', q: 'The three lag readings (iPad time minus TV time), e.g. “0.21, 0.19, 0.25”', text: true },
        { id: 'sound', q: 'Did the sound come out of the TV, in time with the picture?', options: ['Yes, in time', 'Yes, but late', 'No sound on the TV'] },
        { id: 'readable', q: 'After “Show big on the TV”: can he read it from where he dances?', options: ['Yes', 'Only just', 'No'] },
        { id: 'ten', q: 'Did it stay connected for 10 minutes?', options: ['Yes', 'It dropped out', 'The iPad locked'] }] },
    { id: 'tv', group: 'notes', title: 'The TV app: install and a long session',
      why: 'Skip this until you have tried installing it (docs/TV-INSTALL.md).',
      steps: ['If installed: open Ballet Practice on the TV, Grown-ups > TV tests.', 'For the long session: tile 6, 15 minutes, hands off the remote.'],
      questions: [{ id: 'installed', q: 'Did the TV app install and open?', options: ['Yes', 'No', 'Not tried yet'] },
        { id: 'platform', q: 'The platform line on the TV tests page (copy it roughly)', text: true },
        { id: 'keys', q: 'Did the remote’s arrows, OK and Back all work?', options: ['Yes', 'Some did', 'No', 'Not tried yet'] },
        { id: 'offline', q: 'With the computer off (or Wi-Fi off), did the app still open?', options: ['Yes', 'No', 'Not tried yet'] },
        { id: 'long', q: '15-minute session: did it reach 15:00 without dimming or Art Mode?', options: ['Yes', 'It dimmed', 'Art Mode came on', 'Not tried yet'] }] }
  ];

  // A few numbers from the analysis, for the report (no video, no pictures).
  function summary(rep) {
    var s = { view: rep.view, near: rep.near, clearPct: rep.clearPct, seconds: Math.round(rep.duration * 10) / 10, metrics: rep.metrics, straight: rep.straight };
    if (rep.bends) { s.bendDepths = bendDepths(rep); }
    if (rep.jumps) { s.jumps = rep.jumps.map(function (j) { return { at: Math.round(j.takeoff * 10) / 10, landing: r(j.landingBend), clear: j.clear }; }); }
    if (rep.placement) {
      s.placement = { basis: rep.placement.basis, segments: rep.placement.segments,
        rows: rep.placement.rows.map(function (x) { return { label: x.label, values: x.values.map(function (v) { return v === null ? null : Math.round(v * 10) / 10; }), drift: Math.round(x.drift * 10) / 10 }; }) };
    }
    s.focus = rep.focus ? rep.focus.text : null;
    return s;
  }

  // The report as plain text. results: { testId: { ts, auto, summary, answers } }
  function reportText(results, appVersion, when) {
    var lines = ['Ballet Practice: test results', 'App version ' + appVersion + ', ' + when, ''];
    TESTS.forEach(function (t) {
      var res = results[t.id] || {};
      var answered = res.answers && Object.keys(res.answers).some(function (k) { return res.answers[k]; });
      if (!res.ts && !answered) { lines.push('== ' + t.title + ': not done'); lines.push(''); return; }
      lines.push('== ' + t.title + (res.ts ? ' (clip looked at ' + new Date(res.ts).toISOString().slice(0, 16).replace('T', ' ') + ')' : ''));
      (res.auto || []).forEach(function (a) { lines.push('  [' + a.kind + '] ' + a.text); });
      (t.questions || []).forEach(function (q) {
        var a = res.answers && res.answers[q.id];
        lines.push('  Q: ' + q.q); lines.push('  A: ' + (a ? a : '(no answer)'));
      });
      if (res.summary) { lines.push('  numbers: ' + JSON.stringify(res.summary)); }
      lines.push('');
    });
    return lines.join('\n');
  }

  var api = { TESTS: TESTS, summary: summary, reportText: reportText };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; } else { root.BalletTests = api; }
})(this);
