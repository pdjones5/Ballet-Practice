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
 *   lFootZ, rFootZ   (Dec 22) how far each foot is in front (+) or behind (-) the hips: shown in the side view only
 *   lFwd, rFwd       (Dec 22) 0 to 1, how far forward each arm is (0 = out to the side, 1 = straight in front): side view
 *   arms             a named arm position, "prep", "first", "second" or "third" (both arms). Sets lArm, rArm, lFore,
 *                    rFore, lFwd and rFwd; any of those given as numbers in the same pose win.
 *
 * Dec 22: drawn as a fuller body (tapered limbs, a shaped torso, pointed feet), front view and side view together.
 * The side view looks from the working leg's side (the right, or the left when mirrored).
 *
 * The placeholder figures are generic shapes only. They are NOT a model of correct technique.
 */
var BalletFigure = (function () {
  'use strict';

  var NEUTRAL = { lFootX: -0.12, rFootX: 0.12, lFootY: 0, rFootY: 0, hipDrop: 0, lift: 0, heel: 0, torso: 0, bow: 0,
    lArm: 15, rArm: 15, lFore: 20, rFore: 20, turn: 0,
    lFootZ: 0, rFootZ: 0, lFwd: 0.3, rFwd: 0.3 };
  // Dec 18, from the content batch's figure notes: prep = low rounded in front of the thighs; first = rounded at
  // diaphragm height; second = open to the sides, slightly below the shoulder; third = rounded above and slightly in
  // front of the head. Numbers are a drawing approximation, not a measurement.
  // Dec 23, checked against the sourced cues: prep and first bring the hands close together in front (prep low, in
  // front of the thighs; first at diaphragm height), third rounds them above and a little in front of the head.
  var ARMS = {
    prep: { arm: 12, fore: 62, fwd: 0.5 },
    first: { arm: 50, fore: 130, fwd: 0.55 },
    second: { arm: 80, fore: 10, fwd: 0.1 },
    third: { arm: 160, fore: 280, fwd: 0.3 }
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
      if (p.lFwd === undefined) { out.lFwd = named.fwd; }
      if (p.rFwd === undefined) { out.rFwd = named.fwd; }
    }
    return out;
  }

  function mirror(p) {
    return { lFootX: -p.rFootX, rFootX: -p.lFootX, lFootY: p.rFootY, rFootY: p.lFootY, hipDrop: p.hipDrop, lift: p.lift,
      heel: p.heel, torso: -p.torso, bow: p.bow, lArm: p.rArm, rArm: p.lArm, lFore: p.rFore, rFore: p.lFore, turn: p.turn,
      lFootZ: p.rFootZ, rFootZ: p.lFootZ, lFwd: p.rFwd, rFwd: p.lFwd, mirrored: true };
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
    UPPER = 0.3, FORE = 0.27, RISE = 0.08, FOOT = 0.13;
  var RAD = Math.PI / 180;
  var SKIN = '#f4f1ea', FAR = '#a9a3b8', TOP = '#b7c6f0', BELT = '#7d8fcf';

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function len3(v) { return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); }

  // Two-bone leg in 3D (x sideways, y up, z forward). The knee bends outwards (turned out) and a little forward.
  function leg3(H, A, side) {
    var D = [A[0] - H[0], A[1] - H[1], A[2] - H[2]], d = len3(D), L = THIGH + SHIN;
    if (d >= L - 1e-6) {
      var s = L / d;
      var A2 = [H[0] + D[0] * s, H[1] + D[1] * s, H[2] + D[2] * s];
      return { K: [H[0] + D[0] * s / 2, H[1] + D[1] * s / 2, H[2] + D[2] * s / 2], A: A2 };
    }
    var u = [D[0] / d, D[1] / d, D[2] / d], hint = [side, 0, 0.3];
    var dot = hint[0] * u[0] + hint[1] * u[1] + hint[2] * u[2];
    var q = [hint[0] - dot * u[0], hint[1] - dot * u[1], hint[2] - dot * u[2]], ql = len3(q) || 1;
    var h = Math.sqrt(Math.max(0, THIGH * THIGH - (d / 2) * (d / 2)));
    return { K: [H[0] + D[0] / 2 + q[0] / ql * h, H[1] + D[1] / 2 + q[1] / ql * h, H[2] + D[2] / 2 + q[2] / ql * h], A: A };
  }

  // The whole body as 3D points, from a pose.
  function body(p) {
    var width = Math.max(0.15, Math.abs(Math.cos(p.turn * 2 * Math.PI)));
    var rise = p.heel * RISE, b = { width: width, rise: rise };
    var lHipX = -HIP * width, rHipX = HIP * width;
    var lAy = p.lFootY + p.lift + rise, rAy = p.rFootY + p.lift + rise;
    // the supporting leg: the lower foot; with both on the floor, the one more under its hip (Dec 23: on the left side
    // the moving foot was taken as the support, so the standing leg bent in tendus)
    var lOff = Math.abs(p.lFootX - lHipX) + Math.abs(p.lFootZ), rOff = Math.abs(p.rFootX - rHipX) + Math.abs(p.rFootZ);
    var leftSup = p.lFootY < p.rFootY || (p.lFootY === p.rFootY && lOff <= rOff);
    var sup = leftSup ? { dx: p.lFootX - lHipX, dz: p.lFootZ, ay: lAy } : { dx: p.rFootX - rHipX, dz: p.rFootZ, ay: rAy };
    var reach = Math.sqrt(Math.max(0.01, 1 - sup.dx * sup.dx - sup.dz * sup.dz));
    var hipY = sup.ay + reach - p.hipDrop;
    b.hipY = hipY;
    function oneLeg(hx, fx, fy, fz, ay, side, free) {
      var hd = Math.sqrt((fx - hx) * (fx - hx) + fz * fz);
      var ext = fy < 0.04 ? clamp01((hd - 0.16) / 0.12) : 0;          // a tendu: foot stretched along the floor
      var pt = clamp01(Math.max(fy, p.lift) / 0.05);                    // off the floor: foot pointed
      var A = [fx, ay + 0.035 * ext, fz];
      // a working leg (the other foot under its own hip) that is out and low stays straight: the heel lifts as the foot
      // points instead of the knee bending (tendus, dégagés, the brush of an assemblé or glissade)
      if (free && fy < 0.15 && hd > 0.18) {
        var need = hipY - Math.sqrt(Math.max(0, (THIGH + SHIN) * (THIGH + SHIN) - (fx - hx) * (fx - hx) - fz * fz));
        if (need > A[1]) { A[1] = need; ext = 1; }
      }
      var g = leg3([hx, hipY, 0], A, side);
      // foot: flat and turned out, or stretched along the floor, or pointed in line with the shin
      var flat = [side * 0.07 * width, -rise, 0.085 - 0.03 * p.heel];
      var hx2 = (fx - hx) / (hd || 1), hz2 = fz / (hd || 1);
      var along = [hx2 * FOOT, -0.035 - rise, hz2 * FOOT];
      var sh = [g.A[0] - g.K[0], g.A[1] - g.K[1], g.A[2] - g.K[2]], sl = len3(sh) || 1;
      var poin = [sh[0] / sl * FOOT, sh[1] / sl * FOOT, sh[2] / sl * FOOT];
      var f = [0, 0, 0];
      for (var i = 0; i < 3; i++) { f[i] = flat[i] + (along[i] - flat[i]) * ext; f[i] = f[i] + (poin[i] - f[i]) * pt; }
      var T = [g.A[0] + f[0], Math.max(0, g.A[1] + f[1]), g.A[2] + f[2]];
      return { H: [hx, hipY, 0], K: g.K, A: g.A, T: T };
    }
    b.lLeg = oneLeg(lHipX, p.lFootX, p.lFootY, p.lFootZ, lAy, -1, rOff < 0.13);
    b.rLeg = oneLeg(rHipX, p.rFootX, p.rFootY, p.rFootZ, rAy, 1, lOff < 0.13);
    // torso: sideways lean shows from the front, the bow forward from the side
    var t = p.torso * RAD, bw = p.bow * 35 * RAD, len = TORSO * (1 - 0.12 * p.bow);
    b.neck = [Math.sin(t) * len, hipY + Math.cos(t) * Math.cos(bw) * len, Math.sin(bw) * len];
    b.t = t; b.bw = bw; b.len = len;
    b.sw = SHOULDER * width;
    function oneArm(sx, ang, fore, fwd, side) {
      var a = ang * RAD, ph = fwd * Math.PI / 2, S = [b.neck[0] + side * sx, b.neck[1] - 0.035, b.neck[2]];
      // an arm brought forward reaches less far out to the side (Dec 23: it used to keep its full sideways reach)
      var E = [S[0] + side * Math.sin(a) * Math.cos(ph) * UPPER, S[1] - Math.cos(a) * UPPER, S[2] + Math.abs(Math.sin(a)) * Math.sin(ph) * UPPER];
      var fa = (ang - fore) * RAD, out = Math.sin(fa);
      var W = [E[0] + side * out * FORE, E[1] - Math.cos(fa) * FORE,
        E[2] + (out > 0 ? out : -out * 0.5) * Math.sin(ph) * FORE];
      return { S: S, E: E, W: W };
    }
    b.lArm = oneArm(b.sw, p.lArm, p.lFore, p.lFwd, -1);
    b.rArm = oneArm(b.sw, p.rArm, p.rFore, p.rFwd, 1);
    var hu = NECK * (1 - 0.5 * p.bow) + HEAD * 0.2;
    b.head = [b.neck[0] + Math.sin(t) * hu, b.neck[1] + Math.cos(bw) * hu, b.neck[2] + Math.sin(bw) * hu * 1.3];
    return b;
  }

  // Draw pose p. Wide enough canvases show the front and the side; opts.view = 'front' or 'side' for one only.
  function draw(ctx, w, h, p, opts) {
    opts = opts || {};
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var b = body(p);
    if (opts.view === 'front' || opts.view === 'side') {
      view(ctx, opts.view, b, p, w / 2, h * 0.9, h * 0.4, w, h, false);
      return;
    }
    var sc = h * 0.36, fy = h * 0.88;
    // each view kept to its own part of the canvas
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w * 0.625, h); ctx.clip();
    view(ctx, 'front', b, p, w * 0.31, fy, sc, w, h, true);
    ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(w * 0.635, 0, w * 0.365, h); ctx.clip();
    view(ctx, 'side', b, p, w * 0.81, fy, sc * 0.92, w, h, true);
    ctx.restore();
    // a thin line between the two views
    ctx.strokeStyle = '#2e2a38'; ctx.lineWidth = Math.max(2, h * 0.004);
    ctx.beginPath(); ctx.moveTo(w * 0.63, h * 0.06); ctx.lineTo(w * 0.63, h * 0.94); ctx.stroke();
  }

  function view(ctx, kind, b, p, ox, floorY, scale, w, h, label) {
    var face = kind === 'side' && p.mirrored ? -1 : 1;  // side view: from the working side
    function P(v) { return kind === 'front' ? [ox + v[0] * scale, floorY - v[1] * scale] : [ox + face * v[2] * scale, floorY - v[1] * scale]; }
    // a limb: a tapered shape from point a (width wa) to b (width wb), in model units
    function limb(a, c, wa, wb, colour) {
      var A = P(a), B = P(c), dx = B[0] - A[0], dy = B[1] - A[1], d = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / d, ny = dx / d, ra = wa * scale / 2, rb = wb * scale / 2;
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.moveTo(A[0] + nx * ra, A[1] + ny * ra); ctx.lineTo(B[0] + nx * rb, B[1] + ny * rb);
      ctx.lineTo(B[0] - nx * rb, B[1] - ny * rb); ctx.lineTo(A[0] - nx * ra, A[1] - ny * ra); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(A[0], A[1], ra, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(B[0], B[1], rb, 0, Math.PI * 2); ctx.fill();
    }
    function leg(L, c) { limb(L.H, L.K, 0.115, 0.075, c); limb(L.K, L.A, 0.075, 0.048, c); limb(L.A, L.T, 0.05, 0.025, c); }
    function arm(A, c) { limb(A.S, A.E, 0.072, 0.052, c); limb(A.E, A.W, 0.052, 0.036, c); }
    function poly(pts, colour) {
      ctx.fillStyle = colour; ctx.beginPath();
      for (var i = 0; i < pts.length; i++) { var q = P(pts[i]); if (i) { ctx.lineTo(q[0], q[1]); } else { ctx.moveTo(q[0], q[1]); } }
      ctx.closePath(); ctx.fill();
    }
    // floor
    ctx.strokeStyle = '#4a4458'; ctx.lineWidth = Math.max(3, scale * 0.02);
    var fx = kind === 'front' ? 0.85 : 0.5;
    ctx.beginPath(); ctx.moveTo(ox - fx * scale, floorY + scale * 0.03); ctx.lineTo(ox + fx * scale, floorY + scale * 0.03); ctx.stroke();
    if (label) {
      ctx.fillStyle = '#8d869b'; ctx.textAlign = 'center';
      ctx.font = Math.round(h * 0.034) + 'px sans-serif';
      ctx.fillText(kind === 'front' ? 'Front' : 'Side', ox, floorY + h * 0.085);
    }
    var N = b.neck, hy = b.hipY, wd = b.width;
    if (kind === 'front') {
      leg(b.lLeg, SKIN); leg(b.rLeg, SKIN);
      var ux = Math.sin(b.t), uy = Math.cos(b.t), nx = uy, ny = -ux, H0 = [0, hy, 0];
      var at = function (base, along, side) { return [base[0] + ux * along + nx * side, base[1] + uy * along + ny * side, 0]; };
      poly([at(N, 0, -b.sw - 0.02), at(N, 0, b.sw + 0.02), at(H0, b.len * 0.62, 0.15 * wd), at(H0, b.len * 0.3, 0.11 * wd),
        at(H0, -0.02, (HIP + 0.05) * wd), at(H0, -0.02, -(HIP + 0.05) * wd), at(H0, b.len * 0.3, -0.11 * wd),
        at(H0, b.len * 0.62, -0.15 * wd)], TOP);
      limb(at(H0, 0.02, -(HIP + 0.04) * wd), at(H0, 0.02, (HIP + 0.04) * wd), 0.035, 0.035, BELT);  // the hip line
      limb(N, [N[0] + ux * 0.1, N[1] + uy * 0.1, 0], 0.07, 0.06, SKIN);
      arm(b.lArm, SKIN); arm(b.rArm, SKIN);
      var Hd = P(b.head);
      ctx.fillStyle = SKIN; ctx.beginPath();
      ctx.ellipse(Hd[0], Hd[1], HEAD * scale * 0.9 * Math.max(0.8, wd), HEAD * scale * 1.1, -b.t, 0, Math.PI * 2); ctx.fill();
      return;
    }
    // side view: the far limbs dimmer; the near ones (the working side) in front
    var nearLeg = p.mirrored ? b.lLeg : b.rLeg, farLeg = p.mirrored ? b.rLeg : b.lLeg;
    var nearArm = p.mirrored ? b.lArm : b.rArm, farArm = p.mirrored ? b.rArm : b.lArm;
    arm(farArm, FAR); leg(farLeg, FAR);
    var sz = Math.sin(b.bw), cy = Math.cos(b.bw), fz = cy, fyv = -sz, Hs = [0, hy, 0];
    function sat(base, along, fwd) { return [0, base[1] + cy * along + fyv * fwd, base[2] + sz * along + fz * fwd]; }
    poly([sat(N, 0, 0.07), sat(Hs, b.len * 0.68, 0.125), sat(Hs, b.len * 0.32, 0.095), sat(Hs, -0.02, 0.095),
      sat(Hs, -0.04, -0.115), sat(Hs, b.len * 0.3, -0.08), sat(Hs, b.len * 0.75, -0.1), sat(N, 0, -0.07)], TOP);
    limb(sat(Hs, 0.02, -0.11), sat(Hs, 0.02, 0.09), 0.035, 0.035, BELT);
    limb(N, [0, N[1] + cy * 0.1, N[2] + sz * 0.1], 0.07, 0.06, SKIN);
    leg(nearLeg, SKIN);
    var Hp = P(b.head);
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(Hp[0], Hp[1], HEAD * scale, 0, Math.PI * 2); ctx.fill();
    // a small nose, so it's clear which way the figure faces
    var nose = P([0, b.head[1] - 0.01, b.head[2] + HEAD * 1.18]);
    ctx.beginPath(); ctx.moveTo(Hp[0] + face * HEAD * scale * 0.8, Hp[1] - HEAD * scale * 0.35); ctx.lineTo(nose[0], nose[1]);
    ctx.lineTo(Hp[0] + face * HEAD * scale * 0.8, Hp[1] + HEAD * scale * 0.2); ctx.fill();
    arm(nearArm, SKIN);
  }

  return { ARMS: ARMS, poseAt: poseAt, draw: draw, neutral: function () { return full({}); }, body: function (p) { return body(full(p)); } };
})();
