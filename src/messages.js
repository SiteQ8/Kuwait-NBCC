/*
 * Command line messages.
 *
 * Every string the tool prints lives here in both languages. Scattering
 * ternaries through the command bodies is how English labels ended up inside
 * Arabic output, so the rule is that no user facing literal is written inline.
 */


/*
 * Arabic counts change the noun after them. One takes the singular, two the
 * dual, three to ten a plural, eleven to ninety nine a singular accusative,
 * and a round hundred or thousand a singular genitive. Past a hundred only the
 * last two digits decide, so 103 takes أيام, 111 takes يوما and 200 takes
 * يوم. Writing "5 يوما" the way a template does is wrong in most of these
 * cases, and a reader notices it immediately.
 */
const COUNTED = {
  day: ['يوم واحد', 'يومان', 'أيام', 'يوما', 'يوم'],
  workday: ['يوم عمل واحد', 'يوما عمل', 'أيام عمل', 'يوم عمل', 'يوم عمل'],
  control: ['ضابط واحد', 'ضابطان', 'ضوابط', 'ضابطا', 'ضابط'],
  check: ['بند واحد', 'بندان', 'بنود', 'بندا', 'بند'],
  entity: ['جهة واحدة', 'جهتان', 'جهات', 'جهة', 'جهة'],
  assessment: ['تقييم واحد', 'تقييمان', 'تقييمات', 'تقييما', 'تقييم'],
  year: ['سنة واحدة', 'سنتان', 'سنوات', 'سنة', 'سنة'],
  point: ['نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة', 'نقطة'],
  evidence: ['دليل واحد', 'دليلان', 'أدلة', 'دليلا', 'دليل'],
  issue: ['مسألة واحدة', 'مسألتان', 'مسائل', 'مسألة', 'مسألة']
};

export function count(n, kind) {
  const forms = COUNTED[kind];
  const c = Math.abs(Math.round(Number(n) || 0));
  if (c === 1) return forms[0];
  if (c === 2) return forms[1];
  const r = c % 100;
  if (r >= 3 && r <= 10) return `${c} ${forms[2]}`;
  if (c >= 100 && r <= 2) return `${c} ${forms[4]}`;
  return `${c} ${forms[3]}`;
}

/* The same count after a preposition or as an object, where the dual turns: ضابطان is من ضابطين. */
export function countAfter(n, kind) {
  const words = count(n, kind);
  return Math.abs(Math.round(Number(n) || 0)) === 2 ? words.replace(/ان$/, 'ين').replace(/ا (?=\S)/, 'ي ') : words;
}

export const MESSAGES = {
  en: {
    dir: 'ltr',

    // shared
    controls: 'controls', checksWord: 'checks', of: 'of', and: 'and',
    controlsN: (n) => `${n} control${n === 1 ? '' : 's'}`, checksN: (n) => `${n} check${n === 1 ? '' : 's'}`,
    daysN: (n) => `${n} day${n === 1 ? '' : 's'}`, listComma: ', ',
    owner: 'Owner', unassigned: 'unassigned', none: 'none', more: 'more',
    days: 'days', dayShort: 'd', phase: 'Phase', effort: 'Effort', cadence: 'Cadence',
    band: 'Band', target: 'Target', notRecorded: 'not recorded',
    efforts: { low: 'low', medium: 'medium', high: 'high' },
    cadences: {},
    severities: { high: 'high', medium: 'medium', low: 'low' },

    // catalog
    catalogCount: (c, k) => `${c} controls, ${k} checks`,
    catalogHint: 'Run "nbcc show <id>" for the official minimum requirement.',

    // show
    purpose: 'Purpose', editorialNote: '(summary, not Annex text)',
    reqHead: 'Minimum requirement', reqOfficial: '(official text)',
    reqWorking: '(working translation)', officialHead: 'Official English text',
    checksHead: 'Checks', evidenceHead: 'Evidence to retain', mapsTo: 'Maps to',

    // search
    searchNone: (q) => `Nothing matched "${q}".`,
    searchFound: (n, q) => `${n} control(s) match "${q}"`,

    // deadline
    deadlineRemain: (n, d) => `${n} days remain before full compliance is due on ${d}.`,
    deadlineOver: (n, d) => `The deadline of ${d} passed ${n} days ago.`,
    deadlineElapsed: (p) => `${p}% of the window elapsed`,
    publishedIn: (p, g) => `Published ${p} in ${g}`,
    milestonesHead: 'Phase milestones',
    dueOn: 'due',

    // init
    initWrote: (p) => `Wrote ${p}`,
    initScope: (c, k) => `${c} applicable controls, ${k} checks to answer.`,
    initStatuses: 'Statuses: met, partial, gap, exception, na, unknown.',
    initNext: (p) => `Fill in the checks, then run "nbcc assess ${p}".`,

    // assess
    assessedOn: (n, d) => `${n} assessed ${d}`,
    implementation: 'Implementation', posture: 'Defensible posture', coverage: 'Coverage',
    scoreLine: (m, p, g, u, e) =>
      `${m} met, ${p} partial, ${g} gap, ${u} unassessed, ${e} excepted`,
    scopeLine: (i, o, k) => `${i} controls in scope, ${o} out of scope, ${k} checks counting toward the score`,
    byFunction: 'By function', metShort: 'met',
    controlsHead: 'Controls', findingsHead: 'Findings',
    findingsMore: (n) => `and ${n} more, see "nbcc report"`,
    evidenceHeadShort: 'Evidence',
    evidenceLocatable: (p, n) => `${p} of the ${n} artifacts are recorded and locatable`,
    evidenceClaims: 'control(s) scored met or partial with nothing recorded to show for them',
    evidenceHint: (p) => `Run "nbcc evidence ${p}" for the register.`,

    // plan
    planHead: 'Readiness plan', planEffort: (d, w) => `${d} person days of open work, ${w} working days remain`,
    planPhase: (n, d) => `due ${d}`, planOpen: (n) => `${n} open`, planWaits: 'waits on', planUnblocks: 'unblocks',
    planNoWork: 'No open work. Every applicable control is fully met.',

    // evidence
    registerHead: 'Evidence register',
    registerSub: (n, y) => `${n} artifacts, kept for ${y} years and produced for NCSC on request`,
    regRecorded: 'Recorded', regProducible: 'Producible',
    regCounts: (h, u, s, d, m) =>
      `${h} held, ${u} with no location, ${s} stale, ${d} undated, ${m} missing`,
    regRange: (a, b) => `Collected between ${a} and ${b}`,
    regNoLocation: 'no location recorded', regNoDate: 'no collection date',
    regNoRef: 'no reference', regOld: (n) => `${n} days old`,
    regAttention: 'Needs attention',
    regClaimsHead: 'Claimed but unevidenced',
    regClaimsSub: 'Controls scored as met or partial with nothing recorded to show for them.',
    regHint: 'Add --csv to export the register, --missing or --stale to narrow it.',

    // trend
    trendHead: 'Trend',
    trendSub: (n, a, b, d) => `${n} snapshots from ${a} to ${b}, ${d} days`,
    trendSeries: 'The series', trendRate: 'Rate', trendForecast: 'Forecast',
    trendForecastSub: (d, n) => `straight line to ${d}, ${n} days away`,
    trendMoved: (label, c, m) => `${label} moved ${c > 0 ? '+' : ''}${c} points, ${m} per month`,
    trendDrift: (p, dir, m) =>
      `The most recent interval ran ${p}% ${dir} at ${m} per month, so the straight line flatters or understates it`,
    faster: 'faster', slower: 'slower',
    trendReaches: (d, n) => `Implementation reaches 100% around ${d}, ${n} days before the deadline.`,
    trendStalled: (c, m) => `No forward rate to project from. At ${c}% today, closing the gap needs ${m} points per month.`,
    trendShort: (p, s) => `Projected ${p}% at the deadline, short by ${s} points.`,
    trendNeeded: (cur, need, mult) =>
      `Current pace is ${cur} per month. Landing on time needs ${need} per month, about ${mult} times the present rate.`,
    trendEvidence: (p) => `Evidence projects to ${p}%. A control you cannot show is a control you cannot defend.`,
    trendByFunction: 'By function', worstFirst: 'worst projection first',
    trendNow: 'now', trendProjected: 'projected', perMonth: '/mo',
    trendCaveat: 'A straight line through the snapshots. Compliance work rarely moves in one, so treat this as a direction, not a date.',
    verdicts: {
      'on track': 'on track', close: 'close, but short', behind: 'behind',
      stalled: 'stalled', regressing: 'going backwards', complete: 'complete'
    },
    trendDupes: (d) => `repeated snapshot date(s): ${d}`,
    trendSkipped: 'skipped',

    // portfolio
    portfolioHead: 'Portfolio',
    portfolioSub: (n, d, dl) => `${n} entities, ${d} days to ${dl}`,
    portfolioSeriesWarn: 'every file carries the same entity name.',
    portfolioSeriesHint: 'If these are one entity over time, "nbcc trend" is the command you want.',
    meanImpl: 'Mean implementation', meanEvidence: 'Mean evidence',
    portfolioRange: (lo, hi, sp, base, tot, hf, uc) =>
      `Range ${lo}% to ${hi}%, a spread of ${sp} points, ${base} of ${tot} at the baseline` +
      `, ${hf} high findings, ${uc} unevidenced claims`,
    entitiesHead: 'Entities', mostExposed: 'most exposed first',
    systemicHead: 'Systemic',
    systemicSub: (p) => `failing at ${p}% or more of the entities it applies to`,
    systemicNote: 'These are group problems, so fix each one once for the group. Fixing them entity by entity takes the whole year.',
    systemicNone: 'no control fails across most of the portfolio',
    isolatedHead: 'Isolated', isolatedSub: 'weak at some entities but not the group',
    portfolioDupes: (d) => `repeated entity name(s): ${d}`,
    portfolioHint: 'Add --csv for one row per entity, --systemic to hide the isolated list.',
    mean: 'mean', highShort: 'high',

    // crosswalk
    crosswalkHead: 'NBCC crosswalk', crosswalkTo: 'to NBCC',
    crosswalkOfficial: 'named in the Annex', crosswalkConvenience: 'convenience mapping',
    crosswalkReferenced: 'referenced', colControl: 'CONTROL',

    states: { met: 'met', partial: 'partial', gap: 'gap', 'covered-by-exception': 'covered by exception',
      unassessed: 'unassessed', 'not-applicable': 'not applicable', 'out-of-scope': 'out of scope' },
    passed: 'passed', startHere: 'Start here', startHereSub: 'low effort, open now',
    checksUnit: 'checks',
    beyond: 'beyond the Annex',
    beyondNote: 'Marked checks are sound practice this toolkit adds. The Annex does not state them.',

    warnIssues: (n) => `the assessment file has ${n} issue${n === 1 ? '' : 's'}:`,
    warnFile: (p, n) => `${p} has ${n} validation issue${n === 1 ? '' : 's'}`,
    warnWord: 'warning',
    reportLine: (name, pct, band) => `${name}, ${pct}% implementation, ${band}`,
    reportHint: 'Open it in a browser, or print it to PDF. Only its fonts come from the network.',

    checklistHead: 'Field checklists',
    checklistSub: (r, c, k) => `${r} roles covering all ${c} controls and ${k} checks, with no control owned twice`,
    checklistHint: 'Run "nbcc checklist <role> --out sheet.md" for one sheet. Add --phase 1 to work a milestone, or --ar for Arabic.',
    checklistUnknown: (id) => `unknown role "${id}". Run "nbcc checklist" to list them.`,
    checklistWrote: (p, c, k) => `Wrote ${p} with ${c} control${c === 1 ? '' : 's'} and ${k} check${k === 1 ? '' : 's'}`,
    checklistEmpty: 'Nothing matches those filters.',

    nationalHead: 'National obligations',
    nationalSub: (n) => `${n} controls require an act toward a Kuwaiti authority or compliance with Kuwaiti law`,
    nationalNote: 'No international certification discharges these. An entity holding ISO 27001 or running CIS IG1 still has to do them.',
    nationalTag: 'national obligation',

    // drafts
    draftHead: 'Starter documents',
    draftSub: (n, c) => `${n} documents covering ${c} controls, clauses taken from the checks`,
    draftHint: 'Run "nbcc draft <id> --out policy.md" to write one. Add --ar for Arabic.',
    draftUnknown: (id) => `unknown document "${id}". Run "nbcc draft" to list them.`,
    draftWrote: (p, n) => `Wrote ${p} with ${n} clauses`,
    draftPolicy: 'policy', draftRegister: 'register',

    // doctor
    doctorHead: 'Self check', doctorOk: 'Catalog is internally consistent.',
    docControls: 'Controls', docChecks: 'Checks', docEvidence: 'Evidence items',
    docFunctions: 'Functions', docMilestones: 'Milestones',
    docProblems: (n) => `${n} catalog problem(s)`
  },

  ar: {
    dir: 'rtl',

    controls: 'ضابطا', checksWord: 'بندا', of: 'من', and: 'و',
    controlsN: (n) => count(n, 'control'), checksN: (n) => count(n, 'check'),
    daysN: (n) => count(n, 'day'), listComma: '، ',
    owner: 'المسؤول', unassigned: 'غير محدد', none: 'لا شيء', more: 'أخرى',
    days: 'يوما', dayShort: 'ي', phase: 'المرحلة', effort: 'الجهد', cadence: 'الدورية',
    band: 'المستوى', target: 'التاريخ المستهدف', notRecorded: 'غير مسجل',
    efforts: { low: 'منخفض', medium: 'متوسط', high: 'مرتفع' },
    cadences: {
      annual: 'سنويا', biennial: 'كل سنتين', 'per hire': 'عند كل تعيين', weekly: 'أسبوعيا',
      monthly: 'شهريا', quarterly: 'كل ثلاثة أشهر', continuous: 'باستمرار',
      'per incident': 'عند كل حادث', 'per engagement': 'عند كل تعاقد'
    },
    severities: { high: 'مرتفعة', medium: 'متوسطة', low: 'منخفضة' },

    catalogCount: (c, k) => `${count(c, 'control')} و${count(k, 'check')} للتحقق`,
    catalogHint: 'استخدم "nbcc show <id> --ar" لعرض الحد الأدنى المطلوب.',

    purpose: 'الغرض', editorialNote: '(تلخيص، وليس من نص الملحق)',
    reqHead: 'الحد الأدنى المطلوب', reqOfficial: '(النص الرسمي)',
    reqWorking: '(ترجمة غير رسمية)', officialHead: 'النص الرسمي بالإنجليزية',
    checksHead: 'بنود التحقق', evidenceHead: 'الأدلة الواجب حفظها', mapsTo: 'المواءمة مع الأطر',

    searchNone: (q) => `لا نتائج مطابقة لـ "${q}".`,
    searchFound: (n, q) => `يطابق "${q}" ${count(n, 'control')}`,

    deadlineRemain: (n, d) => `بقي ${count(n, 'day')} على استحقاق الامتثال الكامل في ${d}.`,
    deadlineOver: (n, d) => `مضى ${count(n, 'day')} على الموعد النهائي ${d}.`,
    deadlineElapsed: (p) => `انقضى ${p}٪ من المدة`,
    publishedIn: (p, g) => `نشر بتاريخ ${p} في ${g}`,
    milestonesHead: 'مراحل المهلة',
    dueOn: 'يستحق',

    initWrote: (p) => `كتب الملف ${p}`,
    initScope: (c, k) => `ينطبق على الجهة ${count(c, 'control')}، وفيها ${count(k, 'check')} تحتاج إلى إجابة.`,
    initStatuses: 'الحالات: met وpartial وgap وexception وna وunknown.',
    initNext: (p) => `أجب عن البنود ثم شغل "nbcc assess ${p}".`,

    assessedOn: (n, d) => `${n} بتاريخ ${d}`,
    implementation: 'نسبة التطبيق', posture: 'مع الاستثناءات المعتمدة', coverage: 'نسبة ما أجيب عنه',
    scoreLine: (m, p, g, u, e) =>
      `مستوفى ${m}، جزئي ${p}، فجوة ${g}، غير مقيم ${u}، مستثنى ${e}`,
    scopeLine: (i, o, k) => `${count(i, 'control')} ضمن النطاق، و${o} خارجه، و${count(k, 'check')} محسوبا في النتيجة`,
    byFunction: 'بحسب الوظيفة', metShort: 'مستوفى',
    controlsHead: 'الضوابط', findingsHead: 'الملاحظات',
    findingsMore: (n) => `و${n} أخرى، انظر "nbcc report"`,
    evidenceHeadShort: 'الأدلة',
    evidenceLocatable: (p, n) => `${p} من الأدلة وعددها ${n} مسجلة ومعروف موضعها`,
    evidenceClaims: 'من الضوابط قيمت مستوفاة أو جزئية دون دليل',
    evidenceHint: (p) => `شغل "nbcc evidence ${p}" لعرض السجل.`,

    planHead: 'خطة الجاهزية', planEffort: (d, w) => `يحتاج المتبقي إلى ${countAfter(d, 'workday')}، وبقي على الموعد ${count(w, 'workday')}`,
    planPhase: (n, d) => `يستحق ${d}`, planOpen: (n) => `المتبقي ${count(n, 'control')}`, planWaits: 'ينتظر', planUnblocks: 'يتوقف عليه',
    planNoWork: 'لم يبق عمل، فالضوابط المنطبقة مستوفاة كلها.',

    registerHead: 'سجل الأدلة',
    registerSub: (n, y) => `${count(n, 'evidence')}، تحفظ ${countAfter(y, 'year')} وتقدم للمركز عند الطلب`,
    regRecorded: 'مسجل', regProducible: 'يمكن تقديمه',
    regCounts: (h, u, s, d, m) =>
      `محفوظ ${h}، دون موضع ${u}، متقادم ${s}، دون تاريخ ${d}، مفقود ${m}`,
    regRange: (a, b) => `جمعت بين ${a} و${b}`,
    regNoLocation: 'لم يسجل موضعه', regNoDate: 'دون تاريخ جمع',
    regNoRef: 'دون مرجع', regOld: (n) => `مضى عليه ${count(n, 'day')}`,
    regAttention: 'يستدعي المعالجة',
    regClaimsHead: 'ادعي استيفاؤها دون دليل',
    regClaimsSub: 'ضوابط قيمت مستوفاة أو جزئية دون ما يثبتها.',
    regHint: 'أضف ‎--csv‎ لتصدير السجل، أو ‎--missing‎ أو ‎--stale‎ لتضييقه.',

    trendHead: 'الاتجاه',
    trendSub: (n, a, b, d) => `${count(n, 'assessment')} من ${a} إلى ${b}، ${count(d, 'day')}`,
    trendSeries: 'سلسلة التقييمات', trendRate: 'المعدل', trendForecast: 'التوقع',
    trendForecastSub: (d, n) => `خط مستقيم إلى ${d}، وبقي عليه ${count(n, 'day')}`,
    trendMoved: (label, c, m) => `${label} تغيرت ${c > 0 ? '+' : ''}${c} نقطة، أي ${m} شهريا`,
    trendDrift: (p, dir, m) =>
      `كانت الفترة الأخيرة ${dir} بنسبة ${p}٪ وبمعدل ${m} شهريا، فقد يزيد الخط المستقيم على الواقع أو ينقص عنه`,
    faster: 'أسرع', slower: 'أبطأ',
    trendReaches: (d, n) => `تبلغ نسبة التطبيق 100٪ نحو ${d}، أي قبل الموعد النهائي بمدة ${countAfter(n, 'day')}.`,
    trendStalled: (c, m) => `لا تقدم يبنى عليه توقع، فالنسبة اليوم ${c}٪ ويحتاج إكمالها إلى ${countAfter(m, 'point')} شهريا.`,
    trendShort: (p, s) => `المتوقع ${p}٪ عند الموعد النهائي، أي أقل من المطلوب بمقدار ${countAfter(s, 'point')}.`,
    trendNeeded: (cur, need, mult) =>
      `المعدل الحالي ${cur} شهريا، والوصول في الموعد يحتاج إلى ${need} شهريا، أي نحو ${mult} أضعاف المعدل الحالي.`,
    trendEvidence: (p) => `يتوقع أن تبلغ الأدلة ${p}٪، والضابط الذي لا يمكن إثباته لا يمكن الدفاع عنه.`,
    trendByFunction: 'بحسب الوظيفة', worstFirst: 'الأدنى توقعا أولا',
    trendNow: 'الآن', trendProjected: 'متوقع', perMonth: '/شهر',
    trendCaveat: 'هذا خط مستقيم يمر بالتقييمات، وعمل الامتثال نادرا ما يسير في خط واحد، فاقرأه اتجاها لا تاريخا.',
    verdicts: {
      'on track': 'يكتمل قبل الموعد', close: 'يقارب ولا يبلغ', behind: 'متأخر',
      stalled: 'متوقف', regressing: 'يتراجع', complete: 'مكتمل'
    },
    trendDupes: (d) => `أكثر من تقييم بالتاريخ نفسه: ${d}`,
    trendSkipped: 'لم يقرأ',

    portfolioHead: 'المجموعة كلها',
    portfolioSub: (n, d, dl) => `${count(n, 'entity')}، و${count(d, 'day')} حتى ${dl}`,
    portfolioSeriesWarn: 'كل الملفات تحمل اسم الجهة نفسه.',
    portfolioSeriesHint: 'إن كانت الملفات لجهة واحدة في تواريخ مختلفة فالأمر المطلوب هو "nbcc trend".',
    meanImpl: 'متوسط التطبيق', meanEvidence: 'متوسط الأدلة',
    portfolioRange: (lo, hi, sp, base, tot, hf, uc) =>
      `المدى من ${lo}٪ إلى ${hi}٪ بفارق ${countAfter(sp, 'point')}، وبلغ الحد الأدنى ${base} من ${tot}` +
      `، والملاحظات المرتفعة ${hf}، وما قيم مستوفى دون دليل ${uc}`,
    entitiesHead: 'الجهات', mostExposed: 'الأضعف أولا',
    systemicHead: 'ثغرات مشتركة',
    systemicSub: (p) => `تخفق لدى ${p}٪ أو أكثر من الجهات التي تنطبق عليها`,
    systemicNote: 'هذه مشكلات المجموعة كلها فتعالج مرة واحدة للمجموعة، أما معالجتها جهة جهة فتأخذ السنة كلها.',
    systemicNone: 'لا ضابط يخفق لدى معظم الجهات',
    isolatedHead: 'ثغرات منفردة', isolatedSub: 'ضعيفة لدى بعض الجهات دون المجموعة',
    portfolioDupes: (d) => `أسماء جهات مكررة: ${d}`,
    portfolioHint: 'أضف ‎--csv‎ ليكون لكل جهة صف، أو ‎--systemic‎ لإخفاء قائمة الثغرات المنفردة.',
    mean: 'متوسط', highShort: 'مرتفعة',

    crosswalkHead: 'مواءمة الضوابط الوطنية', crosswalkTo: 'مقابل الضوابط الوطنية',
    crosswalkOfficial: 'منصوص عليه في الملحق', crosswalkConvenience: 'مضاف تيسيرا',
    crosswalkReferenced: 'مرجعا', colControl: 'الضابط',

    states: { met: 'مستوفى', partial: 'جزئي', gap: 'فجوة', 'covered-by-exception': 'مغطى باستثناء',
      unassessed: 'غير مقيم', 'not-applicable': 'لا ينطبق', 'out-of-scope': 'خارج النطاق' },
    passed: 'انقضت', startHere: 'ابدأ من هنا', startHereSub: 'جهده قليل ولم يكتمل بعد',
    checksUnit: 'بندا',
    beyond: 'زائد على الملحق',
    beyondNote: 'البنود الموسومة ممارسات جيدة تضيفها الأداة ولا ينص عليها الملحق.',

    warnIssues: (n) => `في ملف التقييم ${count(n, 'issue')}:`,
    warnFile: (p, n) => `في الملف ${p} ${count(n, 'issue')}`,
    warnWord: 'تنبيه',
    reportLine: (name, pct, band) => `${name}، نسبة التطبيق ${pct}٪، ${band}`,
    reportHint: 'اعرضه في المتصفح أو اطبعه إلى ملف PDF، ولا يطلب من الشبكة إلا خطوطه.',

    checklistHead: 'قوائم التحقق الميدانية',
    checklistSub: (r, c, k) => `${r} إدارات تتوزع الضوابط الـ${c} وبنودها الـ${k}، ولا يتكرر ضابط عند إدارتين`,
    checklistHint: 'شغل "nbcc checklist <role> --out sheet.md" لإخراج ورقة واحدة، وأضف ‎--phase 1‎ للعمل على مرحلة أو ‎--ar‎ للعربية.',
    checklistUnknown: (id) => `لا توجد إدارة باسم "${id}"، والقائمة في الأمر "nbcc checklist".`,
    checklistWrote: (p, c, k) => `كتب الملف ${p} وفيه ${count(c, 'control')} و${count(k, 'check')}`,
    checklistEmpty: 'لا شيء يطابق هذا الاختيار.',

    nationalHead: 'الالتزامات الوطنية',
    nationalSub: (n) => `${count(n, 'control')} توجب إجراء أمام جهة كويتية أو التزاما بقانون كويتي`,
    nationalNote: 'لا تغني عنها أي شهادة دولية، فالجهة الحاصلة على الأيزو 27001 أو المطبقة لضوابط CIS تظل ملزمة بها.',
    nationalTag: 'التزام وطني',

    draftHead: 'المسودات الأولية',
    draftSub: (n, c) => `${n} مسودة تغطي ${countAfter(c, 'control')}، وبنودها مأخوذة من بنود التحقق`,
    draftHint: 'شغل "nbcc draft <id> --out policy.md" لكتابة إحداها، وأضف ‎--ar‎ للعربية.',
    draftUnknown: (id) => `لا توجد مسودة باسم "${id}"، والقائمة في الأمر "nbcc draft".`,
    draftWrote: (p, n) => `كتب الملف ${p} وفيه ${count(n, 'check')}`,
    draftPolicy: 'سياسة', draftRegister: 'سجل',

    doctorHead: 'الفحص الذاتي', doctorOk: 'فهرس الضوابط سليم.',
    docControls: 'الضوابط', docChecks: 'بنود التحقق', docEvidence: 'الأدلة',
    docFunctions: 'الوظائف', docMilestones: 'المراحل',
    docProblems: (n) => `في فهرس الضوابط ${count(n, 'issue')}`
  }
};
