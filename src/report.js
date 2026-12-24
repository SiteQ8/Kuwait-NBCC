// Writes an assessment out as a self contained HTML report, markdown or CSV.

import { REGULATION, getControl } from './catalog.js';
import { assess } from './assess.js';
import { buildPlan, deadlineStatus } from './plan.js';
import { mappingsFor } from './crosswalk.js';
import { reportParts, esc } from './sheet.js';

export { reportParts };

/*
 * Produces one HTML file with no external dependency beyond an optional web
 * font, so it can be mailed to an auditor, filed as the record required by
 * GOV-5, or printed without anything breaking.
 */
export function renderReport(assessment, options = {}) {
  const r = reportParts(assessment, options);
  return `<!doctype html>
<html lang="${r.lang}" dir="${r.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(r.title)}</title>
<meta name="description" content="${esc(r.subtitle)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Source+Serif+4:opsz,wght@8..60,400..700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" rel="stylesheet">
<style>${r.page}${r.css}</style>
</head>
<body>
${r.body}
</body>
</html>`;
}

export function renderMarkdown(assessment, options = {}) {
  const result = assess(assessment);
  const plan = buildPlan(assessment, options.today || new Date());
  const s = result.scores;
  const lines = [];

  lines.push(`# ${result.entity.name || 'Unnamed entity'} NBCC readiness`);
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
