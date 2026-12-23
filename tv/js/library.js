/* Ballet Practice: skill library rules. Plain ES5 (Chrome 76). Also loaded by tools/check-content.js.
 *
 * The one rule that matters most: a skill is LIVE only when
 *   - its status is 'live', and
 *   - it is not a placeholder, and
 *   - it has at least two sources marked accepted: true.
 * Anything else is draft, and draft skills are only shown when a grown-up turns on Preview.
 */
var BalletLib = (function () {
  'use strict';

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
    return null;
  }

  function acceptedSources(skill) {
    var n = 0, s = skill.sources || [];
    for (var i = 0; i < s.length; i++) { if (s[i] && s[i].accepted === true) { n++; } }
    return n;
  }

  function isLive(skill) {
    return !!skill && skill.status === 'live' && !skill.placeholder && acceptedSources(skill) >= 2;
  }

  // 'live', 'draft' or 'placeholder' (for badges and the checker)
  function statusOf(skill) {
    if (skill.placeholder) { return 'placeholder'; }
    return isLive(skill) ? 'live' : 'draft';
  }

  // opts: { preview: bool, setupDone: bool }
  function skillUsable(skill, opts) {
    if (!skill) { return { ok: false, reason: 'missing' }; }
    if (skill.lockedUntilSetup && !opts.setupDone) { return { ok: false, reason: 'locked' }; }
    if (!isLive(skill) && !opts.preview) { return { ok: false, reason: 'draft' }; }
    return { ok: true };
  }

  function sidesOf(part) { return part.side === 'right-left' ? 2 : 1; }

  // Seconds an exercise takes: 4 lead-in counts, the phrases, 8 counts to turn round between sides,
  // and about 20 seconds for the self-check questions.
  var LEAD_IN = 4, TURN_COUNTS = 8, SELF_CHECK_SECONDS = 20;
  // Learning a combination in sections (Dec 17, from his teacher's report): each section marked, then done,
  // then joined to the sections before it. part.sections lists each section's counts, e.g. [8, 8, 8, 8].
  // Returns the steps in order: { kind: 'lead' | 'mark' | 'do' | 'join', beats, section (1-based) }.
  function sectionSteps(part, counts) {
    var out = [], secs = part.sections || [], joined = 0;
    for (var i = 0; i < secs.length; i++) {
      var c = secs[i] || counts;
      out.push({ kind: 'lead', beats: LEAD_IN, section: i + 1 });
      out.push({ kind: 'mark', beats: c, section: i + 1 });
      out.push({ kind: 'do', beats: c, section: i + 1 });
      joined += c;
      if (i > 0) { out.push({ kind: 'join', beats: joined, section: i + 1 }); }
    }
    return out;
  }

  var OWN_PACE_SECONDS = 180;

  // speed: the parent's Practice speed (1 normal, 0.75 slower, 0.5 very slow; Dec 21). It slows the counts, the
  // music and the figure together, so counted exercises take longer; holds and own-pace parts don't change.
  function practiceBpm(bpm, speed) { return bpm * (speed > 0 && speed <= 1 ? speed : 1); }

  function partSeconds(part, content, speed) {
    if (part.type === 'note') { return 10; }
    if (part.type === 'freeDance') { return part.seconds || content.freeDance.seconds; }
    var skill = part.skill ? byId(content.skills, part.skill) : null;
    var tempo = (skill && skill.tempo) || {};
    var bpm = practiceBpm(part.bpm || tempo.bpm || 72, speed);
    var counts = tempo.counts || 8;
    var sides = sidesOf(part);
    var beats = LEAD_IN + counts * (part.reps || 1) * sides + (sides === 2 ? TURN_COUNTS : 0);
    if (part.sections && part.sections.length) {
      beats = 0;
      var steps = sectionSteps(part, counts);
      for (var k = 0; k < steps.length; k++) { beats += steps[k].beats; }
      beats *= (part.reps || 1);
    }
    var secs = beats * 60 / bpm;
    // own pace (no tempo, no hold): a planning estimate only; part.seconds if the routine gives one, else 3 minutes
    if (skill && !skill.tempo && !(skill.hold && skill.hold.seconds > 0) && !(part.sections && part.sections.length)) {
      secs = part.seconds || OWN_PACE_SECONDS;
    }
    // a held exercise (stretch, plank): skill.hold = { seconds, times, restSeconds } from the sources (Dec 21)
    if (skill && skill.hold && skill.hold.seconds > 0) {
      var hold = skill.hold, times = hold.times || 1, rest = hold.restSeconds || 0;
      secs = LEAD_IN + sides * (times * hold.seconds + (times - 1) * rest) + (sides === 2 ? TURN_COUNTS : 0);
    }
    // a guided sequence (the warm-up, Dec 23): each step has its own time
    if (skill && skill.sequence && skill.sequence.length) {
      secs = 0;
      for (var q = 0; q < skill.sequence.length; q++) { secs += skill.sequence[q].seconds || 0; }
    }
    if (part.type === 'exercise' && skill && skill.selfChecks && skill.selfChecks.length) { secs += SELF_CHECK_SECONDS; }
    return secs;
  }

  // Works out which parts of a routine can run today.
  // Returns { routine, parts: [...usable parts], skipped: [{part, reason}], seconds, exerciseCount, available, reason }
  function planRoutine(content, routineId, opts) {
    var routine = byId(content.routines, routineId);
    var out = { routine: routine, parts: [], skipped: [], seconds: 0, exerciseCount: 0, available: false, reason: '' };
    if (!routine) { out.reason = 'missing'; return out; }
    if (routine.lockedUntilSetup && !opts.setupDone) { out.reason = 'locked'; return out; }
    for (var i = 0; i < routine.parts.length; i++) {
      var p = routine.parts[i];
      if (p.type === 'exercise' || p.type === 'greeting' || p.type === 'reverence') {
        var u = skillUsable(byId(content.skills, p.skill), opts);
        if (!u.ok) { out.skipped.push({ part: p, reason: u.reason }); continue; }
        if (p.type === 'exercise') { out.exerciseCount++; }
      }
      out.parts.push(p);
      out.seconds += partSeconds(p, content, opts.speed);
    }
    out.available = out.exerciseCount > 0;
    if (!out.available) {
      // 'locked' only if the setup check is the sole thing in the way; otherwise the content isn't ready.
      var onlyLocked = out.skipped.length > 0;
      for (var j = 0; j < out.skipped.length; j++) { if (out.skipped[j].reason !== 'locked') { onlyLocked = false; } }
      out.reason = onlyLocked ? 'locked' : 'not-ready';
    }
    return out;
  }

  // ---------- Progress (Stage 2) ----------
  // progress = { skills: { id: { ticks: { criterionText: timestamp } } }, levels: { id: { ticks: {...} } },
  //              currentLevel: 'level2', focus: '' }      ('' focus = choose automatically)
  // Ticks are keyed by the criterion's TEXT, so if a criterion is rewritten (e.g. a placeholder replaced by
  // real content) it starts unticked and must be checked again.
  // Only a grown-up ticks criteria. Nothing the camera measures changes these.

  function ticksFor(progress, kind, id) {
    var group = progress && progress[kind];
    return (group && group[id] && group[id].ticks) || {};
  }
  function countTicked(criteria, ticks) {
    var n = 0;
    for (var i = 0; i < criteria.length; i++) { if (ticks[criteria[i]]) { n++; } }
    return n;
  }
  function skillReadiness(skill, progress) {
    var crit = skill.readinessCriteria || [];
    var done = countTicked(crit, ticksFor(progress, 'skills', skill.id));
    return { ticked: done, total: crit.length, secure: crit.length > 0 && done === crit.length };
  }
  function isSecure(skill, progress) { return skillReadiness(skill, progress).secure; }

  // Skills on his skill map (with readiness). Not: greeting/reverence, warm-up, strength and stretch, or the
  // learn-a-combination slot (Dec 17), which are practice, not skills to be marked secure.
  var NOT_ON_MAP = ['ceremony', 'warmup', 'conditioning', 'practice'];
  function isMapSkill(skill) { return NOT_ON_MAP.indexOf(skill.category) < 0; }
  function visible(skill, opts) { return isLive(skill) || !!(opts && opts.preview); }

  function levelSkills(content, levelId) {
    var out = [];
    for (var i = 0; i < content.skills.length; i++) {
      var s = content.skills[i];
      if (s.level === levelId && isMapSkill(s)) { out.push(s); }
    }
    return out;
  }

  // A level is ready to move on from when every skill in it is live and secure, and its own criteria are ticked.
  function levelStatus(content, levelId, progress) {
    var level = byId(content.levels, levelId), skills = levelSkills(content, levelId);
    var st = { level: level, total: skills.length, live: 0, secure: 0, criteriaTicked: 0, criteriaTotal: 0, ready: false };
    for (var i = 0; i < skills.length; i++) {
      if (isLive(skills[i])) { st.live++; }
      if (isSecure(skills[i], progress)) { st.secure++; }
    }
    var crit = (level && level.readinessCriteria) || [];
    st.criteriaTotal = crit.length;
    st.criteriaTicked = countTicked(crit, ticksFor(progress, 'levels', levelId));
    st.ready = st.total > 0 && st.live === st.total && st.secure === st.total && st.criteriaTicked === st.criteriaTotal;
    return st;
  }

  // The one thing to work on: the grown-up's choice if it can be shown and isn't secure yet, otherwise the
  // first skill in his current level (in library order) that isn't secure yet, then any other level.
  function focusSkill(content, progress, opts) {
    var chosen = progress && progress.focus ? byId(content.skills, progress.focus) : null;
    if (chosen && visible(chosen, opts) && isMapSkill(chosen) && !isSecure(chosen, progress)) { return chosen; }
    var cur = (progress && progress.currentLevel) || (content.levels[0] && content.levels[0].id);
    var order = [cur];
    for (var l = 0; l < content.levels.length; l++) { if (content.levels[l].id !== cur) { order.push(content.levels[l].id); } }
    for (var k = 0; k < order.length; k++) {
      var skills = levelSkills(content, order[k]);
      for (var i = 0; i < skills.length; i++) {
        if (visible(skills[i], opts) && !isSecure(skills[i], progress)) { return skills[i]; }
      }
    }
    return null;
  }

  return {
    skillReadiness: skillReadiness,
    isSecure: isSecure,
    isMapSkill: isMapSkill,
    visible: visible,
    levelSkills: levelSkills,
    levelStatus: levelStatus,
    focusSkill: focusSkill,
    byId: byId,
    acceptedSources: acceptedSources,
    isLive: isLive,
    statusOf: statusOf,
    skillUsable: skillUsable,
    partSeconds: partSeconds,
    sectionSteps: sectionSteps,
    planRoutine: planRoutine,
    sidesOf: sidesOf,
    practiceBpm: practiceBpm,
    LEAD_IN: LEAD_IN,
    TURN_COUNTS: TURN_COUNTS
  };
})();
