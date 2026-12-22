<a href="https://knbcc.3li.info/#film"><img src="docs/film/poster.jpg" width="100%" alt="Kerosene lanterns along the half built town wall of Kuwait at night in 1920, the opening of the short film that opens the workbench"></a>

# Kuwait NBCC Toolkit

**National Basic Cybersecurity Controls · NCSC Decision No. 2 of 2026 · الضوابط الوطنية الأساسية للأمن السيبراني**

A readiness toolkit for the cybersecurity baseline Kuwait made mandatory in 2026. It holds all 44 controls of Annex (1) as structured data, measures an entity against them, sequences the remaining work to the legal deadline, and produces the evidence pack a regulator can ask for, in Arabic and in English.

**[Open the workbench](https://knbcc.3li.info/)** · **[الأداة بالعربية](https://knbcc.3li.info/ar)** · **[Watch the film](https://knbcc.3li.info/#film)** · **[Field checklist in English](docs/pdf/checklist.en.pdf)** · **[قائمة التحقق الميدانية بالعربية](docs/pdf/checklist.ar.pdf)**

<div dir="rtl">

أصدر المركز الوطني للأمن السيبراني القرار رقم 2 لسنة 2026 ونشرته جريدة الكويت اليوم في الخامس من أبريل 2026، فأصبح على الجهات المشمولة به أن تطبق الضوابط الوطنية الأساسية للأمن السيبراني بحلول الخامس من أكتوبر 2027.

ولذلك تحفظ هذه الأداة الضوابط الأربعة والأربعين بنصها الرسمي وتقسمها إلى 329 بندا يتحقق منها المدقق واحدا تلو الآخر، ثم تقيس جاهزية الجهة وترتب العمل المتبقي فتقدم الضوابط التي يتوقف عليها غيرها، وتعد التقرير وقوائم التحقق الميدانية ومسودات الوثائق باللغتين العربية والإنجليزية، بينما تبقى بيانات الجهة في متصفح المستخدم ولا ترسل إلى أي خادم.

</div>

---

## At a glance

| Item | Position |
|---|---|
| Mandate | Decision No. 2 of 2026, Annex (1), issued by the National Cyber Security Center |
| Full compliance due | **2027-10-05**, the close of the 18 month window in Article 7 |
| The baseline | 44 controls across six functions and a cloud appendix |
| Made measurable as | **329 checks** and **164 evidence artifacts** |
| Languages | Arabic and English throughout; the English Annex governs, per Article 6 |
| Where the data lives | In the browser that holds it. Nothing is uploaded, and it works offline |
| Built for | Compliance and risk teams, CISOs, internal audit and the advisers who support them |
| Licence | MIT, open source, no runtime dependencies |

<img src="assets/readme/window.png" width="100%" alt="Figure 1. The 18 month window from publication on 5 April 2026 to full compliance on 5 October 2027, divided into the Establish, Engineer and Evidence phases">

## Contents

1. [The regulation](#1-the-regulation)
2. [What the toolkit delivers](#2-what-the-toolkit-delivers)
3. [Method](#3-method)
4. [Deliverables](#4-deliverables)
5. [Using it](#5-using-it)
6. [Assurance](#6-assurance)
7. [Design](#7-design)
8. [Status and limits](#8-status-and-limits)
9. [Build](#9-build)

---

## 1. The regulation

On 31 March 2026 the National Cyber Security Center of the State of Kuwait issued **Decision No. 2 of 2026**, published on 5 April 2026 in *Kuwait Al Youm*, issue 1785, year 72. It gives the NBCC legal force under Amiri Decree No. 37 of 2022.

| Element | Detail |
|---|---|
| Instrument | Decision No. 2 of 2026, Annex (1) |
| Authority | National Cyber Security Center (NCSC) |
| Published | 5 April 2026 |
| Compliance due | **5 October 2027**, being the 18 month window in Article 7 |
| Authoritative text | The English Annex, per Article 6 |
| Aligned with | NIST CSF 2.0 and CIS Controls v8.1 IG1, named in Annex Section 1 |
| Related | Decision No. 35 of 2023 (Governance Framework), Decision No. 1 of 2025 (Data Classification) |

The baseline is a floor, not a ceiling. Article 4 permits a deviation only under a documented exception carrying a risk acceptance and an expiry date, and GOV-5 requires an annual self assessment retained for three years.

## 2. What the toolkit delivers

<img src="assets/readme/method.png" width="100%" alt="Figure 2. From prose to proof: Annex text, checks, assessment, evidence, plan and report">

The six stages above become the capabilities below, and each one answers a question an entity will be asked, by its board or by the regulator.

| The question | Capability | Workbench | Command line |
|---|---|---|---|
| What does each control require, exactly? | The official text of every control, decomposed into checks | The baseline | <code>nbcc&nbsp;show&nbsp;&lt;id&gt;</code> |
| Where do we stand? | Two scores, implementation and defensible posture, with findings | Assess | <code>nbcc&nbsp;assess</code> |
| Can we prove it? | An evidence register that ages on each control's own cadence | Assess | <code>nbcc&nbsp;evidence</code> |
| What next, and by when? | A plan ranked by what each control unblocks, in three phases | Plan | <code>nbcc&nbsp;plan</code> |
| Will we make the deadline? | A forecast from a series of snapshots | | <code>nbcc&nbsp;trend</code> |
| Which gaps are group wide? | A portfolio roll up that separates systemic from isolated failures | | <code>nbcc&nbsp;portfolio</code> |
| What does an existing certification already cover? | Crosswalk to NIST CSF 2.0, CIS Controls v8.1 IG1 and ISO 27001 | Crosswalk | <code>nbcc&nbsp;crosswalk</code> |
| Who does what? | Eight field checklists, one per owning desk | Documents | <code>nbcc&nbsp;checklist</code> |
| What do we write first? | Twelve starter documents drafted from the checks | Documents | <code>nbcc&nbsp;draft</code> |
| What goes to the board and the regulator? | A printable report in either language | Assess | <code>nbcc&nbsp;report</code> |

<img src="assets/readme/workbench-assess.jpg" width="100%" alt="Figure 3. The assessment screen with the shipped example loaded: 58.4 percent implementation, 60 percent defensible posture, and the checks of GOV-1 answered">

*Figure 3. The assessment, with the worked example from `templates/example-assessment.json` loaded.*

## 3. Method

### 3.1 From prose to checks

The Annex is prose, and prose cannot be measured, tracked or handed to an auditor as a position. Every control here keeps its **official minimum requirement word for word**, and alongside it sits a decomposition into the individual statements an assessor ticks off one at a time. That decomposition is this project's contribution and carries no official standing, but it is what turns a paragraph of regulation into something an entity can score, sequence and prove.

| Function | Controls | Checks |
|---|---|---|
| Govern | 6 | 59 |
| Identify | 3 | 33 |
| Protect | 13 | 122 |
| Detect | 2 | 19 |
| Respond | 2 | 25 |
| Recover | 2 | 13 |
| Cloud, Appendix A | 16 | 58 |
| **Total** | **44** | **329** |

Cloud controls fall out of scope automatically for an entity that runs none.

**Nine of the 329 checks ask for more than the Annex states.** They are sound practice, so they stay, but they carry the marking `beyond the Annex` wherever a check is shown, so an entity is never scored down for something NCSC did not ask for.

### 3.2 Two scores, because Article 4 gives two positions

- **Implementation** is what has actually been built. An exception never raises it.
- **Defensible posture** adds the controls not built but properly excepted, with a written reason, a recorded risk acceptance and an expiry date that has not passed.

The gap between the two is the part of a position that rests on paper rather than on engineering, and it is exactly the part that expires. The scorer is strict about that paper: an expired exception falls back to a gap, an exception without a risk acceptance shelters nothing, a check marked not applicable without a written reason raises a high severity finding, an exception within 90 days of expiry is surfaced before it lapses, and a control claimed met with no answers behind it is recorded as unevidenced.

### 3.3 Evidence that ages on its own cadence

GOV-5 requires the record to be retained for three years and produced for NCSC on request, so the register tracks what is held, where it lives, when it was collected and whether it is still current. Freshness follows each control's own cadence, because a weekly discovery review and a biennial policy approval go stale at very different rates.

Each artifact is in one of six states: `held`, `unreferenced`, `stale`, `undated`, `misdated` or `missing`. The figure that matters most is reported apart from the score: controls **claimed but unevidenced**, scored met or partial with nothing recorded to show for them, which is the gap an audit finds first.

### 3.4 A plan that knows what blocks what

Work is ranked by how much it unblocks, how early its phase falls, how much of it is still open and how little it costs to start. Data classification (GOV-3) unblocks seven other controls, so it sorts ahead of the backup and cloud encryption controls that depend on knowing what the data is. The asset inventory (ID-1) sorts ahead of central logging, because nothing can be logged that has not been enumerated.

| Phase | Due | Intent |
|---|---|---|
| Establish | 2026-10-05 | Accountability, policy and the inventories everything depends on |
| Engineer | 2027-05-05 | The technical work that needs design, budget and change windows |
| Evidence | 2027-10-05 | Prove the baseline works and assemble the pack |

<img src="assets/readme/workbench-plan.jpg" width="100%" alt="Figure 4. The plan screen: open work against the working days that remain, then each phase ranked by what every control unblocks">

*Figure 4. The plan, set against the working days that remain.*

### 3.5 Forecast and portfolio

`nbcc trend` fits a line through a series of snapshots, extends it to 2027-10-05 and returns one of **on track**, **close**, **behind**, **stalled** or **regressing**. When the programme is behind it gives the shortfall, the current rate and the rate required. It flags a recent pace that diverges from the average by 25% or more, and projects evidence separately from implementation, because a control that cannot be shown cannot be defended. The projection is a straight line and says so.

`nbcc portfolio` serves a holding group, a ministry with subordinate bodies or an adviser with several clients. A control failing at 60% or more of the entities it applies to is reported as systemic, to be scheduled once as a group fix; everything else is listed as isolated, with the entities affected. Entities are ranked by exposure rather than alphabetically.

### 3.6 Nine controls no certification discharges

Every one of the 44 maps to ISO 27001, CIS and NIST CSF, so a crosswalk alone would suggest an existing certification covers the whole baseline. It does not. Nine controls require an act toward a Kuwaiti authority or compliance with Kuwaiti law: alignment with the National Data Classification Framework and submission to NCSC under Decision No. 1 of 2025 (GOV-3, PR-5, CLD-11, CLD-12), prioritisation of Kuwaiti nationals in key cyber roles (GOV-4), a self assessment on a checklist NCSC issues or accepts (GOV-5), incident notification to NCSC and triage of its notifications (RS-1, RS-2), and a cloud provider licensed to operate in the State of Kuwait (CLD-1). Each is marked `national obligation` wherever the control is read, and `nbcc national` lists them.

## 4. Deliverables

<img src="assets/readme/worksheets.jpg" width="100%" alt="Figure 5. First pages of the English field worksheet, the Arabic field worksheet and the Arabic incident response policy draft">

*Figure 5. The field worksheet in English and Arabic, and a starter policy in Arabic.*

Every sheet below is printed from the same text the command line writes, with the site's own typefaces so the Arabic is shaped properly. Each PDF records the text it was printed from, and a test fails when the wording moves on without it.

**The whole baseline on one worksheet:** all 44 controls and 329 checks, grouped by the desk that owns them. [English](docs/pdf/checklist.en.pdf) · [العربية](docs/pdf/checklist.ar.pdf)

**Field checklists, one per desk.** Every control is assigned to exactly one owning role and the split is a partition: hand each desk its sheet and the whole baseline is covered, nothing dropped and nothing done twice.

| Role | Controls | Checks | English | Arabic |
|---|---|---|---|---|
| IT operations | 12 | 110 | [PDF](docs/pdf/checklist-it-operations.en.pdf) | [PDF](docs/pdf/checklist-it-operations.ar.pdf) |
| Security operations | 7 | 72 | [PDF](docs/pdf/checklist-security.en.pdf) | [PDF](docs/pdf/checklist-security.ar.pdf) |
| Procurement and contracts | 8 | 35 | [PDF](docs/pdf/checklist-procurement.en.pdf) | [PDF](docs/pdf/checklist-procurement.ar.pdf) |
| Leadership and governance | 3 | 30 | [PDF](docs/pdf/checklist-leadership.en.pdf) | [PDF](docs/pdf/checklist-leadership.ar.pdf) |
| Data and records | 4 | 30 | [PDF](docs/pdf/checklist-data-office.en.pdf) | [PDF](docs/pdf/checklist-data-office.ar.pdf) |
| Cloud engineering | 7 | 26 | [PDF](docs/pdf/checklist-cloud.en.pdf) | [PDF](docs/pdf/checklist-cloud.ar.pdf) |
| Human resources | 2 | 18 | [PDF](docs/pdf/checklist-hr.en.pdf) | [PDF](docs/pdf/checklist-hr.ar.pdf) |
| Facilities | 1 | 8 | [PDF](docs/pdf/checklist-facilities.en.pdf) | [PDF](docs/pdf/checklist-facilities.ar.pdf) |

Who owns what is this project's own reading, and every sheet says so, because GOV-1 is the only place the Annex names a role.

**Starter documents.** GOV-2 names seven policies an entity must hold, GOV-5 wants a dated self assessment record, and 70 of the 164 evidence artifacts are a written document. The clauses are generated from the checks rather than written as generic text, so a document that satisfies the draft satisfies what the assessment tests: nine policies and three registers, 279 clauses across 33 controls.

| Document | English | Arabic |
|---|---|---|
| Cybersecurity Roles and Responsibilities | [PDF](docs/pdf/roles.en.pdf) | [PDF](docs/pdf/roles.ar.pdf) |
| Acceptable Use Policy | [PDF](docs/pdf/acceptable-use.en.pdf) | [PDF](docs/pdf/acceptable-use.ar.pdf) |
| Secure Configuration and Hardening Policy | [PDF](docs/pdf/secure-configuration.en.pdf) | [PDF](docs/pdf/secure-configuration.ar.pdf) |
| Data Classification and Sovereignty Policy | [PDF](docs/pdf/data-classification.en.pdf) | [PDF](docs/pdf/data-classification.ar.pdf) |
| Access Control Policy | [PDF](docs/pdf/access-control.en.pdf) | [PDF](docs/pdf/access-control.ar.pdf) |
| Backup, Recovery and Data Lifecycle Policy | [PDF](docs/pdf/backup-recovery.en.pdf) | [PDF](docs/pdf/backup-recovery.ar.pdf) |
| Incident Response Policy and Procedure | [PDF](docs/pdf/incident-response.en.pdf) | [PDF](docs/pdf/incident-response.ar.pdf) |
| Third Party and Cloud Security Policy | [PDF](docs/pdf/third-party.en.pdf) | [PDF](docs/pdf/third-party.ar.pdf) |
| Physical Protection of IT Assets Policy | [PDF](docs/pdf/physical-security.en.pdf) | [PDF](docs/pdf/physical-security.ar.pdf) |
| Policy Exception Register | [PDF](docs/pdf/exception-register.en.pdf) | [PDF](docs/pdf/exception-register.ar.pdf) |
| Service Provider Register | [PDF](docs/pdf/provider-register.en.pdf) | [PDF](docs/pdf/provider-register.ar.pdf) |
| Annual Self Assessment Record | [PDF](docs/pdf/self-assessment.en.pdf) | [PDF](docs/pdf/self-assessment.ar.pdf) |

Each draft says on its face that it is a drafting aid with no standing at NCSC, and carries the `beyond the Annex` marking through to the clause.

**The board report.** `nbcc report entity.json --out report.html` produces a self contained report for a board and, eventually, the regulator, and `--ar` produces the same report right to left in Arabic with the authoritative English under each requirement. Both carry identical numbers. It is built to be printed: rows never split across a page, a heading is never stranded from its table, every control prints open, and the colour that carries meaning survives the print pipeline. A full 44 control assessment runs to twelve A4 pages in either language.

**The CIS Controls in Arabic.** For the CIS Controls themselves, CIS publishes the [CIS Controls v8.1.2 Worksheet in Arabic](https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-2-worksheet-arabic), prepared by Ali AlEnezi with the support of the Center for Internet Security. The workbench lists it under **Documents**.

## 5. Using it

### In a browser

The [workbench](https://knbcc.3li.info/) is one page with its fonts and icons beside it; nothing it loads comes from another site. Browse the baseline, answer the checks, read the plan and export the work as JSON. Everything stays in local storage on the device, which for an entity recording its own control gaps is the point rather than a limitation. It installs from the browser, or on an iPhone with Share and then Add to Home Screen, and opens with no connection.

The title page carries a six step guide, [Start here](https://knbcc.3li.info/#start): confirm what applies, answer the checks, record the evidence, plan the open work, draft the paperwork and keep the dated record. It reads its progress from the saved assessment, marks the next step, and opens each step where its work is done.

A first visit is offered a tour of seven stops on the live page: the scope, a check and its five answers, the evidence register, the score with its file buttons, the plan, the drafts and finally the guide. Each stop opens its section, brings the part into view and lights it under a shade, with a card beside it on a wide screen and a sheet along the bottom on a phone. The guide keeps a link to it, and [knbcc.3li.info/#tour](https://knbcc.3li.info/#tour) offers it from the address.

Switch to Arabic and the whole instrument switches with it: right to left layout, translated requirements, checks, evidence, cadence and effort, with the authoritative English one click away under each requirement.

<img src="assets/readme/workbench-baseline-ar.jpg" width="100%" alt="Figure 6. The baseline in Arabic, with GOV-1 open: the unofficial translation of the minimum requirement, the link to the official English text, and the checks">

*Figure 6. The baseline in Arabic, with the official English one click away.*

### On the command line

```
nbcc <command> [options]

Understand the baseline
  catalog                       List all 44 controls
  show <id> [--ar]              Full detail of one control, e.g. nbcc show PR-2
  search <term>                 Find controls whose text matches a term
  crosswalk [--to csf|cis|iso]  Map the baseline onto other frameworks
  deadline                      Where today sits in the 18 month window

Measure an entity
  init [--out file]             Create a starter assessment file
  assess <file>                 Score an assessment and list gaps
  plan <file>                   Sequenced readiness plan to the deadline
  evidence <file>               Evidence register: what is held, where, how old
  diff <before> <after>         Posture change between two assessments
  trend <file...>               Project a series of snapshots at the deadline
  portfolio <file...>           Roll several entities up, split systemic from isolated

Produce artifacts
  report <file> --out x.html [--ar]  Self contained HTML report
  export <file> --as md|csv|json|register
  draft [<id>] --out x.md       Starter policy or register, clauses from the checks
  checklist [<role>]            Field checklist for one desk, with tick boxes
  national                      Controls no international certification discharges
  doctor                        Verify catalog integrity
```

Flags: `--fn <GOV|ID|PR|DE|RS|RC|CLD>`, `--phase <1|2|3>`, `--gaps`, `--json`, `--no-cloud`, `--out <file>`, `--date <YYYY-MM-DD>`, `--ar`. **`--ar` works on every command**, and a test runs every command in both languages and fails if either leaks into the other.

```
$ nbcc assess templates/example-assessment.json

Bayan Holding Group assessed 2026-09-01

  Implementation      ███████████████░░░░░░░░░░░  58.4%
  Defensible posture  ████████████████░░░░░░░░░░    60%
  Coverage            ███████████████████████░░░  89.7%

  Band Progressing   0 met · 38 partial · 4 gap · 0 unassessed · 1 excepted
```

Example snapshots for `trend` live in `templates/snapshots/`.

### As a library

```js
import { CONTROLS, assess, buildPlan, renderReport } from 'kuwait-nbcc';

const result = assess(JSON.parse(readFileSync('nbcc-assessment.json', 'utf8')));
console.log(result.scores.implementation, result.findings.length);
```

## 6. Assurance

### Verified against the gazette

Every official string in the catalog is checked against the published Annex by `scripts/verify-against-gazette.py`, which normalises both sides and compares them character for character. As of 3 September 2026, against *Kuwait Al Youm* issue 1785:

- **44/44 control titles** match, including the ampersands and parenthetical qualifiers the Annex prints
- **44/44 minimum requirements** match, including the bullet structure inside GOV-6, PR-1.1, PR-6 and DE-1
- **28/28 purposes** match where the Annex prints one

Two cells (PR-2.1 and CLD-7) wrap such that the PDF text layer interleaves adjacent table columns; both were read against the page by hand and are recorded as known artifacts rather than passed silently. **Appendix A prints no Purpose column**, so the purpose shown for the 16 cloud controls is this project's own summary, tagged `purposeSource: 'editorial'` and marked as a summary wherever it appears.

```bash
pip install pypdf
python3 scripts/verify-against-gazette.py path/to/gazette.pdf
```

### Tested

204 tests, run with `node --test`, hold the arithmetic to hand computed cases (every check met is 100, a partial is worth half, a control marked not applicable leaves the denominator, a valid exception raises the defensible posture and never the implementation), the forecast and portfolio thresholds, the README tables against the catalog, the generated pages, manifest, service worker, sitemap and PDFs against their sources, the subtitles of the film, and the reading back of a saved assessment.

### Arabic that reads as Arabic

- **Meaning is checked, not only style.** Every numeral and every qualifier in an English check ("at least", "annually", "where feasible", "unless", "only") must be present in the Arabic, and every bilingual template carries the same values through both renderings.
- **Written as Arabic, not translated into it.** Checks lead with the verb, interface phrasing avoids calqued English idioms, and terminology follows the wording regional regulators print: توطين البيانات, المسح الأمني, وسائط التخزين الخارجية. The banned literal renderings are asserted in the test suite.
- **Counts agree with the noun they count:** يوم واحد, يومان, 4 أيام, 397 يوما, 200 يوم.
- **Proofread by machine and by hand.** Every Arabic string in the repository was run through the Arabic module of LanguageTool and each finding was reviewed by hand. The tanween it suggests is declined, because the interface sets Arabic without diacritics, and a test keeps it that way.
- **One numeral system and one percent sign per language**, and Arabic typography rather than Latin typography with the direction flipped.
- **The English Annex stays authoritative.** The Arabic requirement is labelled an unofficial translation and never replaces the official text, which sits one click away under **عرض النص الرسمي بالإنجليزية**.

### Untrusted files

An assessment file is treated as hostile. Control characters are stripped at the read boundary, so a name cannot rewrite its own line in a terminal; keys named `__proto__`, `constructor` and `prototype` are skipped; twelve malformed shapes are run through assess, plan, evidence, validation and the report, and none may throw; and the report escapes everything, checked with script, image and SVG payloads in the entity name, the assessor, the owner and an evidence reference, in both languages.

### Accessibility

Every text colour is held to the 4.5 to 1 ratio WCAG AA asks for, in the test suite. Every tab stop shows a visible focus indicator, the skip link is the first stop, tabs and panels reference each other and the arrow keys move along the tabs, there is one `h1` and no skipped heading level, score changes are announced in a polite live region, the notices and the tour are native modal dialogs that take focus when they open and give it back when they close, the arrow keys step through the tour in the direction the page reads, and `prefers-reduced-motion` is honoured.

## 7. Design

**The official colours of the State of Kuwait.** Kuwait Blue (Pantone 286 C), the national colour, carries the mark, the current section, links and focus. The green (347 C), red (186 C) and gold (7407 C) of the State emblem only ever mark a state: met, missing or partial. Where an official colour is too light for small text, its text takes a deeper shade of the same hue.

**The mark is a gate of the old town wall**, which Kuwait built in 1920 and whose gates it kept when the wall came down in 1957. Six merlons stand for the six functions the controls are grouped under, and the closed double door is in the emblem gold. It borrows nothing from the emblem of the State, because this is a readiness aid and not an instrument of the State.

**Set like an instrument of a state.** Amiri, a revival of the Bulaq Press naskh, sets the Arabic title, and Source Serif 4 the Latin. Arabic leads the masthead in both interface languages, because Arabic is the language of the State, and the front matter states its own status: a readiness aid, with no standing before the NCSC.

**The deadline is page furniture.** The 18 month window is the second row of the sticky header, on every tab and in both languages, with today marked on it and the deadline drawn in the flag red.

**The film.** The workbench opens on a short film, *From the 1920 wall to the national controls*. In the summer of 1920 the people of Kuwait built a new town wall in about two months, each quarter building the stretch that faced its homes; the film follows that story to the national controls of 2026. Its pictures were generated with Higgsfield and its sound designed with ElevenLabs, with no narration and no music. The scenes of 1920 are illustrative, not archive footage, and every fact on screen comes from a published source.

## 8. Status and limits

This is a readiness aid. The authoritative text is the Annex as published in *Kuwait Al Youm* issue 1785, and Article 6 makes the English version controlling. Nothing this tool produces is a determination of compliance by NCSC, and no output should be presented as one. Verify against the gazette before relying on it.

The workbench says this itself, in a short notice at each point where it could be taken for more: every visit, the first switch to Arabic, the first printed report and the first downloaded draft. The first opens every time the page does, the other three once on a device, and the footer opens the full disclaimer again at any time.

**Found in both languages.** The English workbench lives at [knbcc.3li.info](https://knbcc.3li.info/) and the Arabic edition at [knbcc.3li.info/ar](https://knbcc.3li.info/ar). Each names the other to search engines, and a sitemap lists both editions and all 42 PDFs, each beside its counterpart in the other language.

## 9. Build

Node 18 or newer. No runtime dependencies.

```bash
git clone https://github.com/SiteQ8/Kuwait-NBCC.git
cd Kuwait-NBCC
node --test test/*.test.js     # 204 tests
node scripts/logo.mjs          # redraw the mark into assets/ and docs/icons/
node scripts/icons.mjs         # render the PNG icons and favicon.ico
node scripts/pdf.mjs           # print the 42 PDFs into docs/pdf
node scripts/build-site.mjs    # rebuild both editions, worker and sitemap
```

`icons.mjs` needs `npm install --no-save sharp` first, and `pdf.mjs` needs Playwright.

The workbench is generated from the same catalog the command line reads, and a test fails if `docs/index.html`, `docs/ar.html`, `docs/manifest.webmanifest`, `docs/sw.js`, `docs/sitemap.xml` or a drawing of the mark falls behind, so the page can never disagree with the tool.

## Licence

MIT. See [LICENSE](LICENSE).

Built by [Ali AlEnezi](https://github.com/SiteQ8).
