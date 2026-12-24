// Renders an assessment into a self contained HTML report, markdown or CSV.

import { REGULATION, getControl, getFunction } from './catalog.js';
import { assess } from './assess.js';
import { buildPlan, deadlineStatus, evidencePack } from './plan.js';
import { evidenceRegister, unevidencedClaims } from './evidence.js';
import { mappingsFor } from './crosswalk.js';
import { count, countAfter } from './messages.js';
import { BASE_CSS, TOKENS, windowScaleSVG, statusPill, scoreColor } from './theme.js';

/*
 * Some minimum requirements are bulleted in the Annex, and the bullets carry
 * meaning, so they are reproduced as a list rather than flattened into prose.
 */
function reqParas(text) {
  let html = '';
  let open = false;
  for (const para of text.split('\n')) {
    if (para.startsWith('\u2022')) {
      if (!open) { html += '<ul class="reqlist">'; open = true; }
      html += `<li>${esc(para.slice(1).trim())}</li>`;
    } else {
      if (open) { html += '</ul>'; open = false; }
      html += `<span>${esc(para)}</span>`;
    }
  }
  return open ? html + '</ul>' : html;
}

/*
 * Article 6 makes the English Annex authoritative, so an Arabic report leads
 * with the working translation and prints the official wording beneath it.
 */
function renderRequirement(control) {
  if (!isAr()) return `<b>${tr('reqL')}</b> ${reqParas(control.requirement)}`;
  return `<b>${tr('reqL')} <span class="edmark">${tr('reqWorking')}</span></b> ` +
    reqParas(control.requirementAr) +
    `<div class="official"><b>${tr('officialL')}</b><div dir="ltr" style="text-align:left">` +
    `${reqParas(control.requirement)}</div></div>`;
}

function esc(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00Z' : ''));
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(L.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}


/*
 * The report is the artifact that circulates, so it exists whole in either
 * language rather than as an English document with Arabic decoration.
 */
const T = {
  en: {
    dir: 'ltr', locale: 'en-GB',
    reportTitle: (n) => `${n} NBCC readiness report`,
    kicker: (d) => `Annex (1) to ${d}`,
    subtitle: 'Readiness against the national minimum baseline issued by the National Cyber Security Center (NCSC).',
    assessed: 'Assessed', assessor: 'Assessor', deadline: 'Deadline', band: 'Band',
    unnamed: 'Unnamed entity', notRecorded: 'Not recorded',
    standsH: 'Where the entity stands',
    standsP: 'Implementation counts only what is built. Defensible posture adds requirements sheltered by a valid, in date exception under GOV-2.',
    implementation: 'Implementation', posture: 'Defensible posture',
    controlsMet: 'Controls fully met', controlsGap: 'Controls with no coverage',
    coverage: 'Assessment coverage',
    windowLead: (n) => `${n} days remain in the compliance window.`,
    windowOver: (n) => `The deadline passed ${n} days ago.`,
    windowSub: (p, d, e) => `Published ${p}, due ${d}, ${e}% elapsed`,
    functionH: 'By function',
    functionP: 'Section 5 of the Annex groups the baseline by the six framework functions, with the cloud appendix carried alongside.',
    functionMet: (m, t, c) => `${m} of ${t} controls met, ${c} checks counting`,
    fixH: 'What to fix first',
    fixP: 'Ranked by what each control unblocks, how early its phase falls, how much of it is still open, and how little it costs to start.',
    unblocks: 'Unblocks', noOpen: 'No open work. Every applicable control is fully met.',
    findingsH: 'Findings',
    findingsP: 'Problems with the assessment record itself, separate from the state of the controls. An auditor reads these first.',
    effortLine: (d, w, p) => `Roughly ${d} person days of open work against ${w} working days before the deadline` +
      (p ? `, which needs about ${p} parallel stream${p > 1 ? 's' : ''}` : '') + '.',
    detailH: 'Control detail',
    detailP: (y) => `Every applicable control with its official minimum requirement, the checks behind the score, and the evidence to keep for ${y} years.`,
    reqL: 'Minimum requirement.', reqWorking: 'working translation',
    officialL: 'Official English text',
    checksL: 'Checks', evidenceL: 'Evidence to retain',
    cadence: 'Cadence', effort: 'Effort', phase: 'Phase',
    registerH: 'Evidence register',
    registerP: (n, c, y) => `${n} artifacts across ${c} applicable controls. GOV-5 requires the record to be retained for ${y} years and produced for NCSC on request, so a score with nothing behind it is the gap an audit finds first.`,
    regProducible: 'Recorded and locatable', regOnFile: 'Artifacts on file',
    regStale: 'Stale for their cadence', regClaims: 'Claimed but unevidenced',
    regRange: (a, b) => `Evidence on file was collected between ${a} and ${b}. Freshness is judged against each control's own cadence, so a weekly review and a biennial policy approval are held to different standards.`,
    regNone: 'No evidence has been recorded against this assessment yet.',
    claimsH: 'Controls claimed with nothing to show',
    staleH: 'Evidence that has gone stale',
    thControl: 'Control', thTitle: 'Title', thImpl: 'Implementation',
    thNeeded: 'Artifacts needed', thArtifact: 'Artifact', thCollected: 'Collected',
    thAge: 'Age', thCadence: 'Cadence', days: 'days',
    footGen: 'made this report from a local assessment file. No data left the machine.',
    footSrc: (d, g, p) => `Source of truth is Annex (1) to ${d}, published in ${g} on ${p}.`,
    footNot: (a) => `This report is a readiness aid and is not a determination of compliance by the ${a}.`,
    severity: { high: 'high', medium: 'medium', low: 'low' },
    efforts: { low: 'low', medium: 'medium', high: 'high' },
    cadences: {},
    noFindings: 'No findings. Every applicable control carries an owner, an assessed status, and a valid exception record where one is claimed.',
    waitsOn: 'waits on', none: 'none', thState: 'State', thOpen: 'Open',
    owner: 'Owner', unassigned: 'unassigned', target: 'Target',
    beyond: 'beyond the Annex',
    beyondNote: 'Sound practice this toolkit adds. The Annex does not state it.',
    edmark: 'summary', edmarkT: 'Appendix A prints no Purpose column. This summary is not Annex text.'
  },
  ar: {
    dir: 'rtl', locale: 'ar-KW-u-nu-latn',
    reportTitle: (n) => `تقرير جاهزية ${n} للضوابط الوطنية الأساسية`,
    kicker: (d) => `الملحق الأول من ${d}`,
    subtitle: 'جاهزية الجهة للحد الأدنى الوطني الصادر عن المركز الوطني للأمن السيبراني.',
    assessed: 'تاريخ التقييم', assessor: 'القائم بالتقييم', deadline: 'الموعد النهائي', band: 'المستوى',
    unnamed: 'جهة دون اسم', notRecorded: 'غير مسجل',
    standsH: 'الوضع الحالي للجهة',
    standsP: 'تحسب نسبة التطبيق ما طبق فعلا وحده، أما النسبة مع الاستثناءات المعتمدة فتضيف إليه ما يغطيه استثناء صحيح ساري المفعول وفق الضابط GOV-2.',
    implementation: 'نسبة التطبيق', posture: 'مع الاستثناءات المعتمدة',
    controlsMet: 'ضوابط مستوفاة بالكامل', controlsGap: 'ضوابط لم يطبق منها شيء',
    coverage: 'نسبة ما أجيب عنه',
    windowLead: (n) => `بقي ${count(n, 'day')} من مهلة الامتثال.`,
    windowOver: (n) => `مضى ${count(n, 'day')} على الموعد النهائي.`,
    windowSub: (p, d, e) => `نشر في ${p} ويستحق في ${d}، وقد انقضى ${e}٪ من المدة`,
    functionH: 'بحسب الوظيفة',
    functionP: 'يصنف القسم الخامس من الملحق هذه الضوابط في وظائف الإطار الست، ويضاف إليها الملحق أ للحوسبة السحابية.',
    functionMet: (m, t, c) => `استوفي ${m} من ${countAfter(t, 'control')}، واحتسب ${count(c, 'check')}`,
    fixH: 'ما يعالج أولا',
    fixP: 'مرتبة بحسب عدد الضوابط التي تتوقف على كل منها وقرب مرحلته وحجم ما بقي منه وقلة كلفة البدء فيه.',
    unblocks: 'يتوقف عليه', noOpen: 'لم يبق عمل، فالضوابط المنطبقة مستوفاة كلها.',
    findingsH: 'الملاحظات',
    findingsP: 'مسائل تتعلق بسجل التقييم نفسه لا بحالة الضوابط، والمدقق يقرأها أولا.',
    effortLine: (d, w, p) => `يحتاج المتبقي إلى نحو ${countAfter(d, 'workday')} مقابل ${countAfter(w, 'workday')} قبل الموعد النهائي` +
      (p ? `، أي إلى نحو ${p} من فرق العمل المتوازية` : '') + '.',
    detailH: 'تفصيل الضوابط',
    detailP: (y) => `كل ضابط منطبق مع الحد الأدنى المطلوب وبنود التحقق التي بني عليها التقييم والأدلة الواجب حفظها ${y} سنوات.`,
    reqL: 'الحد الأدنى المطلوب', reqWorking: 'ترجمة غير رسمية',
    officialL: 'النص الرسمي بالإنجليزية',
    checksL: 'بنود التحقق', evidenceL: 'الأدلة الواجب حفظها',
    cadence: 'الدورية', effort: 'الجهد', phase: 'المرحلة',
    registerH: 'سجل الأدلة',
    registerP: (n, c, y) => `يغطي السجل ${countAfter(n, 'evidence')} في الضوابط المنطبقة وعددها ${c}، ويوجب الضابط GOV-5 حفظ السجل ${y} سنوات وتقديمه للمركز عند الطلب، لذلك فالنتيجة التي لا دليل عليها هي أول ما يقف عنده التدقيق.`,
    regProducible: 'مسجل ويمكن تقديمه', regOnFile: 'أدلة محفوظة',
    regStale: 'تجاوزت دوريتها', regClaims: 'ادعي استيفاؤها دون دليل',
    regRange: (a, b) => `جمعت الأدلة المحفوظة بين ${a} و${b}، وتقاس حداثتها بدورية كل ضابط على حدة، فالمراجعة الأسبوعية واعتماد السياسة كل سنتين لا يخضعان لمعيار واحد.`,
    regNone: 'لم يسجل أي دليل على هذا التقييم بعد.',
    claimsH: 'ضوابط ادعي استيفاؤها دون دليل',
    staleH: 'أدلة تجاوزت دوريتها',
    thControl: 'الضابط', thTitle: 'العنوان', thImpl: 'نسبة التطبيق',
    thNeeded: 'الأدلة المطلوبة', thArtifact: 'الدليل', thCollected: 'تاريخ الجمع',
    thAge: 'العمر', thCadence: 'الدورية', days: 'يوما',
    footGen: 'أعدت هذا التقرير من ملف تقييم محفوظ على الجهاز، ولم تغادر البيانات ذلك الجهاز.',
    footSrc: (d, g, p) => `المرجع هو الملحق الأول من ${d} المنشور في ${g} بتاريخ ${p}.`,
    footNot: (a) => `هذا التقرير أداة للاستعداد وليس حكما بالامتثال من ${a}.`,
    severity: { high: 'مرتفعة', medium: 'متوسطة', low: 'منخفضة' },
    efforts: { low: 'منخفض', medium: 'متوسط', high: 'مرتفع' },
    cadences: { annual:'سنويا', biennial:'كل سنتين', 'per hire':'عند كل تعيين', weekly:'أسبوعيا',
      monthly:'شهريا', quarterly:'كل ثلاثة أشهر', continuous:'باستمرار', 'per incident':'عند كل حادث',
      'per engagement':'عند كل تعاقد' },
    noFindings: 'لا ملاحظات، فلكل ضابط منطبق مسؤول وحالة محددة وسجل استثناء صحيح حيثما ادعي استثناء.',
    waitsOn: 'ينتظر', none: 'لا شيء', thState: 'الحالة', thOpen: 'المتبقي',
    owner: 'المسؤول', unassigned: 'غير محدد', target: 'التاريخ المستهدف',
    beyond: 'زائد على الملحق',
    beyondNote: 'ممارسة جيدة تضيفها الأداة ولا ينص عليها الملحق.',
    edmark: 'تلخيص', edmarkT: 'لا يتضمن الملحق أ عمود الغرض، فهذا التلخيص ليس من نص الملحق.'
  }
};

let L = T.en;
function tr(k, ...a) {
  const v = L[k] !== undefined ? L[k] : T.en[k];
  return typeof v === 'function' ? v(...a) : v;
}
const isAr = () => L.dir === 'rtl';
// A figure and its sign belong to the same script.
const pct = (n) => `${n}${isAr() ? '\u066A' : '%'}`;
// An identifier in running text never breaks at its hyphen.
const idText = (id) => `<span class="idt">${esc(id)}</span>`;
// Control text that exists in both languages.
const cx = (c, field) => (isAr() && c[`${field}Ar`] ? c[`${field}Ar`] : c[field]);

const REPORT_CSS = `
/*
 * Print rules. This report is the artifact that reaches a board and eventually
 * the regulator, and it reaches them as a PDF. Without these a row splits
 * across a page boundary, a heading is left stranded at the foot of one page
 * with its table on the next, and the colour that carries meaning is dropped.
 */
@media print {
  html, body { background: #fff; }
  .wrap { max-width: none; padding: 0; }
  section { padding: 20px 0 14px; }

  /* Keep the colour that carries meaning, since a pill with no fill says
     nothing and a function bar with no colour is an empty rule. */
  *, *::before, *::after {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* A row broken in half is unreadable and looks like a fault in the record. */
  tr, .fnrow, .finding, .chk li, .rec > div { break-inside: avoid; }

  /* A heading belongs with what it introduces. */
  h1, h2, h3, h4, .section-head { break-after: avoid; }
  .section-head { break-inside: avoid; }

  /* Keep a control entry whole where it fits on one page, and never start one
     in the last few lines of a page. */
  details.ctl { break-inside: avoid-page; }
  details.ctl > summary { break-after: avoid; }

  /* The masthead opens the document, so it stays on the first page. */
  .masthead { break-after: avoid; }
  .headline { break-inside: avoid; }
  .window { break-inside: avoid; }

  /* Give the readable columns the room and the reference columns the rest, or
     a title wraps to five lines beside a half empty column of codes. */
  table.backlog { table-layout: fixed; width: 100%; }
  table.backlog th:nth-child(1), table.backlog td:nth-child(1) { width: 4.6rem; }
  table.backlog th:nth-child(2), table.backlog td:nth-child(2) { width: auto; }
  table.backlog th:nth-child(3), table.backlog td:nth-child(3) { width: 5.4rem; }
  table.backlog th:nth-child(4), table.backlog td:nth-child(4) { width: 4.2rem; }
  table.backlog th:nth-child(5), table.backlog td:nth-child(5) { width: 4.6rem; }
  table.backlog th:nth-child(6), table.backlog td:nth-child(6) { width: 3.6rem; }
  table.backlog th:nth-child(7), table.backlog td:nth-child(7) { width: 8.5rem; }
  table.backlog th, table.backlog td { padding-inline-end: 10px; }
  table.reg { table-layout: fixed; width: 100%; }

  /* A control prints as it stands on the screen: open on paper when it was
     opened before printing, a line in the list when it was not. */
  details { display: block; }

  footer { break-before: avoid; }
  a { text-decoration: none; color: inherit; }
}


${BASE_CSS}
.idt{white-space:nowrap}
.masthead{background:var(--blue); color:var(--paper); padding:34px 0 30px}
.masthead .wrap{display:flex; flex-wrap:wrap; gap:26px; justify-content:space-between; align-items:flex-end}
.masthead h1{color:var(--paper); max-width:22ch; font-family:var(--display); font-weight:700;
  letter-spacing:-.015em}
[dir=rtl] .masthead h1{font-family:var(--naskh); letter-spacing:normal; line-height:1.45}
h2{font-family:var(--display); font-weight:700; letter-spacing:-.012em}
[dir=rtl] h2{font-family:var(--naskh); letter-spacing:normal; line-height:1.5}
.masthead .kicker{color:var(--on-blue); font-size:.95rem; margin-bottom:9px}
.masthead dl{margin:0; display:grid; grid-template-columns:auto auto; gap:3px 18px; font-size:.88rem}
.masthead dt{color:var(--on-blue)}
.masthead dd{margin:0; font-family:var(--mono); font-variant-numeric:tabular-nums}
[dir=rtl] .masthead dd,[dir=rtl] .reg .num{font-family:var(--sans)}
section{padding:34px 0; border-top:1px solid var(--line)}
section:first-of-type{border-top:none}
.section-head{display:flex; align-items:baseline; justify-content:space-between; gap:16px; margin-bottom:18px; flex-wrap:wrap}
.section-head p{margin:0; color:var(--slate); font-size:.92rem; max-width:62ch}
.headline{display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr);
  border-top:2px solid var(--ink); border-bottom:1px solid var(--line)}
.headline > div{background:var(--paper); padding-block:14px 16px; padding-inline:18px 14px; border-inline-start:1px solid var(--line)}
.headline > div:first-child{border-inline-start:0; padding-inline-start:0}
.headline .v{font-family:var(--mono); font-size:2.05rem; font-variant-numeric:tabular-nums; letter-spacing:-.04em; line-height:1.1}
.headline .k{font-size:.83rem; color:var(--slate); margin-top:3px}
.window{background:var(--paper-alt); border:1px solid var(--line); border-radius:var(--r); padding:18px 20px 8px}
.window .lead{display:flex; justify-content:space-between; gap:14px; flex-wrap:wrap; margin-bottom:6px; font-size:.9rem}
.fnrow{display:grid; grid-template-columns:118px 1fr 62px; gap:14px; align-items:center; padding:9px 0; border-bottom:1px solid var(--line)}
.fnrow:last-child{border-bottom:none}
.fnrow .nm{font-weight:600; font-size:.94rem}
.fnrow .pc{font-family:var(--mono); font-variant-numeric:tabular-nums; text-align:end; font-size:.95rem}
.finding{display:grid; grid-template-columns:64px 74px 1fr; gap:12px; padding:11px 0; border-bottom:1px solid var(--line); font-size:.9rem}
.finding:last-child{border-bottom:none}
.finding .fix{color:var(--slate); font-size:.85rem; margin-top:3px}
.sev{font-size:.74rem; font-weight:600; padding:2px 8px; border-radius:100px; text-align:center; align-self:start}
.sev-high{background:var(--crimson-soft); color:var(--crimson)}
.sev-medium{background:var(--ochre-soft); color:var(--ochre)}
.sev-low{background:var(--paper-alt); color:var(--slate)}
/* The printed report is a register too, so entries are ruled rather than boxed
   and 44 of them stack without becoming 44 objects on the page. */
details.ctl{border-top:1px solid var(--line); background:none}
details.ctl:last-of-type{border-bottom:1px solid var(--line)}
details.ctl > summary{padding:13px 2px; cursor:pointer; display:flex; gap:13px; align-items:baseline; flex-wrap:wrap; list-style:none}
details.ctl > summary::-webkit-details-marker{display:none}
details.ctl[open] > summary{padding-bottom:3px}
.ctl .body{padding:4px 2px 22px; max-width:82ch}
.ctl .t{font-weight:500; flex:1; min-width:190px}
.ctl[open] .t{font-weight:600}
.reqlist{margin:7px 0 0 0; padding-inline-start:19px}
.reqlist li{margin:4px 0}
.reg{width:100%; border-collapse:collapse; font-size:.88rem; margin-top:4px}
.reg th{text-align:start; font-weight:600; color:var(--slate); border-bottom:1px solid var(--line-2); padding-block:7px; padding-inline:0 10px; font-size:.8rem}
.reg td{padding-block:7px; padding-inline:0 10px; border-bottom:1px solid var(--line); vertical-align:top}
.reg tr:last-child td{border-bottom:none}
.reg .num{text-align:end; font-family:var(--mono); font-variant-numeric:tabular-nums; white-space:nowrap}
.reg th.num{text-align:end}
.official{margin-top:11px; border-top:1px dashed var(--line-2); padding-top:9px}
.official > b{display:block; font-size:.8rem; color:var(--slate); margin-bottom:5px}
.official > div{font-size:.86rem; color:var(--slate)}
[dir=rtl] body{ line-height:1.85; font-size:16.5px }
[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3,[dir=rtl] h4{ letter-spacing:normal; line-height:1.4 }
[dir=rtl] .masthead h1{ letter-spacing:normal; line-height:1.25 }
[dir=rtl] .ctl .t{ letter-spacing:normal }
[dir=rtl] .chk li,[dir=rtl] .req,[dir=rtl] td,[dir=rtl] .finding{ line-height:1.78 }
.edmark{font-size:.75rem; border:1px solid var(--line-2); border-radius:3px; padding:1px 5px; color:var(--slate); vertical-align:1px}
.req{background:var(--paper-alt); padding:14px 16px; border-radius:var(--r); font-size:.9rem; margin:0 0 15px}
[dir=rtl] .req > b{display:block; margin-bottom:4px}
.chk{list-style:none; padding:0; margin:0 0 15px}
.chk li{display:grid; grid-template-columns:26px 1fr 108px; gap:10px; padding:7px 0; border-bottom:1px solid var(--line); font-size:.88rem; align-items:start}
.chk li:last-child{border-bottom:none}
.chk li > .pill{justify-self:end; align-self:start}
.chk .i{font-family:var(--mono); color:var(--slate-soft); font-size:.78rem; padding-top:2px}
.meta{display:flex; gap:8px 20px; flex-wrap:wrap; font-size:.84rem; color:var(--slate); margin-top:12px; padding-top:12px; border-top:1px solid var(--line)}
.meta b{color:var(--ink); font-weight:600}
footer{background:var(--blue); color:var(--on-blue); padding:26px 0; font-size:.85rem}
footer a{color:var(--paper)}
@media(max-width:640px){
  .headline{grid-auto-flow:row; grid-template-columns:repeat(2,minmax(0,1fr))}
  .headline > div:nth-child(odd){border-inline-start:0; padding-inline-start:0}
  .fnrow{grid-template-columns:96px 1fr 54px; gap:10px}
  .finding{grid-template-columns:1fr; gap:5px}
  .chk li{grid-template-columns:1fr; gap:4px}
  .masthead .wrap{align-items:flex-start}
}
`;

function headline(result) {
  const s = result.scores;
  return `<div class="headline">
    <div><div class="v" style="color:${scoreColor(s.implementation)}">${pct(s.implementation)}</div><div class="k">${tr('implementation')}</div></div>
    <div><div class="v" style="color:${scoreColor(s.posture)}">${pct(s.posture)}</div><div class="k">${tr('posture')}</div></div>
    <div><div class="v">${s.controlsMet}<span style="color:var(--slate-soft);font-size:1.15rem">/${s.controlsInScope}</span></div><div class="k">${tr('controlsMet')}</div></div>
    <div><div class="v" style="color:${s.controlsGap ? TOKENS.crimson : TOKENS.green}">${s.controlsGap}</div><div class="k">${tr('controlsGap')}</div></div>
    <div><div class="v">${pct(s.coverage)}</div><div class="k">${tr('coverage')}</div></div>
  </div>`;
}

function windowBlock(status) {
  const label = status.overdue
    ? tr('windowOver', Math.abs(status.remainingDays))
    : tr('windowLead', status.remainingDays);
  return `<div class="window">
    <div class="lead">
      <span><b>${label}</b></span>
      <span class="muted">${tr('windowSub', fmtDate(status.publishedOn), fmtDate(status.deadline), status.elapsedPercent)}</span>
    </div>
    ${windowScaleSVG(status, { lang: L.dir === 'rtl' ? 'ar' : 'en' })}
  </div>`;
}

function functionBlock(result) {
  return result.byFunction
    .map((f) => {
      const fn = getFunction(f.id);
      return `<div class="fnrow">
        <div class="nm">${esc(isAr() ? f.nameAr : f.name)}</div>
        <div><div class="bar"><i style="width:${f.implementation}%;background:${f.color}"></i></div>
          <div class="muted" style="font-size:.78rem;margin-top:4px">${tr('functionMet', f.met, f.controls, f.scoredChecks)}</div></div>
        <div class="pc">${pct(f.implementation)}</div>
      </div>`;
    })
    .join('');
}

function findingsBlock(result) {
  if (!result.findings.length) {
    return `<p class="muted">${tr('noFindings')}</p>`;
  }
  return result.findings
    .slice(0, 40)
    .map(
      (f) => `<div class="finding">
      <span class="cid">${esc(f.control)}</span>
      <span class="sev sev-${f.severity}">${esc(L.severity[f.severity] || f.severity)}</span>
      <div><div>${esc(isAr() && f.issueAr ? f.issueAr : f.issue)}</div><div class="fix">${esc(isAr() && f.fixAr ? f.fixAr : f.fix)}</div></div>
    </div>`
    )
    .join('');
}

function backlogBlock(plan) {
  const rows = plan.backlog
    .slice(0, 25)
    .map(
      (b) => `<tr>
      <td><span class="cid">${esc(b.id)}</span></td>
      <td>${esc(isAr() ? b.titleAr || b.title : b.title)}${b.waitingOn.length ? `<div class="muted" style="font-size:.79rem">${tr('waitsOn')} ${b.waitingOn.map(idText).join(', ')}</div>` : ''}</td>
      <td>${statusPill(b.state, L.dir === 'rtl' ? 'ar' : 'en')}</td>
      <td class="num">${b.phase}</td>
      <td>${esc(tr('efforts')[b.effort] || b.effort)}</td>
      <td class="num">${b.openChecks}</td>
      <td>${b.unblocks.length ? b.unblocks.map(idText).join(', ') : `<span class="muted">${tr('none')}</span>`}</td>
    </tr>`
    )
    .join('');
  return `<table class="backlog">
    <thead><tr><th>${tr('thControl')}</th><th>${tr('thTitle')}</th><th>${tr('thState')}</th><th>${tr('phase')}</th><th>${tr('effort')}</th><th>${tr('thOpen')}</th><th>${tr('unblocks')}</th></tr></thead>
    <tbody>${rows || `<tr><td colspan="7" class="muted">${tr('noOpen')}</td></tr>`}</tbody>
  </table>`;
}

function controlDetail(row) {
  const control = getControl(row.id);
  const map = mappingsFor(row.id);
  const checks = cx(control, 'checks')
    .map(
      (text, i) => `<li><span class="i">${String(i + 1).padStart(2, '0')}</span>
      <span>${esc(text)}${(control.beyondAnnex || []).includes(i)
        ? ` <span class="edmark" title="${esc(tr('beyondNote'))}">${esc(tr('beyond'))}</span>` : ''}</span>${statusPill(row.statuses[i], L.dir === 'rtl' ? 'ar' : 'en')}</li>`
    )
    .join('');
  const evidence = cx(control, 'evidence').map((e) => `<li>${esc(e)}</li>`).join('');

  return `<details class="ctl">
    <summary>
      <span class="cid">${esc(row.id)}</span>
      <span class="t">${esc(isAr() ? row.titleAr || row.title : row.title)}</span>
      ${statusPill(row.state, L.dir === 'rtl' ? 'ar' : 'en')}
      <span class="num muted" style="font-size:.85rem">${row.implementation === null ? '' : pct(row.implementation)}</span>
    </summary>
    <div class="body">
      <p class="muted" style="margin:0 0 12px">${esc(cx(control, 'purpose'))}${
        control.purposeSource === 'editorial'
          ? ` <span class="edmark" title="${esc(tr('edmarkT'))}">${esc(tr('edmark'))}</span>`
          : ''}</p>
      <div class="req">${renderRequirement(control)}</div>
      <h4 style="margin:0 0 8px">${tr('checksL')}</h4>
      <ul class="chk">${checks}</ul>
      <h4 style="margin:0 0 8px">${tr('evidenceL')}</h4>
      <ul style="margin:0; padding-inline-start:20px; font-size:.88rem; color:var(--slate)">${evidence}</ul>
      <div class="meta">
        <span>${tr('owner')} <b>${esc(row.owner || tr('unassigned'))}</b></span>
        <span>${tr('cadence')} <b>${esc(tr('cadences')[control.cadence] || control.cadence)}</b></span>
        <span>${tr('effort')} <b>${esc(tr('efforts')[control.effort] || control.effort)}</b></span>
        <span>${tr('phase')} <b>${control.phase}</b></span>
        <span>NIST CSF <b dir="ltr">${map.csf.map(esc).join(', ')}</b></span>
        <span>CIS v8.1 <b dir="ltr">${map.cis.map(esc).join(', ')}</b></span>
        <span>ISO 27001 <b dir="ltr">${map.iso.map(esc).join(', ')}</b></span>
        ${row.targetDate ? `<span>${tr('target')} <b dir="ltr">${esc(row.targetDate)}</b></span>` : ''}
      </div>
      ${row.notes ? `<p class="muted" style="margin:12px 0 0;font-size:.87rem">${esc(row.notes)}</p>` : ''}
    </div>
  </details>`;
}

/*
 * Produces one HTML file with no external dependency beyond an optional web
 * font, so it can be mailed to an auditor, filed as the record required by
 * GOV-5, or printed without anything breaking.
 */
export function renderReport(assessment, options = {}) {
  L = options.lang === 'ar' ? T.ar : T.en;
  const result = assess(assessment);
  const today = options.today || new Date();
  const plan = buildPlan(assessment, today);
  const pack = evidencePack(assessment);
  const reg = evidenceRegister(assessment, today);
  const claims = unevidencedClaims(assessment, result, today);
  const status = plan.deadline;
  const entityName = (result.entity && result.entity.name) || tr('unnamed');
  const title = tr('reportTitle', entityName);

  const grouped = result.byFunction
    .map((f) => {
      const rows = result.controls.filter((c) => c.fn === f.id && c.inScope);
      if (!rows.length) return '';
      const fn = getFunction(f.id);
      return `<h3 style="margin:22px 0 10px;display:flex;gap:10px;align-items:baseline">
        <span style="width:9px;height:9px;border-radius:2px;background:${f.color};display:inline-block"></span>
        ${esc(isAr() ? fn.nameAr : fn.name)}
      </h3>${rows.map(controlDetail).join('')}`;
    })
    .join('');

  return `<!doctype html>
<html lang="${L.dir === 'rtl' ? 'ar' : 'en'}" dir="${L.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(tr('subtitle'))}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Source+Serif+4:opsz,wght@8..60,400..700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" rel="stylesheet">
<style>${REPORT_CSS}</style>
</head>
<body>
<header class="masthead">
  <div class="wrap">
    <div>
      <div class="kicker">${esc(tr('kicker', isAr() ? REGULATION.decisionAr : REGULATION.decision, isAr() ? REGULATION.titleAr : REGULATION.title))}</div>
      <h1>${esc(entityName)}</h1>
      <p style="color:var(--on-blue);margin:10px 0 0;max-width:56ch;font-size:.95rem">
        ${esc(tr('subtitle'))}
      </p>
    </div>
    <dl>
      <dt>${tr('assessed')}</dt><dd dir="ltr">${esc(result.assessmentDate)}</dd>
      <dt>${tr('assessor')}</dt><dd>${esc(result.assessor || tr('notRecorded'))}</dd>
      <dt>${tr('deadline')}</dt><dd dir="ltr">${esc(REGULATION.deadline)}</dd>
      <dt>${tr('band')}</dt><dd>${esc(isAr() ? result.scores.band.labelAr : result.scores.band.label)}</dd>
    </dl>
  </div>
</header>

<main class="wrap">

<section>
  <div class="section-head">
    <h2>${tr('standsH')}</h2>
    <p>${tr('standsP')}</p>
  </div>
  ${headline(result)}
  <div style="margin-top:20px">${windowBlock(status)}</div>
</section>

<section>
  <div class="section-head">
    <h2>${tr('functionH')}</h2>
    <p>${tr('functionP')}</p>
  </div>
  ${functionBlock(result)}
</section>

<section>
  <div class="section-head">
    <h2>${tr('fixH')}</h2>
    <p>${tr('fixP')}</p>
  </div>
  ${backlogBlock(plan)}
  <p class="muted" style="margin-top:14px;font-size:.88rem">
    ${tr('effortLine', plan.effort.totalPersonDays, plan.effort.workingDaysRemaining, plan.effort.parallelStreamsNeeded)}
  </p>
</section>

<section>
  <div class="section-head">
    <h2>${tr('findingsH')}</h2>
    <p>${tr('findingsP')}</p>
  </div>
  ${findingsBlock(result)}
</section>

<section>
  <div class="section-head">
    <h2>${tr('detailH')}</h2>
    <p>${tr('detailP', REGULATION.recordRetentionYears)}</p>
  </div>
  ${grouped}
</section>

<section>
  <div class="section-head">
    <h2>${tr('registerH')}</h2>
    <p>${tr('registerP', reg.totalArtifacts, result.scores.controlsInScope, REGULATION.recordRetentionYears)}</p>
  </div>

  <div class="headline">
    <div><div class="v" style="color:${scoreColor(reg.producible)}">${pct(reg.producible)}</div><div class="k">${tr('regProducible')}</div></div>
    <div><div class="v">${reg.counts.held}<span style="color:var(--slate-soft);font-size:1.15rem">/${reg.totalArtifacts}</span></div><div class="k">${tr('regOnFile')}</div></div>
    <div><div class="v" style="color:${reg.counts.stale ? TOKENS.ochre : TOKENS.ink}">${reg.counts.stale}</div><div class="k">${tr('regStale')}</div></div>
    <div><div class="v" style="color:${claims.length ? TOKENS.crimson : TOKENS.green}">${claims.length}</div><div class="k">${tr('regClaims')}</div></div>
  </div>

  ${reg.oldestCollected ? `<p class="muted" style="font-size:.9rem">${tr('regRange', fmtDate(reg.oldestCollected), fmtDate(reg.newestCollected))}</p>` : `<p class="muted" style="font-size:.9rem">${tr('regNone')}</p>`}

  ${claims.length > 0 ? `
  <h3 style="margin:22px 0 8px; font-size:1rem">${tr('claimsH')}</h3>
  <table class="reg">
    <thead><tr><th>${tr('thControl')}</th><th>${tr('thTitle')}</th><th class="num">${tr('thImpl')}</th><th class="num">${tr('thNeeded')}</th></tr></thead>
    <tbody>${claims.map((c) => `<tr>
      <td><span class="cid">${esc(c.control)}</span></td>
      <td>${esc(isAr() ? getControl(c.control).titleAr : c.title)}</td>
      <td class="num">${pct(c.implementation)}</td>
      <td class="num">${c.artifactsNeeded}</td>
    </tr>`).join('')}</tbody>
  </table>` : ''}

  ${reg.counts.stale > 0 ? `
  <h3 style="margin:22px 0 8px; font-size:1rem">${tr('staleH')}</h3>
  <table class="reg">
    <thead><tr><th>${tr('thControl')}</th><th>${tr('thArtifact')}</th><th>${tr('thCollected')}</th><th class="num">${tr('thAge')}</th><th>${tr('thCadence')}</th></tr></thead>
    <tbody>${reg.items.filter((i) => i.state === 'stale').map((i) => `<tr>
      <td><span class="cid">${esc(i.control)}</span></td>
      <td>${esc(isAr() ? i.artifactAr : i.artifact)}</td>
      <td>${fmtDate(i.collected)}</td>
      <td class="num">${i.ageDays} ${tr('days')}</td>
      <td>${esc(tr('cadences')[i.cadence] || i.cadence)}</td>
    </tr>`).join('')}</tbody>
  </table>` : ''}
</section>

</main>

<footer>
  <div class="wrap">
    <p style="margin:0 0 6px"><b style="color:var(--paper)">${isAr() ? 'أدوات الضوابط الوطنية الأساسية للأمن السيبراني' : 'Kuwait NBCC Toolkit'}</b> ${tr('footGen')}</p>
    <p style="margin:0">
      ${esc(tr('footSrc', isAr() ? REGULATION.decisionAr : REGULATION.decision, isAr() ? REGULATION.gazetteAr || REGULATION.gazette : REGULATION.gazette, fmtDate(REGULATION.publishedOn)))}
      ${esc(tr('footNot', isAr() ? REGULATION.authorityAr : REGULATION.authority))}
    </p>
  </div>
</footer>
</body>
</html>`;
}

export function renderMarkdown(assessment, options = {}) {
  const result = assess(assessment);
  const plan = buildPlan(assessment, options.today || new Date());
  const s = result.scores;
  const lines = [];

  lines.push(`# ${result.entity.name || tr('unnamed')} NBCC readiness`);
  lines.push('');
  lines.push(`${REGULATION.decision}, ${REGULATION.title}. Assessed ${result.assessmentDate}.`);
  lines.push('');
  lines.push('| Measure | Value |');
  lines.push('| --- | --- |');
  lines.push(`| Implementation | ${s.implementation}% |`);
  lines.push(`| Defensible posture | ${s.posture}% |`);
  lines.push(`| Band | ${s.band.label} |`);
  lines.push(`| Controls met | ${s.controlsMet} of ${s.controlsInScope} |`);
  lines.push(`| Controls with no coverage | ${s.controlsGap} |`);
  lines.push(`| Assessment coverage | ${s.coverage}% |`);
  lines.push(`| Days to deadline | ${plan.deadline.remainingDays} |`);
  lines.push('');
  lines.push('## By function');
  lines.push('');
  lines.push('| Function | Controls | Met | Implementation |');
  lines.push('| --- | --- | --- | --- |');
  for (const f of result.byFunction) {
    lines.push(`| ${f.name} | ${f.controls} | ${f.met} | ${f.implementation}% |`);
  }
  lines.push('');
  lines.push('## Priority backlog');
  lines.push('');
  lines.push('| Control | Title | State | Phase | Effort | Open checks |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const b of plan.backlog.slice(0, 20)) {
    lines.push(`| ${b.id} | ${b.title} | ${b.state} | ${b.phase} | ${b.effort} | ${b.openChecks} |`);
  }
  if (result.findings.length) {
    lines.push('');
    lines.push('## Findings');
    lines.push('');
    for (const f of result.findings.slice(0, 30)) {
      lines.push(`- **${f.severity}** ${f.control}: ${f.issue} ${f.fix}`);
    }
  }
  lines.push('');
  lines.push(
    `Source of truth is Annex (1) to ${REGULATION.decision}, published in ${REGULATION.gazette} on ${REGULATION.publishedOn}.`
  );
  return lines.join('\n');
}

function csvCell(value) {
  const s = String(value === undefined || value === null ? '' : value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function renderCSV(assessment) {
  const result = assess(assessment);
  const rows = [
    ['control', 'function', 'title', 'check_index', 'check', 'status', 'owner', 'state', 'phase', 'effort', 'csf', 'cis', 'iso']
  ];
  for (const row of result.controls) {
    if (!row.inScope) continue;
    const control = getControl(row.id);
    const map = mappingsFor(row.id);
    control.checks.forEach((text, i) => {
      rows.push([
        row.id,
        row.fn,
        control.title,
        i + 1,
        text,
        row.statuses[i],
        row.owner || '',
        row.state,
        control.phase,
        control.effort,
        map.csf.join(' '),
        map.cis.join(' '),
        map.iso.join(' ')
      ]);
    });
  }
  return rows.map((r) => r.map(csvCell).join(',')).join('\n');
}

export { deadlineStatus };
