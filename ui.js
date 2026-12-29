/* طبقة الواجهة: تعرض قوالب التصميم المعتمد كما هي (design/m1-m3) ببيانات التطبيق الحقيقية.
   لا أنماط هنا: كل الأنماط داخل القوالب نفسها. */
(function () {
'use strict';
var T = { ok: ['#DFF1E7', '#14563A'], warn: ['#FFF1D6', '#6B3F00'], bad: ['#FDE7E4', '#8E1B10'], info: ['#E6EBFA', '#243C8F'], mute: ['#ECEEEA', '#46504B'], ext: ['#EBD9C6', '#5C3210'] };
var SOL = { ok: '#14563A', bad: '#B3261E', warn: '#8A5A00', info: '#243C8F', ext: '#6E3A12' };
/* هوية نوع الطبخ: طبخ (أخضر) وطبخ خارجي (بني) في كل مبدّل نوع، يُمرَّر `kind` إلى X (المالك 2026-11-21) */
var KIND_ID = { 'private': { bg: '#DCEFE3', fg: '#14563A', ln: '#14563A' }, external: { bg: '#EBD9C6', fg: '#5C3210', ln: '#6E3A12' } }; /* لون الزر الأساسي/المحدّد حسب وظيفته: أخضر الهوية افتراضيًا، أحمر للصرف، إلخ */
var noop = function () {};

/* ---- عنصر عام وكتلة (نفس مفاتيح التصميم) ---- */
/* كل بند «ن · ن» بلوك واحد لا ينكسر بين سطرين: يلتف عند الفاصل فقط والفاصل يبدأ السطر التالي لا يُعلَّق آخر السطر (المالك 2026-12-29: «7 إلى 8 كجم» نزل نصفها لسطر جديد)؛ البند الأطول من سطر يُترك يلتف */
function ubk(s) { if (!s) return ''; return String(s).split(' · ').map(function (g) { return g.length <= 30 ? g.replace(/ /g, '\u00A0') : g; }).join(' ·\u00A0'); }
function X(o) {
  var chevIc = 'i-chevL'; /* سهم الصف يدلّ على فعله: ‹ للانتقال، ⌄ للتوسيع، ⌃ للطيّ (المالك 2026-11-23) */
  if (o.more && (o.icon === 'i-chevD' || o.icon === 'i-minus')) { chevIc = o.icon === 'i-minus' ? 'i-chevU' : 'i-chevD'; o = Object.assign({}, o, { chev: true }); }
  if (o.more) { o = Object.assign({}, o, { mini: true, icon: '', rbg: o.rbg || '#F3F7F4' }); } /* صف «تكملة» (عرض N أخرى، كل الوصفات، طيّ): لا يُشبه صف بيانات: بلا مربع أيقونة، خلفية خفيفة، نص أخضر أخف وأصغر (المالك 2026-11-18) */
  if (o.kid && !o.mini) { o = Object.assign({}, o, { mini: true }); } /* ابن في بطاقة أب: أخف من صف الأب (قاعدة الوزن التصميمي) */
  var tg = T[o.tagTone] || T.mute, ic = T[o.icTone] || T.mute, tn = T[o.tone], on = !!o.on;
  return {
    isMoreRow: !!o.more,
    title: o.title || '', sub: ubk(o.sub), hasNp: !!o.np, npTxt: o.np || '', hasSub: !!(o.sub || o.subPre), subPre: o.subPre || '', hasSubPre: !!o.subPre, subPreFg: o.subPreFg || '#5B6660', subSep: o.subPre && o.sub ? ' · ' : '', subFine: o.subFine || '', hasSubFine: !!o.subFine,
    tag: o.tag || '', hasTag: !!o.tag, tagBg: tg[0], tagFg: tg[1],
    end: o.end || '', endSub: o.endSub || '', endSub2: o.endSub2 || '', hasEnd: !!(o.end || o.endSub), hasEndSub: !!o.endSub, hasEndSub2: !!o.endSub2, endCap: o.endCap || '', hasEndCap: !!o.endCap, end2: o.end2 || '', end2Sub: o.end2Sub || '', hasEnd2Sub: !!o.end2Sub, end2Cap: o.end2Cap || '', hasEnd2: !!o.end2, end2Fg: o.hdr ? '#14563A' : o.emph && o.emph !== 'end2' ? '#8A948E' : o.end2Tone === 'bad' ? '#B3261E' : '#1B2421', minH: o.more ? '46px' : o.one ? '50px' : o.hdr || o.mini || o.ent || o.tight ? '0' : '58px', pad: o.one ? '8px 14px' : o.hdr ? '7px 14px' : o.ent ? (o.entLast ? '3px 14px 12px' : '3px 14px') : o.tight ? '12px 14px 3px' : o.mini ? '6px 14px' : '10px 14px', mt: o.ent ? '-1px' : '0', tAl: o.ent ? 'left' : 'right', tFg: o.sect ? '#14563A' : o.more ? '#14563A' : o.hdr ? '#14563A' : o.total ? '#14563A' : o.subt ? '#5A4A1E' : o.ent ? '#5B6660' : '#1B2421', tFs: o.hdr ? '12px' : o.par ? '16px' : o.ent ? '13px' : o.mini ? '13.5px' : '15px', tFw: o.sect ? 700 : o.hdr ? 600 : o.par ? 600 : o.total ? 700 : o.subt ? 600 : o.ent ? 400 : o.mini ? 400 : 500, sFs: o.mini ? '11.5px' : '12.5px', eFs: o.hdr ? '12px' : o.mini ? '13.5px' : '15px', eFw: o.hdr ? 600 : o.mini ? 400 : 500, eW: o.colw ? o.colw + 'px' : 'auto', eW2: o.colw ? (o.colw + 13) + 'px' : 'auto', chevOp: o.hdr ? 0 : 1, subFs: o.endEq ? '15px' : '12px', subFg: o.endEq ? (o.endTone ? T[o.endTone][1] : '#1B2421') : '#5B6660', subFw: o.endEq ? 500 : 400,
    hasCells: !!(o.cells && o.cells.length), cells: (o.cells || []).map(function (c) { return { t: c.t, fg: o.hdr ? '#14563A' : c.tone ? T[c.tone][1] : (c.t === '—' ? '#B5BDB8' : '#1B2421'), fw: o.hdr ? 600 : c.b ? 600 : 400 }; }), cellFs: o.hdr ? '11.5px' : '13px', cellW: (o.cellw || 46) + "px",
    hasCols: !!o.c1, c0: o.c0 || '', c1: o.c1 || '', c1s: o.c1s || '', c2: o.c2 || '', c2s: o.c2s || '', c2Fg: o.c2Tone ? T[o.c2Tone][1] : '#1B2421',
    endFg: o.hdr ? '#14563A' : o.emph && o.emph !== 'end' ? '#8A948E' : o.endTone ? T[o.endTone][1] : '#1B2421', eFw1: o.hdr ? 600 : o.emph ? (o.emph === 'end' ? 600 : 400) : o.mini ? 400 : 500, eFw2: o.hdr ? 600 : o.emph ? (o.emph === 'end2' ? 600 : 400) : o.mini ? 400 : 500,
    icon: o.icon || 'i-dot', hasIcon: !!o.icon, icBg: ic[0], icFg: ic[1],
    chev: !!o.chev, chevIc: chevIc, hasGo: !!o.go && !o.nochev, cur: o.go ? 'pointer' : 'default', go: o.go || noop, lp: o.lp ? function (e) { if (e && e.preventDefault) e.preventDefault(); o.lp(); } : noop, isBtn: !o.step, isStep: !!o.step, ph: !!o.ph,
    minus: o.minus || noop, plus: o.plus || noop, edit: o.edit || noop, val: o.val == null ? '' : String(o.val), unit: o.unit || '',
    sub2: ubk(o.sub2), hasSub2: !!o.sub2, memo: o.memo || '', hasMemo: !!o.memo, memoFs: o.fine ? '10.5px' : '12.5px', memoFg: o.fine ? '#A3ACA6' : '#8A948E', memoMt: o.fine ? '0' : '1px', memoLh: o.fine ? '1.25' : '1.35', memoWs: o.fine ? 'white-space:nowrap' : '', badge: o.badge || '', hasBadge: !!o.badge, warn: o.warn || '', hasWarn: !!o.warn, hasHintGo: !!o.hintGo, hintTxt: o.hintTxt || '', hintGo: o.hintGo || noop, padL: o.call || o.msg ? '104px' : '14px', hasCall: !!o.call, callGo: o.call ? function (e) { if (e && e.stopPropagation) e.stopPropagation(); o.call(); } : noop, hasMsg: !!o.msg, msgGo: o.msg ? function (e) { if (e && e.stopPropagation) e.stopPropagation(); o.msg(); } : noop, hasUndo: !!o.undo, undoGo: o.undo ? function (e) { if (e && e.stopPropagation) e.stopPropagation(); o.undo(); } : noop, opc: o.dim ? '.5' : '1', hasX: !!o.x, xGo: o.x ? function (e) { if (e && e.stopPropagation) e.stopPropagation(); o.x(); } : noop,
    toneSet: !!o.tone, abg: on ? (SOL[o.selTone] || SOL.ok) : (tn ? tn[0] : '#E9ECE7'), afg: on ? '#FFFFFF' : (tn ? tn[1] : '#1B2421'),
    rbg: o.sect ? '#DCEBE1' : o.hdr ? '#EAF1EC' : o.total ? '#D5E8DC' : o.subt ? '#F6EFDD' : o.hub ? '#EEF5F0' : o.rbg || (o.sel ? '#EAF5EE' : '#FFFFFF'), rbt: o.sect ? '5px solid #14563A' : o.total ? '2px solid #14563A' : o.subt ? '1px solid #E2D6B4' : '0 solid transparent', sel: !!o.sel,
    label: o.label || '', value: o.value == null ? '' : String(o.value), value2: o.value2 == null ? '' : String(o.value2), hasV2: o.value2 != null && o.value2 !== '',
    on: on, count: o.count == null ? '' : String(o.count), hasCount: o.count != null && o.count !== 0,
    segBg: on ? (KIND_ID[o.kind] ? KIND_ID[o.kind].bg : UI.hue.bg) : 'transparent', segFg: on ? (KIND_ID[o.kind] ? KIND_ID[o.kind].fg : UI.hue.fg) : '#46504B', segSh: on ? (KIND_ID[o.kind] ? '0 1px 3px rgba(0,0,0,.14), inset 0 -3px 0 ' + KIND_ID[o.kind].ln : '0 1px 3px rgba(0,0,0,.14), inset 0 -3px 0 ' + UI.hue.ln) : 'none',
    bg: o.addBtn ? '#E3F3EA' : on ? (SOL[o.selTone] || SOL.ok) : (tn ? tn[0] : '#FFFFFF'), fg: o.addBtn ? '#14563A' : on ? '#FFFFFF' : (tn ? tn[1] : '#1B2421'),
    bd: o.addBtn ? '#E3F3EA' : on ? (SOL[o.selTone] || SOL.ok) : (tn ? tn[1] : 'rgba(27,36,33,.22)')
  };
}
/* قاعدة عامة لكل قائمة صفوف في التطبيق: لا تُعرض أكثر من ROW_CAP صفًا؛ الباقي خلف «عرض N أخرى». تُطبَّق هنا مرة واحدة فتشمل كل الشاشات الحالية والقادمة. الاستثناء الصريح: all:true. */
var ROW_CAP = 5, rowsOpen = {};
function capRows(o) {
  var it = o.items || [];
  if (o.all || it.length <= ROW_CAP + 1 || it.some(function (x) { return x && x.isMoreRow; })) return o; /* قائمة لها صف «عرض N أخرى» خاص بها (ترقيم): لا يُكدَّس عليها اختصار ثانٍ فيضمّها كلما تغيّر طولها (المالك 2026-11-19) */
  var k = (o.title || '') + '|' + it.length, open = !!rowsOpen[k], n = it.length - ROW_CAP, c = Object.assign({}, o);
  c.items = (open ? it : it.slice(0, ROW_CAP)).concat([X({ more: true, icon: open ? 'i-minus' : 'i-chevD', icTone: 'mute', title: open ? 'طيّ القائمة' : 'عرض ' + n + ' أخرى', go: function () { rowsOpen[k] = !open; UI.render(); } })]);
  return c;
}
/* لون الإجراء بمعناه (الإضافة والدفع والاستلام أخضر، الرسائل والتحويل والتقارير أزرق، الصرف والخصم كهرماني، المخالفة أحمر، غير ذلك رمادي): كل إجراء في `acts` يأخذ لونًا من أيقونته ما لم يحدّد `tone` بنفسه، فلا بلاطة رمادية بلا هوية في أي شاشة */
var ACT_TONE = { 'i-plus': 'ok', 'i-userPlus': 'ok', 'i-check': 'ok', 'i-wallet': 'ok', 'i-truck': 'ok', 'i-send': 'info', 'i-chat': 'info', 'i-doc': 'info', 'i-ledger': 'info', 'i-minus': 'warn', 'i-box': 'warn', 'i-alert': 'bad' };
function B(t, o) {
  o = o || {};
  if (t === 'acts') o = Object.assign({}, o, { items: (o.items || []).map(function (it) { var tn0 = it.toneSet || it.on ? null : T[ACT_TONE[it.icon]]; return tn0 ? Object.assign({}, it, { abg: tn0[0], afg: tn0[1] }) : it; }) });
  if (t === 'rows') o = capRows(o);
  var tn = T[o.tone] || T.info, pick = t === 'pick', unfilled = o.filled === false;
  /* خيارات الصفحة (فترات التقرير...) أكثر من 4 = قائمة منسدلة بسطر واحد لا شبكة تأخذ مساحة (المالك 2026-11-28) */
  var chipDD = t === 'chips' && (o.items || []).length > 4, ddKey = chipDD ? o.items.map(function (c) { return c.label; }).join('|') : '';
  if (chipDD) o = Object.assign({}, o, { items: o.items.map(function (c) { return Object.assign({}, c, { dbg: c.on ? '#EAF3EE' : '#fff', dfg: c.on ? '#14563A' : '#1B2421', dfw: c.on ? '500' : '400', pick: function () { ddOpenKey = ''; c.go(); } }); }) });
  return {
    isKpi: t === 'kpi', isSeg: t === 'seg', isChips: t === 'chips' && !chipDD, isChipsDD: t === 'chips' && chipDD, ddOpen: chipDD && ddOpenKey === ddKey, ddLabel: chipDD ? ((o.items || []).filter(function (c) { return c.on; })[0] || { label: 'اختر…' }).label : '', ddToggle: function () { ddOpenKey = ddOpenKey === ddKey ? '' : ddKey; render(); }, isRows: t === 'rows', isGrid: t === 'grid', isNote: t === 'note',
    isPaper: t === 'paper', pap: o.pap || { org: '', title: '', date: '', sub: '', lead: '', hasLead: false, hasTiles: false, tiles: [], secs: [], notes: [], foot: '' },
    isMonth: t === 'month', isWeek: t === 'week', wk: o.wk || { title: '', prev: noop, next: noop, days: [], rows: [], legend: [] }, mon: o.mon || { title: '', prev: noop, next: noop, head: [], cells: [] },
    isBig: t === 'big', isBtns: t === 'btns', isActs: t === 'acts' && (o.items || []).length !== 1, isAct1: t === 'acts' && (o.items || []).length === 1, isPre: t === 'pre', isPick: pick, isStepper: t === 'stepper', isInput: t === 'input',
    items: t === 'acts' ? actSpans(o.items || []) : (o.items || []),
    hasSort: !!o.sort, sortLabel: o.sort ? o.sort.label : '', sortRot: o.sort && o.sort.asc ? 'rotate(180deg)' : 'none', sortGo: o.sort ? o.sort.go : noop,
    hasHeadBtn: !!o.headBtn, headLabel: o.headBtn ? o.headBtn.label : '', headGo: o.headBtn ? o.headBtn.go : noop,
    agt: (function () { var n = (o.items || []).length; return n === 6 ? 'repeat(3,1fr)' : n >= 7 ? 'repeat(4,1fr)' : 'repeat(auto-fit,minmax(58px,1fr))'; })(), ccols: chipCols((o.items || []).map(function (c) { return c.label; })),
    title: o.title || '', hasTitle: !!o.title, actLabel: o.act || '', hasAct: !!o.act, actGo: o.actGo || noop,
    emptyText: o.empty || '', hasEmpty: !!o.empty && !(o.items && o.items.length),
    text: o.text || '', label: o.label || '', value: o.value == null ? '' : String(o.value), value2: o.value2 == null ? '' : String(o.value2), hasV2: o.value2 != null && o.value2 !== '', hasSide: !!o.side, sideLabel: o.side ? o.side.label : '', sideValue: o.side ? o.side.value : '', sideGo: o.side ? o.side.go : function () {},
    bg: tn[0], fg: pick ? (unfilled ? '#5B6660' : '#1B2421') : tn[1], icon: o.icon || 'i-alert',
    go: o.go || noop, minus: o.minus || noop, plus: o.plus || noop, edit: o.edit || noop, onInput: o.onInput || noop, ph: o.ph || '', mode: o.mode || 'text',
    bd: unfilled ? 'rgba(27,36,33,.35)' : 'rgba(27,36,33,.12)'
  };
}

/* ---- محرك القوالب (sc-if / sc-for / {{مسار}}) ---- */
var tplRoot = null, handlers = [];
function parseTpl() {
  if (tplRoot) return;
  var t = document.createElement('template'); t.innerHTML = window.UI_TPL; tplRoot = t.content;
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function escA(s) { return esc(s).replace(/"/g, '&quot;'); }
function look(scope, path) {
  var p = path.trim().split('.'), v = scope;
  for (var i = 0; i < p.length; i++) { if (v == null) return undefined; v = v[p[i]]; }
  return v;
}
function interp(str, scope) {
  return str.replace(/\{\{([^}]+)\}\}/g, function (_, e) { var v = look(scope, e); return v == null ? '' : String(v); });
}
var VOID = { input: 1, br: 1, hr: 1, img: 1 };
function walk(node, scope) {
  var out = '', c;
  if (node.nodeType === 3) return esc(interp(node.nodeValue, scope));
  if (node.nodeType !== 1) return '';
  var tag = node.localName;
  if (tag === 'sc-if') {
    var m = /^\{\{([^}]+)\}\}$/.exec(node.getAttribute('value') || ''), v = m ? look(scope, m[1]) : false;
    if (v) for (c = node.firstChild; c; c = c.nextSibling) out += walk(c, scope);
    return out;
  }
  if (tag === 'sc-for') {
    var lm = /^\{\{([^}]+)\}\}$/.exec(node.getAttribute('list') || ''), list = lm ? look(scope, lm[1]) : [], as = node.getAttribute('as');
    (list || []).forEach(function (it) {
      var s2 = Object.create(scope); s2[as] = it;
      for (c = node.firstChild; c; c = c.nextSibling) out += walk(c, s2);
    });
    return out;
  }
  var attrs = '';
  for (var i = 0; i < node.attributes.length; i++) {
    var a = node.attributes[i], n = a.name, val = a.value;
    if (n.indexOf('hint-placeholder') === 0) continue;
    if (n === 'oncontextmenu') { /* ضغطة مطوّلة: تُربط فقط للصفوف التي لها إجراءات */
      var mc = /^\{\{([^}]+)\}\}$/.exec(val), fc = mc ? look(scope, mc[1]) : null;
      if (typeof fc === 'function' && fc !== noop) { handlers.push(fc); attrs += ' data-hc="' + (handlers.length - 1) + '"'; }
      continue;
    }
    if (n === 'onkeydown' || n === 'onmousedown') {
      var mk = /^\{\{([^}]+)\}\}$/.exec(val), fk = mk ? look(scope, mk[1]) : null;
      if (typeof fk === 'function' && fk !== noop) { handlers.push(fk); attrs += ' data-' + (n === 'onkeydown' ? 'hk' : 'hm') + '="' + (handlers.length - 1) + '"'; }
      continue;
    }
    if (n === 'onclick' || n === 'oninput') {
      var mm = /^\{\{([^}]+)\}\}$/.exec(val), fn = mm ? look(scope, mm[1]) : null;
      if (typeof fn === 'function') { handlers.push(fn); attrs += ' data-' + (n === 'onclick' ? 'h' : 'hi') + '="' + (handlers.length - 1) + '"'; }
      continue;
    }
    attrs += ' ' + n + '="' + escA(interp(val, scope)) + '"';
  }
  if (VOID[tag]) return '<' + tag + attrs + '>';
  for (c = node.firstChild; c; c = c.nextSibling) out += walk(c, scope);
  return '<' + tag + attrs + '>' + out + '</' + tag + '>';
}

/* ---- العرض مع حفظ التركيز والتمرير ---- */
var ddOpenKey = '', subAnim = -1, restoring = false, root = null, getProps = null, lastPK = null, lastSK = null, typing = false, typTimer = 0, calcKey = null;
/* تحديث الشاشة في مكانها أثناء الكتابة: نُبقي عناصر الصفحة الحية (فلا يضيع التركيز ولا تنقطع كتابة لوحة المفاتيح) ونُحدّث الفروق فقط */
function morphKids(a, b) {
  var ac = a.childNodes, bc = b.childNodes, i;
  for (i = 0; i < bc.length; i++) {
    var x = ac[i], y = bc[i];
    if (!x) { a.appendChild(y.cloneNode(true)); continue; }
    if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y.cloneNode(true), x); continue; }
    if (x.nodeType === 3) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
    if (x.nodeType !== 1) continue;
    var j, at;
    for (j = 0; j < y.attributes.length; j++) { at = y.attributes[j]; if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); }
    for (j = x.attributes.length - 1; j >= 0; j--) { at = x.attributes[j]; if (!y.hasAttribute(at.name)) x.removeAttribute(at.name); }
    if (x.tagName === 'INPUT' || x.tagName === 'TEXTAREA') { if (x !== document.activeElement && x.value !== y.value) x.value = y.value; if (x.type === 'checkbox' || x.type === 'radio') x.checked = y.checked; continue; }
    morphKids(x, y);
  }
  while (ac.length > bc.length) a.removeChild(a.lastChild);
}
var lastIx = null;
/* انتقال: تبويب رئيسي جديد يدخل من جهة اتجاه التنقل (RTL: التالي من اليسار) مع أيقونة الرأس؛ تبويب فرعي يبدّل المحتوى تحته بتلاشٍ وانزلاق خفيف */
function uiAnim(pkChanged, tdir) {
  var sc = root.querySelector('[style*="overflow-y:auto"]'); if (!sc) { subAnim = -1; return; }
  var run = function (el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(function () { el.classList.remove(cls); }, 400); }; /* بالأصناف لا بـstyle فلا يُعاد تسلسل سمة style التي تعتمد عليها محدّدات التمرير */
  if (pkChanged) { run(sc, tdir < 0 ? 'kenR' : 'kenL'); var hi = root.querySelector('[data-hero]'); if (hi) run(hi, 'kpopc'); }
  else if (subAnim >= 0) { for (var i = subAnim + 1; i < sc.children.length; i++) run(sc.children[i], 'ksubc'); }
  subAnim = -1;
}
/* القائمة المنسدلة تُقاس بعد كل رسم: تنزل إن اتسع الأسفل داخل المنطقة المرئية (لا تُقصّ بالشريط السفلي ولا بحافة الشاشة) وإلا تنقلب للأعلى، وارتفاعها يُقصّ على المتاح (المالك 2026-11-28: «ما يفتح ومش معمول حساب اللمس») */
/* بلاطات الإجراءات: الصف الأخير الناقص لا يترك فراغًا؛ آخر بلاطة تمتد لتملأه (7 بأربعة أعمدة: الأخيرة بعرض اثنتين) (المالك 2026-11-28) */
function actSpans(items) { var n = items.length, c = n === 6 ? 3 : n >= 7 ? 4 : 0, r = c ? n % c : 0; return items.map(function (it, i) { return i === n - 1 && r ? Object.assign({}, it, { gsp: 'span ' + (c - r + 1) }) : (it.gsp ? it : Object.assign({}, it, { gsp: 'auto' })); }); }
/* أعمدة الخيارات (رقائق) في كل التطبيق: شبكة بأعمدة متساوية لا رقائق متفاوتة العرض تلتف بلا نظام (المالك 2026-11-28: «تصميمها في كل الصفحات زي الزفت»): حتى 5 قصيرة في صف واحد، 4 فأقل في صف، 6 ثلاثة أعمدة، وأكثر أربعة */
function chipCols(labels, minw) { var n = labels.length, mx = labels.reduce(function (m, l) { return Math.max(m, String(l).length); }, 0), c = n <= 4 ? Math.max(n, 1) : n === 5 && mx <= 6 ? 5 : n <= 6 ? 3 : 4; return 'repeat(' + c + ',minmax(' + (minw || 0) + 'px,1fr))'; }
function ddFit(re) {
  var l = root.querySelector('[data-ddl]'); if (!l) return;
  if (!re) { requestAnimationFrame(function () { ddFit(true); }); setTimeout(function () { ddFit(true); }, 380); } /* بعد رسم الإطار: التمرير والتخطيط يستقران فتُعاد القياسات */
  var sc = l.closest('[style*="overflow-y:auto"]'), btn = l.parentNode.firstElementChild; if (!sc || !btn) return;
  /* القائمة عائمة فوق كل شيء (fixed) لا داخل حاوية التمرير: لا يقصّها الشريط السفلي ولا يضيّقها ما فوق الزر؛ تنزل إن اتسعت كلها وإلا تأخذ الجهة الأرحب بارتفاع حتى 8 صفوف وعرض يتسع للنافذة (المالك 2026-11-30: «ضيق، غير مريح»: ظهر منها صفّان ونصف) */
  var br = btn.getBoundingClientRect(), H = window.innerHeight, W = window.innerWidth, want = Math.min(l.scrollHeight, 8 * 44 + 2);
  /* لا تغطي القائمة حقلها: إن ضاق الأسفل مُرّر النافذة لترفع الحقل ثم تنزل القائمة تحته (المالك 2026-12-23: القائمة تخفي عنوان الحقل وقيمته) */
  var bl0 = H - br.bottom - 14, nd = Math.min(want - bl0, sc.scrollHeight - sc.clientHeight - sc.scrollTop, br.top - sc.getBoundingClientRect().top - 8);
  if (bl0 < want && nd > 0) { sc.scrollTo({ top: sc.scrollTop + nd, behavior: 'instant' }); br = btn.getBoundingClientRect(); }
  var fx = true;
  if (fx) {
    var below = H - br.bottom - 14, above = br.top - 14, dn = below >= want || below >= above, room = dn ? below : above, mh = Math.max(132, Math.min(want, room));
    var wd = Math.min(Math.max(br.width, 240), W - 32), lf = br.left + wd <= W - 16 ? Math.max(16, br.left) : Math.max(16, br.right - wd), rt = W - lf - wd;
    l.style.position = 'fixed'; l.style.minWidth = '0'; l.style.maxWidth = 'none'; l.style.width = wd + 'px'; l.style.insetInlineEnd = 'auto'; l.style.right = rt + 'px'; l.style.left = 'auto';
    l.style.maxHeight = mh + 'px'; l.style.zIndex = '60';
    if (dn) { l.style.top = (br.bottom + 4) + 'px'; l.style.bottom = 'auto'; } else { l.style.bottom = (H - br.top + 4) + 'px'; l.style.top = 'auto'; }
    /* إن كان فوقها أب بتحويل (حركة النافذة) انزاحت: نقيس ونرجع للحساب الداخلي */
    var lr0 = l.getBoundingClientRect(); if (Math.abs(lr0.left - lf) > 3 || (dn && Math.abs(lr0.top - (br.bottom + 4)) > 3)) fx = false;
  }
  if (!fx) {
    l.style.position = 'absolute'; l.style.width = ''; l.style.right = ''; l.style.left = ''; l.style.zIndex = '41'; l.style.insetInlineEnd = '0'; l.style.minWidth = '100%'; l.style.maxWidth = 'calc(100vw - 32px)';
    var sr = sc.getBoundingClientRect(), top = Math.max(sr.top, 0) + 6, bot = Math.min(sr.bottom, H) - 6;
    l.style.top = 'calc(100% + 4px)'; l.style.bottom = ''; l.style.maxHeight = '236px';
    var h = Math.min(l.scrollHeight, 236), bl = bot - br.bottom - 4, ab = br.top - top - 4;
    if (bl >= h || bl >= ab) l.style.maxHeight = Math.max(120, Math.min(236, bl)) + 'px';
    else { l.style.top = 'auto'; l.style.bottom = 'calc(100% + 4px)'; l.style.maxHeight = Math.max(120, Math.min(236, ab)) + 'px'; }
  }
  var on = l.querySelector('button[style*="#EAF3EE"]'); if (on) { var ot = on.offsetTop; if (ot + on.offsetHeight > l.clientHeight) l.scrollTop = ot - 4; }
}
function fitAll() { [].forEach.call(root.querySelectorAll('textarea.gr'), function (t) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }); }
function render(mode) {
  if (!root) return;
  if (typing) return; /* أثناء الكتابة لا نعيد رسم الشاشة مع كل حرف (يُبطئ الكتابة ويُفلت الأحرف): تُرسم بعد توقف قصير */
  parseTpl(); handlers = [];
  var props = getProps(), ae = document.activeElement, keep = ae && ae.getAttribute && ae.getAttribute('data-hi'), pos = null;
  if (keep != null) { try { pos = [ae.selectionStart, ae.selectionEnd]; if (pos[0] === ae.value.length && pos[1] === pos[0]) pos = 'end'; } catch (e) {} }
  var scr = [].map.call(root.querySelectorAll('[style*="overflow-y:auto"]'), function (e) { return e.scrollTop; });
  /* تمرير الصفحة يُصفَّر عند تغيّر الصفحة، وتمرير النافذة عند تغيّر النافذة */
  var pk = props.pageKey, sk = props.shKey;
  if (pk !== lastPK) { scr[0] = 0; } if (sk !== lastSK) { for (var si = 1; si < scr.length; si++) scr[si] = 0; if (props.shOn === false) scr.length = Math.min(scr.length, 1); }
  var pkChanged = pk !== lastPK && lastPK !== null, tdir = props.tabIx != null && lastIx != null ? (props.tabIx > lastIx ? 1 : -1) : 0; lastPK = pk; lastSK = sk; lastIx = props.tabIx;
  var out = '';
  for (var c = tplRoot.firstChild; c; c = c.nextSibling) out += walk(c, props);
  if (mode === 'morph' && root.firstChild) { var tmp = document.createElement('div'); tmp.innerHTML = out; morphKids(root, tmp); } else root.innerHTML = out;
  [].forEach.call(root.querySelectorAll('[style*="overflow-y:auto"]'), function (e, i) { if (scr[i] != null) e.scrollTop = scr[i]; });
  fitAll(); ddFit();
  if (mode !== 'morph' || subAnim >= 0) uiAnim(pkChanged, tdir);
  if (UI.wkDir) { var wk = root.querySelector('[data-wkswipe]'), wc = wk && wk.children[1], wd = UI.wkDir; UI.wkDir = 0; if (wc) { var wcl = wd > 0 ? 'kwkR' : 'kwkL'; wc.classList.remove('kwkR', 'kwkL'); void wc.offsetWidth; wc.classList.add(wcl); setTimeout(function () { wc.classList.remove(wcl); }, 200); } }
  if (calcKey != null) { var ce = root.querySelector('[data-hi="' + calcKey + '"]'); if (ce && ce.closest('.ff')) ce.closest('.ff').classList.add('co'); else calcKey = null; }
  if (keep != null) { var el = root.querySelector('[data-hi="' + keep + '"]'); if (el) { restoring = true; el.focus(); restoring = false; try { if (pos === 'end') el.setSelectionRange(el.value.length, el.value.length); else if (pos) el.setSelectionRange(pos[0], pos[1]); } catch (e) {} } }
}
/* كل معالج نقر/إدخال داخل غلاف آمن: الخطأ يُسجَّل ويُعرض بدل أن يضيع بصمت */
function guard(f, a) { try { f(a); } catch (er) { if (UI.onError) UI.onError(er); else throw er; } }
function mount(el, props) {
  root = el; getProps = props;
  /* لمس أي خانة كتابة يحدّد كل محتواها، فالكتابة تستبدل القيمة بدل أن تُضاف إليها */
  /* لوحة المفاتيح مفتوحة: النافذة تأخذ كل الارتفاع المتاح وتُخفي ما لا علاقة له بالكتابة (data-kbhide) وتصغّر المعاينة */
  var kbT = 0;
  /* تكبير صور المعاينة (قرصة بإصبعين، ونقرتان للتبديل بين 1× و2.5×): الصورة تتسع داخل صندوقها ويُمرَّر فيه بالإصبع (ظ187) */
  (function () { var d0 = 0, w0 = 100, box = null, img = null, lastTap = 0;
    var zoomTo = function (b, im, pct) { pct = Math.max(100, Math.min(400, pct)); im.style.width = pct + '%'; im.style.maxWidth = 'none'; im.style.flex = 'none'; b.style.justifyContent = pct > 100 ? 'flex-start' : 'center'; im.setAttribute('data-z', String(pct)); };
    var dist = function (e) { var a = e.touches[0], c = e.touches[1]; return Math.hypot(a.clientX - c.clientX, a.clientY - c.clientY); };
    root.addEventListener('touchstart', function (e) { var b = e.target && e.target.closest ? e.target.closest('[data-phbox]') : null; if (!b) return; var im = b.querySelector('img'); if (!im) return;
      if (e.touches.length === 2) { box = b; img = im; d0 = dist(e); w0 = parseFloat(im.getAttribute('data-z') || '100'); }
      else if (e.touches.length === 1) { var n = Date.now(); if (n - lastTap < 300) { var z = parseFloat(im.getAttribute('data-z') || '100'); zoomTo(b, im, z > 100 ? 100 : 250); lastTap = 0; } else lastTap = n; } }, { passive: true });
    root.addEventListener('touchmove', function (e) { if (!box || e.touches.length !== 2) return; var k = dist(e) / (d0 || 1), fx = box.scrollLeft, fy = box.scrollTop, z0 = parseFloat(img.getAttribute('data-z') || '100'); zoomTo(box, img, w0 * k); var z1 = parseFloat(img.getAttribute('data-z')); box.scrollLeft = fx * z1 / z0; box.scrollTop = fy * z1 / z0; if (e.cancelable) e.preventDefault(); }, { passive: false });
    root.addEventListener('touchend', function (e) { if (e.touches.length < 2) box = null; }, { passive: true });
  })();
  /* سحب أفقي على جدول الأسبوع: يسار = السابق (الأقدم على اليمين في RTL)، يمين = التالي؛ لا يمس الضغط ولا التمرير العمودي */
  (function () { var sx = 0, sy = 0, el = null, card = null, live = false;
    var card0 = function (t) { return t.children[1] || null; };
    var reset = function (anim) { if (card) { card.style.transition = anim ? 'transform .14s ease-out' : ''; card.style.transform = ''; card.style.willChange = ''; var c = card; if (anim) setTimeout(function () { c.style.transition = ''; }, 220); } card = null; live = false; };
    root.addEventListener('touchstart', function (e) { var t = e.target && e.target.closest ? e.target.closest('[data-wkswipe]') : null; el = t; card = null; live = false; if (t && e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; card = card0(t); } }, { passive: true });
    /* الجدول يتبع الإصبع أفقيًا أثناء السحب (بتخميد) فيُحَسّ السحب؛ العمودي يبقى تمريرًا عاديًا */
    var raf = 0, mx = 0;
    root.addEventListener('touchmove', function (e) { if (!el || !card || e.touches.length !== 1) return; var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
      if (!live) { if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.5) { live = true; card.style.willChange = 'transform'; card.style.transition = 'none'; } else return; }
      mx = Math.max(-90, Math.min(90, dx * 0.5)); if (!raf) raf = requestAnimationFrame(function () { raf = 0; if (card) card.style.transform = 'translate3d(' + mx + 'px,0,0)'; }); }, { passive: true });
    root.addEventListener('touchcancel', function () { reset(true); el = null; }, { passive: true });
    root.addEventListener('touchend', function (e) { if (!el) return; var c = e.changedTouches[0], dx = c.clientX - sx, dy = c.clientY - sy, t = el; el = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) { reset(true); return; }
      var b = t.querySelector(dx < 0 ? 'button[aria-label="الأسبوع السابق"]' : 'button[aria-label="الأسبوع التالي"]');
      reset(false); if (b) { UI.wkDir = dx < 0 ? 1 : -1; b.click(); } }, { passive: true }); })();
  root.addEventListener('focusin', function (e) { var t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && !/^(checkbox|radio|date|file|range)$/i.test(t.type || '')) { clearTimeout(kbT); root.classList.add('kb'); } });
  /* «تم» في لوحة مفاتيح أندرويد تُغلقها وتُبقي التركيز على الخانة فيبقى وضع kb عالقًا: تُقاس اللوحة فعليًا بارتفاع الشاشة المرئي، وعند عودته تُزال kb ويُترك التركيز */
  var vh0 = 0, kbShrunk = false, vhNow = function () { return window.visualViewport ? window.visualViewport.height : window.innerHeight; };
  var vhChange = function () { var h = vhNow(); if (h > vh0) vh0 = h; if (h < vh0 * 0.8) kbShrunk = true; else if (kbShrunk) { kbShrunk = false; var ae = document.activeElement; if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) ae.blur(); clearTimeout(kbT); root.classList.remove('kb'); } };
  vh0 = vhNow();
  window.addEventListener('resize', vhChange); if (window.visualViewport) window.visualViewport.addEventListener('resize', vhChange);
  window.addEventListener('orientationchange', function () { setTimeout(function () { vh0 = vhNow(); kbShrunk = false; }, 400); });
  root.addEventListener('focusout', function () { clearTimeout(kbT); kbT = setTimeout(function () { var ae = document.activeElement; if (!ae || (ae.tagName !== 'INPUT' && ae.tagName !== 'TEXTAREA')) root.classList.remove('kb'); }, 200); });
  root.addEventListener('focusin', function (e) {
    var t = e.target; if (restoring || !t || !t.tagName) return;
    if (t.tagName !== 'INPUT' && t.tagName !== 'TEXTAREA') return;
    var ty = (t.type || '').toLowerCase(); if (ty === 'checkbox' || ty === 'radio' || ty === 'date' || ty === 'file' || ty === 'range') return;
    var go = function () { try { if (document.activeElement === t) t.select(); } catch (er) {} };
    go(); setTimeout(go, 0); setTimeout(go, 60);
  });

  /* سحب للتحديث كالتطبيقات المعروفة: من أعلى الصفحة الرئيسية للأسفل يشغّل UI.onRefresh (المزامنة الآن) (المالك 2026-11-27) */
  (function () {
    var y0 = null, dy = 0, sc0 = null, ind = null, busy = false;
    var mk = function () { if (ind) return ind; ind = document.createElement('div'); ind.style.cssText = 'position:fixed;top:0;left:50%;transform:translate(-50%,-60px);z-index:50;background:#14563A;color:#fff;border-radius:999px;padding:8px 16px;font-size:13px;font-weight:500;box-shadow:0 2px 10px rgba(0,0,0,.2);pointer-events:none;transition:transform .15s'; document.body.appendChild(ind); return ind; };
    root.addEventListener('touchstart', function (e) {
      y0 = null; if (busy || !UI.onRefresh || e.touches.length !== 1) return;
      var sc = root.querySelector('[style*="overflow-y:auto"]'); if (!sc || !sc.contains(e.target) || sc.scrollTop > 0 || (e.target.closest && e.target.closest('[data-dg],input,textarea'))) return;
      sc0 = sc; y0 = e.touches[0].clientY; dy = 0;
    }, { passive: true });
    root.addEventListener('touchmove', function (e) {
      if (y0 == null) return; dy = e.touches[0].clientY - y0;
      if (dy <= 0 || sc0.scrollTop > 0) { if (ind) ind.style.transform = 'translate(-50%,-60px)'; return; }
      var i = mk(); i.textContent = dy > 80 ? 'أفلت للمزامنة' : 'اسحب للمزامنة'; i.style.transform = 'translate(-50%,' + Math.min(dy / 2, 60) + 'px)';
    }, { passive: true });
    root.addEventListener('touchend', function () {
      if (y0 == null) return; var go = dy > 80; y0 = null; dy = 0;
      if (!go) { if (ind) ind.style.transform = 'translate(-50%,-60px)'; return; }
      busy = true; var i = mk(); i.textContent = 'جارٍ المزامنة…'; i.style.transform = 'translate(-50%,16px)';
      var done = function () { busy = false; if (ind) ind.style.transform = 'translate(-50%,-60px)'; };
      try { Promise.resolve(UI.onRefresh()).then(done, done); } catch (er) { done(); }
    }, { passive: true });
  })();

  /* سحب لإعادة الترتيب: مقبض [data-dg] داخل صف .ff[data-did]؛ الصفوف المتجاورة بالمعرّف نفسه تتحرك معًا، وعند الإفلات يُستدعى window.__reorder(ids).
     لا يُعاد ترتيب الصفوف في DOM أثناء السحب: الجيران ينزلقون بتحويل (transform) من مواضعهم الأصلية الثابتة، فلا إعادة إدراج ولا التقاط لمس يضيع ولا تغذية راجعة بين العتبة والحركة (ارتجاف)؛ وعتبة التبديل بنطاق ميت صغير (histeresis) لا قيمة حدّية واحدة */
  root.addEventListener('pointerdown', function (e) {
    var h = e.target && e.target.closest && e.target.closest('[data-dg]'); if (!h) return;
    var row = h.closest('.ff'), did = row && row.getAttribute('data-did'), par = row && row.parentNode; if (!did) return;
    var all = Array.prototype.filter.call(par.children, function (c) { return c.hasAttribute && c.hasAttribute('data-did'); }), ids = [];
    all.forEach(function (c) { var d = c.getAttribute('data-did'); if (ids.indexOf(d) < 0) ids.push(d); });
    var grp = function (d) { return all.filter(function (c) { return c.getAttribute('data-did') === d; }); }, mine = grp(did), startY = e.clientY, orig = ids.join(',');
    var scEl = h.closest('[style*="overflow-y:auto"]'), st0 = scEl ? scEl.scrollTop : 0;
    /* هندسة الكتل مرة واحدة قبل أي تغيير: مواضع التخطيط (offsetTop) لا تتأثر بالتحويلات ولا بالتمرير */
    var G = ids.map(function (d) { var g = grp(d); return { id: d, els: g, top: g[0].offsetTop, bot: g[g.length - 1].offsetTop + g[g.length - 1].offsetHeight }; });
    var n = G.length, gi = ids.indexOf(did), me = G[gi], span = me.bot - me.top;
    var S = span + (gi < n - 1 ? G[gi + 1].top - me.bot : gi > 0 ? me.top - G[gi - 1].bot : 0);
    var mid = G.map(function (g) { return (g.top + g.bot) / 2; }), c0 = mid[gi], HY = 4;
    var pass = G.map(function () { return false; }), moved = false, lastEv = null, raf = 0, tick = 0, acc = 0, ZN = 64, MX = 12;
    e.preventDefault(); try { h.setPointerCapture(e.pointerId); } catch (er) {}
    var nt = function (te) { if (te.cancelable) te.preventDefault(); }; document.addEventListener('touchmove', nt, { passive: false });
    mine.forEach(function (c) { c.style.position = 'relative'; c.style.zIndex = '5'; c.style.willChange = 'transform'; c.style.background = '#F3F7F4'; c.style.boxShadow = '0 6px 18px rgba(0,0,0,.18)'; c.style.borderRadius = '12px'; });
    G.forEach(function (g, j) { if (j !== gi) g.els.forEach(function (c) { c.style.willChange = 'transform'; c.style.transition = 'transform .18s cubic-bezier(.2,.8,.2,1)'; }); });
    if (scEl) scEl.style.overflowAnchor = 'none';
    var mv = function (ev) {
      lastEv = ev; var dy = ev.clientY - startY + (scEl ? scEl.scrollTop - st0 : 0), cy = c0 + dy;
      mine.forEach(function (c) { c.style.transform = 'translateY(' + dy + 'px)'; });
      var nw = pass.slice(), j;
      for (j = 0; j < n; j++) { if (j === gi) continue; var was = pass[j];
        nw[j] = j < gi ? (was ? !(cy > mid[j] + HY) : cy < mid[j] - HY) : (was ? !(cy < mid[j] - HY) : cy > mid[j] + HY); }
      for (j = gi - 1; j >= 0; j--) if (j < gi - 1 && !nw[j + 1]) nw[j] = false; /* متتالية: لا يُتجاوز جار قبل الأقرب منه */
      for (j = gi + 1; j < n; j++) if (j > gi + 1 && !nw[j - 1]) nw[j] = false;
      for (j = 0; j < n; j++) { if (j === gi || nw[j] === pass[j]) continue; pass[j] = nw[j]; moved = true;
        var sh = pass[j] ? (j < gi ? S : -S) : 0; G[j].els.forEach(function (c) { c.style.transform = sh ? 'translateY(' + sh + 'px)' : ''; }); }
    };
    /* تمرير الحافة: سرعة تتدرّج من الصفر (تربيعيًا) بتراكم كسري؛ لا قفزة بمجرد لمس الحافة */
    var edge = function () { if (!scEl || !lastEv) return; var r = scEl.getBoundingClientRect(), y = lastEv.clientY, dp = y < r.top + ZN ? -(r.top + ZN - y) : y > r.bottom - ZN ? y - (r.bottom - ZN) : 0; if (!dp) { acc = 0; return; } var f = Math.min(1, Math.abs(dp) / ZN); acc += (dp < 0 ? -1 : 1) * MX * f * f; var d = acc < 0 ? Math.ceil(acc) : Math.floor(acc); if (!d) return; acc -= d; var b0 = scEl.scrollTop; scEl.scrollTop += d; if (scEl.scrollTop !== b0) mv(lastEv); };
    var up = function () {
      clearInterval(tick); document.removeEventListener('touchmove', nt); document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerup', onUp); document.removeEventListener('pointercancel', onUp);
      if (raf) { cancelAnimationFrame(raf); raf = 0; if (lastEv) mv(lastEv); }
      var nid = [], j; for (j = 0; j < gi; j++) if (!pass[j]) nid.push(ids[j]); for (j = gi + 1; j < n; j++) if (pass[j]) nid.push(ids[j]); nid.push(did); for (j = 0; j < gi; j++) if (pass[j]) nid.push(ids[j]); for (j = gi + 1; j < n; j++) if (!pass[j]) nid.push(ids[j]);
      var dest = 0, jl = -1, jf = -1; for (j = gi + 1; j < n; j++) if (pass[j]) jl = j; for (j = gi - 1; j >= 0; j--) if (pass[j]) jf = j;
      if (jl >= 0) dest = G[jl].bot - span - me.top; else if (jf >= 0) dest = G[jf].top - me.top;
      var fin = function () {
        if (nid.join(',') !== orig && window.__reorder) window.__reorder(nid);
        all.forEach(function (c) { c.style.transition = 'none'; c.style.transform = ''; c.style.position = ''; c.style.zIndex = ''; c.style.willChange = ''; c.style.background = ''; c.style.boxShadow = ''; c.style.borderRadius = ''; });
        if (scEl) scEl.style.overflowAnchor = ''; requestAnimationFrame(function () { all.forEach(function (c) { c.style.transition = ''; }); });
      };
      /* الإفلات: الصف المسحوب يستقر في خانته بحركة قصيرة ثم يُحفظ الترتيب */
      if (moved) { mine.forEach(function (c) { c.style.transition = 'transform .16s cubic-bezier(.2,.8,.2,1),box-shadow .16s'; c.style.transform = 'translateY(' + dest + 'px)'; c.style.boxShadow = '0 0 0 rgba(0,0,0,0)'; }); setTimeout(fin, 170); } else fin();
    };
    /* الاستماع على المستند لا على المقبض، والحركات تُجمَّع في إطار واحد */
    var pid = e.pointerId;
    var onMove = function (ev) { if (ev.pointerId !== pid) return; lastEv = ev; if (!raf) raf = requestAnimationFrame(function () { raf = 0; if (lastEv) mv(lastEv); }); };
    var onUp = function (ev) { if (ev.pointerId !== pid) return; up(); };
    tick = setInterval(edge, 16); document.addEventListener('pointermove', onMove); document.addEventListener('pointerup', onUp); document.addEventListener('pointercancel', onUp);
  });
  root.addEventListener('mousedown', function (e) { if (e.target && e.target.closest && e.target.closest('[data-ci]')) e.preventDefault(); });
  root.addEventListener('click', function (e) {
    var ci = e.target && e.target.closest && e.target.closest('[data-ci]');
    if (ci) { var fw = ci.closest('.ff'), inp = fw.querySelector('input'), key = inp && inp.getAttribute('data-hi'); if (key != null) { calcKey = calcKey === key ? null : key; fw.classList.toggle('co', calcKey === key); if (document.activeElement !== inp) { restoring = true; inp.focus(); restoring = false; } } return; }
  });
  root.addEventListener('focusout', function (e) { var t = e.target; if (calcKey != null && t && t.getAttribute && t.getAttribute('data-hi') === calcKey) setTimeout(function () { var ae = document.activeElement; if (!(ae && ae.getAttribute && ae.getAttribute('data-hi') === calcKey) && !(ae && ae.closest && ae.closest('.cs'))) { calcKey = null; [].forEach.call(root.querySelectorAll('.ff.co'), function (f) { f.classList.remove('co'); }); } }, 150); });
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-h]'); if (!t) return;
    var f = handlers[+t.getAttribute('data-h')]; if (!f) return;
    /* ضغط تبويب فرعي (قسم/رقيقة مبدّل): بعد رسمه ينتقل المحتوى تحته بحركة فيُحَسّ التبديل */
    var sw = t.hasAttribute('aria-pressed') && t.getAttribute('aria-pressed') !== 'true' && t.parentNode && t.parentNode.children.length > 1 && !t.closest('[role=dialog]') ? t : null;
    if (sw) { var blk = sw.parentNode; while (blk.parentNode && !(blk.parentNode.getAttribute && /overflow-y:\s*auto/.test(blk.parentNode.getAttribute('style') || ''))) blk = blk.parentNode; subAnim = blk.parentNode ? [].indexOf.call(blk.parentNode.children, blk) : -1; }
    guard(f, e);
  });
  root.addEventListener('contextmenu', function (e) {
    var t = e.target.closest('[data-hc]'); if (!t) return;
    var f = handlers[+t.getAttribute('data-hc')]; if (f) guard(f, e);
  });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('gr')) e.preventDefault(); /* خانة نص من سطر منطقي واحد: الإدخال لا يكسر السطر */
    if (e.key !== 'Enter') return; var t = e.target.closest('[data-hk]'); if (!t) return;
    var f = handlers[+t.getAttribute('data-hk')]; if (f) { e.preventDefault(); guard(f, e); }
  });
  root.addEventListener('mousedown', function (e) {
    var t = e.target.closest('[data-hm]'); if (t) e.preventDefault(); /* يبقي التركيز في الخانة فلا تُغلق لوحة المفاتيح */
  });
  root.addEventListener('input', function (e) {
    var t = e.target.closest('[data-hi]'); if (!t) return;
    var f = handlers[+t.getAttribute('data-hi')]; if (!f) return;
    typing = true; try { guard(f, t.value); } finally { typing = false; }
    if (t.classList && t.classList.contains('gr')) { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 2) + 'px'; }
    clearTimeout(typTimer); typTimer = setTimeout(function () { render('morph'); }, 250);
  });
}
try { var st = document.createElement('style'); st.textContent = '.fw{position:relative}.fw .ci{display:none}.fw:focus-within .ci{display:flex}.ff.co .ci{color:#14563A}.fw:has(.ci) input,.fw:has(button[aria-label]) input{padding-left:46px!important}.ff .cs{display:none;gap:0!important;justify-content:space-around;background:#F3F4F1;border-radius:12px}.ff.co .cs{display:flex}.ff .cs button{flex:1;min-width:0!important;min-height:42px!important;padding:0!important;border:0!important;background:transparent!important;border-radius:0!important;font-size:20px!important;font-weight:400!important;color:#3E4843!important}.ff .cs button:last-child{color:#14563A!important;font-weight:600!important}'; document.head.appendChild(st); } catch (e) {}
var UI = window.UI = { chipCols: chipCols, T: T, X: X, B: B, mount: mount, render: render, noop: noop, onError: null, hue: { fg: '#14563A', bg: '#FFFFFF', ln: '#14563A' } };
})();
