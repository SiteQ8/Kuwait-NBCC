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
