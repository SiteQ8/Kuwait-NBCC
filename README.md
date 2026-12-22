<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Kuwait NBCC">
  </picture>
</p>
<!-- /logo -->

# Kuwait NBCC Toolkit

The National Basic Cybersecurity Controls that Kuwait made mandatory in 2026, in Arabic and English, with a way to measure an entity against them. The toolkit keeps the 44 controls of Annex (1) to NCSC Decision No. 2 of 2026 as structured data, scores an entity on each one, puts the remaining work in order up to the legal deadline and writes the report and the documents a regulator can ask for.

Open it at [knbcc.3li.info](https://knbcc.3li.info/), or [in Arabic](https://knbcc.3li.info/ar). The whole field checklist is also a PDF, [in English](docs/pdf/checklist.en.pdf) and [in Arabic](docs/pdf/checklist.ar.pdf).

<div dir="rtl">

أصدر المركز الوطني للأمن السيبراني القرار رقم 2 لسنة 2026 ونشرته جريدة الكويت اليوم في الخامس من أبريل 2026، وعلى الجهات المشمولة به أن تستكمل تطبيق الضوابط الوطنية الأساسية للأمن السيبراني في موعد أقصاه الخامس من أكتوبر 2027.

تجمع هذه الأداة الضوابط الأربعة والأربعين بنصها الرسمي، وتحت كل ضابط البنود التي يسأل عنها المدقق، فتقيس بها الجهة جاهزيتها وترتب ما بقي عليها من عمل، ثم تطبع التقرير وقوائم التحقق ومسودات الوثائق بالعربية والإنجليزية، ولا يغادر شيء من بياناتها المتصفح.

</div>

<img src="assets/readme/workbench-assess.jpg" width="100%" alt="The assessment screen with the shipped example loaded: 58.4 percent implementation, 60 percent defensible posture, and the checks of GOV-1 answered">

*The assessment, with the worked example from `templates/example-assessment.json` loaded.*

| Item | Position |
|---|---|
| Mandate | Decision No. 2 of 2026, Annex (1), issued by the National Cyber Security Center |
| Full compliance due | **2027-10-05**, the close of the 18 month window in Article 7 |
| The baseline | 44 controls across six functions and a cloud appendix |
| Made measurable as | **329 checks** and **164 evidence artifacts** |
| Languages | Arabic and English. The English Annex governs, per Article 6 |
| Where the data lives | In the browser that holds it. Nothing is uploaded, and it works offline |

## The regulation

On 31 March 2026 the National Cyber Security Center of the State of Kuwait issued **Decision No. 2 of 2026**, published on 5 April 2026 in *Kuwait Al Youm*, issue 1785, year 72. It gives the controls legal force under Amiri Decree No. 37 of 2022.

| Element | Detail |
|---|---|
| Instrument | Decision No. 2 of 2026, Annex (1) |
| Authority | National Cyber Security Center (NCSC) |
| Published | 5 April 2026 |
| Compliance due | **5 October 2027**, the end of the 18 month window in Article 7 |
| Authoritative text | The English Annex, per Article 6 |
| Aligned with | NIST CSF 2.0 and CIS Controls v8.1 IG1, named in Annex Section 1 |
| Related | Decision No. 35 of 2023 (Governance Framework), Decision No. 1 of 2025 (Data Classification) |

Article 4 permits a deviation only under a documented exception that carries a risk acceptance and an expiry date, and GOV-5 requires an annual self assessment kept for three years.

## What it answers

| The question | What the toolkit gives | Workbench | Command line |
|---|---|---|---|
| What does each control require? | The official text of every control, broken into checks | The baseline | <code>nbcc&nbsp;show&nbsp;&lt;id&gt;</code> |
| Where do we stand? | Two scores, implementation and defensible posture, with findings | Assess | <code>nbcc&nbsp;assess</code> |
| Can we prove it? | An evidence register that ages on each control's own cadence | Assess | <code>nbcc&nbsp;evidence</code> |
| What next, and by when? | A plan in three phases, ranked by what each control unblocks | Plan | <code>nbcc&nbsp;plan</code> |
| Will we make the deadline? | A forecast from a series of assessments | | <code>nbcc&nbsp;trend</code> |
| Which gaps are group wide? | Several entities rolled up, with systemic gaps apart from isolated ones | | <code>nbcc&nbsp;portfolio</code> |
| What does an existing certification cover? | A crosswalk to NIST CSF 2.0, CIS Controls v8.1 IG1 and ISO 27001 | Crosswalk | <code>nbcc&nbsp;crosswalk</code> |
| Who does what? | Eight field checklists, one for each desk | Documents | <code>nbcc&nbsp;checklist</code> |
| What do we write first? | Twelve starter documents with clauses taken from the checks | Documents | <code>nbcc&nbsp;draft</code> |
| What goes to the board? | A printable report in either language | Assess | <code>nbcc&nbsp;report</code> |

## How it works

### Checks

A paragraph of regulation cannot be scored or tracked. Every control here keeps its official minimum requirement word for word, and beside it sit the single statements an assessor ticks off one at a time. Breaking the requirement into those statements is this project's own work and carries no official standing.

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

Cloud controls leave the scope of an entity that runs no cloud. Nine of the checks ask for more than the Annex states. They are sound practice, so they stay, and they are marked `beyond the Annex` wherever a check is shown.

### Scores

- **Implementation** is what has been built, with a partial answer worth half. An exception never raises it.
- **Defensible posture** adds what is not built but properly excepted, with a written reason, a recorded risk acceptance and an expiry date that has not passed.

The gap between the two is the part of a position that rests on paper, and it is the part that expires. An expired exception falls back to a gap, an exception without a risk acceptance shelters nothing, a check marked not applicable without a written reason raises a high severity finding, and an exception within 90 days of its expiry is shown before it lapses.

### Evidence

GOV-5 requires the record to be kept for three years and produced for NCSC on request, so the register notes what is held, where it lives and when it was collected. Its age is judged against the cadence of the control, because a weekly discovery review and a policy approved every two years do not go stale at the same rate. Each artifact is `held`, `unreferenced`, `stale`, `undated`, `misdated` or `missing`, and controls scored met or partial with nothing recorded to show for them are listed apart from the score.

### Plan

Work is ranked by how much it unblocks, how early its phase falls, how much of it is still open and how little it costs to start. Data classification (GOV-3) comes before backup and cloud encryption because seven other controls depend on it, and the asset inventory (ID-1) comes before central logging because nothing can be logged that has not been listed.

| Phase | Due | Intent |
|---|---|---|
| Establish | 2026-10-05 | Accountability, policy and the inventories everything depends on |
| Engineer | 2027-05-05 | The technical work that needs design, budget and change windows |
| Evidence | 2027-10-05 | Prove the baseline works and assemble the pack |

<img src="assets/readme/workbench-plan.jpg" width="100%" alt="The plan screen: the work that is left against the working days that remain, then each phase ranked by what every control unblocks">

*The plan, set against the working days that remain.*

### Forecast and portfolio

`nbcc trend` fits a straight line through a series of assessments, extends it to 2027-10-05 and returns one of on track, close, behind, stalled or regressing. When the programme is behind it gives the shortfall, the present rate and the rate required, and it flags a recent pace that differs from the average by 25% or more.

`nbcc portfolio` serves a holding group, a ministry with subordinate bodies or an adviser with several clients. A control failing at 60% or more of the entities it applies to is reported as systemic, to be fixed once for the group, and everything else is listed with the entities affected.

### What no certificate covers

Each of the 44 controls maps to ISO 27001, CIS and NIST CSF, which would suggest that an existing certificate covers them all. It does not. Nine of them require an act toward a Kuwaiti authority or compliance with Kuwaiti law:

- alignment with the National Data Classification Framework and submission to NCSC under Decision No. 1 of 2025 (GOV-3, PR-5, CLD-11, CLD-12)
- prioritisation of Kuwaiti nationals in key cyber roles (GOV-4)
- a self assessment on a checklist NCSC issues or accepts (GOV-5)
- notification of incidents to NCSC and triage of its notifications (RS-1, RS-2)
- a cloud provider licensed to operate in the State of Kuwait (CLD-1)

Each is marked `national obligation` wherever the control is read, and `nbcc national` lists them.

## Documents

<img src="assets/readme/worksheets.jpg" width="100%" alt="First pages of the English field checklist, the Arabic field checklist and the Arabic incident response policy draft">

Every sheet is printed from the text the command line writes, and a test fails when the wording moves on without its PDF.

**Field checklists.** Every control belongs to exactly one desk, so once each desk has its sheet all the controls are covered and none is done twice. Who owns what is this project's own reading, and every sheet says so, because GOV-1 is the only place the Annex names a role.

| Role | Controls | Checks | English | Arabic |
|---|---|---|---|---|
| All desks together | 44 | 329 | [PDF](docs/pdf/checklist.en.pdf) | [PDF](docs/pdf/checklist.ar.pdf) |
| IT operations | 12 | 110 | [PDF](docs/pdf/checklist-it-operations.en.pdf) | [PDF](docs/pdf/checklist-it-operations.ar.pdf) |
| Security operations | 7 | 72 | [PDF](docs/pdf/checklist-security.en.pdf) | [PDF](docs/pdf/checklist-security.ar.pdf) |
| Procurement and contracts | 8 | 35 | [PDF](docs/pdf/checklist-procurement.en.pdf) | [PDF](docs/pdf/checklist-procurement.ar.pdf) |
| Leadership and governance | 3 | 30 | [PDF](docs/pdf/checklist-leadership.en.pdf) | [PDF](docs/pdf/checklist-leadership.ar.pdf) |
| Data and records | 4 | 30 | [PDF](docs/pdf/checklist-data-office.en.pdf) | [PDF](docs/pdf/checklist-data-office.ar.pdf) |
| Cloud engineering | 7 | 26 | [PDF](docs/pdf/checklist-cloud.en.pdf) | [PDF](docs/pdf/checklist-cloud.ar.pdf) |
| Human resources | 2 | 18 | [PDF](docs/pdf/checklist-hr.en.pdf) | [PDF](docs/pdf/checklist-hr.ar.pdf) |
| Facilities | 1 | 8 | [PDF](docs/pdf/checklist-facilities.en.pdf) | [PDF](docs/pdf/checklist-facilities.ar.pdf) |

**Starter documents.** GOV-2 names seven policies an entity must hold, GOV-5 wants a dated self assessment record, and 70 of the 164 evidence artifacts are written documents. The drafts are nine policies and three registers, with 279 clauses taken from the checks of 33 controls. Each says on its face that it is a drafting aid with no standing at NCSC.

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

**The report.** `nbcc report entity.json --out report.html` writes one HTML file for the board and the regulator, and `--ar` writes the same report in Arabic, right to left, with the authoritative English under each requirement. Both carry the same numbers. Printed on A4 it runs to about eleven pages, and a control opened on the screen prints open.

**The CIS Controls in Arabic.** For the CIS Controls themselves, CIS publishes the [CIS Controls v8.1.2 Worksheet in Arabic](https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-2-worksheet-arabic), prepared by Ali AlEnezi with the support of the Center for Internet Security. The workbench lists it under **Documents**.

## Using it

### In a browser

The [workbench](https://knbcc.3li.info/) is one page with its fonts and icons beside it, and nothing it loads comes from another site. Browse the baseline, answer the checks, read the plan and download the work as JSON. Everything stays in local storage on the device. It installs from the browser, or on an iPhone with Share and then Add to Home Screen, and opens with no connection.

The first page carries a [guide in six steps](https://knbcc.3li.info/#start): confirm what applies, answer the checks, record the evidence, plan the work that is left, draft the paperwork and keep the dated record. It reads its progress from the saved assessment and marks the next step. A first visit is also offered a tour, which opens each section as it reaches it. The **Tour** button starts it again.

Switching to Arabic turns the whole page right to left, with the requirements, checks, evidence, cadence and effort in Arabic and the official English one click away under each requirement.

<img src="assets/readme/workbench-baseline-ar.jpg" width="100%" alt="The baseline in Arabic, with GOV-1 open: the unofficial translation of the minimum requirement, the link to the official English text, and the checks">

*GOV-1 in Arabic, with the official English one click away.*

The page opens on a short film, *From the 1920 wall to the national controls*. In the summer of 1920 the people of Kuwait built a new town wall in about two months, each quarter building the stretch that faced its homes. The scenes of 1920 are illustrative, not archive footage, and every fact on screen comes from a published source.

### On the command line

Node 18 or newer, with nothing else to install.

```
npx github:SiteQ8/Kuwait-NBCC <command> [options]

Understand the baseline
  catalog                       List all 44 controls
  show <id>                     Full detail of one control, for example: nbcc show PR-2
  search <term>                 Find controls whose text matches a term
  crosswalk [--to csf|cis|iso]  Map the baseline onto other frameworks
  national                      The controls no international certificate covers
  deadline                      Where today sits in the 18 month window

Measure an entity
  init [--out file]             Create a starter assessment file
  assess <file>                 Score an assessment and list gaps
  plan <file>                   Sequenced readiness plan to the deadline
  evidence <file>               Evidence register: what is held, where, how old
  diff <before> <after>         Posture change between two assessments
  trend <file...>               Project a series of assessments at the deadline
  portfolio <file...>           Roll several entities up and separate systemic gaps

Write a document
  report <file> [--out file]    Self contained HTML report
  export <file> --as md|csv|json|register
  draft [<id>] [--out file]     Starter policy or register, clauses from the checks
  checklist [<role>] [--out file]
                                Field checklist for one desk, with tick boxes
  doctor                        Check that the catalog is whole
```

Flags: `--fn <GOV|ID|PR|DE|RS|RC|CLD>`, `--phase <1|2|3>`, `--gaps`, `--missing`, `--stale`, `--json`, `--csv`, `--no-cloud`, `--out <file>`, `--date <YYYY-MM-DD>` and `--ar`, which prints in Arabic on every command but `diff` and `export`.

```
$ nbcc assess templates/example-assessment.json

Example Holding Group assessed 2026-09-01

  Implementation      ███████████████░░░░░░░░░░░  58.4%
  Defensible posture  ████████████████░░░░░░░░░░    60%
  Coverage            ███████████████████████░░░  89.7%

  Band Progressing   0 met, 38 partial, 4 gap, 0 unassessed, 1 excepted
```

Example files for `trend` are in `templates/snapshots/`.

### As a library

```js
import { readFileSync } from 'node:fs';
import { assess } from 'kuwait-nbcc';

const result = assess(JSON.parse(readFileSync('nbcc-assessment.json', 'utf8')));
console.log(result.scores.implementation, result.findings.length);
```

## How it is checked

**Against the gazette.** `scripts/verify-against-gazette.py` compares every official string in the catalog with the published Annex, character for character. As of 3 September 2026, against *Kuwait Al Youm* issue 1785, all 44 titles, all 44 minimum requirements and the 28 purposes the Annex prints match. Two cells (PR-2.1 and CLD-7) wrap so that the text layer of the PDF mixes adjacent columns, so both were read against the page by hand. Appendix A prints no Purpose column, so the purpose shown for the 16 cloud controls is this project's own summary and is marked as one.

```bash
pip install pypdf
python3 scripts/verify-against-gazette.py path/to/gazette.pdf
```

**By tests.** 204 tests hold the arithmetic to cases worked out by hand, the forecast and portfolio thresholds, the tables of this file against the catalog, and the built pages, the sitemap and the PDFs against their sources. For the Arabic they check that every figure and every qualifier of an English check ("at least", "annually", "only") is in its Arabic, and that counts agree with the noun they count.

**Against hostile files.** An assessment file is treated as untrusted. Control characters are stripped when it is read, keys such as `__proto__` are skipped, malformed shapes are run through every command and none may crash it, and the report escapes everything an entity types.

**For access.** Text colours keep the 4.5 to 1 contrast that WCAG AA asks for, every tab stop shows its focus, the arrow keys move along the tabs and through the tour, score changes are announced to a screen reader, and `prefers-reduced-motion` is honoured.

## Limits

This is a readiness aid. The authoritative text is the Annex as published in *Kuwait Al Youm* issue 1785, and Article 6 makes the English version controlling. Nothing the toolkit writes is a determination of compliance by NCSC, and no output should be presented as one. Verify against the gazette before relying on it.

The mark is a gate of the old town wall and not an emblem of the State.

## Building it

```bash
git clone https://github.com/SiteQ8/Kuwait-NBCC.git
cd Kuwait-NBCC
node --test test/*.test.js     # 204 tests
node scripts/logo.mjs          # redraw the mark into assets/ and docs/icons/
node scripts/icons.mjs         # render the PNG icons and favicon.ico
node scripts/pdf.mjs           # print the 42 PDFs into docs/pdf
node scripts/build-site.mjs    # rebuild both editions, the worker and the sitemap
```

`icons.mjs` needs `npm install --no-save sharp` first, and `pdf.mjs` needs Playwright. The page and the command line read the same catalog, and a test fails when a built file falls behind its source.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Kuwait NBCC is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When the gazette carries an amendment, the text of the controls here is compared with it word for word, and every passage of the book that cites what changed is corrected. It adds:

- The nine controls no international certificate covers, such as reporting incidents to the national center (chapter 3, National Cybersecurity Governance)
- What an assessor asks about each of the 44 controls, and the evidence to show for it (chapter 4, Laws, Regulations, and Standards)
- The order of work inside the deadline, with data classification first because seven other controls wait on it (chapter 5, Principles of Security Engineering and Risk)
- What a cloud contract has to say on audit, incident notice and data ownership (chapter 8, Network and Cloud Security, Residency and Sovereignty)

The [About page](https://knbcc.3li.info/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

أداة بالعربية والإنجليزية تقيس بها الجهة جاهزيتها للضوابط الوطنية الأساسية للأمن السيبراني في الكويت، ثم ترتب ما بقي عليها من عمل قبل الخامس من أكتوبر 2027.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

إذا صدر تعديل في الجريدة الرسمية قورن به نص الضوابط هنا حرفا بحرف، ثم صحح في الكتاب كل موضع يستشهد بما تغير.

- ترتيب العمل داخل مهلة القرار، وأوله تصنيف البيانات لأن سبعة ضوابط أخرى تنتظره (الفصل 3، إدارة المخاطر)
- ما يسأل عنه المدقق في كل ضابط من الضوابط الأربعة والأربعين، والدليل الذي يطلبه (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- الضوابط التسعة التي لا تكفي فيها شهادة دولية، كإبلاغ المركز الوطني بالحوادث (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- ما ينص عليه العقد مع مزود السحابة في التدقيق والإخطار بالحوادث وملكية البيانات (الفصل 10، أمن الحوسبة السحابية)

في [صفحة عن الأداة](https://knbcc.3li.info/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT. See [LICENSE](LICENSE).
