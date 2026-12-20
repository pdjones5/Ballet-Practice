/* Ballet Practice: film-and-critique analysis (Stage 3).
 * Runs on the iPad page, and in Node for tests (node tools/test-analysis.js).
 *
 * Input: one record per video frame (see frameFromLandmarks), already in degrees and aspect-corrected.
 * Output: measurements that compare him with himself, worded as things to look at, never verdicts.
 * Only frames the "couldn't see clearly" rule passes are used. No ballet instruction is written here:
 * what to do about an observation comes from the skill's own cues in the skill library.
 *
 * All thresholds are provisional and live in SETTINGS so they can be tuned from real clips.
 */
(function (root) {
  'use strict';

  var SETTINGS = {
    // "Couldn't see clearly" rule (tuned Dec 13): see CLAUDE.md
    clear: { movingJump: 50, standingJump: 35, minVis: 0.5, ankleVis: 0.4, shoulderDx: 0.04, pad: 5, look: 5 },
    // a bend is a dip of the knee angle this far below standing
    bend: { lowest: 5, drop: 20, edge: 8, minSeconds: 0.3, mergeSeconds: 0.3, smooth: 5, minClearShare: 0.8 },
    // a jump: the lower ankle rises above the nearby floor AND the hips rise above standing height (shares of leg length).
    // PROVISIONAL: tune on single-move clips 6-7 (changement, temps levé), see docs/DEVICE-TESTS.md
    jump: { lift: 0.06, hipLift: 0.04, skipEnds: 1.0, floorWindow: 1.5, minAir: 0.05, maxAir: 0.8, landingWindow: 0.5 },
    still: { band: 0.015, minSeconds: 0.5, skipEnds: 1.5 },
    // when an observation becomes "something to look at"
    look: { evenness: 15, depthSpread: 15, leanChange: 8, landingSpread: 20, armDiff: 15,
      // Dec 18, PROVISIONAL: shoulders tipping from how they were at the start; the standing knee bending from its
      // start; one knee finishing straight later than the other in a one-leg bend (seconds)
      shoulderChange: 5, supportKneeDrop: 10, finishGap: 0.4 },
    // Placement held through a clip (Dec 17, from his teacher's report): start vs middle vs end, compared with himself.
    // PROVISIONAL limits (degrees of change from the start), to tune on combination clips.
    placement: { lean: 6, shoulders: 5, hips: 5, knees: 8, arms: 15, minFrames: 5, bentKnee: 150 },
    // The tracker's reading of the same frame differs by a few degrees between runs on the iPad (Dec 16: typically 1,
    // sometimes 4+). Something is flagged only if it clears its limit by more than this, so a borderline clip doesn't
    // flip between "flagged" and "not" from run to run.
    wobble: 3,
    minClearPct: 50
  };

  // ---------- geometry ----------
  function angleAt(a, b, c, ar) {
    var v1x = (a.x - b.x) * ar, v1y = a.y - b.y, v2x = (c.x - b.x) * ar, v2y = c.y - b.y;
    var m = Math.sqrt(v1x * v1x + v1y * v1y) * Math.sqrt(v2x * v2x + v2y * v2y);
    if (!m) { return null; }
    return Math.acos(Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / m))) * 180 / Math.PI;
  }
  function dist(a, b, ar) { var dx = (a.x - b.x) * ar, dy = a.y - b.y; return Math.sqrt(dx * dx + dy * dy); }
  // elevation of the upper arm: 0 = hanging down, 90 = out to the side, 180 = straight up
  function armElevation(sh, el, ar) {
    var dx = (el.x - sh.x) * ar, dy = el.y - sh.y, m = Math.sqrt(dx * dx + dy * dy);
    if (!m) { return null; }
    return Math.acos(Math.max(-1, Math.min(1, dy / m))) * 180 / Math.PI;
  }

  // Tilt of the line from his right point to his left point: + = his left side higher (degrees, from the front).
  function tilt(left, right, ar) {
    return Math.atan2(right.y - left.y, Math.abs(left.x - right.x) * ar) * 180 / Math.PI;
  }
  // From the front: how far the knee sits outside (+) or inside (-) the toe, as an angle down the shin.
  // His left leg is on the right of the picture (the iPad's main camera doesn't mirror).
  function kneeOverToe(knee, ankle, toe, isLeft, ar) {
    var out = (isLeft ? knee.x - toe.x : toe.x - knee.x) * ar, down = Math.max(1e-6, ankle.y - knee.y);
    return Math.atan2(out, down) * 180 / Math.PI;
  }

  // One frame from MediaPipe's 33 landmarks (normalised x, y, visibility). ar = video width / height.
  function frameFromLandmarks(t, lm, ar) {
    if (!lm) { return { t: t, person: false }; }
    function v(i) { return lm[i].visibility === undefined ? 1 : lm[i].visibility; }
    var hip = { x: (lm[23].x + lm[24].x) / 2, y: (lm[23].y + lm[24].y) / 2 };
    var sho = { x: (lm[11].x + lm[12].x) / 2, y: (lm[11].y + lm[12].y) / 2 };
    var legL = dist(lm[23], lm[25], ar) + dist(lm[25], lm[27], ar), legR = dist(lm[24], lm[26], ar) + dist(lm[26], lm[28], ar);
    return {
      t: t, person: true,
      lk: angleAt(lm[23], lm[25], lm[27], ar), rk: angleAt(lm[24], lm[26], lm[28], ar),
      lean: Math.atan2((sho.x - hip.x) * ar, hip.y - sho.y) * 180 / Math.PI,
      vis: { lh: v(23), rh: v(24), lk: v(25), rk: v(26), la: v(27), ra: v(28) },
      sdx: lm[11].x - lm[12].x,
      shoulderW: dist(lm[11], lm[12], ar), torsoLen: dist(sho, hip, ar),
      hipX: hip.x * ar, hipY: hip.y, ankleY: Math.max(lm[27].y, lm[28].y), laY: lm[27].y, raY: lm[28].y, legLen: Math.max(legL, legR),
      lArm: v(13) > 0.5 && v(11) > 0.5 ? armElevation(lm[11], lm[13], ar) : null,
      rArm: v(14) > 0.5 && v(12) > 0.5 ? armElevation(lm[12], lm[14], ar) : null,
      shoulderTilt: tilt(lm[11], lm[12], ar), hipTilt: tilt(lm[23], lm[24], ar),
      lKneeToe: lm[31] && v(31) > 0.5 ? kneeOverToe(lm[25], lm[27], lm[31], true, ar) : null,
      rKneeToe: lm[32] && v(32) > 0.5 ? kneeOverToe(lm[26], lm[28], lm[32], false, ar) : null
    };
  }

  // ---------- small helpers ----------
  function median(a) {
    if (!a.length) { return null; }
    var s = a.slice().sort(function (x, y) { return x - y; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function percentile(a, p) {
    if (!a.length) { return null; }
    var s = a.slice().sort(function (x, y) { return x - y; });
    return s[Math.min(s.length - 1, Math.max(0, Math.round(p * (s.length - 1))))];
  }
  function round(x) { return Math.round(x); }
  function secs(x) { return (Math.round(x * 10) / 10).toFixed(1); }

  // ---------- "couldn't see clearly" ----------
  function clearFrames(frames) {
    var c = SETTINGS.clear, n = frames.length, trig = [], prev = null, lastSign = 0, hist = [];
    for (var i = 0; i < n; i++) {
      var f = frames[i];
      if (!f.person || f.lk === null || f.rk === null) { trig.push('no person'); continue; }
      var why = '';
      if (prev) {
        var past = hist.slice(-c.look), ml = range(past, 0), mr = range(past, 1);
        var leftMoving = ml >= mr;
        if (Math.abs(f.lk - prev[0]) > (leftMoving ? c.movingJump : c.standingJump) ||
            Math.abs(f.rk - prev[1]) > (leftMoving ? c.standingJump : c.movingJump)) { why = 'knee jump'; }
      }
      if (f.sdx !== undefined && Math.abs(f.sdx) > c.shoulderDx) {
        var sign = f.sdx > 0 ? 1 : -1;
        if (lastSign && sign !== lastSign && !why) { why = 'turned or left/right swapped'; }
        lastSign = sign;
      }
      var nearLeft = f.vis.lk >= f.vis.rk;
      var hv = nearLeft ? f.vis.lh : f.vis.rh, kv = nearLeft ? f.vis.lk : f.vis.rk, av = nearLeft ? f.vis.la : f.vis.ra;
      if (!why && (hv < c.minVis || kv < c.minVis || av < c.ankleVis)) { why = 'leg hard to see'; }
      prev = [f.lk, f.rk]; hist.push(prev);
      trig.push(why);
    }
    var clear = [];
    for (var j = 0; j < n; j++) { clear.push(true); }
    for (var k = 0; k < n; k++) {
      if (trig[k]) { for (var m = Math.max(0, k - c.pad); m <= Math.min(n - 1, k + c.pad); m++) { clear[m] = false; } }
    }
    return { clear: clear, reasons: trig };
  }
  function range(list, k) {
    if (!list.length) { return 0; }
    var lo = Infinity, hi = -Infinity;
    for (var i = 0; i < list.length; i++) { lo = Math.min(lo, list[i][k]); hi = Math.max(hi, list[i][k]); }
    return hi - lo;
  }
  function stretches(frames, clear) {
    var out = [];
    for (var i = 0; i < clear.length; i++) {
      if (clear[i]) { continue; }
      var j = i;
      while (j + 1 < clear.length && !clear[j + 1]) { j++; }
      out.push({ from: frames[i].t, to: frames[j].t });
      i = j;
    }
    return out;
  }

  // ---------- which way he faces the camera ----------
  function detectView(frames, clear) {
    var ratios = [];
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      if (clear[i] && f.shoulderW !== undefined && f.torsoLen) { ratios.push(f.shoulderW / f.torsoLen); }
    }
    var r = median(ratios);
    if (r === null) { return { view: 'unknown', ratio: null }; }
    return { view: r >= 0.45 ? 'front' : r <= 0.3 ? 'side' : 'angled', ratio: r };
  }
  function nearSide(frames, clear) {
    var l = [], r = [];
    for (var i = 0; i < frames.length; i++) { if (frames[i].person) { l.push(frames[i].vis.lk); r.push(frames[i].vis.rk); } }
    return (median(l) || 0) >= (median(r) || 0) ? 'left' : 'right';
  }

  // ---------- bends (pliés, fondus...) from a knee-angle signal ----------
  function smooth(values, w) {
    var out = [], h = Math.floor(w / 2);
    for (var i = 0; i < values.length; i++) {
      var s = 0, n = 0;
      for (var j = i - h; j <= i + h; j++) { if (j >= 0 && j < values.length && values[j] !== null) { s += values[j]; n++; } }
      out.push(n ? s / n : null);
    }
    return out;
  }
  function findBends(frames, clear, signal) {
    var b = SETTINGS.bend, sm = smooth(signal, b.smooth), standing = [];
    for (var i = 0; i < sm.length; i++) { if (clear[i] && sm[i] !== null) { standing.push(sm[i]); } }
    var base = percentile(standing, 0.9);
    if (base === null) { return { base: null, bends: [] }; }
    var regions = [], inR = false, start = 0;
    for (var k = 0; k < sm.length; k++) {
      var low = sm[k] !== null && sm[k] < base - b.drop;
      if (low && !inR) { inR = true; start = k; }
      if (!low && inR) { inR = false; regions.push([start, k - 1]); }
    }
    if (inR) { regions.push([start, sm.length - 1]); }
    // merge close regions, drop tiny ones
    var merged = [];
    for (var r = 0; r < regions.length; r++) {
      var last = merged[merged.length - 1];
      if (last && frames[regions[r][0]].t - frames[last[1]].t < b.mergeSeconds) { last[1] = regions[r][1]; } else { merged.push(regions[r].slice()); }
    }
    var bends = [];
    // Between two bends, the highest point (straightest knee) is the boundary: a bend's edges never cross it,
    // even when he doesn't come all the way up between bends (fondus, clip 5 side, Dec 16).
    var cuts = [0];
    for (var c = 1; c < merged.length; c++) {
      var best = merged[c - 1][1] + 1;
      for (var k2 = merged[c - 1][1] + 1; k2 < merged[c][0]; k2++) { if (sm[k2] !== null && (sm[best] === null || sm[k2] > sm[best])) { best = k2; } }
      cuts.push(best);
    }
    cuts.push(sm.length - 1);
    for (var m = 0; m < merged.length; m++) {
      var a = merged[m][0], z = merged[m][1];
      while (a > cuts[m] && sm[a - 1] !== null && sm[a - 1] < base - b.edge) { a--; }
      while (z < cuts[m + 1] && sm[z + 1] !== null && sm[z + 1] < base - b.edge) { z++; }
      if (frames[z].t - frames[a].t < b.minSeconds) { continue; }
      // Depth: the middle of the bend's lowest few clear frames, not its single lowest frame (the tracker's reading
      // wobbles by a few degrees from run to run on the iPad, and the single lowest is the one most likely to be a wobble).
      var minV = Infinity, minI = a, nClear = 0, lows = [];
      for (var q = a; q <= z; q++) {
        if (clear[q]) { nClear++; }
        if (signal[q] !== null && clear[q]) { lows.push(signal[q]); if (signal[q] < minV) { minV = signal[q]; minI = q; } }
      }
      lows.sort(function (x, y) { return x - y; });
      var share = nClear / (z - a + 1);
      bends.push({ from: a, to: z, start: frames[a].t, end: frames[z].t, bottomT: frames[minI].t,
        depth: lows.length ? median(lows.slice(0, b.lowest)) : null, clear: share >= b.minClearShare });
    }
    return { base: base, bends: bends };
  }

  // ---------- jumps and landings (leg-agnostic) ----------
  function findJumps(frames, clear) {
    // The floor is where the lower ankle sits nearby in time (it drifts as he moves around the room).
    // In the air: the lower ankle is above that floor by a share of leg length. Only short flights count.
    var j = SETTINGS.jump, n = frames.length, legs = [], up = [];
    for (var i = 0; i < n; i++) { if (frames[i].person && frames[i].legLen) { legs.push(frames[i].legLen); } }
    var leg = median(legs), standHip = [];
    if (!leg) { return []; }
    // standing hip height: frames with both knees straight
    for (var h = 0; h < n; h++) {
      var fh = frames[h];
      if (clear[h] && fh.person && fh.hipY !== undefined && fh.lk >= 160 && fh.rk >= 160) { standHip.push(fh.hipY); }
    }
    var hipLevel = median(standHip);
    if (hipLevel === null) { return []; }
    for (var k = 0; k < n; k++) {
      var f = frames[k];
      if (!f.person || f.ankleY === undefined) { up.push(false); continue; }
      var near = [];
      for (var m = k; m >= 0 && f.t - frames[m].t <= j.floorWindow; m--) { if (frames[m].person) { near.push(frames[m].ankleY); } }
      for (var m2 = k + 1; m2 < n && frames[m2].t - f.t <= j.floorWindow; m2++) { if (frames[m2].person) { near.push(frames[m2].ankleY); } }
      up.push(percentile(near, 0.85) - f.ankleY > j.lift * leg && hipLevel - f.hipY > j.hipLift * leg);
    }
    var out = [];
    for (var a = 0; a < n; a++) {
      if (!up[a]) { continue; }
      var z = a;
      while (z + 1 < n && up[z + 1]) { z++; }
      var air = frames[z].t - frames[a].t, land = Math.min(n - 1, z + 1);
      var inside = frames[a].t - frames[0].t >= j.skipEnds && frames[n - 1].t - frames[z].t >= j.skipEnds;
      if (inside && air >= j.minAir && air <= j.maxAir) {
        var end = land, deepest = Infinity, allClear = true;
        while (end < n - 1 && frames[end + 1].t - frames[land].t <= j.landingWindow) { end++; }
        for (var q = a; q <= end; q++) {
          if (!clear[q]) { allClear = false; }
          var d = frames[q].person ? Math.min(frames[q].lk, frames[q].rk) : null;
          if (q >= land && d !== null && clear[q] && d < deepest) { deepest = d; }
        }
        out.push({ takeoff: frames[a].t, landing: frames[land].t, landingBend: deepest === Infinity ? null : deepest, clear: allClear });
      }
      a = z;
    }
    return out;
  }

  // ---------- staying still (balances) ----------
  function longestStill(frames, clear) {
    var s = SETTINGS.still, n = frames.length, best = 0, bestAt = null;
    if (!n) { return null; }
    var t0 = frames[0].t + s.skipEnds, t1 = frames[n - 1].t - s.skipEnds;
    var i = 0;
    while (i < n) {
      if (!(clear[i] && frames[i].t >= t0 && frames[i].t <= t1)) { i++; continue; }
      var lo = frames[i].hipX, hi = lo, j = i;
      while (j + 1 < n && clear[j + 1] && frames[j + 1].t <= t1) {
        var x = frames[j + 1].hipX, nlo = Math.min(lo, x), nhi = Math.max(hi, x);
        if (nhi - nlo > s.band) { break; }
        lo = nlo; hi = nhi; j++;
      }
      var d = frames[j].t - frames[i].t;
      if (d > best) { best = d; bestAt = frames[i].t; }
      i = j + 1;
    }
    return best >= s.minSeconds ? { seconds: best, at: bestAt } : { seconds: 0, at: null };
  }

  // ---------- placement held from start to end (Dec 17) ----------
  // His teacher: technique slips as combinations get harder. So: compare the start of a clip with its middle and end.
  // With 2+ clear bends (pliés, fondus), the same moment of each is compared: the lower half of the first, middle and
  // last bend. Otherwise the clip's clear frames are split into thirds. Each number is the median over that part.
  function placementDrift(frames, clear, view, bends, bendSignal, base, withArms) {
    var P = SETTINGS.placement, segs = [], basis;
    var cb = (bends || []).filter(function (b) { return b.clear && b.depth !== null; });
    function lowerHalf(b) {
      var idx = [], cut = (b.depth + base) / 2;
      for (var i = b.from; i <= b.to; i++) { if (clear[i] && frames[i].person && bendSignal[i] !== null && bendSignal[i] <= cut) { idx.push(i); } }
      return idx;
    }
    if (cb.length >= 2 && bendSignal && base !== null && base !== undefined) {
      basis = 'bends';
      segs.push({ label: 'first bend', idx: lowerHalf(cb[0]) });
      if (cb.length >= 3) { segs.push({ label: 'middle bend', idx: lowerHalf(cb[Math.floor(cb.length / 2)]) }); }
      segs.push({ label: 'last bend', idx: lowerHalf(cb[cb.length - 1]) });
    } else {
      basis = 'thirds';
      var ok = [];
      for (var i = 0; i < frames.length; i++) { if (clear[i] && frames[i].person) { ok.push(i); } }
      if (ok.length < 3 * P.minFrames) { return null; }
      var t0 = frames[ok[0]].t, t1 = frames[ok[ok.length - 1]].t, third = (t1 - t0) / 3;
      ['start', 'middle', 'end'].forEach(function (label, k) {
        segs.push({ label: label, idx: ok.filter(function (j) { var d = frames[j].t - t0; return d >= k * third && (k === 2 ? d <= t1 - t0 : d < (k + 1) * third); }) });
      });
    }
    var defs = view === 'side' ? [{ key: 'lean', label: 'Body upright (lean)', get: function (f) { return f.lean; } }] : [
      { key: 'shoulders', label: 'Shoulders level', get: function (f) { return f.shoulderTilt; } },
      { key: 'hips', label: 'Hips level', get: function (f) { return f.hipTilt; } },
      { key: 'knees', label: 'Left knee over the foot', side: 'left', get: function (f) { return f.lk < P.bentKnee ? f.lKneeToe : null; } },
      { key: 'knees', label: 'Right knee over the foot', side: 'right', get: function (f) { return f.rk < P.bentKnee ? f.rKneeToe : null; } },
      { key: 'arms', label: 'Arms at matching heights', get: function (f) {
        return withArms && f.lArm !== null && f.rArm !== null && f.lArm !== undefined && Math.max(f.lArm, f.rArm) > 30 ? f.lArm - f.rArm : null; } },
      { key: 'lean', label: 'Body upright (sideways)', get: function (f) { return f.lean; } }
    ];
    var rows = [];
    defs.forEach(function (d) {
      var vals = segs.map(function (sg) {
        var v = [];
        sg.idx.forEach(function (j) { var x = d.get(frames[j]); if (x !== null && x !== undefined && !isNaN(x)) { v.push(x); } });
        return v.length >= P.minFrames ? median(v) : null;
      });
      if (vals[0] === null) { return; }
      var drift = -1, at = -1;
      for (var k = 1; k < vals.length; k++) { if (vals[k] !== null && Math.abs(vals[k] - vals[0]) > drift) { drift = Math.abs(vals[k] - vals[0]); at = k; } }
      if (at < 0) { return; }
      rows.push({ key: d.key, label: d.label, side: d.side || null, values: vals, drift: drift, at: at });
    });
    return { basis: basis, segments: segs.map(function (sg) { return sg.label; }), rows: rows };
  }
  function placementText(row, segs) {
    var a = row.values[0], b = row.values[row.at], when = segs[row.at], d = round(row.drift);
    var s = 'From the ' + segs[0] + ' to the ' + when + ', ';
    if (row.key === 'shoulders' || row.key === 'hips') {
      var part = row.key === 'shoulders' ? 'shoulder' : 'hip';
      return s + 'your ' + (b > a ? 'left ' + part + ' rose' : 'right ' + part + ' rose') + ' compared with the other by ' + d + '\u00b0. ' +
        'Something to look at: keeping your ' + row.key + ' as level at the end as at the start.';
    }
    if (row.key === 'knees') {
      return s + 'your ' + row.side + ' knee moved ' + d + '\u00b0 ' + (b > a ? 'further outside' : 'further inside') + ' your foot. ' +
        'Something to look at: keeping your knees over your feet all the way through.';
    }
    if (row.key === 'arms') {
      return s + 'your ' + (b > a ? 'left' : 'right') + ' arm drifted ' + d + '\u00b0 higher than the other. ' +
        'Something to look at: arms at matching heights to the end.';
    }
    return s + 'your body tipped ' + d + '\u00b0 from where it was. Something to look at: staying as tall at the end as at the start.';
  }

  // How straight the knees read (for the side-on straight-knee test; not used for feedback yet).
  function kneeStraightness(frames, clear) {
    var out = {};
    ['lk', 'rk'].forEach(function (k) {
      var start = [], all = [], vis = [];
      for (var i = 0; i < frames.length; i++) {
        var f = frames[i];
        if (!f.person || f[k] === null) { continue; }
        vis.push(f.vis[k]);
        if (!clear[i]) { continue; }
        all.push(f[k]);
        if (f.t - frames[0].t < 1.5) { start.push(f[k]); }
      }
      out[k === 'lk' ? 'left' : 'right'] = { standing: start.length ? round(median(start)) : null,
        straightest: all.length ? round(percentile(all, 0.95)) : null, visibility: vis.length ? Math.round(median(vis) * 100) / 100 : null };
    });
    return out;
  }

  // ---------- the report ----------
  var SUPPORTED = ['plie-count-and-tempo', 'left-right-evenness', 'near-leg-depth-consistency', 'near-leg-bend-and-stretch',
    'torso-upright', 'landing-knee-bend', 'adagio-balance', 'finish-balance', 'arm-height-evenness', 'placement-hold',
    'shoulder-level', 'supporting-knee-straight', 'knee-bend-both', 'jump-landing-knee-bend', 'finish-balance-hold'];
  // names used in the content batches (Dec 18) for measures that already existed
  var ALIAS = { 'jump-landing-knee-bend': 'landing-knee-bend', 'finish-balance-hold': 'finish-balance' };
  var VIEW_OF = { 'left-right-evenness': 'front', 'near-leg-depth-consistency': 'side',
    'torso-upright': 'side', 'arm-height-evenness': 'front', 'shoulder-level': 'front',
    // the far leg is unreliable from the side, so both knees are compared only from the front
    'knee-bend-both': 'front' };
  // Placement from start to end is checked on every barre and centre skill (his school's main point, Dec 17),
  // even where the skill's own checks don't list it. Not on jumps or turns, where the tracker loses him.
  var PLACEMENT_FOR = ['barre', 'centre', 'practice'];

  // skill: from the skill library (uses skill.checks). viewChoice: 'auto', 'side' or 'front'.
  function analyse(frames, skill, viewChoice) {
    var L = SETTINGS.look, rep = { observations: [], looks: [], unclear: [], unsupported: [], notThisView: [], metrics: {} };
    var cl = clearFrames(frames), clear = cl.clear;
    var nClear = 0;
    for (var i = 0; i < clear.length; i++) { if (clear[i]) { nClear++; } }
    rep.clearPct = frames.length ? Math.round(100 * nClear / frames.length) : 0;
    rep.unclear = stretches(frames, clear);
    rep.clearMask = clear;
    var dv = detectView(frames, clear);
    rep.detectedView = dv.view;
    rep.view = viewChoice && viewChoice !== 'auto' ? viewChoice : dv.view;
    rep.near = nearSide(frames, clear);
    rep.duration = frames.length ? frames[frames.length - 1].t - frames[0].t : 0;

    if (rep.clearPct < SETTINGS.minClearPct) {
      rep.tooUnclear = true;
      rep.observations.push('I couldn’t see most of this clip clearly, so I won’t comment on it. Try filming again: ' +
        'whole body in the picture, camera at hip height, square to the side or the front.');
      return rep;
    }
    if (rep.view === 'angled' || rep.view === 'unknown') {
      rep.observations.push('He seems to be at an angle to the camera. The checks work best filmed square from the side or the front.');
    }

    var wanted = ((skill && skill.checks) || []).slice(), measures = {};
    if (skill && PLACEMENT_FOR.indexOf(skill.category) >= 0 && !wanted.some(function (c) { return c.measure === 'placement-hold'; })) {
      wanted.push({ measure: 'placement-hold' });
    }
    for (var w = 0; w < wanted.length; w++) {
      var id = ALIAS[wanted[w].measure] || wanted[w].measure;
      if (SUPPORTED.indexOf(id) < 0) { rep.unsupported.push(id); continue; }
      if (VIEW_OF[id] && rep.view !== VIEW_OF[id] && !(id === 'torso-upright' && rep.view === 'front')) { rep.notThisView.push(id); continue; }
      measures[id] = true;
    }

    // bends
    var bendSkill = measures['plie-count-and-tempo'] || measures['left-right-evenness'] || measures['near-leg-depth-consistency'] ||
      measures['near-leg-bend-and-stretch'] || measures['knee-bend-both'];
    var needBends = bendSkill || measures['torso-upright'];
    var bends = [], sig = null;
    rep.straight = kneeStraightness(frames, clear);
    var oneLeg = !!(measures['near-leg-bend-and-stretch'] || measures['knee-bend-both']) && rep.view !== 'side';
    if (needBends) {
      sig = [];
      for (var k = 0; k < frames.length; k++) {
        var f = frames[k];
        if (!f.person) { sig.push(null); continue; }
        // side: the leg nearer the camera. Front: one-leg bends (fondu) follow the more-bent knee, whichever
        // leg it is (leg-agnostic, like jumps); two-leg bends (plié) use both knees together.
        sig.push(rep.view === 'side' ? (rep.near === 'left' ? f.lk : f.rk) : oneLeg ? Math.min(f.lk, f.rk) : (f.lk + f.rk) / 2);
      }
      var fb = findBends(frames, clear, sig);
      bends = fb.bends;
      rep.metrics.standingKnee = fb.base === null ? null : round(fb.base);
      rep.bends = bends;
    }
    var clearBends = bends.filter(function (b) { return b.clear; });
    var unclearBends = [];
    for (var u = 0; u < bends.length; u++) { if (!bends[u].clear) { unclearBends.push(u + 1); } }

    if (measures['plie-count-and-tempo'] || measures['near-leg-bend-and-stretch']) {
      rep.metrics.bends = bends.length;
      if (bends.length) {
        var gaps = [];
        // timed from where each bend starts (the bottom of a bend is flat, so its lowest moment jitters)
        for (var g = 1; g < bends.length; g++) { gaps.push(bends[g].start - bends[g - 1].start); }
        var each = median(bends.map(function (b) { return b.end - b.start; }));
        rep.metrics.secondsPerBend = gaps.length ? Math.round(median(gaps) * 10) / 10 : null;
        rep.observations.push('I counted ' + bends.length + ' bend' + (bends.length === 1 ? '' : 's') +
          (gaps.length ? ', one about every ' + secs(median(gaps)) + ' seconds' : '') + ' (each took about ' + secs(each) + ' s).');
      } else {
        rep.observations.push('I didn’t find any bends in this clip.');
      }
      if (unclearBends.length) { rep.observations.push('I couldn’t see bend ' + unclearBends.join(', ') + ' clearly, so I left ' + (unclearBends.length === 1 ? 'it' : 'them') + ' out.'); }
    }

    if ((measures['near-leg-depth-consistency'] || measures['plie-count-and-tempo'] || measures['near-leg-bend-and-stretch']) && clearBends.length >= 2) {
      var depths = clearBends.map(function (b) { return b.depth; });
      var lo = Math.min.apply(null, depths), hi = Math.max.apply(null, depths), spread = hi - lo;
      rep.metrics.depthSpread = round(spread);
      var shallow = [];
      for (var d = 0; d < bends.length; d++) { if (bends[d].clear && bends[d].depth - lo > (L.depthSpread + SETTINGS.wobble)) { shallow.push(d + 1); } }
      // which knee did the bending, from the front (he faces the camera, so his right is on the left of the picture)
      var whichKnee = rep.view === 'side' ? 'your ' + rep.near + ' knee, nearer the camera' : 'the more-bent knee';
      if (oneLeg) {
        var rightMore = 0;
        for (var w2 = 0; w2 < clearBends.length; w2++) {
          var fb2 = frames[clearBends[w2].from], lo2 = Infinity, isRight = false;
          for (var q3 = clearBends[w2].from; q3 <= clearBends[w2].to; q3++) {
            fb2 = frames[q3];
            if (clear[q3] && fb2.person && Math.min(fb2.lk, fb2.rk) < lo2) { lo2 = Math.min(fb2.lk, fb2.rk); isRight = fb2.rk < fb2.lk; }
          }
          if (isRight) { rightMore++; }
        }
        if (rightMore === clearBends.length) { whichKnee = 'your right knee, on the left of the picture'; }
        else if (rightMore === 0) { whichKnee = 'your left knee, on the right of the picture'; }
        rep.metrics.bendingKnee = rightMore === clearBends.length ? 'right' : rightMore === 0 ? 'left' : 'both';
      }
      rep.observations.push('Your bends went down to between ' + round(lo) + '\u00b0 and ' + round(hi) + '\u00b0 at the knee (' +
        (rep.view === 'side' || oneLeg ? whichKnee : 'both knees together') + '), a spread of ' + round(spread) + '\u00b0.');
      // From the front, one-leg bends (fondu) are compared on the knee that did the bending, and the page names it.
      // A grown-up checked clip 5 by eye (Dec 16): his right knee was shallower on bend 2, as measured (100 vs 77-89 deg).
      if (shallow.length) {
        rep.looks.push({ measure: 'depth', size: spread / L.depthSpread,
          text: 'Bend ' + shallow.join(', ') + (shallow.length === 1 ? ' was' : ' were') + ' not as deep as your deepest one' +
            ((oneLeg || rep.view === 'side') && whichKnee !== 'the more-bent knee' ? ' (' + whichKnee + ')' : '') + '. Something to look at: making each bend match the others.' });
      }
    }

    if (measures['left-right-evenness'] && clearBends.length) {
      var worst = 0, worstN = 0;
      for (var e = 0; e < bends.length; e++) {
        if (!bends[e].clear) { continue; }
        var mx = 0;
        for (var q = bends[e].from; q <= bends[e].to; q++) {
          if (clear[q] && frames[q].person) { mx = Math.max(mx, Math.abs(frames[q].lk - frames[q].rk)); }
        }
        bends[e].lrGap = mx;
        if (mx > worst) { worst = mx; worstN = e + 1; }
      }
      rep.metrics.maxLeftRightGap = round(worst);
      var b0 = bends[worstN - 1], leftLower = 0;
      if (b0) {
        for (var q2 = b0.from; q2 <= b0.to; q2++) { if (clear[q2] && frames[q2].person) { leftLower += frames[q2].lk < frames[q2].rk ? 1 : -1; } }
      }
      rep.observations.push('Left and right knees were at most ' + round(worst) + '° apart (on bend ' + worstN + ').');
      if (worst > (L.evenness + SETTINGS.wobble)) {
        rep.looks.push({ measure: 'evenness', size: worst / L.evenness,
          text: 'On bend ' + worstN + ' your ' + (leftLower > 0 ? 'left' : 'right') + ' knee bent more than your ' +
            (leftLower > 0 ? 'right' : 'left') + ' (up to ' + round(worst) + '° apart). Something to look at: both knees bending together.' });
      }
    }

    if (measures['torso-upright']) {
      var leanBase = [], leans = [];
      for (var z = 0; z < frames.length; z++) {
        if (!clear[z] || !frames[z].person) { continue; }
        if (frames[z].t - frames[0].t < 1.5) { leanBase.push(frames[z].lean); } else { leans.push(frames[z].lean); }
      }
      var lb = median(leanBase.length ? leanBase : leans), maxDev = 0, at = null;
      for (var y = 0; y < frames.length; y++) {
        if (clear[y] && frames[y].person && Math.abs(frames[y].lean - lb) > maxDev) { maxDev = Math.abs(frames[y].lean - lb); at = frames[y].t; }
      }
      rep.metrics.maxLeanChange = round(maxDev);
      rep.observations.push('Your body stayed within ' + round(maxDev) + '° of how you stood at the start.');
      if (maxDev > (L.leanChange + SETTINGS.wobble)) {
        rep.looks.push({ measure: 'lean', size: maxDev / L.leanChange,
          text: 'Around ' + secs(at - frames[0].t) + ' s your body tipped ' + round(maxDev) + '° from where it started. ' +
            'Something to look at: staying as tall as at the start.' });
      }
    }

    if (measures['landing-knee-bend']) {
      var jumps = findJumps(frames, clear), cj = jumps.filter(function (x) { return x.clear && x.landingBend !== null; });
      rep.jumps = jumps;
      rep.metrics.jumps = jumps.length;
      if (!jumps.length) { rep.observations.push('I didn’t find any jumps in this clip.'); }
      else {
        rep.observations.push('I found ' + jumps.length + ' jump' + (jumps.length === 1 ? '' : 's') + (cj.length < jumps.length ?
          '; I couldn’t see ' + (jumps.length - cj.length) + ' of the landings clearly' : '') + '.');
      }
      if (cj.length) {
        var lb2 = cj.map(function (x) { return x.landingBend; }), lo2 = Math.min.apply(null, lb2), hi2 = Math.max.apply(null, lb2);
        rep.metrics.landingSpread = round(hi2 - lo2);
        rep.observations.push('On landing your deeper knee bent to between ' + round(lo2) + '° and ' + round(hi2) + '°.');
        if (cj.length >= 2 && hi2 - lo2 > (L.landingSpread + SETTINGS.wobble)) {
          var least = 0;
          for (var c2 = 0; c2 < jumps.length; c2++) { if (jumps[c2].landingBend === hi2) { least = c2 + 1; } }
          rep.looks.push({ measure: 'landing', size: (hi2 - lo2) / L.landingSpread,
            text: 'Jump ' + least + ' landed with the least knee bend of all your jumps. Something to look at: landing the same way each time.' });
        }
      }
    }

    if (measures['adagio-balance'] || measures['finish-balance']) {
      var st = longestStill(frames, clear);
      rep.metrics.longestStill = st ? Math.round(st.seconds * 10) / 10 : null;
      rep.observations.push(st && st.seconds ? 'The longest you held still (away from the start and end) was ' + secs(st.seconds) +
        ' s, from about ' + secs(st.at - frames[0].t) + ' s.' : 'I didn’t find a still moment away from the start and end.');
    }

    if (measures['arm-height-evenness']) {
      var diffs = [];
      for (var a2 = 0; a2 < frames.length; a2++) {
        var fr = frames[a2];
        if (clear[a2] && fr.person && fr.lArm !== null && fr.rArm !== null && fr.lArm !== undefined && Math.max(fr.lArm, fr.rArm) > 30) {
          diffs.push({ d: Math.abs(fr.lArm - fr.rArm), t: fr.t, leftHigher: fr.lArm > fr.rArm });
        }
      }
      if (!diffs.length) { rep.observations.push('I couldn’t see both arms clearly when they were raised.'); }
      else {
        var ds = diffs.map(function (x) { return x.d; }), typical = percentile(ds, 0.9);
        rep.metrics.armDiff = round(typical);
        rep.observations.push('With your arms raised, they were usually within ' + round(typical) + '° of each other.');
        if (typical > (L.armDiff + SETTINGS.wobble)) {
          var lh = diffs.filter(function (x) { return x.leftHigher; }).length > diffs.length / 2;
          rep.looks.push({ measure: 'arms', size: typical / L.armDiff,
            text: 'Your ' + (lh ? 'left' : 'right') + ' arm was often higher than your ' + (lh ? 'right' : 'left') +
              '. Something to look at: arms at matching heights.' });
        }
      }
    }

    if (measures['placement-hold']) {
      // bends are compared like with like only when the skill is a bending one (pliés, fondus)
      var pd = placementDrift(frames, clear, rep.view, bendSkill ? bends : null, bendSkill ? sig : null, rep.metrics.standingKnee,
        // at the barre one hand holds on, so the arms aren't compared there
        !(skill && skill.category === 'barre')), PL = SETTINGS.placement;
      rep.placement = pd;
      if (!pd || !pd.rows.length) { rep.observations.push('I couldn’t see enough of this clip clearly to compare the start with the end.'); }
      else {
        var worstRow = null;
        pd.rows.forEach(function (row) {
          var mk = 'placement' + row.key.charAt(0).toUpperCase() + row.key.slice(1);
          rep.metrics[mk] = Math.max(rep.metrics[mk] || 0, round(row.drift));
          if (row.drift > PL[row.key] + SETTINGS.wobble && (!worstRow || row.drift / PL[row.key] > worstRow.drift / PL[worstRow.key])) { worstRow = row; }
        });
        rep.observations.push('I compared your ' + pd.segments.join(', ') + ' (' + (pd.basis === 'bends' ? 'the lower half of each' : 'about a third of the clip each') + '). ' +
          (worstRow ? 'One thing changed more than the rest; it’s below.' : 'What I could measure stayed much the same from start to end.'));
        if (worstRow) { rep.looks.push({ measure: 'placement', size: worstRow.drift / PL[worstRow.key], text: placementText(worstRow, pd.segments) }); }
      }
    }

    if (measures['shoulder-level']) {
      // shoulders level as at the start (he faces the camera): how far the line across the shoulders tipped
      var sb0 = [], sdev = [];
      for (var s1 = 0; s1 < frames.length; s1++) {
        if (clear[s1] && frames[s1].person && frames[s1].shoulderTilt !== undefined && frames[s1].t - frames[0].t < 1.5) { sb0.push(frames[s1].shoulderTilt); }
      }
      var sBase = median(sb0);
      if (sBase === null) { rep.observations.push('I couldn’t see your shoulders clearly at the start, so I didn’t compare them.'); }
      else {
        for (var s2 = 0; s2 < frames.length; s2++) {
          var fs2 = frames[s2];
          if (clear[s2] && fs2.person && fs2.shoulderTilt !== undefined) { sdev.push({ d: fs2.shoulderTilt - sBase, t: fs2.t }); }
        }
        // the 90th percentile, so a single wobbly frame doesn't count
        var mags = sdev.map(function (x) { return Math.abs(x.d); }), typ = percentile(mags, 0.9) || 0, big = null;
        for (var s3 = 0; s3 < sdev.length; s3++) { if (Math.abs(sdev[s3].d) >= typ && (!big || Math.abs(sdev[s3].d) < Math.abs(big.d))) { big = sdev[s3]; } }
        rep.metrics.shoulderChange = round(typ);
        rep.observations.push('Your shoulders stayed within about ' + round(typ) + '° of how level they were at the start.');
        if (typ > L.shoulderChange + SETTINGS.wobble && big) {
          rep.looks.push({ measure: 'shoulders', size: typ / L.shoulderChange,
            text: 'Around ' + secs(big.t - frames[0].t) + ' s your ' + (big.d > 0 ? 'left' : 'right') + ' shoulder was ' + round(Math.abs(big.d)) +
              '° higher, compared with the other, than at the start. Something to look at: shoulders staying level.' });
        }
      }
    }

    if (measures['supporting-knee-straight']) {
      // the standing leg is the one whose ankle is lower (on the floor); from the side only the nearer leg is trusted
      var sk = [], skStart = [], nearOnly = rep.view === 'side', nearIsLeft = rep.near === 'left', skipped = 0;
      for (var k1 = 0; k1 < frames.length; k1++) {
        var fk = frames[k1];
        if (!clear[k1] || !fk.person || fk.laY === undefined) { continue; }
        var leftStands = fk.laY >= fk.raY;
        if (nearOnly && leftStands !== nearIsLeft) { skipped++; continue; }
        var kv = leftStands ? fk.lk : fk.rk;
        sk.push({ v: kv, t: fk.t, left: leftStands });
        if (fk.t - frames[0].t < 1.5) { skStart.push(kv); }
      }
      if (sk.length < 15 || !skStart.length) {
        rep.observations.push(nearOnly && skipped > sk.length ? 'Your standing leg was the one further from the camera, so I couldn’t judge it. Film with your standing leg nearer the camera.' :
          'I couldn’t see your standing knee clearly enough to compare it with the start.');
      } else {
        var stand0 = median(skStart), lowV = percentile(sk.map(function (x) { return x.v; }), 0.1), drop = stand0 - lowV, at2 = null;
        for (var k2 = 0; k2 < sk.length; k2++) { if (sk[k2].v <= lowV) { at2 = sk[k2]; break; } }
        rep.metrics.supportKneeDrop = round(Math.max(0, drop));
        rep.observations.push('Your standing knee read ' + round(stand0) + '° at the start and ' + round(lowV) + '° at its least straight' +
          (at2 ? ' (around ' + secs(at2.t - frames[0].t) + ' s)' : '') + '.');
        if (drop > L.supportKneeDrop + SETTINGS.wobble && at2) {
          rep.looks.push({ measure: 'supporting knee', size: drop / L.supportKneeDrop,
            text: 'Around ' + secs(at2.t - frames[0].t) + ' s your standing ' + (at2.left ? 'left' : 'right') + ' knee bent ' + round(drop) +
              '° more than at the start. Something to look at: keeping your standing leg straight.' });
        }
      }
    }

    if (measures['knee-bend-both'] && rep.view !== 'side' && clearBends.length) {
      // one-leg bends (fondu) from the front: do both knees finish straight at the same time?
      var baseL = [], baseR = [];
      for (var b1 = 0; b1 < frames.length; b1++) { if (clear[b1] && frames[b1].person) { baseL.push(frames[b1].lk); baseR.push(frames[b1].rk); } }
      var stL = percentile(baseL, 0.9), stR = percentile(baseR, 0.9), worstGap = 0, worstBend = 0, lateLeft = false;
      // when the knee is straight again after the bend's deepest point; only clear frames count, and if the view goes
      // unclear (or the next bend starts) before it is straight, the answer is unknown (Dec 20 review)
      function straightAgain(bend, key, st, limit) {
        var deepest = -1, j2;
        for (j2 = bend.from; j2 <= bend.to; j2++) {
          if (clear[j2] && frames[j2].person && (deepest < 0 || frames[j2][key] < frames[deepest][key])) { deepest = j2; }
        }
        if (deepest < 0) { return null; }
        for (j2 = deepest; j2 < limit; j2++) {
          if (!clear[j2] || !frames[j2].person) { return null; }
          if (frames[j2][key] >= st - SETTINGS.bend.edge) { return frames[j2].t; }
        }
        return null;
      }
      for (var b2 = 0; b2 < bends.length; b2++) {
        if (!bends[b2].clear) { continue; }
        var lim = b2 + 1 < bends.length ? bends[b2 + 1].from : frames.length;
        var tl = straightAgain(bends[b2], 'lk', stL, lim), tr = straightAgain(bends[b2], 'rk', stR, lim);
        if (tl === null || tr === null) { continue; }
        if (Math.abs(tl - tr) > worstGap) { worstGap = Math.abs(tl - tr); worstBend = b2 + 1; lateLeft = tl > tr; }
      }
      rep.metrics.finishGap = Math.round(worstGap * 10) / 10;
      rep.observations.push('Your two knees finished straight within ' + secs(worstGap) + ' s of each other' + (worstBend ? ' (the most on bend ' + worstBend + ')' : '') + '.');
      if (worstGap > L.finishGap) {
        rep.looks.push({ measure: 'together', size: worstGap / L.finishGap,
          text: 'On bend ' + worstBend + ' your ' + (lateLeft ? 'left' : 'right') + ' knee finished straight about ' + secs(worstGap) +
            ' s after the other. Something to look at: both legs finishing straight together.' });
      }
    }

    // one clear focus: the biggest look, relative to its threshold
    rep.looks.sort(function (p, q) { return q.size - p.size; });
    rep.focus = rep.looks.length ? rep.looks[0] : null;
    return rep;
  }

  var api = { SETTINGS: SETTINGS, SUPPORTED: SUPPORTED, frameFromLandmarks: frameFromLandmarks, clearFrames: clearFrames,
    detectView: detectView, findBends: findBends, findJumps: findJumps, longestStill: longestStill, analyse: analyse,
    placementDrift: placementDrift, kneeStraightness: kneeStraightness };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; } else { root.BalletAnalysis = api; }
})(this);
