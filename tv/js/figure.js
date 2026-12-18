/* Ballet Practice: the animated figure. Plain ES5 (Chrome 76).
 *
 * A front-view stick figure driven by keyframes from the content file (content.figures).
 * Each keyframe gives a pose: only the values that differ from standing need to be listed.
 *
 * Pose values (all optional):
 *   lFootX, rFootX   where each foot is, sideways from the middle (leg length = 1). Screen left / right.
 *   lFootY, rFootY   how high each foot is off the floor
 *   hipDrop          how far the hips lower (bending the knees)
 *   lift             whole body off the floor (a jump)
 *   heel             0 = heels down, 1 = up on the balls of the feet
 *   torso            lean in degrees (+ = towards screen right)
 *   bow              0 to 1, head and body forward
 *   lArm, rArm       upper arm angle in degrees from hanging straight down, + = out to the side
 *   lFore, rFore     how much the forearm curves in, degrees
 *   turn             0 to 1: one full turn (the body narrows as it rotates)
 *   arms             a named arm position, "prep", "first", "second" or "third" (both arms). Sets lArm, rArm, lFore and
 *                    rFore; any of those given as numbers in the same pose win. Front view only, so "first" and "prep"
 *                    (in front of the body) are drawn as low/middle rounded shapes; there is no depth.
 *
 * The placeholder figures are generic shapes only. They are NOT a model of correct technique.
 */
var BalletFigure = (function () {
  'use strict';

  var NEUTRAL = { lFootX: -0.12, rFootX: 0.12, lFootY: 0, rFootY: 0, hipDrop: 0, lift: 0, heel: 0, torso: 0, bow: 0,
    lArm: 15, rArm: 15, lFore: 20, rFore: 20, turn: 0 };
  // Dec 18, from the content batch's figure notes: prep = low rounded in front of the thighs; first = rounded at
  // diaphragm height; second = open to the sides, slightly below the shoulder; third = rounded above and slightly in
  // front of the head. Numbers are a drawing approximation, not a measurement.
  var ARMS = {
    prep: { arm: 10, fore: 35 },
    first: { arm: 45, fore: 135 },
    second: { arm: 80, fore: 10 },
    third: { arm: 155, fore: 285 }
  };
  var KEYS = [];
  for (var k in NEUTRAL) { if (NEUTRAL.hasOwnProperty(k)) { KEYS.push(k); } }

  function full(p) {
    var out = {}, named = p && typeof p.arms === 'string' ? ARMS[p.arms] : null;
    for (var i = 0; i < KEYS.length; i++) {
      var key = KEYS[i];
      out[key] = (p && p[key] !== undefined) ? p[key] : NEUTRAL[key];
    }
    if (named) {
      if (p.lArm === undefined) { out.lArm = named.arm; }
      if (p.rArm === undefined) { out.rArm = named.arm; }
      if (p.lFore === undefined) { out.lFore = named.fore; }
      if (p.rFore === undefined) { out.rFore = named.fore; }
    }
    return out;
  }

  function mirror(p) {
    return { lFootX: -p.rFootX, rFootX: -p.lFootX, lFootY: p.rFootY, rFootY: p.lFootY, hipDrop: p.hipDrop, lift: p.lift,
      heel: p.heel, torso: -p.torso, bow: p.bow, lArm: p.rArm, rArm: p.lArm, lFore: p.rFore, rFore: p.lFore, turn: p.turn };
  }

  function turnBetween(a, b, t) {
    var d = ((b - a) % 360 + 540) % 360 - 180;
    return a + d * t;
  }

  function ease(t) { return t * t * (3 - 2 * t); }

  // Pose of figure `fig` at a (fractional) count. Counts loop.
  function poseAt(fig, count, mirrored) {
    var keys = fig.keys, n = fig.counts;
    var c = ((count % n) + n) % n;
    var a = keys[0], b = keys[keys.length - 1];
    for (var i = 0; i < keys.length - 1; i++) {
      if (c >= keys[i].c && c <= keys[i + 1].c) { a = keys[i]; b = keys[i + 1]; break; }
    }
    var pa = full(a.pose), pb = full(b.pose);
    var t = b.c === a.c ? 0 : ease((c - a.c) / (b.c - a.c));
    var p = {};
    for (var j = 0; j < KEYS.length; j++) { p[KEYS[j]] = pa[KEYS[j]] + (pb[KEYS[j]] - pa[KEYS[j]]) * t; }
    // forearms take the short way round, so arms opening from third to second don't swing through hanging down
    p.lFore = p.lArm - turnBetween(pa.lArm - pa.lFore, pb.lArm - pb.lFore, t);
    p.rFore = p.rArm - turnBetween(pa.rArm - pa.rFore, pb.rArm - pb.rFore, t);
    return mirrored ? mirror(p) : p;
  }

  var THIGH = 0.5, SHIN = 0.5, TORSO = 0.62, NECK = 0.17, HEAD = 0.11, HIP = 0.09, SHOULDER = 0.19,
    UPPER = 0.3, FORE = 0.27, RISE = 0.08;
  var RAD = Math.PI / 180;

  // Two-bone leg: hip and ankle known, knee bends outwards (side = -1 for screen left, +1 right).
  function knee(hx, hy, ax, ay, side) {
    var dx = ax - hx, dy = ay - hy, d = Math.sqrt(dx * dx + dy * dy), L = THIGH + SHIN;
    if (d >= L - 1e-6) {
      var s = L / d; // leg straight, pointing at the foot
      return { kx: hx + dx * s / 2, ky: hy + dy * s / 2, ax: hx + dx * s, ay: hy + dy * s };
    }
    var h = Math.sqrt(Math.max(0, THIGH * THIGH - (d / 2) * (d / 2)));
    var px = -dy / d, py = dx / d;
    if (px * side < 0) { px = -px; py = -py; }
    return { kx: hx + dx / 2 + px * h, ky: hy + dy / 2 + py * h, ax: ax, ay: ay };
  }

  // Draw pose p on a 2D canvas context. Model units: y up, floor at 0.
  function draw(ctx, w, h, p, opts) {
    opts = opts || {};
    var scale = h * 0.4, ox = w / 2, floorY = h * 0.9;
    function X(x) { return ox + x * scale; }
    function Y(y) { return floorY - y * scale; }
    function seg(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke(); }

    var width = Math.max(0.15, Math.abs(Math.cos(p.turn * 2 * Math.PI)));
    var rise = p.heel * RISE;
    var lAnkleY = p.lFootY + p.lift + rise, rAnkleY = p.rFootY + p.lift + rise;
    // Hip height: the supporting (lower) leg just reaches its foot when straight.
    var lHipX = -HIP * width, rHipX = HIP * width;
    var support = p.lFootY <= p.rFootY ? { dx: p.lFootX - lHipX, ay: lAnkleY } : { dx: p.rFootX - rHipX, ay: rAnkleY };
    var reach = Math.sqrt(Math.max(0.01, 1 - support.dx * support.dx));
    var hipY = support.ay + reach - p.hipDrop;

    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = opts.floor || '#4a4458'; ctx.lineWidth = Math.max(3, scale * 0.02);
    seg(-0.9, -0.03, 0.9, -0.03);

    ctx.strokeStyle = opts.colour || '#f4f1ea';
    ctx.lineWidth = Math.max(6, scale * 0.055);
    // legs and feet
    var lk = knee(lHipX, hipY, p.lFootX, lAnkleY, -1), rk = knee(rHipX, hipY, p.rFootX, rAnkleY, 1);
    seg(lHipX, hipY, lk.kx, lk.ky); seg(lk.kx, lk.ky, lk.ax, lk.ay);
    seg(rHipX, hipY, rk.kx, rk.ky); seg(rk.kx, rk.ky, rk.ax, rk.ay);
    seg(lk.ax, lk.ay, lk.ax - 0.07 * width, lk.ay - rise); seg(rk.ax, rk.ay, rk.ax + 0.07 * width, rk.ay - rise);
    seg(lHipX, hipY, rHipX, hipY);
    // body
    var t = p.torso * RAD, len = TORSO * (1 - 0.3 * p.bow);
    var nx = Math.sin(t) * len, ny = hipY + Math.cos(t) * len;
    seg(0, hipY, nx, ny);
    var sw = SHOULDER * width;
    seg(nx - sw, ny, nx + sw, ny);
    // arms
    var la = p.lArm * RAD, ra = p.rArm * RAD;
    var lex = nx - sw - Math.sin(la) * UPPER, ley = ny - Math.cos(la) * UPPER;
    var rex = nx + sw + Math.sin(ra) * UPPER, rey = ny - Math.cos(ra) * UPPER;
    var lf = (p.lArm - p.lFore) * RAD, rf = (p.rArm - p.rFore) * RAD;
    seg(nx - sw, ny, lex, ley); seg(lex, ley, lex - Math.sin(lf) * FORE, ley - Math.cos(lf) * FORE);
    seg(nx + sw, ny, rex, rey); seg(rex, rey, rex + Math.sin(rf) * FORE, rey - Math.cos(rf) * FORE);
    // head
    var hy = ny + NECK * (1 - 0.7 * p.bow) + HEAD * 0.2;
    ctx.beginPath(); ctx.arc(X(nx + Math.sin(t) * 0.1), Y(hy), HEAD * scale, 0, Math.PI * 2); ctx.stroke();
  }

  return { ARMS: ARMS, poseAt: poseAt, draw: draw, neutral: function () { return full({}); } };
})();
