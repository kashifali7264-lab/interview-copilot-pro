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
var MINS = 16;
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
  L.diagT = setTimeout(diagnoseSilence, 3000);
}
async function diagnoseSilence() {
  if (!L.capturing || L.heardSound || L.diag) return;
  L.diag = true;
  try {
    if (!L.recActive && !L.recStarting) setStat('Speech engine did not start. Checking the phone mic…', 'err');
    else setStat('No sound reached the speech engine in 3 s. Checking the phone mic…', 'err');
    try { L.rec && L.rec.stop(); } catch (e) { }
    var p = await probeMic(700), msg = verdict(p);
    var d = $('#ldb'); if (d) d.textContent = p.err ? 'mic: ' + p.err : 'probe ' + Math.round(p.db) + ' dB';
    if (!p.err && p.db >= -60 && navigator.onLine !== false && (!p.state || p.state === 'running')) { LS(); I.S().live.single = true; I.save(); msg += ' Switched to single-utterance recognition: ask again.'; }
    L.lastDiag = msg; if (L.capturing) setStat(msg, 'err');
  } finally { L.diag = false; L.recActive = false; L.recStarting = false; }
  if (L.capturing) { L.diagDone = true; startRec(); }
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
  L.capFinal = !!(ev.results[last] && ev.results[last].isFinal);
  setStat('Heard: “' + head(L.capText) + '”', 'heard');
  var h = $('#lhear'); if (h) h.textContent = '… ' + L.capText;
  clearTimeout(L.silT); L.silT = setTimeout(function () { commitCapture('silence'); }, L.capFinal ? 700 : 1500);
  clearTimeout(L.capT); L.capT = setTimeout(function () { commitCapture('timeout'); }, 20000);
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
    ask(text, 'tap');
    endCapture();
    setStat('Answer ready ✓ “' + head(text, 6) + '”', 'ok');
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
    if (L.capturing) { commitCapture('end'); if (L.capturing && L.rec === r) { setStat('Mic restarted, still listening…', 'heard'); setTimeout(function () { if (L.capturing && !L.recActive) startRec(); }, 120); } recStatus(); return; }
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
function pick(id) { if (!IDX || !DF) prep(); var it = IDX.filter(function (x) { return x.id === id; })[0]; if (!it) return; L.prev = L.card; L.card = { kind: 'match', item: it, heard: '', alts: [] }; renderCard(); }
function renderCard() {
  var el = $('#lcard'); if (!el) return; var c = L.card;
  if (!c) { el.innerHTML = '<div class="idle"><div class="big">🎧</div><b>Waiting for a question…</b><p class="mut">Tap 🎯 when the interviewer asks. The answer stays here until you tap Clear.</p></div>'; return; }
  var alts = (c.alts || []).map(function (a) { return '<button class="chip" data-pick="' + esc(a.id) + '">' + esc(a.q.length > 46 ? a.q.slice(0, 44) + '…' : a.q) + '</button>'; }).join('');
  if (c.kind === 'none') {
    var cl = (c.alts || [])[0];
    el.innerHTML = '<div class="heard">Interviewer: “' + esc(c.heard) + '”</div>' +
      '<div class="say"><span>SAY FIRST</span>Good question. Let me answer it the way I handle it on site.</div><div class="tpq">Safe frame while you think</div><ul class="tp"><li>Restate the question in one line.</li><li>Name the standard or document that governs it (spec, ITP, NFPA 72, TIA-568, SBC).</li><li>Give your method in 3 steps, then the record you keep.</li><li>Close with a real example from your work.</li></ul>' +
      (cl ? '<div class="mut">Closest topic: <b>' + esc(cl.q) + '</b></div><ul class="tp sub">' + cl.quick.slice(0, 3).map(function (b) { return '<li>' + esc(fill(b)) + '</li>'; }).join('') + '</ul>' : '') +
      (alts ? '<div class="mut">Other close topics</div><div class="chips wrapc">' + alts + '</div>' : ''); return;
  }
  var it = c.item;
  el.innerHTML = (c.heard ? '<div class="heard">Interviewer: “' + esc(c.heard) + '”</div>' : '') +
    '<div class="tpq">' + (c.near ? 'Closest topic: ' : '') + esc(it.q) + '</div>' +
    (it.say ? '<div class="say"><span>SAY FIRST</span>' + esc(fill(it.say)) + '</div>' : '') +
    '<ul class="tp' + (it.ur ? '' : ' keep') + '">' + it.quick.slice(0, 3).map(function (b) { return '<li>' + esc(fill(b)) + '</li>'; }).join('') + '</ul>' +
    (it.ur ? I.urHtml(it.ur) + (I.cvUrFor ? I.cvUrFor(it) : '') : '') +
    '<details class="deepd"><summary>More: extra points &amp; deep dive</summary>' + (it.quick.length > 3 ? '<ul class="tp sub keep">' + it.quick.slice(3).map(function (b) { return '<li>' + esc(fill(b)) + '</li>'; }).join('') + '</ul>' : '') + '<p>' + esc(fill(it.deep)) + '</p></details>' +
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
  setBtn(); recStatus(); I.vib();
}
function stop() {
  L.listening = false; clearInterval(L.tick); L.tick = null; clearInterval(L.wd); L.wd = null; L.oneShot = false;
  try { L.rec && (L.rec.onend = null, L.rec.stop()); } catch (e) { } L.rec = null;
  if (L.a) { closeAudio(L.a); L.a = null; }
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
  setStat('Starting mic…', 'heard'); L.diagDone = false; L.audioOn = false; L.heardSound = false; clearTimeout(L.diagT); L.diagT = setTimeout(diagnoseSilence, 3000);
  if (L.pctx && L.pctx.state === 'suspended') { try { L.pctx.resume(); } catch (e) { } } else if (!L.pctx) { try { var AC0 = window.AudioContext || window.webkitAudioContext; L.pctx = new AC0(); L.pctx.resume(); } catch (e) { } }
  if (!L.listening) { L.tapStart = true; await start(); setBtn(); return; }
  L.oneShot = LS().mode === 'tap';
  if (!L.recActive) { L.recStarting = false; startRec(); } else { setStat('Listening… ask or let the interviewer speak', 'heard'); }
  setBtn();
}
function setBtn() { var b = $('#lgo'); if (!b) return; b.textContent = L.listening ? '■ End Call Mode' : '▶ Start Call Mode'; b.classList.toggle('red', L.listening); b.classList.toggle('pri', !L.listening); var s = $('#lstate'); if (s) { s.textContent = L.listening ? 'CALL MODE' : 'IDLE'; s.className = 'pill ' + (L.listening ? 'hit' : ''); }  var h = $('#lhear1'); if (h) { h.textContent = L.capturing ? '■ Listening… tap to stop' : '🎯 Hear ONE question'; h.classList.toggle('red', !!L.capturing); } var cp = $('#lcap'); if (cp) { cp.textContent = L.capturing ? '🎙 hearing ONE question…' : ''; cp.className = 'pill' + (L.capturing ? ' amberp' : ''); cp.hidden = !L.capturing; } }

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
  $('#view').innerHTML =
    '<div class="row wrap lhead"><span class="pill" id="lstate">IDLE</span><span class="pill" id="lrec">mic off</span><span class="pill" id="lcap"></span></div>' +
    '<div class="lbar">' +
    '<div id="lstat" class="lstat" role="status" aria-live="polite">Ready. Tap 🎯 as the question starts.</div>' +
    '<div class="lctl"><button class="btn pri" id="lgo">▶ Start Call Mode</button><button class="btn am" id="lhear1">🎯 Hear ONE question</button><button class="btn" id="lclr">Next / Clear</button></div>' +
    '</div>' +
    '<div id="lcard" class="lcard"></div>' +
    banner +
    '<div class="mut small lhint"><b>Call Mode</b> keeps the screen awake with the mic OFF. <b>🎯</b> opens the mic for ONE question, then closes it so the call audio is never held.</div>' +
    '<div class="mut small" id="lhear"></div><div class="mut small amber" id="lnote"></div>' +
    '<div class="row wrap"><span class="pill" id="lprof"></span><span class="pill" id="lfilt">filter off</span><span class="pill" id="lcls">quiet</span><span class="pill" id="ldb">-- dB</span></div><div class="meter"><div id="lvl"></div><i id="lgate"></i></div>' +
    '<div class="row wrap mt10"><button class="btn sm" id="lprev">↩ Previous answer</button><button class="btn sm" id="lwake">📌 Pin screen awake</button></div>' +
    '<div class="card mt10"><span class="tag">Interviewer asked something? (manual)</span><div class="row"><input id="lman" type="text" placeholder="Type the question…" autocomplete="off" enterkeyhint="go"><button class="btn pri" id="lmango">Show</button></div>' +
    '<div class="chips wrapc">' + [['eol', 'EOL'], ['ir-test', 'IR test'], ['conv-vs-addr', 'Conv vs Addr'], ['slc-nac-idc', 'Class A/B'], ['loop-check', 'Loop check'], ['itp-points', 'ITP points'], ['ncr-capa', 'NCR'], ['sub-wir', 'WIR'], ['mar-mir', 'MAR/MIR'], ['c4-fiber', 'Fibre'], ['c4-cat6', 'Cat6A'], ['c4-poe-net', 'PoE/VLAN'], ['c4-perimeter', 'Access'], ['c4-pava-sti', 'PA/STI'], ['c4-hcis', 'HCIS'], ['c4-fire-sca', 'Civil Defense'], ['sub-handover', 'Dossier'], ['cv-pitch', 'About me'], ['cv-why-qc', 'Why QC'], ['cv-gap', 'Gap']].map(function (x) { return '<button class="chip" data-pick="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="tag">Heard</span><div id="llog"></div></div>' +
    '<div class="lspace"></div>' +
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
    '<p class="mut small">Silent mode: this app never plays audio during calls. Analysis filters: 300 to 3400 Hz voice band; echo cancellation, noise suppression and auto-gain are off. Speech-to-text uses Chrome&#39;s Web Speech engine, which sends audio to Google. Single phone: keep the call on SPEAKERPHONE so this phone&#39;s mic can hear the interviewer. The mic opens only when you tap 🎯 and closes after one question. If your call app pauses its own audio while the mic is open, use the typed box or topic chips instead. Echo cancellation and noise suppression are OFF on purpose, so they cannot cancel the interviewer&#39;s voice or switch the phone into call-audio mode.</p></details>';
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
  $('#view').addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick); var a = e.target.closest('[data-ans]'); if (a && L.log[+a.dataset.ans]) ask(L.log[+a.dataset.ans].text, 'manual override'); });
  $('#lhear1').addEventListener('click', hearOne);
  $('#lmic').addEventListener('click', micCheck);
  $('#lenroll').addEventListener('click', enroll);
  $('#lenclr').addEventListener('click', function () { I.S().owner = null; I.save(); refreshProfile(); I.toast('Profile removed'); });
  upd(); refreshProfile(); renderCard(); renderLog(); setBtn(); recStatus();
  if (I.ready || s.wake) { wakeOn(); }
  setWakeBadge(!!L.wl);
}
I.tabs.live = render;
I.leave.push(function (to) { if (to !== 'live') { if (L.listening) stop(); wakeOff(); I.ready = false; } });
})();
