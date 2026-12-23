// The tool's own plan as a chart: the order, the days and what waits for what come from src/plan.js (plan.js here).
// Putting them on the working days from today to 5 October 2027, for one to four people, is done in this file.
(function () {
  'use strict';
  var P = window.NBCC_PLAN, doc = document, ar = doc.documentElement.lang === 'ar', D = 86400000, $ = function (i) { return doc.getElementById(i); };
  var team = $('team'), out = $('out'), say = $('say'), chart = $('gantt'), rows = $('rows'), months = $('months'), grid = $('grid'), over = $('wires'), picks = doc.querySelectorAll('[data-show]');
  var MONTHS = ar ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var by = {}; P.controls.forEach(function (c) { c.name = ar ? c.ar : c.en; by[c.id] = c; });

  // dates are whole days since 1970, as they stand in Kuwait
  var today = Math.floor((Date.now() + 3 * 3600000) / D), end = Date.parse(P.deadline) / D, past = today > end;
  var first = past ? Date.parse('2026-12-27') / D : today;            // after the last day the plan stays as an example
  function week(n) { return (n + 4) % 7; }                            // 0 is Sunday, the first day of the week and of work
  function parts(n) { var d = new Date(n * D); return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() }; }
  function date(n, year) { var p = parts(n); return p.d + ' ' + MONTHS[p.m] + (year ? ' ' + p.y : ''); }
  function count(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? n + ' ' + few : n + ' ' + many; }
  function el(tag, cls, text) { var n = doc.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }

  // the days that are left
  var left = $('left'); if (left && !past) { left.lastElementChild.textContent = ar ? count(end - today, 'يوم واحد', 'يومان', 'أيام', 'يوما') : end - today + (end - today === 1 ? ' day' : ' days'); left.hidden = false; }

  // who does what, and when: the next control in the plan's order whose prerequisites are done goes to whoever is free first
  var work = []; for (var n = first; work.length < 1100; n++) if (week(n) < 5) work.push(n);
  function lay(people) {
    var todo = P.controls.slice(), free = [], done = {}, list = [], i, k;
    for (i = 0; i < people; i++) free.push(0);
    function ready(c, t) { return c.needs.every(function (x) { return done[x] !== undefined && done[x] <= t; }); }
    while (todo.length) {
      var who = free.indexOf(Math.min.apply(null, free)), t = free[who], at = -1;
      while (at < 0) {
        for (i = 0; i < todo.length; i++) if (ready(todo[i], t)) { at = i; break; }
        if (at < 0) { var later = Infinity; for (k in done) if (done[k] > t && done[k] < later) later = done[k]; t = later; }
      }
      var c = todo.splice(at, 1)[0]; free[who] = done[c.id] = t + c.days;
      list.push({ c: c, who: who, from: work[t], to: work[t + c.days - 1] });
    }
    list.sort(function (a, b) { return a.from - b.from || a.to - b.to; });
    return { list: list, to: work[Math.max.apply(null, free) - 1] };
  }
  var plans = [1, 2, 3, 4].map(lay), people = 3, held = null, bars = {};

  // the chart
  function draw() {
    var plan = plans[people - 1], x1 = Math.max(end, plan.to) + 9, span = x1 - first; bars = {};
    function pc(t) { return (t - first) / span * 100 + '%'; }
    rows.textContent = ''; months.textContent = ''; grid.textContent = '';
    var a = parts(first), wide = months.clientWidth || 700, all = [], y = a.y, m = a.m + 1; if (m > 11) { m = 0; y++; }
    for (var t = Date.UTC(y, m, 1) / D; t < x1; t = Date.UTC(y, m, 1) / D) { all.push({ t: t, m: m, y: y }); if (++m > 11) { m = 0; y++; } }
    var step = [1, 2, 3, 4, 6].filter(function (s) { return wide / (span / 30.4) * s >= 66; })[0] || 6;
    all.forEach(function (q) {
      var line = el('i'); line.style.insetInlineStart = pc(q.t); grid.appendChild(line);
      if (q.m % step === 0 && (x1 - q.t) / span * wide > 60) { var s = el('span', '', (ar ? MONTHS[q.m] : MONTHS[q.m].slice(0, 3)) + (q.m === 0 ? ' ' + q.y : '')); s.style.insetInlineStart = pc(q.t); months.appendChild(s); }
    });
    var last = el('i', 'last'); last.style.insetInlineStart = pc(end + 1); grid.appendChild(last); $('end').style.insetInlineStart = pc(end + 1); $('end').classList.toggle('turn', (end - first) / span > .72);
    plan.list.forEach(function (x) {
      var li = el('li'), b = el('button'), lane = el('span', 'lane'), bar = el('i', 'v' + (x.to > end ? ' late' : '')); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.appendChild(el('b', '', x.c.id)); b.appendChild(doc.createTextNode(' ')); b.appendChild(el('span', '', x.c.name)); b.appendChild(el('span', 'hear', (ar ? '، من ' : ', ') + date(x.from, true) + (ar ? ' إلى ' : ' to ') + date(x.to, true)));
      bar.style.insetInlineStart = pc(x.from); bar.style.width = (x.to - x.from + 1) / span * 100 + '%'; lane.appendChild(bar); li.appendChild(b); li.appendChild(lane); rows.appendChild(li);
      li.addEventListener('click', function () { held = held === x.c.id ? null : x.c.id; show(); }); bars[x.c.id] = { li: li, bar: bar, b: b };
    });
    var gap = Math.abs(plan.to - end), late = plan.to > end, whoAr = ['شخص واحد ينتهي', 'شخصان ينتهيان', 'ثلاثة أشخاص ينتهون', 'أربعة أشخاص ينتهون'][people - 1], whoEn = ['One person would finish', 'Two people would finish', 'Three people would finish', 'Four people would finish'][people - 1];
    out.textContent = ar ? whoAr + ' في ' + date(plan.to, true) + '، ' + (gap ? (late ? 'بعد الموعد بـ ' : 'قبل الموعد بـ ') + (gap === 1 ? 'يوم واحد' : gap === 2 ? 'يومين' : count(gap, '', '', 'أيام', 'يوما')) : 'في يوم الموعد نفسه') + '.'
      : whoEn + ' on ' + date(plan.to, true) + ', ' + (gap ? gap + (gap === 1 ? ' day ' : ' days ') + (late ? 'after' : 'before') + ' the last day.' : 'on the last day itself.');
    out.classList.toggle('bad', late); show();
  }

  // what a control says about itself
  function list(ids) { return ids.join(ar ? ' و' : ', '); }
  function words(c) {
    var x = plans[people - 1].list.filter(function (q) { return q.c === c; })[0], w = c.frees.length, s;
    if (ar) { s = 'من ' + date(x.from) + ' إلى ' + date(x.to, parts(x.to).y !== parts(first).y) + '، وفيه ' + count(c.checks, 'بند واحد', 'بندان', 'بنود', 'بندا'); if (w) s += '، و' + (w === 1 ? 'ينتظره ضابط واحد' : w === 2 ? 'ينتظره ضابطان' : 'تنتظره ' + w + ' ضوابط'); if (c.needs.length) s += '، ولا يبدأ قبل ' + list(c.needs); if (c.kw) s += '، ولا تغني عنه شهادة دولية'; return s + '.'; }
    s = date(x.from) + ' to ' + date(x.to, parts(x.to).y !== parts(first).y) + ', ' + c.checks + ' checks.'; if (w) s += w === 1 ? ' One other control waits for it.' : ' ' + w + ' other controls wait for it.'; if (c.needs.length) s += ' It cannot start before ' + list(c.needs) + '.'; if (c.kw) s += ' No international certificate covers it.'; return s;
  }
  function wire(from, to) {                                           // out of the end of one bar, down, and into the start of the other
    var box = rows.getBoundingClientRect(), a = from.bar.getBoundingClientRect(), b = to.bar.getBoundingClientRect(), dir = ar ? -1 : 1, up = b.top < a.top;
    var x = (ar ? a.left : a.right) - box.left, y = a.top + a.height / 2 - box.top, X = (ar ? b.right : b.left) - box.left + dir * 5, Y = (up ? b.bottom + 1 : b.top - 1) - box.top;
    if ((X - x) * dir < 6) X = x + dir * 6; return 'M' + x + ' ' + y + 'H' + X + 'V' + Y;
  }
  function show() {
    var c = by[held], keep = {}, ds = []; say.textContent = '';
    if (c) { keep[held] = 'on'; c.frees.forEach(function (k) { keep[k] = 'next'; }); c.needs.forEach(function (k) { keep[k] = 'pre'; }); say.appendChild(el('b', '', c.id + ' ' + c.name)); say.appendChild(doc.createTextNode(' ' + words(c))); }
    else if (held === 'kw') { P.controls.forEach(function (k) { if (k.kw) keep[k.id] = 'next'; }); say.textContent = say.getAttribute('data-kw'); }
    else say.textContent = say.getAttribute('data-none');
    Object.keys(bars).forEach(function (k) { bars[k].li.className = keep[k] || ''; bars[k].b.setAttribute('aria-pressed', String(k === held)); });
    chart.classList.toggle('pick', !!held);
    if (c) { c.frees.forEach(function (k) { ds.push(wire(bars[held], bars[k])); }); c.needs.forEach(function (k) { ds.push(wire(bars[k], bars[held])); }); }
    var b = rows.getBoundingClientRect(); over.setAttribute('viewBox', '0 0 ' + b.width + ' ' + b.height); over.firstElementChild.setAttribute('d', ds.join(''));
    Array.prototype.forEach.call(picks, function (q) { q.setAttribute('aria-pressed', String(q.getAttribute('data-show') === held)); });
  }
  Array.prototype.forEach.call(picks, function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-show'); held = held === k ? null : k; show(); }); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && held && chart.contains(doc.activeElement)) { held = null; show(); } });

  // how many people
  plans.forEach(function (p, i) {
    var b = el('button', p.to > end ? 'late' : ''); b.type = 'button'; b.setAttribute('aria-pressed', String(i + 1 === people));
    b.appendChild(el('b', '', ar ? ['شخص واحد', 'شخصان', '3 أشخاص', '4 أشخاص'][i] : ['1 person', '2 people', '3 people', '4 people'][i])); b.appendChild(el('span', '', date(p.to, true)));
    b.addEventListener('click', function () { people = i + 1; Array.prototype.forEach.call(team.children, function (x, k) { x.setAttribute('aria-pressed', String(k === i)); }); draw(); }); team.appendChild(b);
  });
  if (past) $('if').textContent = ar ? 'لو كانت جهة قد بدأت من الصفر في 27 ديسمبر 2026' : 'If you had started from nothing on 27 December 2026';
  $('plan').classList.add('live'); draw();
  var seen = 0; if ('ResizeObserver' in window) new ResizeObserver(function () { var w = rows.clientWidth; if (Math.abs(w - seen) > 1) { seen = w; draw(); } }).observe(chart); else window.addEventListener('resize', draw);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(show);
})();
