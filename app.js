(function () {
'use strict';
var KB = window.KB, $ = function (s, r) { return (r || document).querySelector(s); };
var KEY = 'icp.v1';
var DEF = { lang: 'en', saved: [], weak: [], scores: [], notes: {}, cv: {}, owner: null, live: {}, sce: null, tools: {}, sysCustom: '' };
var S = load();
function seedCV() { var D = (KB.cvDefaults || {}); S.cv = S.cv || {}; var ch = false; if (S.seedv !== 3) { var og = (KB.cvOld && KB.cvOld.gap) || []; if (S.cv.gap && og.indexOf(S.cv.gap) > -1) delete S.cv.gap; delete S.cv.systems; S.tools = S.tools || {}; S.sysCustom = S.sysCustom || ''; ['systems', 'gap'].forEach(function (k) { if (!S.cv[k] || !String(S.cv[k]).trim()) { delete S.cv[k]; } }); S.seedv = 3; ch = true; } var oa = KB.cvOldAll || {}; Object.keys(oa).forEach(function (k) { if (S.cv[k] !== undefined && oa[k].indexOf(S.cv[k]) > -1) { delete S.cv[k]; ch = true; } }); Object.keys(D).forEach(function (k) { if (S.cv[k] === undefined) { S.cv[k] = D[k]; ch = true; } }); if (!S.sce) { S.sce = { status: 'pending', no: '', exp: '', custom: '' }; ch = true; } if (ch) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } } }
function load() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return Object.assign({}, DEF); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Storage full or blocked'); } }
function fill(t) { return String(t).replace(/\[\[(\w+)\]\]/g, function (m, k) { var v = k === 'sce' ? sceText() : k === 'systems' ? sysText() : (S.cv && S.cv[k]); return v && v.trim() ? v.trim() : '⟦add in CV tab⟧'; }); }
/* glossary: first mention per card gets its full form in brackets */
var GL = { seen: {}, re: null, keys: null, ctx: '' };
function glInit() { if (GL.re) return; GL.keys = Object.keys(KB.gloss || {}).concat(['IR']).sort(function (a, b) { return b.length - a.length; }); GL.re = new RegExp('(^|[^A-Za-z0-9&])(' + GL.keys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }).join('|') + ')(s?)(?![A-Za-z0-9+&]|-[A-Za-z0-9])', 'g'); }
function glReset(t) { GL.seen = {}; GL.ctx = t ? [t.q, KB.say && KB.say[t.id]].concat(t.quick || []).join(' ') : ''; }
function glForm(k, ctx) { if (k === 'IR') return (/\b(?:WIR|FIR|RFA)\b/.test(ctx) ? KB.glossIrReq : 'Insulation Resistance'); return KB.gloss[k]; }
function gx(text, lang) {
  text = String(text == null ? '' : text); if (!KB.gloss) return text; glInit();
  return text.replace(GL.re, function (m, pre, k, pl, off) {
    var key = (lang || 'en') + ':' + k; if (GL.seen[key]) return m; GL.seen[key] = 1;
    if (text.charAt(off + m.length) === ' ' && text.charAt(off + m.length + 1) === '(') return m;
    var f = k === 'IR' ? glForm('IR', text + ' ' + GL.ctx) : KB.gloss[k]; if (pl) f += 's';
    return pre + k + pl + ' (' + f + ')';
  });
}
function glLabel(lbl) { if (!KB.gloss) return ''; glInit(); var seen = {}, out = []; lbl.replace(GL.re, function (m, pre, k) { if (seen[k]) return m; seen[k] = 1; out.push(k === 'IR' ? glForm('IR', lbl) : KB.gloss[k]); return m; }); return out.join(' · '); }
function urSplit(u) { return String(u || '').split('۔').map(function (x) { return x.trim(); }).filter(Boolean); }
function sayHtml(t) { var en = t.say !== undefined ? t.say : (KB.say && KB.say[t.id]), u = t.ur ? urSplit(t.ur)[0] : ''; if (!en && !u) return ''; return '<div class="say"><span>SAY FIRST</span>' + (en ? '<div class="sen">' + esc(gx(fill(en), 'en')) + '</div>' : '') + (u ? '<div class="sur">' + esc(gx(u, 'ur')) + '۔</div>' : '') + '</div>'; }
function urHtml(u, skip) { var p = urSplit(u); if (skip) p = p.slice(1); if (!p.length) return ''; return '<div class="ur"><ul class="urul">' + p.map(function (x) { return '<li>' + esc(gx(x, 'ur')) + '</li>'; }).join('') + '</ul></div>'; }
function cvUrFor(t) {
  if (t.cat !== 'CV' || !KB.cvUr) return '';
  var keys = {}; (t.quick.join(' ') + ' ' + t.deep).replace(/\[\[(\w+)\]\]/g, function (m, k) { keys[k] = 1; });
  var out = [];
  Object.keys(keys).forEach(function (k) {
    if (k === 'sce') { out.push(sceUr()); return; }
    if (k === 'systems') { if (!(S.sysCustom && S.sysCustom.trim())) out.push(toolsUr()); return; }
    if (KB.cvUr[k] && S.cv && S.cv[k] === KB.cvDefaults[k]) out.push(KB.cvUr[k]);
  });
  return out.filter(Boolean).map(function (u) { return urHtml(u); }).join('');
}
function tState(n) { return (S.tools && S.tools[n]) || ((KB.toolsDoc || []).indexOf(n) >= 0 ? 'fam' : 'no'); }
function toolsText() {
  var used = [], fam = [];
  (KB.tools || []).forEach(function (g) { g.items.forEach(function (n) { var st = tState(n); if (st === 'used') used.push(n); else if (st === 'fam') fam.push(n); }); });
  var o = []; if (used.length) o.push('Hands-on, I have used: ' + used.join(', ') + '.'); if (fam.length) o.push('I know these from site and project scope: ' + fam.join(', ') + '.');
  return o.length ? o.join(' ') : 'I will name the exact systems I have used when we discuss a specific project.';
}
function toolsUr() {
  var used = [], fam = [];
  (KB.tools || []).forEach(function (g) { g.items.forEach(function (n) { var st = tState(n); if (st === 'used') used.push(n); else if (st === 'fam') fam.push(n); }); });
  var o = []; if (used.length) o.push('ذاتی طور پر استعمال کیے: ' + used.join('، ')); if (fam.length) o.push('سائٹ اور پروجیکٹ کے دائرے سے واقف: ' + fam.join('، '));
  return o.length ? o.join('۔ ') + '۔' : 'کسی مخصوص پروجیکٹ پر بات کرتے وقت میں استعمال شدہ سسٹمز کے نام بتاؤں گا۔';
}
function sysText() { return S.sysCustom && S.sysCustom.trim() ? S.sysCustom.trim() : toolsText(); }
function sceText() { var c = S.sce || {}; if (c.custom && c.custom.trim()) return c.custom.trim(); if (c.status === 'active') return 'I hold an active SCE membership' + (c.no ? ', number ' + c.no : '') + (c.exp ? ', valid until ' + c.exp : '') + '.'; return (KB.cvDefaults && KB.cvDefaults.sce) || 'My SCE accreditation is pending.'; }
function sceUr() { var c = S.sce || {}; if (c.custom && c.custom.trim()) return ''; if (c.status === 'active') return 'میرے پاس فعال SCE رکنیت ہے' + (c.no ? '، نمبر ' + c.no : '') + (c.exp ? '، میعاد ' + c.exp : '') + '۔'; return KB.cvUr.sce; }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, 2000); }
function vib(n) { if (navigator.vibrate) navigator.vibrate(n || 15); }

/* ---------- language ---------- */
function applyLang() {
  document.body.classList.remove('lang-en', 'lang-ur', 'lang-both');
  document.body.classList.add('lang-' + S.lang);
  document.querySelectorAll('#langSeg button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === S.lang); });
}
$('#langSeg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; S.lang = b.dataset.lang; save(); applyLang(); vib(); });

/* ---------- voice (Web Speech + cleaned mic stream) ---------- */
var Voice = {
  rec: null, stream: null, on: false,
  supported: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
  async start(onText, onEnd) {
    if (!this.supported) { toast('Voice input not supported in this browser. Use Chrome on Android.'); return false; }
    try {
      // Opening the mic with echoCancellation and noiseSuppression asks Chrome to apply those
      // processing paths to the device, which the recognizer then shares on Android.
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false } });
    } catch (e) { toast('Microphone permission denied'); return false; }
    var R = window.SpeechRecognition || window.webkitSpeechRecognition;
    var r = this.rec = new R();
    r.lang = 'en-US'; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
    var finalTxt = '';
    r.onresult = function (ev) {
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var t = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) finalTxt += t + ' '; else interim += t;
      }
      onText((finalTxt + interim).trim());
    };
    r.onerror = function (ev) { if (ev.error !== 'no-speech' && ev.error !== 'aborted') toast('Voice: ' + ev.error); };
    r.onend = function () { Voice.stop(); onEnd && onEnd(); };
    this.on = true; r.start(); return true;
  },
  stop() {
    this.on = false;
    try { this.rec && this.rec.stop(); } catch (e) { }
    if (this.stream) { this.stream.getTracks().forEach(function (t) { t.stop(); }); this.stream = null; }
  }
};
function speak(text, lang) {
  if (!('speechSynthesis' in window)) return toast('Speech output not supported');
  speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(text); u.lang = lang || 'en-US'; u.rate = .95; speechSynthesis.speak(u);
}
function micBtn(inputId, extra) {
  return '<button class="btn mic" data-mic="' + inputId + '" aria-label="Voice input">🎙</button>';
}
function wireMics(root) {
  root.querySelectorAll('[data-mic]').forEach(function (b) {
    b.addEventListener('click', async function () {
      var inp = document.getElementById(b.dataset.mic);
      if (Voice.on) { Voice.stop(); b.classList.remove('live'); return; }
      var base = inp.value ? inp.value + ' ' : '';
      var ok = await Voice.start(function (t) { inp.value = base + t; inp.dispatchEvent(new Event('input')); }, function () { b.classList.remove('live'); });
      if (ok) { b.classList.add('live'); vib(); }
    });
  });
}

/* ---------- co-pilot ---------- */
var cats = ['All'].concat(Array.from(new Set(KB.topics.map(function (t) { return t.cat; }))));
var state = { cat: 'All', q: '' };
function score(t, q) {
  var words = q.toLowerCase().split(/[^a-z0-9\-]+/).filter(function (w) { return w.length > 1; });
  if (!words.length) return 1;
  var hay = (t.q + ' ' + t.tags + ' ' + t.quick.join(' ')).toLowerCase(), s = 0;
  words.forEach(function (w) { if (t.tags.indexOf(w) > -1) s += 3; else if (hay.indexOf(w) > -1) s += 1; });
  return s;
}
function topicCard(t, open) {
  var saved = S.saved.indexOf(t.id) > -1, weak = S.weak.indexOf(t.id) > -1; glReset(t);
  return '<article class="card hl" data-id="' + t.id + '"><span class="tag">' + esc(t.cat) + '</span><h3 class="qen">' + esc(gx(t.q, 'en')) + '</h3>' +
    sayHtml(t) + '<div class="quick"><div class="lbl">ANSWER POINTS · about 30 seconds</div><ul>' + t.quick.map(function (b) { return '<li>' + esc(gx(fill(b), 'en')) + '</li>'; }).join('') + '</ul></div>' +
    urHtml(t.ur, true) + cvUrFor(t) +
    '<div class="deep' + (open ? ' open' : '') + '"><div class="tag">Deep technical explanation</div><p>' + esc(gx(fill(t.deep), 'en')) + '</p></div>' +
    '<div class="row wrap"><button class="btn sm" data-act="deep">' + (open ? 'Hide' : 'Deep dive') + '</button>' +
    '<button class="btn sm" data-act="speak">🔊 Speak</button>' +
    '<button class="btn sm' + (saved ? ' pri' : '') + '" data-act="save">' + (saved ? '★ Saved' : '☆ Save') + '</button>' +
    '<button class="btn sm' + (weak ? ' am' : '') + '" data-act="weak">' + (weak ? '⚑ Weak area' : '⚐ Mark weak') + '</button></div></article>';
}
function copilotList() {
  var ids = {}; KB.topics.forEach(function (t) { ids[t.id] = t; });
  var inCat = function (t) { return state.cat === 'All' || t.cat === state.cat; };
  if (!state.q.trim()) return { list: KB.topics.filter(inCat), near: [] };
  var m = ICP.match ? ICP.match(state.q) : [], hits = [], near = [];
  m.forEach(function (x) { var t = ids[x.it.id]; if (!t || !inCat(t)) return; if (x.s >= 6) hits.push(t); else if (near.length < 3) near.push(t); });
  return { list: hits.slice(0, 12), near: near };
}
function renderResults() {
  var r = copilotList(), el = $('#res'); if (!el) return;
  if (r.list.length) { el.innerHTML = r.list.map(function (t) { return topicCard(t, false); }).join(''); return; }
  el.innerHTML = '<div class="card"><b>No exact match.</b> Use this frame: 1) restate the question, 2) name the standard or document, 3) give your method in 3 steps, 4) give a real result. Try words like EOL, megger, NFPA, fibre, Fluke, NCR, WIR, HCIS.</div>' + (r.near.length ? '<div class="mut">Closest topics</div>' + r.near.map(function (t) { return topicCard(t, false); }).join('') : '');
}
function renderCopilot() {
  $('#view').innerHTML = '<h2>Answer Search</h2>' +
    '<div class="row"><input id="q" type="text" placeholder="Type or speak the interviewer\'s question…" value="' + esc(state.q) + '" autocomplete="off" enterkeyhint="search">' + micBtn('q') + '</div>' +
    '<div class="chips wrapc" id="cats">' + cats.map(function (c) { return '<button class="chip' + (c === state.cat ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
    '<div id="res"></div>';
  renderResults();
  var q = $('#q');
  q.addEventListener('input', function () { state.q = q.value; clearTimeout(renderCopilot.t); renderCopilot.t = setTimeout(renderResults, 250); });
  wireMics($('#view'));
}
document.addEventListener('click', function (e) {
  var c = e.target.closest('[data-cat]');
  if (c) { state.cat = c.dataset.cat; document.querySelectorAll('#cats .chip').forEach(function (x) { x.classList.toggle('on', x.dataset.cat === state.cat); }); renderResults(); return; }
  var b = e.target.closest('[data-act]'); if (!b) return;
  var card = b.closest('[data-id]'); if (!card) return;
  var t = KB.topics.find(function (x) { return x.id === card.dataset.id; });
  var act = b.dataset.act;
  if (act === 'deep') { var d = card.querySelector('.deep'); d.classList.toggle('open'); b.textContent = d.classList.contains('open') ? 'Hide' : 'Deep dive'; }
  if (act === 'speak') speak(t.quick.map(fill).join('. '));
  if (act === 'save' || act === 'weak') {
    var k = act === 'save' ? 'saved' : 'weak', i = S[k].indexOf(t.id);
    if (i > -1) S[k].splice(i, 1); else S[k].push(t.id);
    save(); vib(); toast(i > -1 ? 'Removed' : (act === 'save' ? 'Saved' : 'Marked weak'));
    card.outerHTML = topicCard(t, card.querySelector('.deep').classList.contains('open'));
  }
});

/* ---------- mock interview ---------- */
var roles = Object.keys(KB.roles);
var M = null, TICK = null;
function renderMockHome() {
  clearInterval(TICK); M = null;
  var hist = S.scores.slice(-5).reverse();
  $('#view').innerHTML = '<h2>Mock Interview Simulator</h2>' +
    '<div class="card"><label class="mut" for="role">Role</label><select id="role">' + roles.map(function (r) { return '<option>' + esc(r) + '</option>'; }).join('') + '</select>' +
    '<p class="mut">Drill: 4 technical questions + 1 STAR behavioral + 1 Gulf recruiter question. 90 seconds each. Answer out loud or type.</p>' +
    '<button class="btn pri w100" id="go">Start interview</button></div>' +
    '<h3>Recent scores</h3>' + (hist.length ? hist.map(function (h) { return '<div class="card row"><div class="grow"><b>' + esc(h.role) + '</b><div class="mut">' + new Date(h.at).toLocaleString() + '</div></div><div class="score ' + cls(h.avg) + '">' + h.avg.toFixed(1) + '</div></div>'; }).join('') : '<div class="empty">No sessions yet.</div>');
  $('#go').addEventListener('click', function () { startMock($('#role').value); });
}
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function startMock(role) {
  var r = KB.roles[role], tech = shuffle(r.q).slice(0, 4).map(function (x) { return Object.assign({ type: 'Technical' }, x); });
  var st = shuffle(KB.star)[0], gcc = KB.gccQ[Math.floor(Math.random() * KB.gccQ.length)];
  var qs = tech.concat([Object.assign({ type: 'STAR behavioral', star: true, model: 'Use STAR: Situation (context), Task (your responsibility), Action (what YOU did, with numbers and standards), Result (measurable outcome and lesson).', follow: 'What would you do differently next time?' }, st),
    { type: 'GCC recruiter', t: gcc, kw: ['available', 'notice', 'salary', 'iqama', 'experience', 'saudi', 'visa', 'package', 'transfer'], model: 'Be direct and honest: availability date, notice period, current package, expectation range, and Iqama or visa status.', follow: 'Can you provide references from your previous Gulf employers?' }]);
  M = { role: role, qs: qs, i: 0, res: [] };
  showQ();
}
function showQ() {
  var q = M.qs[M.i], left = 90;
  $('#view').innerHTML = '<div class="row"><span class="pill">' + esc(M.role) + '</span><span class="pill">' + (M.i + 1) + ' / ' + M.qs.length + '</span><span class="pill">' + esc(q.type) + '</span><span class="grow"></span><span class="timer" id="tm">1:30</span></div>' +
    '<div class="bar"><div id="pb"></div></div>' +
    '<div class="card hl"><h3>' + esc(q.t) + '</h3></div>' +
    '<div class="row"><div class="grow mut">Speak or type your answer</div>' + micBtn('ans') + '</div>' +
    '<textarea id="ans" placeholder="Your answer… include standards, values, steps and a result." autocomplete="off"></textarea>' +
    '<div class="row mt10"><button class="btn grow" id="skip">Skip</button><button class="btn pri grow" id="sub">Submit answer</button></div>';
  wireMics($('#view'));
  clearInterval(TICK);
  TICK = setInterval(function () {
    left--; var tm = $('#tm'); if (!tm) return clearInterval(TICK);
    tm.textContent = Math.floor(Math.max(left, 0) / 60) + ':' + String(Math.max(left, 0) % 60).padStart(2, '0');
    tm.classList.toggle('low', left <= 15); $('#pb').style.width = ((90 - left) / 90 * 100) + '%';
    if (left <= 0) { clearInterval(TICK); toast('Time up'); submit(); }
  }, 1000);
  $('#sub').addEventListener('click', submit); $('#skip').addEventListener('click', function () { $('#ans').value = ''; submit(); });
}
function mockUr(q) {
  if (!ICP.match) return '';
  var m = ICP.match(q.t), b = m.filter(function (x) { return KB.topics.some(function (t) { return t.id === x.it.id; }); })[0], t = b && KB.topics.filter(function (x) { return x.id === b.it.id; })[0];
  return t && b.s >= 5 && t.ur ? urHtml(t.ur) + cvUrFor(t) : '';
}
function grade(q, ans) {
  var a = ans.toLowerCase(), words = a.split(/\s+/).filter(Boolean), n = words.length;
  var hit = q.kw.filter(function (k) { return a.indexOf(k) > -1; }), miss = q.kw.filter(function (k) { return a.indexOf(k) < 0; });
  var cov = q.kw.length ? hit.length / q.kw.length : 0;
  var lenScore = n < 15 ? n / 15 : n <= 160 ? 1 : Math.max(.6, 1 - (n - 160) / 300);
  var spec = Math.min(1, ((a.match(/\d+(\.\d+)?/g) || []).length + (a.match(/nfpa|iec|isa|sbc|saes|sat|saic|itp|ncr|megger|mohm|ohm|vdc|ma\b/g) || []).length) / 4);
  var struct = 0;
  if (q.star) { ['situation', 'task', 'action', 'result'].forEach(function (k) { if (a.indexOf(k) > -1) struct += .25; }); if (/\b(then|first|after|so that|because|resulted|as a result)\b/.test(a)) struct = Math.min(1, struct + .25); }
  else struct = /\b(first|then|next|finally|because|so that|therefore)\b/.test(a) ? 1 : .5;
  var s = n === 0 ? 0 : (cov * .5 + lenScore * .15 + spec * .15 + struct * .2) * 10;
  var tips = [];
  if (n === 0) tips.push('No answer given. Even a short structured answer scores far better than silence.');
  else {
    if (n < 25) tips.push('Too short. Aim for 40 to 120 words: lead with the answer, then 2 or 3 supporting points.');
    if (n > 170) tips.push('Too long. Trim to the headline plus the 3 best points. Recruiters stop listening after about 90 seconds.');
    if (miss.length) tips.push('Work in these key ideas: ' + miss.slice(0, 4).join(', ') + '.');
    if (spec < .5) tips.push('Add numbers, units or standards (for example 500 VDC, 1 MOhm, NFPA 72, SAIC) to sound field-proven.');
    if (q.star && struct < .75) tips.push('Use explicit STAR: Situation, Task, Action, Result. Finish with a measurable result.');
    if (!q.star && struct < 1) tips.push('Structure it: first, then, finally. A clear order shows organised thinking.');
    if (!/\b(i |my )/.test(a)) tips.push('Say what YOU did (I tested, I raised, I verified), not only what the team did.');
  }
  if (!tips.length) tips.push('Strong answer. Practise delivering it in under 90 seconds without notes.');
  return { s: Math.max(0, Math.min(10, s)), hit: hit, miss: miss, tips: tips, n: n };
}
function cls(s) { return s >= 7 ? 'good' : s >= 4 ? 'mid' : 'bad'; }
function submit() {
  clearInterval(TICK); if (Voice.on) Voice.stop();
  var q = M.qs[M.i], ans = ($('#ans') || { value: '' }).value.trim(), g = grade(q, ans);
  M.res.push({ q: q.t, ans: ans, g: g });
  $('#view').innerHTML = '<div class="card"><div class="row"><div class="score ' + cls(g.s) + '">' + g.s.toFixed(1) + '<span class="mut sub"> / 10</span></div><div class="grow mut">' + g.n + ' words</div></div>' +
    '<div>' + g.hit.map(function (k) { return '<span class="pill hit">✓ ' + esc(k) + '</span>'; }).join('') + g.miss.map(function (k) { return '<span class="pill miss">✗ ' + esc(k) + '</span>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="tag">Improvement tips</span><ul>' + g.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
    '<div class="card"><span class="tag">Model answer</span><p>' + esc(fill(q.model)) + '</p>' + mockUr(q) + '</div>' +
    '<div class="card hl"><span class="tag">Recruiter follow-up</span><p><b>' + esc(q.follow) + '</b></p></div>' +
    '<div class="row"><button class="btn grow" id="wk">⚑ Mark weak</button><button class="btn pri grow" id="nx">' + (M.i + 1 < M.qs.length ? 'Next question' : 'Finish') + '</button></div>';
  $('#wk').addEventListener('click', function () { var k = q.t; if (S.weak.indexOf(k) < 0) S.weak.push(k); save(); toast('Marked weak'); vib(); });
  $('#nx').addEventListener('click', function () { M.i++; if (M.i < M.qs.length) showQ(); else finish(); });
}
function finish() {
  var avg = M.res.reduce(function (a, r) { return a + r.g.s; }, 0) / M.res.length;
  S.scores.push({ role: M.role, avg: avg, at: Date.now(), detail: M.res.map(function (r) { return { q: r.q, s: +r.g.s.toFixed(1) }; }) }); save();
  var weakest = M.res.slice().sort(function (a, b) { return a.g.s - b.g.s; })[0];
  $('#view').innerHTML = '<div class="card hl center"><div class="mut">Overall · ' + esc(M.role) + '</div><div class="big ' + cls(avg) + '">' + avg.toFixed(1) + '</div><div class="mut">' + (avg >= 7 ? 'Interview ready. Keep sharpening.' : avg >= 4 ? 'Good base. Drill the weak points.' : 'Needs work. Study the Co-Pilot answers and retry.') + '</div></div>' +
    M.res.map(function (r, i) { return '<div class="card row"><div class="grow">' + (i + 1) + '. ' + esc(r.q) + '</div><b class="' + cls(r.g.s) + '">' + r.g.s.toFixed(1) + '</b></div>'; }).join('') +
    '<div class="card"><span class="tag">Weakest answer</span><p>' + esc(weakest.q) + '</p></div>' +
    '<div class="row"><button class="btn grow" id="again">Try again</button><button class="btn pri grow" id="home">Done</button></div>';
  $('#again').addEventListener('click', function () { startMock(M.role); }); $('#home').addEventListener('click', renderMockHome);
}

/* ---------- vault ---------- */
function renderVault() {
  $('#view').innerHTML = '<h2>Field Cheat-Sheet &amp; Formula Vault</h2><p class="mut">Works offline. Values are typical; the project spec always rules.</p>' +
    '<div class="card"><span class="tag">Quick calculators</span>' +
    '<div class="row"><input id="c1" type="text" inputmode="decimal" placeholder="mA reading (4-20)"><button class="btn sm" id="b1">% of range</button></div><div id="o1" class="mut"></div><hr>' +
    '<div class="row"><input id="c2" type="text" inputmode="decimal" placeholder="Length m"><input id="c3" type="text" inputmode="decimal" placeholder="mm2 (1.5)"><button class="btn sm" id="b2">Loop Ω</button></div><div id="o2" class="mut"></div></div>' +
    KB.vault.map(function (v) { return '<details class="card" id="' + v.id + '"><summary>' + esc(v.title) + '</summary>' + (KB.vaultUr && KB.vaultUr[v.id] ? urHtml(KB.vaultUr[v.id]) : '') + '<ul class="vl">' + v.body.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></details>'; }).join('');
  $('#b1').addEventListener('click', function () { var m = parseFloat($('#c1').value); $('#o1').textContent = isNaN(m) ? 'Enter mA' : ((m - 4) / 16 * 100).toFixed(1) + ' % of range' + (m < 3.6 || m > 21 ? ' · NE43 fault range' : ''); });
  $('#b2').addEventListener('click', function () { var L = parseFloat($('#c2').value), A = parseFloat($('#c3').value), R = { 1: 18.1, 1.5: 12.1, 2.5: 7.41, 4: 4.61 }[A]; $('#o2').textContent = isNaN(L) || !R ? 'Use 1, 1.5, 2.5 or 4 mm2' : (2 * L / 1000 * R).toFixed(2) + ' Ω loop (go + return) at 20 °C'; });
}

/* ---------- saved / data ---------- */
function renderSaved() {
  var sv = KB.topics.filter(function (t) { return S.saved.indexOf(t.id) > -1; }), wk = KB.topics.filter(function (t) { return S.weak.indexOf(t.id) > -1; });
  var extra = S.weak.filter(function (x) { return !KB.topics.some(function (t) { return t.id === x; }); });
  $('#view').innerHTML = '<h2>Saved &amp; Progress</h2>' +
    '<div class="card"><div class="row"><div class="grow"><b>' + S.scores.length + '</b> mock sessions<div class="mut">Best ' + (S.scores.length ? Math.max.apply(null, S.scores.map(function (s) { return s.avg; })).toFixed(1) : '-') + ' · Last ' + (S.scores.length ? S.scores[S.scores.length - 1].avg.toFixed(1) : '-') + '</div></div></div></div>' +
    '<div class="card"><span class="tag">Backup</span><div class="row wrap"><button class="btn sm pri" id="exp">⬇ Export JSON</button><label class="btn sm lbl" for="imp">⬆ Import JSON</label><input id="imp" type="file" accept="application/json,.json" hidden><button class="btn sm red" id="clr">Clear all</button></div></div>' +
    '<h3>⚑ Weak areas</h3>' + (wk.length || extra.length ? wk.map(function (t) { return topicCard(t, false); }).join('') + extra.map(function (e) { return '<div class="card">' + esc(e) + '</div>'; }).join('') : '<div class="empty">Mark weak topics in Co-Pilot or after a mock answer.</div>') +
    '<h3>★ Saved Q&amp;As</h3>' + (sv.length ? sv.map(function (t) { return topicCard(t, false); }).join('') : '<div class="empty">Nothing saved yet.</div>');
  $('#exp').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify({ app: 'interview-copilot-pro', v: 1, exportedAt: new Date().toISOString(), data: S }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'interview-copilot-backup-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); toast('Exported');
  });
  $('#imp').addEventListener('change', function (e) {
    var f = e.target.files[0]; if (!f) return; var fr = new FileReader();
    fr.onload = function () {
      try {
        var j = JSON.parse(fr.result), d = j.data || j;
        if (!d || typeof d !== 'object') throw 0;
        S = Object.assign({}, DEF, { lang: ['en', 'ur', 'both'].indexOf(d.lang) > -1 ? d.lang : S.lang, saved: Array.isArray(d.saved) ? d.saved.filter(function (x) { return typeof x === 'string'; }) : [], weak: Array.isArray(d.weak) ? d.weak.filter(function (x) { return typeof x === 'string'; }) : [], scores: Array.isArray(d.scores) ? d.scores.filter(function (x) { return x && typeof x.avg === 'number'; }) : [], cv: d.cv && typeof d.cv === 'object' ? d.cv : {}, owner: d.owner && Array.isArray(d.owner.vec) ? d.owner : null, live: d.live && typeof d.live === 'object' ? d.live : {}, sce: d.sce && typeof d.sce === 'object' ? d.sce : null, tools: d.tools && typeof d.tools === 'object' ? d.tools : {}, sysCustom: typeof d.sysCustom === 'string' ? d.sysCustom : '', seedv: 3 }); seedCV();
        save(); applyLang(); toast('Imported'); renderSaved();
      } catch (x) { toast('Invalid backup file'); }
    }; fr.readAsText(f);
  });
  $('#clr').addEventListener('click', function () { if (this.dataset.s) { S = Object.assign({}, DEF); save(); applyLang(); renderSaved(); toast('Cleared'); } else { this.dataset.s = 1; this.textContent = 'Tap again to confirm'; } });
}

/* ---------- tabs ---------- */
var tab = 'copilot';
function show(t) {
  tab = t; if (Voice.on) Voice.stop(); clearInterval(TICK);
  document.querySelectorAll('#tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === t); });
  ICP.leave.forEach(function (f) { try { f(t); } catch (e) { } });
  (ICP.tabs[t] || renderCopilot)();
  window.scrollTo(0, 0);
}
$('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { show(b.dataset.tab); vib(); } });
/* ---------- CV defense tab ---------- */
var CVF = [['ex1', 'Red Sea Steel: fire alarm pre-commissioning and C&E testing'], ['ex2', 'One real achievement or result (a defect caught, NCR closed, time saved)'], ['ex3', 'MOBCO / KAUST Hotel: cabling and coordination work you did'], ['ex5', 'MOBCO / KAUST Hotel: CCTV, access control, PoE, fire alarm interface work'], ['ex4', 'Red Sea Steel: WIR / MAR / MIR / NCR discipline'], ['gap', 'Honest reason for the 2013-2015 gap'], ['lic', 'Saudi driving licence: your exact status (valid Saudi licence / home-country licence only / none)'], ['mob', 'Relocation / mobility within KSA: your real position'], ['weak', 'Your real weakness and the fix you are making'], ['sal', 'Salary expectation wording: replace with your own number or range when you decide']];
function renderCV() {
  var items = KB.topics.filter(function (t) { return t.cat === 'CV'; }), P = KB.profile;
  $('#view').innerHTML = '<h2>My CV &amp; Experience Defense</h2>' +
    '<div class="card hl"><span class="tag">Profile (from your Q&amp;A sheet, 18 Dec)</span><ul class="plain"><li><b>' + esc(P.name) + '</b> · ' + esc(P.base) + ' · ' + esc(P.avail) + '</li>' + P.edu.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + P.jobs.map(function (x) { return '<li><b>' + esc(x) + '</b></li>'; }).join('') + '<li>' + esc(P.skills) + '</li><li>Languages: ' + esc(P.lang) + '</li></ul></div>' +
    '<div class="card warn"><b>Honesty rule:</b> answers below use only these facts plus the examples you type here. Set the tool chips and fill the fields with things that are really true. Never claim a title, task or certificate you do not have.</div>' +
    '<div class="card"><span class="tag">Tools &amp; brands: tap to set honestly</span><p class="mut small">~ = know from site/project scope (default) · ✓ = I personally used it hands-on · ✕ = not used (left out of answers).</p>' + KB.tools.map(function (g) { return '<div class="mut">' + esc(g.g) + '</div><div class="tchips">' + g.items.map(function (n) { var st = tState(n); return '<button class="chip t-' + st + '" data-tool="' + esc(n) + '">' + (st === 'used' ? '✓ ' : st === 'no' ? '✕ ' : '~ ') + esc(n) + '</button>'; }).join('') + '</div>'; }).join('') + '<label class="mut" for="sysc">Custom wording (optional, overrides the chips)</label><textarea class="short" id="sysc"></textarea><div class="mut small" id="syspv"></div></div>' +
    '<details class="card" open><summary>My real examples (stored only on this phone)</summary><p class="mut small">Tools and gap answers are pre-filled with industry-standard wording. Edit any brand or detail anytime so it matches what you personally used and did.</p>' + CVF.map(function (f) { return '<label class="mut" for="cv_' + f[0] + '">' + esc(f[1]) + '</label><textarea class="short" id="cv_' + f[0] + '" data-cv="' + f[0] + '">' + esc((S.cv && S.cv[f[0]]) || '') + '</textarea>'; }).join('') + '<div class="card"><span class="tag">SCE card (Saudi Council of Engineers)</span><label class="mut" for="sce_st">Status</label><select id="sce_st"><option value="pending">Pending / verification in progress</option><option value="active">Active</option></select><div class="row"><input id="sce_no" type="text" placeholder="Membership number (when active)" autocomplete="off"><input id="sce_ex" type="text" placeholder="Expiry (optional)" autocomplete="off"></div><label class="mut" for="sce_cu">Custom wording (optional, overrides the above)</label><textarea class="short" id="sce_cu"></textarea><div class="mut small" id="sce_pv"></div></div>' + '<button class="btn pri w100" id="cvsave">Save examples</button></details>' +
    '<h3>Defense answers</h3><div id="cvlist">' + items.map(function (t) { return topicCard(t, false); }).join('') + '</div>';
  $('#sysc').value = S.sysCustom || ''; $('#syspv').textContent = 'Answer: ' + sysText();
  $('#sysc').addEventListener('input', function () { S.sysCustom = $('#sysc').value; $('#syspv').textContent = 'Answer: ' + sysText(); });
  document.querySelectorAll('[data-tool]').forEach(function (b) { b.addEventListener('click', function () { var n = b.dataset.tool, nx = { fam: 'used', used: 'no', no: 'fam' }[tState(n)]; S.tools = S.tools || {}; S.tools[n] = nx; save(); b.className = 'chip t-' + nx; b.textContent = (nx === 'used' ? '✓ ' : nx === 'no' ? '✕ ' : '~ ') + n; $('#syspv').textContent = 'Answer: ' + sysText(); vib(); }); });
  var sc = S.sce || {}; $('#sce_st').value = sc.status || 'pending'; $('#sce_no').value = sc.no || ''; $('#sce_ex').value = sc.exp || ''; $('#sce_cu').value = sc.custom || '';
  function sceRead() { S.sce = { status: $('#sce_st').value, no: $('#sce_no').value.trim(), exp: $('#sce_ex').value.trim(), custom: $('#sce_cu').value }; $('#sce_pv').textContent = 'Answer: ' + sceText(); }
  ['sce_st', 'sce_no', 'sce_ex', 'sce_cu'].forEach(function (id) { $('#' + id).addEventListener('input', sceRead); }); sceRead();
  $('#cvsave').addEventListener('click', function () { document.querySelectorAll('[data-cv]').forEach(function (e) { S.cv[e.dataset.cv] = e.value; }); sceRead(); S.sysCustom = $('#sysc').value; save(); toast('Saved'); vib(); renderCV(); });
}

var ICP = window.ICP = { gx: gx, glReset: glReset, glLabel: glLabel, sayHtml: sayHtml, S: function () { return S; }, setS: function (v) { S = v; }, save: save, esc: esc, fill: fill, toast: toast, vib: vib, KB: KB, show: function (t) { show(t); }, $: $, leave: [], tabs: { copilot: renderCopilot, mock: renderMockHome, vault: renderVault, cv: renderCV, saved: renderSaved }, topicCard: topicCard, urHtml: urHtml, cvUrFor: cvUrFor, score: score };
ICP.TABNAMES = ['live', 'copilot', 'mock', 'vault', 'cv', 'saved'];
window.addEventListener('load', function () {
  seedCV(); applyLang(); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { });
  var q = new URLSearchParams(location.search), p = q.get('tab');
  ICP.ready = q.get('ready') === '1';
  show(ICP.TABNAMES.indexOf(p) > -1 ? p : (ICP.tabs.live ? 'live' : 'copilot'));
});

/* ---------- PWA ---------- */
if ('serviceWorker' in navigator) window.addEventListener('load', function () {
  var had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(function (r) { r.update().catch(function () { }); }).catch(function () { });
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!had) { had = true; return; }
    if (ICP.busy && ICP.busy()) { toast('Update ready. It installs after this call.'); ICP.pendingReload = true; return; }
    location.reload();
  });
});
})();
