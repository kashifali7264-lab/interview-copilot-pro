/* Silent Live-Call Teleprompter.
   - Never produces audio output. The audio graph is analysis-only (not connected to speakers).
   - Owner-voice exclusion: spectral-shape + pitch profile enrolled on this device. Not forensic; tune with the sliders.
   - Speech-to-text uses the browser's Web Speech API (Chrome sends that audio to Google). Nothing else leaves the device. */
(function () {
'use strict';
var I = window.ICP, KB = I.KB, $ = I.$, esc = I.esc, fill = I.fill;
var DEFL = { gate: -48, sens: 6, fs: 22, wake: true, lang: 'en-US', unsure: 'accept', mode: 'tap' };
function LS() { var S = I.S(); S.live = Object.assign({}, DEFL, S.live || {}); if (S.live.v4 !== 1) { S.live.v4 = 1; S.live.mode = 'tap'; } return S.live; }

/* ---------- answer index over every bank ---------- */
var IDX = null;
function buildIndex() {
  IDX = KB.topics.map(function (t) { return { id: t.id, q: t.q, quick: t.quick, deep: t.deep, ur: t.ur, cat: t.cat, tags: t.tags, say: (KB.say || {})[t.id] }; });
  Object.keys(KB.roles).forEach(function (r) {
    KB.roles[r].q.forEach(function (x, i) {
      var parts = x.model.split(/(?<=\.)\s+/).slice(0, 4);
      IDX.push({ id: 'rq:' + r + ':' + i, q: x.t, quick: parts, deep: x.model + ' Likely follow-up: ' + x.follow, ur: null, cat: r, tags: x.kw.join(' ') });
    });
  });
  KB.star.forEach(function (x, i) { IDX.push({ id: 'star' + i, q: x.t, quick: ['Use STAR: Situation, Task, Action (what YOU did), Result (a number).', 'Keep it under 90 seconds.', 'Pick a true example from the CV tab.'], deep: 'Situation: one sentence of context. Task: your responsibility. Action: 2 or 3 specific steps with standards or values. Result: measurable outcome plus what you learned.', ur: null, cat: 'STAR', tags: x.kw.join(' ') + ' behavioral time example experience situation' }); });
}
var MINS = 16, MINI = 13;
var STOP = 'explain describe experience work working the a an and or of to in on for with is are was were be do does did you your me my we i it this that what how why when where which can could would should please tell about give any have has had from at as by'.split(' ');
var ALIAS = [[/\be\.? ?o\.? ?l\b|end of line|end-of-line/g, 'eol'], [/\bn\.? ?f\.? ?p\.? ?a\.?\b/g, 'nfpa'], [/\bp\.? ?l\.? ?c\.?\b/g, 'plc'], [/\bd\.? ?c\.? ?s\.?\b/g, 'dcs'], [/\bn\.? ?c\.? ?r\.?\b|non[- ]?conformance|non[- ]?conformity/g, 'ncr'], [/\bi\.? ?t\.? ?p\.?\b|inspection (and|&) test plan/g, 'itp'], [/\bw\.? ?i\.? ?r\.?\b/g, 'wir'], [/\bm\.? ?i\.? ?r\.?\b/g, 'mir'], [/\bm\.? ?a\.? ?r\.?\b/g, 'mar'], [/\bc\.? ?c\.? ?t\.? ?v\.?\b/g, 'cctv'], [/\bf\.? ?a\.? ?c\.? ?p\.?\b/g, 'facp'], [/\bi\.? ?r\b test|insulation resistance|\bmega ?ohm|meg(g)?er/g, 'megger ir insulation'], [/four (to|-) ?twenty|4 ?(to|-) ?20/g, '4-20'], [/\bclass (a|b)\b/g, 'class $1'], [/\bsaudi aramco\b/g, 'aramco'], [/\bred sea steel\b/g, 'red sea steel'], [/\bhold point\b|\bwitness point\b/g, 'hold witness itp']];
function norm(s) { s = ' ' + s.toLowerCase().replace(/[^a-z0-9\-\.\? ]/g, ' ') + ' '; ALIAS.forEach(function (a) { s = s.replace(a[0], a[1]); }); return s; }
function toks(s) { return norm(s).split(/[^a-z0-9\-]+/).filter(function (w) { return w.length > 1 && STOP.indexOf(w) < 0; }).map(function (w) { return w.length > 4 ? w.replace(/(es|s)$/, '') : w; }); }
var DF = null;
function itemToks(it) { return { tags: ' ' + toks(it.tags).join(' ') + ' ', q: ' ' + toks(it.q).join(' ') + ' ', k: ' ' + toks(it.quick.join(' ')).join(' ') + ' ' }; }
function prep() {
  buildIndex(); DF = {};
  IDX.forEach(function (it) { it._t = itemToks(it); var seen = {}; (it._t.tags + it._t.q).split(' ').forEach(function (w) { if (w && !seen[w]) { seen[w] = 1; DF[w] = (DF[w] || 0) + 1; } }); });
}
function match(text) {
  if (!IDX || !DF) prep();
  var qt = toks(text); if (!qt.length) return [];
  var N = IDX.length;
  var out = IDX.map(function (it) {
    var t = it._t, s = 0;
    qt.forEach(function (w) {
      var idf = 1 + Math.log(N / ((DF[w] || 0) + 1));
      var v = 0;
      if (t.tags.indexOf(' ' + w + ' ') > -1) v += 3; else if (w.length > 3 && t.tags.indexOf(w) > -1) v += 1.2;
      if (t.q.indexOf(' ' + w + ' ') > -1) v += 2;
      if (t.k.indexOf(' ' + w + ' ') > -1) v += .6;
      s += v * idf;
    });
    return { it: it, s: s };
  }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; });
  return out;
}
I.match = match;
var SMALL = [/\b(can|could|do|did) you (hear|see) me\b/i, /\b(hear|see) me (ok|okay|fine|clearly|well|properly)\b/i, /\bhow are you( doing| today| both)?\b/i, /\bhow('s| is| was) (it going|your (day|morning|weekend|journey|family|health|week))\b/i, /\b(are you|you) (still )?(there|on mute|muted|frozen)\b/i, /\b(your|my) (audio|video|voice|connection|internet|network|camera|mic|microphone|screen|signal)\b/i, /\b(audio|video|connection|network|signal|line) (is |was )?(bad|poor|breaking|choppy|lagging|fine|ok|okay|good|clear)\b/i, /\bthank(s| you)\b/i, /\b(had|have you had) (your )?(tea|coffee|lunch|breakfast|dinner)\b/i, /\bhow('s| is| was) the weather\b/i, /\b(hello|hi|hey|salam|assalam|good (morning|afternoon|evening)|welcome|bye|goodbye|take care|nice to meet)\b/i, /\b(one|a) (second|moment|minute)\b/i, /\bsorry\b/i, /\blet me (share|check|open|see|find|pull)\b/i, /\b(can|could) you (repeat|say that again)\b/i];
var HR = /\b(tell me about (yourself|your)|introduce yourself|walk me through|why (should|do you want|did you leave|are you leaving|this|us|qc|saudi)|strengths?|weakness(es)?|salary|package|expected|notice period|joining|join (us|immediately)|availab\w*|relocat\w*|iqama|visa|transfer|gap|experience|years|project|challenge|conflict|deadline|team|pressure|mistake|failure|achievement|proud|safety|ncr|where do you see|five years|5 years|career|qualification|degree|b\.?tech|diploma|sce|membership|certif\w*|reference|current (role|job|company)|responsibilit\w*|day[- ]to[- ]day|situation|time when|leadership|supervis\w*|based|located|red sea|mobco|kaust|resume|cv|negotiat\w*|licen[cs]e|driving|questions for (us|me|you)|any questions|hire you|tell me about a time|contractor|why do you want to leave|leave your|current salary|expected salary|how much|package|allowance\w*|rfa|fir|incr|witness|height|containment|termination|bonding|grounding)\b/i;
var GREET = /^(\s*(hi|hello|hey|salam|assalam[\w\s]*|good (morning|afternoon|evening)|welcome|thank you|thanks?|okay|ok|alright|so|well|right|great|nice|sure|yes|yeah)\b[\s,.!-]*)+/i;
function interviewQ(raw, loose) {
  var t = raw.replace(/\s+/g, ' ').trim(), core = t.replace(GREET, '').trim(), words = core.split(/\s+/).filter(Boolean).length;
  if (words < 3) return { ok: false, why: 'too short / small talk' };
  var hr = HR.test(core), m = match(core), tech = !!(m[0] && m[0].s >= 10);
  var small = SMALL.some(function (r) { return r.test(core); });
  if (small && !hr && !(m[0] && m[0].s >= 36)) return { ok: false, why: 'small talk / personal' };
  if (hr || tech) return { ok: true, why: hr ? 'CV / HR' : 'technical' };
  if (words >= 4 && /^(explain|describe|walk me|tell me|define|what (is|are|do|does|would|will)|how (do|does|did|would|will|can|should)|why (do|did|would|is|are)|which|when (do|would|should)|difference|compare|give (me )?an example|have you|did you|do you|can you (explain|describe|tell|walk|give|define)|could you (explain|describe|tell|walk|give|define)|would you)\b/i.test(core)) return { ok: true, why: 'interview question' };
  if (loose) return { ok: true, why: 'topic not recognised, using closest' };
  return { ok: false, why: 'not an interview question' };
}
function questionish(t) { return /\?\s*$|\b(what|how|why|when|where|which|who|can you|could you|do you|did you|have you|are you|is there|tell me|explain|describe|difference|walk me|define|give me|would you)\b/i.test(t); }

/* ---------- state ---------- */
var L = { heardSound: false, diag: false, diagDone: false, audioOn: false, pctx: null, errs: [], capIdx: 0, capLen: 0, curLen: 0, capText: '', stat: '', listening: false, ctx: null, stream: null, an: null, tbuf: null, fbuf: null, tick: null, rec: null, frames: [], boundary: 0, card: null, prev: null, log: [], hearing: '', maxDb: -120, t0: 0, wl: null, enrolling: false, cls: 'quiet', db: -120, force: false, tapStart: false, oneShot: false, lastFinal: null, blind: false, recActive: false, recStarting: false, lastEnd: 0, restarts: 0, rst: [], wd: null, autoSwitched: false };
I.busy = function () { return L.listening || L.enrolling; };
function now() { return performance.now(); }

/* ---------- audio graph (analysis only) ---------- */
async function openAudio() {
  var stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  var AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
  if (ctx.state === 'suspended') await ctx.resume();
  var src = ctx.createMediaStreamSource(stream);
  function bq(type, f) { var b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = .707; return b; }
  var hp1 = bq('highpass', 300), hp2 = bq('highpass', 300), lp1 = bq('lowpass', 3400), lp2 = bq('lowpass', 3400);
  var an = ctx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = .3;
  src.connect(hp1); hp1.connect(hp2); hp2.connect(lp1); lp1.connect(lp2); lp2.connect(an); /* not connected to destination: silent */
  return { stream: stream, ctx: ctx, an: an, tbuf: new Float32Array(an.fftSize), fbuf: new Float32Array(an.frequencyBinCount) };
}
function closeAudio(a) { try { a.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { } try { a.ctx.close(); } catch (e) { } }
function dbOf(buf) { var s = 0; for (var i = 0; i < buf.length; i++) s += buf[i] * buf[i]; var r = Math.sqrt(s / buf.length); return r > 0 ? 20 * Math.log10(r) : -120; }
function pitchOf(buf, sr) {
  var N = buf.length, minLag = Math.floor(sr / 350), maxLag = Math.floor(sr / 70), lim = N - maxLag, e0 = 0, i, lag;
  for (i = 0; i < lim; i += 2) e0 += buf[i] * buf[i];
  if (e0 < 1e-9) return null;
  var best = 0, bl = 0;
  for (lag = minLag; lag <= maxLag; lag++) { var c = 0, e1 = 0; for (i = 0; i < lim; i += 2) { var y = buf[i + lag]; c += buf[i] * y; e1 += y * y; } var nc = e1 > 0 ? c / Math.sqrt(e0 * e1) : 0; if (nc > best) { best = nc; bl = lag; } }
  return best > .5 ? sr / bl : null;
}
var EDGES = null;
function bandVec(a) {
  a.an.getFloatFrequencyData(a.fbuf);
  var sr = a.ctx.sampleRate, hz = sr / a.an.fftSize, B = 20, v = new Array(B), k, i;
  if (!EDGES) { EDGES = []; for (k = 0; k <= B; k++) EDGES.push(300 * Math.pow(3400 / 300, k / B)); }
  for (k = 0; k < B; k++) { var p = 0, lo = Math.max(1, Math.floor(EDGES[k] / hz)), hi = Math.max(lo + 1, Math.ceil(EDGES[k + 1] / hz)); for (i = lo; i < hi && i < a.fbuf.length; i++) p += Math.pow(10, a.fbuf[i] / 10); v[k] = Math.log10(p + 1e-12); }
  var m = v.reduce(function (x, y) { return x + y; }, 0) / B; return v.map(function (x) { return x - m; });
}
function cosine(a, b) { var d = 0, na = 0, nb = 0; for (var i = 0; i < a.length; i++) { d += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; } return na && nb ? d / Math.sqrt(na * nb) : 0; }
function thr() { var s = LS().sens; return { sim: 0.95 - 0.05 * s, tol: 0.10 + 0.02 * s }; }
function classify(vec, p) {
  var prof = I.S().owner; if (!prof) return 'other';
  var T = thr(), sim = cosine(vec, prof.vec), pOk = !p || !prof.pitch || Math.abs(p / prof.pitch - 1) <= T.tol;
  return sim >= T.sim && pOk ? 'owner' : 'other';
}

/* ---------- live tick ---------- */
function tickFrame() {
  var a = L.a; if (!a) return;
  a.an.getFloatTimeDomainData(a.tbuf);
  var db = dbOf(a.tbuf), gate = LS().gate, c = 'quiet';
  L.db = db; if (db > L.maxDb) L.maxDb = db;
  if (db > gate) { var p = pitchOf(a.tbuf, a.ctx.sampleRate), v = bandVec(a); c = classify(v, p); L.frames.push({ t: now(), c: c }); }
  L.cls = c;
  var t = now(); while (L.frames.length && t - L.frames[0].t > 40000) L.frames.shift();
  var m = $('#lvl'); if (m) m.style.width = Math.max(0, Math.min(100, (db + 80) / 80 * 100)) + '%';
  var ce = $('#lcls'); if (ce) { ce.textContent = c === 'owner' ? 'YOU (ignored)' : c === 'other' ? 'OTHER VOICE' : 'quiet'; ce.className = 'pill ' + (c === 'owner' ? 'miss' : c === 'other' ? 'hit' : ''); }
  var blind = L.listening && t - L.t0 > 4000 && L.maxDb < -85; if (blind !== L.blind) { L.blind = blind; var n = $('#lnote'); if (n) n.textContent = blind ? 'Voice filter is blind: your phone gives the mic to speech recognition only (normal on Android). Interviewer detection now uses question wording. Use the 🎯 Hear question button for exact control.' : ''; }
  var d = $('#ldb'); if (d) d.textContent = L.blind ? 'mic shared' : db.toFixed(0) + ' dB';
  var st = $('#lfilt'); if (st) { st.textContent = !L.listening ? 'filter off' : L.blind ? 'FILTER BLIND' : 'filter active'; st.className = 'pill ' + (!L.listening ? '' : L.blind ? 'miss' : 'hit'); }
}

/* ---------- pre-interview check (device-specific: Redmi Note 14 Pro+ 5G / HyperOS 3 / Android 16) ---------- */
var HX = { model: '24115RA8EG', name: 'Redmi Note 14 Pro+ 5G', android: '16' };
var HXCHK = [
 ['bat', 'Battery: Settings → Apps → Manage apps → Chrome → Battery saver → <b>No restrictions</b>. Repeat for WhatsApp, Zoom, Teams and Meet (the ones you use).'],
 ['auto', 'Autostart: Settings → Apps → Permissions → Autostart → allow Chrome and your call apps.'],
 ['lock', 'Lock in Recents: open Recents, long-press the Chrome card and the call-app card, tap <b>Lock</b>, so HyperOS does not clear them.'],
 ['mic', 'Microphone: Settings → Apps → Permissions → Microphone → Chrome = Allow (and the call apps). Chrome ⋮ → Settings → Site settings → Microphone → Allow.'],
 ['dnd', 'Turn OFF global Battery saver and Do Not Disturb for the interview.'],
 ['split', 'Split-screen: Recents → tap the call app icon → <b>Split screen</b> → pick Interview Co-Pilot Pro. Practise it once.'],
 ['spk', 'Call on speakerphone at a clear volume so the phone mic can hear the interviewer.'],
 ['wa', 'WhatsApp: call a friend, split-screen, run 🔧 Mic check while the call plays, then one 🎯 test question.'],
 ['zoom', 'Zoom: New Meeting (alone), split-screen, same test.'],
 ['meet', 'Google Meet: New meeting → instant meeting, split-screen, same test.'],
 ['teams', 'Microsoft Teams: Meet now, split-screen, same test.'],
 ['call', 'Regular phone call: Android may block other apps from the mic during a cellular call. Test it; if Mic check says SILENCE, ask for WhatsApp / Meet / Zoom / Teams instead.']
];
async function preflight() {
  if (L.capturing) { I.toast('Finish the capture first'); return; }
  var box = $('#lpre'), btn = $('#lprego'), rows = [], t0 = now();
  function paint() { box.innerHTML = rows.map(function (r) { return '<div class="pf ' + r.st + '"><b>' + (r.st === 'ok' ? '✔ ' : r.st === 'bad' ? '✖ ' : '⚠ ') + esc(r.t) + '</b><span>' + esc(r.d) + '</span></div>'; }).join(''); }
  function add(st, t, d) { rows.push({ st: st, t: t, d: d }); paint(); }
  btn.disabled = true; box.innerHTML = '';
  try {
    var mod = '', ver = '', ua = navigator.userAgentData;
    if (ua && ua.getHighEntropyValues) { try { var h = await ua.getHighEntropyValues(['model', 'platformVersion']); mod = h.model || ''; ver = h.platformVersion || ''; } catch (e) { } }
    var um = /Android (\d+)/.exec(navigator.userAgent), major = ver ? ver.split('.')[0] : (um ? um[1] : '');
    if (mod === HX.model) add('ok', 'Device', HX.name + ' (' + mod + '), Android ' + (major || '?'));
    else add('warn', 'Device', 'Detected ' + (mod || 'model hidden by Chrome') + ', Android ' + (major || '?') + '. This build is tuned for ' + HX.name + ' (' + HX.model + ', Android ' + HX.android + ').');
    if (major && major !== HX.android) add('warn', 'Android version', 'Detected ' + major + ', tuned for ' + HX.android + '.');
    add(window.matchMedia && matchMedia('(display-mode: standalone)').matches ? 'ok' : 'warn', 'Installed app', window.matchMedia && matchMedia('(display-mode: standalone)').matches ? 'Running as the installed app.' : 'Open it from the home-screen icon for the most reliable behaviour.');
    add(navigator.onLine === false ? 'bad' : 'ok', 'Internet', navigator.onLine === false ? 'Offline: Chrome speech recognition needs a connection.' : 'Online.');
    var perm = 'unknown'; try { perm = (await navigator.permissions.query({ name: 'microphone' })).state; } catch (e) { }
    add(perm === 'granted' ? 'ok' : perm === 'denied' ? 'bad' : 'warn', 'Mic permission', perm === 'granted' ? 'Allowed.' : perm === 'denied' ? 'BLOCKED: Chrome ⋮ → Settings → Site settings → Microphone → Allow.' : 'Not granted yet (' + perm + '): Chrome will ask below; tap Allow.');
    add(innerHeight < 520 ? 'ok' : 'warn', 'Split-screen layout', innerHeight < 520 ? 'Compact layout active (' + innerWidth + '×' + innerHeight + ').' : 'Full screen now (' + innerWidth + '×' + innerHeight + '). Run these checks again in split-screen too.');
    add(document.visibilityState === 'visible' ? 'ok' : 'bad', 'Page visible', document.visibilityState === 'visible' ? 'Visible' + (document.hasFocus() ? ' and focused.' : ' (not focused: tapping here gives it focus).') : 'Hidden: Android paused this page.');
    var wl = 'bad'; try { if ('wakeLock' in navigator) { var w = await navigator.wakeLock.request('screen'); await w.release(); wl = 'ok'; } } catch (e) { }
    add(wl, 'Screen stays awake', wl === 'ok' ? 'Wake lock works.' : 'Wake lock refused: turn off Battery saver and give Chrome “No restrictions”.');
    var cn = 0, ck2 = 'bad'; try { var ks = await caches.keys(); for (var i = 0; i < ks.length; i++) { cn += (await (await caches.open(ks[i])).keys()).length; } ck2 = cn >= 12 ? 'ok' : 'warn'; } catch (e) { }
    add(ck2, 'Works offline', cn + ' files cached.');
    var pst = false; try { pst = await navigator.storage.persisted(); } catch (e) { }
    add(pst ? 'ok' : 'warn', 'Storage protected', pst ? 'Your CV answers cannot be cleared by Android.' : 'Not guaranteed. Install the app and back up from the Saved tab.');
    try { var bt = await navigator.getBattery(); var pc = Math.round(bt.level * 100); add(pc < 30 && !bt.charging ? 'warn' : 'ok', 'Battery', pc + '%' + (bt.charging ? ', charging.' : '.') + (pc < 30 && !bt.charging ? ' Charge before the interview.' : '')); } catch (e) { }
    var R = window.SpeechRecognition || window.webkitSpeechRecognition;
    add(R ? 'ok' : 'bad', 'Speech recognition', R ? 'Available in this Chrome.' : 'Not available: update or use Chrome.');
    setStat('Pre-check: play the call on speaker or speak now (2 s)…', 'heard');
    var p = await probeMic(2000), bad = p.err || (p.state && p.state !== 'running') || p.db < -60;
    add(bad ? 'bad' : 'ok', 'Mic hears sound', bad ? verdict(p) : 'Phone mic level ' + Math.round(p.db) + ' dB.');
    if (R && !p.err) {
      setStat('Pre-check: say “what is an end of line resistor” now (4 s)…', 'heard');
      var ev = { a: 0, s: 0, sp: 0, err: '', tx: '' }; await new Promise(function (res) {
        var r = new R(); r.lang = LS().lang; r.interimResults = true; r.continuous = false;
        r.onaudiostart = function () { ev.a = 1; }; r.onsoundstart = function () { ev.s = 1; }; r.onspeechstart = function () { ev.sp = 1; };
        r.onresult = function (e) { ev.tx = e.results[e.results.length - 1][0].transcript; };
        r.onerror = function (e) { ev.err = e.error; }; r.onend = function () { res(); };
        try { r.start(); } catch (e) { ev.err = 'start-failed'; res(); } setTimeout(function () { try { r.stop(); } catch (e) { } }, 4000); setTimeout(res, 5500);
      });
      var mt = ev.tx ? match(ev.tx)[0] : null;
      add(ev.tx ? 'ok' : ev.err ? 'bad' : 'warn', 'Speech engine end to end', ev.tx ? 'Heard “' + ev.tx + '”' + (mt ? ' → matched “' + mt.it.q.slice(0, 50) + '”' : '') : ev.err ? 'Engine error: ' + ev.err : (ev.a ? 'Mic opened' : 'Mic did not open') + (ev.s ? ', sound heard' : ', NO sound heard') + ', but no words returned. Speak louder or check the call volume.');
    }
  } catch (e) { add('bad', 'Check failed', String(e && e.message || e)); }
  var nb = rows.filter(function (r) { return r.st === 'bad'; }).length, nw = rows.filter(function (r) { return r.st === 'warn'; }).length;
  LS(); I.S().live.preAt = Date.now(); I.S().live.preOk = nb === 0; I.save();
  setStat(nb ? '✖ NOT READY: fix ' + nb + ' red item(s) in Pre-interview check' : '✔ READY' + (nw ? ' (' + nw + ' warning(s) to review)' : '') + ' · checked in ' + Math.round((now() - t0) / 100) / 10 + ' s', nb ? 'err' : 'ok');
  rows.push({ st: nb ? 'bad' : 'ok', t: nb ? 'NOT READY' : 'READY', d: nb ? 'Fix the red items, then run again.' : 'Core checks passed. Now tick the HyperOS and call-app items below.' }); paint();
  btn.disabled = false;
}
/* ---------- speech recognition ---------- */
function recStatus() {
  var tap = LS().mode === 'tap', p = $('#lrec'), c = $('#lcard');
  if (p) { p.textContent = !L.listening ? 'mic off' : L.recActive ? (L.audioOn ? '🎙 mic open' : '🎙 engine on') : tap ? '🔇 mic off · tap 🎯' : '↻ reconnecting'; p.className = 'pill ' + (!L.listening ? '' : L.recActive ? 'hit' : 'amberp'); }
  if (c) { c.classList.toggle('gap', L.listening && !tap && !L.recActive); c.classList.toggle('armed', L.listening && L.recActive); }
  var ft = $('#lfilt'); if (ft && tap) { ft.textContent = 'no voice filter (Tap)'; ft.className = 'pill'; }
  var dd = $('#ldb'); if (dd && tap && !L.diag && !/probe|mic:/.test(dd.textContent)) dd.textContent = 'meter n/a (Tap)';
  var rc = $('#lrst'); if (rc) rc.textContent = 'Mic restarts this session: ' + L.restarts;
}
/* ---------- mic diagnostics: name the exact cause instead of staying on "Listening…" ---------- */
async function probeMic(ms) {
  var out = { err: null, db: -120, state: '' }, st = null;
  try {
    st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    var AC = window.AudioContext || window.webkitAudioContext; L.pctx = L.pctx || new AC();
    if (L.pctx.state === 'suspended') { try { await L.pctx.resume(); } catch (e) { } }
    out.state = L.pctx.state;
    var src = L.pctx.createMediaStreamSource(st), an = L.pctx.createAnalyser(); an.fftSize = 1024; src.connect(an);
    var buf = new Float32Array(an.fftSize), t0 = now(), mx = -120;
    while (now() - t0 < ms) { await new Promise(function (r) { setTimeout(r, 60); }); an.getFloatTimeDomainData(buf); var d = dbOf(buf); if (d > mx) mx = d; }
    out.db = mx; try { src.disconnect(); } catch (e) { }
  } catch (e) { out.err = (e && e.name) || 'Error'; }
  try { st && st.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { }
  return out;
}
function verdict(p) {
  var db = Math.round(p.db);
  if (navigator.onLine === false) return 'No internet: Chrome speech recognition needs a connection.';
  if (p.err === 'NotAllowedError' || p.err === 'SecurityError') return 'Microphone permission is BLOCKED for this app. Chrome ⋮ → Settings → Site settings → Microphone → Allow.';
  if (p.err === 'NotReadableError' || p.err === 'AbortError' || p.err === 'TrackStartError') return 'The microphone is HELD by another app (call or video app). Android lets one app use the mic at a time.';
  if (p.err === 'NotFoundError') return 'No microphone found on this device.';
  if (p.err) return 'Mic error: ' + p.err + '.';
  if (p.state && p.state !== 'running') return 'Chrome suspended the audio engine (' + p.state + '). Tap 🎯 again.';
  if (db < -90) return 'Phone mic delivers pure SILENCE (' + db + ' dB): the call app or Android has taken the mic, or the call is muted. Use speakerphone and check the call is not muted.';
  if (db < -60) return 'Mic is open but very QUIET (' + db + ' dB): raise the call volume and use speakerphone.';
  return 'Mic hears sound (' + db + ' dB) but the speech service returned no text: check internet and Chrome speech service, then tap 🎯 again.';
}
function armDiag() {
  clearTimeout(L.diagT); L.heardSound = false;
  L.diagT = setTimeout(softCue, 3000);
}
/* 3 s: passive cue only (never stops the engine, never delays a normal question). 5 s with still zero sound: probe the mic. */
function softCue() {
  if (!L.capturing || L.heardSound || L.diag) return;
  setStat(L.audioOn ? 'Mic is open but no sound yet (3 s). If the interviewer is already speaking, the mic is silent: checking in 2 s…' : 'Speech engine has not opened the mic yet (3 s). Checking in 2 s…', 'err');
  L.diagT = setTimeout(diagnoseSilence, 2000);
}
async function diagnoseSilence() {
  if (!L.capturing || L.heardSound || L.diag) return;
  L.diag = true;
  try {
    setStat('Still no sound after 5 s. Checking the phone mic…', 'err');
    try { L.rec && L.rec.stop(); } catch (e) { }
    var p = await probeMic(500), msg = verdict(p);
    var d = $('#ldb'); if (d) d.textContent = p.err ? 'mic: ' + p.err : 'probe ' + Math.round(p.db) + ' dB';
    if (!p.err && p.db >= -60 && navigator.onLine !== false && (!p.state || p.state === 'running')) { LS(); I.S().live.single = true; I.save(); msg += ' Switched to single-utterance recognition: ask again.'; }
    L.lastDiag = msg; if (L.capturing) setStat(msg, 'err');
  } finally { L.diag = false; L.recActive = false; L.recStarting = false; }
  if (L.capturing) startRec();
}
async function micCheck() {
  if (L.capturing || L.diag) { I.toast('Finish the capture first'); return; }
  setStat('Mic check: play the call or speak for 3 seconds…', 'heard');
  var p = await probeMic(3000), d = $('#ldb'); if (d) d.textContent = p.err ? 'mic: ' + p.err : 'probe ' + Math.round(p.db) + ' dB';
  var bad = p.err || (p.state && p.state !== 'running') || p.db < -60 || navigator.onLine === false;
  setStat((bad ? '✖ ' : '✔ ') + (bad ? verdict(p) : 'Mic check OK: the phone mic hears sound (' + Math.round(p.db) + ' dB). Speech recognition needs Chrome to give it the same mic during 🎯.'), bad ? 'err' : 'ok');
}
function setStat(msg, cls) { L.stat = msg; var e = $('#lstat'); if (e) { e.textContent = msg; e.className = 'lstat ' + (cls || ''); } }
function head(t, n) { var w = t.split(/\s+/); return w.slice(0, n || 8).join(' ') + (w.length > (n || 8) ? '…' : ''); }
function capResult(ev) {
  var parts = [], last = ev.results.length - 1;
  if (L.capIdx > last) L.capIdx = 0; /* results list restarted (new recognition session) */
  for (var i = L.capIdx; i <= last; i++) { var tx = (ev.results[i][0] && ev.results[i][0].transcript || '').trim(); if (tx) parts.push(tx); }
  L.capLen = ev.results.length; L.capText = parts.join(' ').trim();
  if (!L.capText) return;
  if (!L.firstInterimAt) L.firstInterimAt = now();
  L.capFinal = !!(ev.results[last] && ev.results[last].isFinal);
  if (!L.liveShown) setStat('Heard: “' + head(L.capText) + '”', 'heard');
  instant(L.capText);
  var h = $('#lhear'); if (h) h.textContent = '… ' + L.capText;
  clearTimeout(L.silT); L.silT = setTimeout(function () { commitCapture('silence'); }, L.capFinal ? 600 : 1200);
  clearTimeout(L.capT); L.capT = setTimeout(function () { commitCapture('timeout'); }, 20000);
}
function instant(text) {
  if (text.split(/\s+/).length < 2) return;
  if (!interviewQ(text).ok) return;
  var m = match(text), b = m[0]; if (!b || b.s < MINI) return;
  var cur = L.liveShown && L.card && L.card.kind === 'match' ? L.card : null;
  if (cur && cur.item.id === b.it.id) { if (cur.heard !== text) { cur.heard = text; var h = $('#lcard .heard'); if (h) h.textContent = 'Interviewer: “' + text + '”'; } return; }
  if (cur && b.s < cur.score + 3) return;
  L.prev = L.card; L.card = { kind: 'match', item: b.it, heard: text, alts: m.slice(1, 4).map(function (x) { return x.it; }), live: true, score: b.s };
  L.liveShown = true; renderCard();
  if (!L.latMs) L.latMs = Math.max(1, Math.round(now() - L.firstInterimAt));
  setStat('⚡ Answer shown from first words · ' + L.latMs + ' ms', 'ok'); vib();
}
function commitCapture(why) {
  if (!L.capturing) return;
  clearTimeout(L.silT);
  var text = (L.capText || '').trim();
  try {
    if (!text) { if (why === 'timeout' || why === 'giveup') { endCapture(); setStat(L.lastDiag ? L.lastDiag : 'Nothing heard from the phone mic (' + (L.errs.length ? L.errs.join(', ') : 'no text returned') + '). Tap 🎯 and retry; keep the call on speakerphone.', 'err'); } return; }
    var f = interviewQ(text, true);
    if (!f.ok) { addLog('unclear', text, 'ignored: ' + f.why); L.capIdx = L.capLen; L.capText = ''; setStat('Skipped (' + f.why + '): “' + head(text, 6) + '” — still listening', 'skip'); var h = $('#lhear'); if (h) h.textContent = ''; return; }
    setStat('Generating answer…', 'heard'); L.hearing = ''; L.lastFinal = { text: text, t: now() };
    var m0 = match(text)[0];
    if (L.liveShown && L.card && L.card.kind === 'match' && m0 && m0.it.id === L.card.item.id && m0.s >= MINS) { L.card.heard = text; addLog('interviewer', text, 'tap'); var hh = $('#lcard .heard'); if (hh) hh.textContent = 'Interviewer: “' + text + '”'; }
    else ask(text, 'tap');
    endCapture();
    setStat('Answer ready ✓ “' + head(text, 6) + '”' + (L.latMs ? ' · ⚡' + L.latMs + ' ms' : ''), 'ok');
  } catch (e) { endCapture(); setStat('ERROR: ' + (e && e.message || e), 'err'); }
}
function flushInterim() { if (L.hearing) { var tx = L.hearing; L.hearing = ''; var h = $('#lhear'); if (h) h.textContent = ''; onFinal(tx); } }
function startRec() {
  if (L.recActive || L.recStarting) return;
  var R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) { I.toast('Speech recognition not supported here. Use the manual box or chips.'); return; }
  var r = L.rec = new R(); r.lang = LS().lang; r.continuous = !LS().single; r.interimResults = true;
  r.onaudiostart = function () { L.audioOn = true; if (L.capturing && !L.heardSound && !L.lastDiag) setStat('Mic open. Listening… ask or let the interviewer speak', 'heard'); var p = $('#lrec'); if (p && L.listening) p.textContent = '🎙 mic open'; };
  r.onsoundstart = function () { L.heardSound = true; clearTimeout(L.diagT); var c = $('#lcls'); if (c) { c.textContent = 'SOUND'; c.className = 'pill hit'; } };
  r.onspeechstart = function () { L.heardSound = true; clearTimeout(L.diagT); var c = $('#lcls'); if (c) { c.textContent = 'SPEECH'; c.className = 'pill hit'; } if (L.capturing) setStat('Speech detected… transcribing', 'heard'); };
  r.onsoundend = r.onspeechend = function () { var c = $('#lcls'); if (c && !L.blind) { c.textContent = 'quiet'; c.className = 'pill'; } };
  r.onstart = function () { L.recActive = true; L.recStarting = false; L.curLen = 0; if (L.capturing) { L.capIdx = 0; L.capText = ''; if (!L.lastDiag) setStat('Listening… ask or let the interviewer speak', 'heard'); } recStatus(); };
  r.onresult = function (ev) {
    L.recActive = true; L.curLen = ev.results.length; L.heardSound = true; clearTimeout(L.diagT);
    if (L.capturing) { capResult(ev); return; }
    for (var i = ev.resultIndex; i < ev.results.length; i++) {
      var tx = ev.results[i][0].transcript.trim();
      if (ev.results[i].isFinal) { L.hearing = ''; if (tx) onFinal(tx); } else { L.hearing = tx; }
    }
    var h = $('#lhear'); if (h) h.textContent = L.hearing ? '… ' + L.hearing : '';
  };
  r.onerror = function (ev) {
    if (ev.error && ev.error !== 'aborted') { L.errs.push(ev.error); L.errs = L.errs.slice(-3); if (L.capturing) setStat('Mic: ' + ev.error + (ev.error === 'no-speech' ? ' (phone mic heard nothing — raise call volume / speakerphone)' : ''), 'err'); }
    if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { I.toast('Speech permission blocked'); stop(); }
    else if (ev.error === 'network') I.toast('Speech service needs internet');
    else if (ev.error === 'audio-capture') { L.blind = true; I.toast('Mic is busy (call app?). Use 🎯 Hear question or the chips.'); }
  };
  r.onend = function () {
    L.recActive = false; L.recStarting = false; L.lastEnd = now(); L.restarts++;
    if (L.diag) return;
    if (L.capturing) { commitCapture('end'); if (L.capturing && L.rec === r) { if (!L.lastDiag) setStat('Mic restarted, still listening…', 'heard'); setTimeout(function () { if (L.capturing && !L.recActive) startRec(); }, 120); } recStatus(); return; }
    flushInterim();
    var t = now(); L.rst.push(t); L.rst = L.rst.filter(function (x) { return t - x < 60000; });
    if (L.listening && LS().mode === 'auto' && L.rst.length >= 6 && !L.autoSwitched) {
      L.autoSwitched = true; I.S().live.mode = 'tap'; I.save();
      var ms = $('#lmode'); if (ms) ms.value = 'tap';
      I.toast('Mic keeps restarting (beeps). Switched to Tap mode: press 🎯 Hear question for each question.'); vib();
    }
    recStatus();
    if (L.listening && LS().mode === 'auto') setTimeout(function () { if (L.listening) startRec(); }, 60);
  };
  L.recStarting = true; recStatus();
  try { r.start(); } catch (e) { L.recStarting = false; }
}
function watchdog() { if (L.listening && LS().mode === 'auto' && !L.recActive && !L.recStarting && now() - L.lastEnd > 700) startRec(); }
function onFinal(text) {
  var t = now();
  if (L.lastFinal) {
    if (text === L.lastFinal.text && t - L.lastFinal.t < 4000) return;
    if (t - L.lastFinal.t < 8000 && text.indexOf(L.lastFinal.text) === 0) { var rest = text.slice(L.lastFinal.text.length).trim(); L.lastFinal = { text: text, t: t }; if (!rest) return; text = rest; } else L.lastFinal = { text: text, t: t };
  } else L.lastFinal = { text: text, t: t };
  var from = L.boundary - 400; L.boundary = t;
  if (L.force) { var ff = interviewQ(text); if (!ff.ok) { addLog('unclear', text, 'ignored: ' + ff.why + ' (still listening)'); return; } ask(text, 'tap'); endCapture(); return; }
  var fr = L.frames.filter(function (f) { return f.t >= from; }), n = fr.length, own = fr.filter(function (f) { return f.c === 'owner'; }).length, verdict;
  if (n < 6) verdict = 'unverified'; else verdict = own / n >= .5 ? 'owner' : 'other';
  var info = n >= 6 ? Math.round(own / n * 100) + '% you' : 'filter blind';
  if (verdict === 'owner') { addLog('you', text, info); return; }
  if (verdict === 'unverified') {
    if (LS().unsure === 'ignore') { addLog('unclear', text, 'ignored: ' + info); return; }
    if (/^(i|i'm|i've|i'd|my|we|our|in my|at my)\b/i.test(text) || (!questionish(text) && /\b(i|i'm|i've|i'd|my|we|our)\b/i.test(text.split(/\s+/).slice(0, 6).join(' ')))) { addLog('you', text, 'sounds like your own answer'); return; }
  }
  var f = interviewQ(text); if (!f.ok) { addLog('unclear', text, 'ignored: ' + f.why); return; }
  ask(text, info);
}
function addLog(who, text, info) { L.log.unshift({ who: who, text: text, info: info }); L.log = L.log.slice(0, 5); renderLog(); }

/* ---------- answer card (sticky) ---------- */
function ask(text, info) {
  if (text.split(/\s+/).length < 3) { addLog('unclear', text, 'too short'); return; }
  addLog('interviewer', text, info || 'manual');
  var m = match(text), best = m[0];
  L.prev = L.card;
  if (best && best.s >= MINS) L.card = { kind: 'match', item: best.it, heard: text, alts: m.slice(1, 4).map(function (x) { return x.it; }) };
  else if (best && best.s >= 8) L.card = { kind: 'match', near: true, item: best.it, heard: text, alts: m.slice(1, 4).map(function (x) { return x.it; }) };
  else L.card = { kind: 'none', heard: text, alts: m.slice(0, 3).map(function (x) { return x.it; }) };
  renderCard(); vib();
}
function vib() { if (navigator.vibrate) navigator.vibrate(30); }
function qprep() { IDX.forEach(function (it) { if (it._qw) return; var sp = function (x) { return String(x || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }; it._qw = { id: sp(it.id), q: sp(it.q), t: sp(it.tags), s: (it.id + ' ' + it.q + ' ' + it.tags).toLowerCase() }; }); }
function qfind(raw) {
  var q = raw.toLowerCase().replace(/[^a-z0-9\s\-]/g, ' ').replace(/\s+/g, ' ').trim(); if (q.length < 2) return [];
  if (!IDX || !DF) prep(); qprep();
  var words = q.split(' ');
  if (words.length >= 3) { var m = match(raw).filter(function (x) { return !/^rq:|^star\d/.test(x.it.id); }); if (m[0] && m[0].s >= MINS) return m.slice(0, 6).map(function (x) { return x.it; }); }
  var out = [];
  IDX.forEach(function (it) {
    if (/^rq:|^star\d/.test(it.id)) return;
    var w = it._qw, s = 0, ok = true;
    for (var i = 0; i < words.length; i++) {
      var x = words[i], v = 0;
      if (w.id.some(function (a) { return a.indexOf(x) === 0; })) v = 9;
      if (w.t.some(function (a) { return a === x; })) v = Math.max(v, 8); else if (w.t.some(function (a) { return a.indexOf(x) === 0; })) v = Math.max(v, 6);
      if (w.q.some(function (a) { return a.indexOf(x) === 0; })) v = Math.max(v, 5);
      if (!v && x.length >= 3 && w.s.indexOf(x) > -1) v = 2;
      if (!v) { ok = false; break; } s += v;
    }
    if (ok) out.push({ it: it, s: s + (it.say ? 1 : 0) });
  });
  out.sort(function (a, b) { return b.s - a.s; });
  return out.slice(0, 6).map(function (x) { return x.it; });
}
var FFS = { qc: 'Quality Control', elv: 'Extra-Low Voltage', hr: 'Human Resources', c4: 'Telecom & ELV QC Inspector' };
function secHtml() {
  var secs = (KB.sections || []), cur = LS().sec || (secs[0] && secs[0].id), h = '<div class="lsecwrap" id="lsecw"><div class="lsectabs">';
  secs.forEach(function (x) { h += '<button class="btn lsectab' + (x.id === cur ? ' on' : '') + '" data-sec="' + x.id + '">' + esc(x.name) + (FFS[x.id] ? '<small class="ff">' + FFS[x.id] + '</small>' : '') + '</button>'; });
  h += '</div>';
  secs.forEach(function (x) { h += '<div class="lgroups" data-secp="' + x.id + '"' + (x.id === cur ? '' : ' hidden') + '>' + x.groups.map(function (g) { return '<div class="mut lgn">' + esc(g.n) + '</div><div class="chips wrapc">' + g.items.map(function (i) { var ff = I.glLabel(i[1]); return '<button class="chip" data-pick="' + i[0] + '">' + esc(i[1]) + (ff ? '<small class="ff">' + esc(ff) + '</small>' : '') + '</button>'; }).join('') + '</div>'; }).join('') + '</div>'; });
  return h + '</div>';
}
function showSec(id) { LS(); I.S().live.sec = id; I.save(); var w = $('#lsecw'); if (!w) return; w.classList.remove('col'); [].forEach.call(w.querySelectorAll('[data-sec]'), function (b) { b.classList.toggle('on', b.dataset.sec === id); }); [].forEach.call(w.querySelectorAll('[data-secp]'), function (d) { d.hidden = d.dataset.secp !== id; }); }
function colSec() { var w = $('#lsecw'); if (w) w.classList.add('col'); }
function searchNow(v) {
  v = (v || '').trim(); if (v.length < 2) return;
  var r = qfind(v);
  if (!r.length) { setStat('No topic for “' + v + '”. Try another word.', 'skip'); return; }
  if (!(L.card && L.card.search)) L.prev = L.card;
  L.card = { kind: 'match', item: r[0], heard: '', alts: r.slice(1, 6), search: true };
  renderCard(); colSec(); setStat('⚡ ' + r[0].q.slice(0, 70), 'ok');
}
function pick(id) { if (!IDX || !DF) prep(); var it = IDX.filter(function (x) { return x.id === id; })[0]; if (!it) return; L.prev = L.card; L.card = { kind: 'match', item: it, heard: '', alts: [] }; renderCard(); colSec(); }
function renderCard() {
  var el = $('#lcard'); if (!el) return; var c = L.card; var sw = $('#lsecw'); if (sw) sw.classList.toggle('col', !!c);
  if (!c) { el.innerHTML = '<div class="idle"><div class="big">🎧</div><b>Tap a button</b><p class="mut">Pick QC, ELV or HR above, or type 2 letters in the search. The answer shows instantly with no mic.</p></div>'; return; }
  var alts = (c.alts || []).map(function (a) { return '<button class="chip" data-pick="' + esc(a.id) + '">' + esc(a.q.length > 46 ? a.q.slice(0, 44) + '…' : a.q) + '</button>'; }).join('');
  if (c.kind === 'none') {
    var cl = (c.alts || [])[0];
    el.innerHTML = '<div class="heard">Interviewer: “' + esc(c.heard) + '”</div>' +
      '<div class="say"><span>SAY FIRST</span>Good question. Let me answer it the way I handle it on site.</div><div class="tpq">Safe frame while you think</div><ul class="tp"><li>Restate the question in one line.</li><li>Name the standard or document that governs it (spec, ITP, NFPA 72, TIA-568, SBC).</li><li>Give your method in 3 steps, then the record you keep.</li><li>Close with a real example from your work.</li></ul>' +
      (cl ? '<div class="mut">Closest topic: <b>' + esc(cl.q) + '</b></div><ul class="tp sub">' + cl.quick.slice(0, 3).map(function (b) { return '<li>' + esc(fill(b)) + '</li>'; }).join('') + '</ul>' : '') +
      (alts ? '<div class="mut">Other close topics</div><div class="chips wrapc">' + alts + '</div>' : ''); return;
  }
  var it = c.item; I.glReset(it);
  el.innerHTML = (c.heard ? '<div class="heard">Interviewer: “' + esc(c.heard) + '”</div>' : '') +
    '<div class="tpq">' + (c.near ? 'Closest topic: ' : '') + esc(I.gx(it.q, 'en')) + '</div>' +
    I.sayHtml(it) +
    '<ul class="tp' + (it.ur ? '' : ' keep') + '">' + it.quick.slice(0, 3).map(function (b) { return '<li>' + esc(I.gx(fill(b), 'en')) + '</li>'; }).join('') + '</ul>' +
    (it.ur ? I.urHtml(it.ur, true) + (I.cvUrFor ? I.cvUrFor(it) : '') : '') +
    '<details class="deepd"><summary>More: deep dive</summary>' + (it.quick.length > 3 ? '<ul class="tp sub keep">' + it.quick.slice(3).map(function (b) { return '<li>' + esc(I.gx(fill(b), 'en')) + '</li>'; }).join('') + '</ul>' : '') + '<p>' + esc(I.gx(fill(it.deep), 'en')) + '</p></details>' +
    (alts ? '<div class="mut">Other likely topics</div><div class="chips wrapc">' + alts + '</div>' : '');
  el.scrollTop = 0;
}
function renderLog() {
  var el = $('#llog'); if (!el) return;
  el.innerHTML = L.log.map(function (x, i) { return '<div class="lg ' + x.who + '"><b>' + (x.who === 'interviewer' ? 'Interviewer' : x.who === 'you' ? 'You (ignored)' : 'Unclear') + '</b> ' + esc(x.text) + ' <span class="mut">· ' + esc(x.info) + '</span>' + (x.who === 'unclear' && x.text.split(/\s+/).length >= 3 ? ' <button class="chip" data-ans="' + i + '">Answer anyway</button>' : '') + '</div>'; }).join('') || '<div class="mut">Nothing heard yet.</div>';
}

/* ---------- start / stop ---------- */
async function start() {
  if (L.listening) return;
  var tap = LS().mode === 'tap';
  if (!tap && I.S().owner) { try { L.a = await openAudio(); } catch (e) { I.toast('Microphone blocked or busy'); L.a = null; } }
  L.listening = true; L.frames = []; L.boundary = now(); L.t0 = now(); L.maxDb = -120; L.blind = false; L.lastFinal = null; L.restarts = 0; L.rst = []; L.autoSwitched = false; var nn = $('#lnote'); if (nn) nn.textContent = '';
  if (L.a) L.tick = setInterval(tickFrame, 50);
  if (L.a) setTimeout(function () { if (L.a && L.a.ctx && L.a.ctx.state !== 'running') setStat('Audio analyser is suspended by Chrome, so the voice filter cannot hear. Tap Call Mode again.', 'err'); }, 900);
  clearInterval(L.wd); L.wd = setInterval(watchdog, 1500);
  if (!tap || L.capturing) startRec();
  if (LS().wake) wakeOn();
  try { if (navigator.locks && !L.lockRel) navigator.locks.request('icp-call', function () { return new Promise(function (res) { L.lockRel = res; }); }).catch(function () { }); } catch (e) { }
  setBtn(); recStatus(); I.vib();
}
function stop() {
  L.listening = false; clearInterval(L.tick); L.tick = null; clearInterval(L.wd); L.wd = null; L.oneShot = false;
  try { L.rec && (L.rec.onend = null, L.rec.stop()); } catch (e) { } L.rec = null;
  if (L.a) { closeAudio(L.a); L.a = null; }
  if (L.lockRel) { try { L.lockRel(); } catch (e) { } L.lockRel = null; }
  clearTimeout(L.capT); clearTimeout(L.silT); clearTimeout(L.diagT); L.capturing = false; L.hearing = ''; L.force = false; L.tapStart = false; L.recActive = false; L.recStarting = false; setBtn(); recStatus();
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (I.pendingReload) location.reload();
}
function endCapture() {
  clearTimeout(L.capT); clearTimeout(L.silT); clearTimeout(L.diagT); L.capturing = false; L.force = false; var ts = L.tapStart, os = L.oneShot; L.tapStart = false; L.oneShot = false;
  if (ts) stop(); else if (os) { try { L.rec && L.rec.stop(); } catch (e) { } }
  setBtn(); recStatus();
}
async function hearOne() {
  if (L.capturing) { endCapture(); setStat('Capture stopped.', 'skip'); return; }
  L.force = false; L.capturing = true; L.capText = ''; L.capIdx = L.curLen || 0; L.errs = []; L.lastDiag = ''; vib();
  clearTimeout(L.capT); L.capT = setTimeout(function () { commitCapture('timeout'); }, 20000);
  setStat('Starting mic…', 'heard'); L.audioOn = false; L.liveShown = false; L.firstInterimAt = 0; L.latMs = 0; armDiag();
  if (L.pctx && L.pctx.state === 'suspended') { try { L.pctx.resume(); } catch (e) { } } else if (!L.pctx) { try { var AC0 = window.AudioContext || window.webkitAudioContext; L.pctx = new AC0(); L.pctx.resume(); } catch (e) { } }
  if (!L.listening) { L.tapStart = true; await start(); setBtn(); return; }
  L.oneShot = LS().mode === 'tap';
  if (!L.recActive) { L.recStarting = false; startRec(); } else { setStat('Listening… ask or let the interviewer speak', 'heard'); }
  setBtn();
}
function setBtn() { var b = $('#lgo'); if (!b) return; b.textContent = L.listening ? '■ End Call Mode' : '▶ Start Call Mode'; b.classList.toggle('red', L.listening); b.classList.toggle('pri', !L.listening); var s = $('#lstate'); if (s) { s.textContent = L.listening ? 'CALL MODE' : 'IDLE'; s.className = 'pill ' + (L.listening ? 'hit' : ''); }  var h = $('#lhear1'); if (h) { h.textContent = L.capturing ? '■ Listening… tap to stop' : '🎤 Mic (optional)'; h.classList.toggle('red', !!L.capturing); } var cp = $('#lcap'); if (cp) { cp.textContent = L.capturing ? '🎙 hearing ONE question…' : ''; cp.className = 'pill' + (L.capturing ? ' amberp' : ''); cp.hidden = !L.capturing; } }

/* ---------- wake lock ---------- */
async function wakeOn() {
  if (!('wakeLock' in navigator)) { I.toast('Keep-awake not supported on this browser'); setWakeBadge(false); return; }
  try { if (L.wl) return; L.wl = await navigator.wakeLock.request('screen'); L.wl.addEventListener('release', function () { L.wl = null; setWakeBadge(false); }); setWakeBadge(true); } catch (e) { L.wl = null; setWakeBadge(false); }
}
function wakeOff() { try { L.wl && L.wl.release(); } catch (e) { } L.wl = null; setWakeBadge(false); }
function setWakeBadge(on) { var b = $('#lwake'); if (b) { b.textContent = on ? '📌 Screen pinned awake' : '📌 Pin screen awake'; b.classList.toggle('pri', on); } }
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && LS().wake && $('#lcard') && !L.wl) wakeOn(); });

/* ---------- enrollment ---------- */
var ENR_TEXT = 'Read this aloud in your normal interview voice: “I verified the loop resistance, tested the insulation at five hundred volts, recorded the readings, and raised the inspection request with the approved checklist. Then I closed the punch list items with the client.”';
async function enroll() {
  if (L.listening) stop();
  var box = $('#lenr'); box.innerHTML = '<div class="card hl"><span class="tag">Enroll owner voice · 10 seconds</span><p class="enr">' + esc(ENR_TEXT) + '</p><div class="bar"><div id="epb"></div></div><div class="row"><span class="timer" id="etm">10</span><span class="grow"></span><span class="pill" id="ecnt">0 frames</span></div></div>';
  var a; try { a = await openAudio(); } catch (e) { I.toast('Microphone blocked'); box.innerHTML = ''; return; }
  L.enrolling = true; var vecs = [], ps = [], t0 = now(), gate = Math.min(LS().gate, -52);
  var iv = setInterval(function () {
    a.an.getFloatTimeDomainData(a.tbuf); var db = dbOf(a.tbuf), el = (now() - t0) / 1000;
    if (db > gate) { vecs.push(bandVec(a)); var p = pitchOf(a.tbuf, a.ctx.sampleRate); if (p) ps.push(p); }
    var pb = $('#epb'); if (pb) pb.style.width = Math.min(100, el * 10) + '%'; var tm = $('#etm'); if (tm) tm.textContent = Math.max(0, Math.ceil(10 - el)); var ec = $('#ecnt'); if (ec) ec.textContent = vecs.length + ' voiced frames';
    if (el >= 10) {
      clearInterval(iv); closeAudio(a); L.enrolling = false;
      if (vecs.length < 60 || ps.length < 25) { box.innerHTML = '<div class="card warn">Not enough clear speech (' + vecs.length + ' frames). Hold the phone at normal call distance, read louder, and try again.</div>'; return; }
      var B = vecs[0].length, mean = new Array(B).fill(0); vecs.forEach(function (v) { for (var k = 0; k < B; k++) mean[k] += v[k] / vecs.length; });
      ps.sort(function (x, y) { return x - y; }); var med = ps[Math.floor(ps.length / 2)];
      var self = vecs.reduce(function (s, v) { return s + cosine(v, mean); }, 0) / vecs.length;
      I.S().owner = { vec: mean, pitch: med, n: vecs.length, self: self, at: Date.now() }; I.save();
      box.innerHTML = '<div class="card hl">✓ Owner voice saved. Pitch about ' + Math.round(med) + ' Hz, self-match ' + Math.round(self * 100) + '%. Adjust “Ignore-me sensitivity” if it ignores the interviewer or lets you through.</div>'; refreshProfile();
    }
  }, 50);
}
function refreshProfile() { var p = $('#lprof'); if (p) { var o = I.S().owner; p.textContent = o ? 'Owner voice enrolled ✓ (' + Math.round(o.pitch) + ' Hz)' : 'Owner voice NOT enrolled: your voice will count as the interviewer'; p.className = 'pill ' + (o ? 'hit' : 'miss'); } }

/* ---------- view ---------- */
function render() {
  var s = LS(), banner = I.ready ? '<div class="card hl"><b>Call Mode Ready ✓</b> Screen is pinned awake. Tap 🎯 for each question.</div>' : '';
  $('#view').innerHTML = '<div class="lwrap">' +
    '<div class="row wrap lhead"><span class="pill" id="lstate">IDLE</span><span class="pill" id="lrec">mic off</span><span class="pill" id="lcap"></span></div>' +
    '<div class="lbar">' +
    '<div id="lstat" class="lstat" role="status" aria-live="polite">' + (LS().preOk && Date.now() - (LS().preAt || 0) < 43200000 ? 'Ready ✔ Tap 🎯 as the question starts.' : '⚠ Run ✅ Pre-check (below) before the call.') + '</div>' +
    '<div class="lsrch"><input id="lq" type="search" inputmode="search" placeholder="⚡ Instant search: type 2 letters (eo, ir, ncr, wir, sal…)" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Instant search"><button class="btn" id="lqx" hidden>✕</button></div>' +
    '<div class="lctl"><button class="btn pri" id="lgo">▶ Start Call Mode</button><button class="btn" id="lhear1">🎤 Mic (optional)</button><button class="btn" id="lclr">Next / Clear</button></div>' +
    '</div>' +
    secHtml() +
    '<div id="lcard" class="lcard"></div>' +
    banner +
    '<div class="mut small lhint"><b>Call Mode</b> keeps the screen awake with the mic OFF. <b>🎯</b> opens the mic for ONE question, then closes it so the call audio is never held.</div>' +
    '<div class="mut small" id="lhear"></div><div class="mut small amber" id="lnote"></div>' +
    '<div class="row wrap"><span class="pill" id="lprof"></span><span class="pill" id="lfilt">filter off</span><span class="pill" id="lcls">quiet</span><span class="pill" id="ldb">-- dB</span></div><div class="meter"><div id="lvl"></div><i id="lgate"></i></div>' +
    '<div class="row wrap mt10"><button class="btn sm" id="lprev">↩ Previous answer</button><button class="btn sm" id="lwake">📌 Pin screen awake</button></div>' +
    '<div class="card mt10"><span class="tag">Interviewer asked something? (manual)</span><div class="row"><input id="lman" type="text" placeholder="Type the question…" autocomplete="off" enterkeyhint="go"><button class="btn pri" id="lmango">Show</button></div></div>' +
    '<div class="card"><span class="tag">Heard</span><div id="llog"></div></div>' +
    '<div class="lspace"></div>' +
    '<details class="card" id="lpd"><summary>✅ Pre-interview check · Redmi Note 14 Pro+ · HyperOS 3 · Android 16</summary><button class="btn pri w100 mt10" id="lprego">Run all checks (about 10 s): play the call or speak</button><div id="lpre"></div><div class="mut small mt10"><b>Do these once, tick them off:</b> (menu names can differ slightly on HyperOS 3)</div>' + HXCHK.map(function (c) { return '<label class="row chk"><input type="checkbox" data-chk="' + c[0] + '"' + ((LS().chk || {})[c[0]] ? ' checked' : '') + '> <span>' + c[1] + '</span></label>'; }).join('') + '<p class="mut small">Android lets only one app receive microphone audio at a time (the app in focus or the call can win). That is why the mic opens only during 🎯 and why you must test your own call app here first.</p></details>' +
    '<details class="card"><summary>Split-screen video call guide (Android)</summary><ol class="small guide"><li>Join your Zoom, Teams, WhatsApp or Meet call first and let your camera start.</li><li>Open Recents (gesture: swipe up and hold; 3-button: square). Tap the call app icon at the top of its card, choose <b>Split screen</b> (Samsung: <b>Open in split screen view</b>).</li><li>Pick <b>Interview Co-Pilot Pro</b> for the other half. Drag the divider so the call has the top and this app about 40% of the height.</li><li>Tap <b>Start Call Mode</b> once. For each question tap <b>🎯 Hear ONE question</b>. Keep the call on speakerphone.</li><li>This app never uses the camera. It opens the mic only during 🎯 and closes it right after the answer appears.</li></ol><p class="mut small"><b>Check once before the real interview:</b> (a) your call app keeps its camera running while this half has focus; (b) the interviewer still hears you normally after a 🎯 capture, because Android can give the mic to one app at a time; (c) the interviewer&#39;s voice stays audible while 🎯 is listening; (d) the call app does not switch to picture-in-picture or pause video when you tap here. If any check fails, tell me which app and phone model.</p></details>' +
    '<details class="card"><summary>Call settings &amp; owner voice</summary>' +
    '<button class="btn w100 mt10" id="lmic">🔧 Mic check (3 s): play the call or speak</button>' +
    '<div id="lenr"></div><div class="row wrap mt10"><button class="btn am" id="lenroll">🎙 Enroll Owner Voice (Ignore Me)</button><button class="btn sm" id="lenclr">Remove profile</button></div>' +
    '<label class="mut" for="lgateS">Noise gate (reject fan, AC, room): <b id="lgv"></b> dB</label><input type="range" id="lgateS" min="-70" max="-25" step="1">' +
    '<label class="mut" for="lsens">Ignore-me sensitivity: <b id="lsv"></b> (higher ignores more of your own voice)</label><input type="range" id="lsens" min="1" max="10" step="1">' +
    '<label class="mut" for="lfs">Answer text size: <b id="lfv"></b> px</label><input type="range" id="lfs" min="16" max="36" step="1">' +
    '<label class="mut" for="lmode">Capture mode</label><select id="lmode"><option value="auto">Auto listen (continuous, voice filter when the phone allows)</option><option value="tap">Tap-only (fewest beeps: listens only after you press 🎯)</option></select><div class="mut small" id="lrst"></div>' +
    '<label class="mut" for="llang">Interviewer accent</label><select id="llang"><option value="en-US">English (US)</option><option value="en-GB">English (UK)</option><option value="en-IN">English (India / Pakistan)</option><option value="en-AU">English (Australia)</option></select>' +
    '<label class="mut" for="lun">When voice filter cannot tell who spoke</label><select id="lun"><option value="accept">Accept if it sounds like a question</option><option value="ignore">Ignore (safer, may miss questions)</option></select>' +
    '<label class="row mt10"><input type="checkbox" id="lwk"> <span>Keep screen awake automatically</span></label>' +
    '<p class="mut small">Silent mode: this app never plays audio during calls. Analysis filters: 300 to 3400 Hz voice band; echo cancellation, noise suppression and auto-gain are off. Speech-to-text uses Chrome&#39;s Web Speech engine, which sends audio to Google. Single phone: keep the call on SPEAKERPHONE so this phone&#39;s mic can hear the interviewer. The mic opens only when you tap 🎯 and closes after one question. If your call app pauses its own audio while the mic is open, use the typed box or topic chips instead. Echo cancellation and noise suppression are OFF on purpose, so they cannot cancel the interviewer&#39;s voice or switch the phone into call-audio mode.</p></details></div>';
  var gS = $('#lgateS'), sS = $('#lsens'), fS = $('#lfs');
  gS.value = s.gate; sS.value = s.sens; fS.value = s.fs; $('#llang').value = s.lang; $('#lmode').value = s.mode || 'auto'; $('#lun').value = s.unsure; $('#lwk').checked = !!s.wake;
  function upd() { $('#lgv').textContent = LS().gate; $('#lsv').textContent = LS().sens; $('#lfv').textContent = LS().fs; $('#lgate').style.left = (LS().gate + 80) / 80 * 100 + '%'; $('#lcard').style.setProperty('--lfs', LS().fs + 'px'); }
  function setv(k, v) { LS(); I.S().live[k] = v; I.save(); upd(); }
  gS.addEventListener('input', function () { setv('gate', +gS.value); }); sS.addEventListener('input', function () { setv('sens', +sS.value); }); fS.addEventListener('input', function () { setv('fs', +fS.value); });
  $('#llang').addEventListener('change', function (e) { setv('lang', e.target.value); if (L.listening) { stop(); start(); } });
  $('#lmode').addEventListener('change', function (e) { setv('mode', e.target.value); L.autoSwitched = false; if (L.listening) { stop(); start(); } recStatus(); });
  $('#lun').addEventListener('change', function (e) { setv('unsure', e.target.value); });
  $('#lwk').addEventListener('change', function (e) { setv('wake', e.target.checked); if (e.target.checked) wakeOn(); else wakeOff(); });
  $('#lgo').addEventListener('click', function () { if (L.listening) stop(); else start(); });
  $('#lclr').addEventListener('click', function () { L.prev = L.card; L.card = null; renderCard(); });
  $('#lprev').addEventListener('click', function () { if (L.prev) { var t = L.card; L.card = L.prev; L.prev = t; renderCard(); } else I.toast('No previous answer'); });
  $('#lwake').addEventListener('click', function () { var on = !L.wl; setv('wake', on); $('#lwk').checked = on; if (on) wakeOn(); else wakeOff(); });
  $('#lmango').addEventListener('click', function () { var v = $('#lman').value.trim(); if (v) { ask(v, 'manual'); $('#lman').value = ''; } });
  $('#lman').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#lmango').click(); });
  $('#view').addEventListener('click', function (e) { var sb = e.target.closest('[data-sec]'); if (sb) showSec(sb.dataset.sec); var b = e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick); var a = e.target.closest('[data-ans]'); if (a && L.log[+a.dataset.ans]) ask(L.log[+a.dataset.ans].text, 'manual override'); });
  $('#lhear1').addEventListener('click', hearOne);
  $('#lq').addEventListener('input', function () { $('#lqx').hidden = !this.value; searchNow(this.value); });
  $('#lq').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); this.blur(); } });
  $('#lqx').addEventListener('click', function () { var q = $('#lq'); q.value = ''; this.hidden = true; if (L.card && L.card.search) { L.card = L.prev || null; renderCard(); } setStat('Ready. Tap 🎯 as the question starts.', ''); });
  $('#lmic').addEventListener('click', micCheck);
  $('#lprego').addEventListener('click', preflight);
  $('#lpd').addEventListener('change', function (e) { var c = e.target.closest('[data-chk]'); if (c) { LS(); var k = I.S().live.chk = I.S().live.chk || {}; k[c.dataset.chk] = c.checked; I.save(); } });
  $('#lenroll').addEventListener('click', enroll);
  $('#lenclr').addEventListener('click', function () { I.S().owner = null; I.save(); refreshProfile(); I.toast('Profile removed'); });
  upd(); refreshProfile(); renderCard(); renderLog(); setBtn(); recStatus(); if (!IDX || !DF) prep();
  if (I.ready || s.wake) { wakeOn(); }
  setWakeBadge(!!L.wl);
}
I.tabs.live = render;
I.leave.push(function (to) { if (to !== 'live') { if (L.listening) stop(); wakeOff(); I.ready = false; } });
})();
