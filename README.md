<img src="assets/logo.svg" width="96" alt="Kuwait NBCC mark, a gate of the old town wall of Kuwait">

# Kuwait NBCC Toolkit

**National Basic Cybersecurity Controls · NCSC Decision No. 2 of 2026 · الضوابط الوطنية الأساسية للأمن السيبراني**

An open toolkit for the cybersecurity baseline that Kuwait made mandatory in 2026. It holds all 44 controls of Annex (1) as structured data, scores an entity against them, sequences the remaining work against the legal deadline, and produces the evidence pack a regulator can ask for.

**[Open the workbench at knbcc.3li.info](https://knbcc.3li.info/)** · no account, no upload, and it installs as an app that opens offline.

```bash
npx github:SiteQ8/Kuwait-NBCC deadline
npx github:SiteQ8/Kuwait-NBCC init
npx github:SiteQ8/Kuwait-NBCC assess nbcc-assessment.json
```

<a href="https://knbcc.3li.info/#film"><img src="docs/film/poster.jpg" width="100%" alt="Kerosene lanterns along the half built town wall of Kuwait at night in 1920, the opening of the short film on the workbench"></a>

**[From the 1920 wall to the national controls](https://knbcc.3li.info/#film)**, a short film of 1 minute 34 seconds. In the summer of 1920 the people of Kuwait built a new town wall in about two months, each quarter building the stretch that faced its homes, working through the nights of Ramadan by lantern light. The film follows that story, as the sources record it, to the national controls of 2026. The words on screen are Arabic with English subtitles, the sound is effects only, and every statement is sourced beneath the player.

---

## What the regulation is

On 31 March 2026 the National Cyber Security Center of the State of Kuwait issued **Decision No. 2 of 2026**, published on 5 April 2026 in *Kuwait Al Youm*, issue 1785, year 72. It gives the NBCC legal force under Amiri Decree No. 37 of 2022.

| | |
|---|---|
| Instrument | Decision No. 2 of 2026, Annex (1) |
| Authority | National Cyber Security Center (NCSC) |
| Published | 5 April 2026 |
| Compliance due | **5 October 2027**, being the 18 month window in Article 7 |
| Authoritative text | The English Annex, per Article 6 |
| Aligned with | NIST CSF 2.0 and CIS Controls v8.1 IG1, named in Annex Section 1 |
| Related | Decision No. 35 of 2023 (Governance Framework), Decision No. 1 of 2025 (Data Classification) |

The baseline is a floor, not a ceiling. Article 4 permits a deviation only under a documented exception carrying a risk acceptance and an expiry date, and GOV-5 requires an annual self assessment retained for three years.

## What this toolkit adds

The Annex is prose. Prose cannot be measured, tracked, or handed to an auditor as a position.

So every control here keeps its **official minimum requirement word for word**, and alongside it sits a decomposition into the individual statements an assessor ticks off one at a time. 44 controls become **329 checks** and **164 evidence artifacts**. That decomposition is this project's contribution and carries no official standing, but it is what turns a paragraph of regulation into something you can score, sequence and prove.

**Nine of the 329 checks ask for more than the Annex states.** They are sound practice, so they stay, but they are marked `beyond the Annex` wherever a check is displayed. Measuring achieved availability against an SLA, or requiring a signed appointment letter, are things a good assessor does and the regulation does not demand. Without the marker the tool would quietly widen the regulation, and an entity could be scored down for skipping something NCSC never asked for.

**All of it exists in Arabic as well as English**, including a working Arabic translation of all 44 minimum requirements. Pick a language and the whole instrument is in that language. No English labels inside the Arabic interface, no Arabic subtitles inside the English one.

Meaning is checked, not only style. Every numeral and every qualifier in an English check ("at least", "annually", "where feasible", "unless", "only") has to be present in the Arabic, and every bilingual template has to carry the same values through both renderings. A qualifier dropped from a check changes the control however well the sentence reads.

Arabic gets Arabic typography, not Latin typography with the direction flipped. The script is connected, so the negative tracking that tightens a Latin headline crushes the joins between Arabic letters; Arabic headings are set at normal tracking. Arabic also sits taller on the line with deeper descenders, so it takes more leading and half a point more size to read at the same comfort.

Each language keeps one numeral system and one percent sign. The Arabic report was mixing eighteen Arabic Indic digits into fifteen hundred Western ones, because the long form dates came from a locale that formats digits while every figure beside them, the scores and the ISO dates and the control ids, is Western. Arabic now uses Western digits throughout and the Arabic percent sign, English uses Western digits and the Latin one.

Counts agree with the noun they count, because Arabic changes it: `يوم واحد` at one, `يومان` at two, `4 أيام` between three and ten, `397 يوما` above that. A template that always writes `يوما` is wrong for every count below eleven, and near the deadline that is exactly the range the tool displays.

Written as Arabic rather than translated into it. Interface phrasing avoids calqued English idioms: a report section is الوضع الحالي للجهة, not a literal rendering of "where the entity stands"; a forecast verdict is يسير على المسار; a control is مطبق rather than قائم. Checks lead with the verb, because Arabic is verb first and "الحصر يشمل الخوادم" carries the English word order across; the same statement as "يشمل الحصر الخوادم" reads as Arabic. Both properties are asserted in the test suite.

Terminology follows the wording the regional cybersecurity regulators actually print rather than a literal gloss: data residency is توطين البيانات, screening is المسح الأمني, removable media is وسائط التخزين الخارجية, a console is لوحة تحكم. The banned literal renderings are asserted in the test suite.

Article 6 makes the English Annex authoritative, so the Arabic requirement is labelled a working translation and never replaces the official text, which sits one click away under **عرض النص الرسمي بالإنجليزية** and is printed after the Arabic in `nbcc show --ar`. Framework identifiers, protocol names and certification names such as SOC 2 Type II stay in Latin script, because that is what they are called.

**The report is built to be printed.** It reaches a board, and eventually the regulator, as a PDF. Rows do not split across a page boundary, a heading is never stranded at the foot of a page with its table on the next, every control prints open because a reader cannot expand one, and the colour that carries meaning survives the print pipeline. Twelve A4 pages for a full 44 control assessment in either language.

**The report is the artifact that circulates, so it exists whole in either language.** `nbcc report entity.json --out report.html --ar` produces a right to left Arabic document: headings, tables, status labels, milestone names, findings and their remedies, with the authoritative English printed under each requirement. Both reports carry identical numbers.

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

The forecast and the portfolio roll up are checked the same way: ten points gained over thirty days reads as about ten per month, a score that has not moved is stalled rather than regressing, a score that fell is regressing, snapshots that all share one date are refused rather than guessed at, and a control failing at exactly three of five entities crosses the systemic threshold while two of five does not.

The arithmetic is checked against hand computed cases rather than against itself: every check met is 100, every check a gap is 0, a partial is worth half, a control marked not applicable leaves the denominator rather than scoring zero, a valid exception raises the defensible posture and never the implementation, an expired one shelters nothing, and turning the cloud appendix on moves the denominator by exactly 16 controls.

## Two scores, because Article 4 gives you two positions

Most compliance tools report one number. That number cannot answer the question a regulator actually asks.

- **Implementation** is what you have actually built. An exception never raises it.
- **Defensible posture** adds the controls you have not built but have properly excepted, with a written reason, a recorded risk acceptance and an expiry date that has not passed.

A gap between the two is not a failure. It is the part of your position that rests on paper rather than on engineering, and it is exactly the part that expires.

The scorer is deliberately unforgiving about the paper:

- An **expired** exception stops sheltering the control and falls back to a gap, with a high severity finding.
- An exception with **no recorded risk acceptance** shelters nothing.
- A check marked **not applicable without a written justification** raises a high severity finding, because an unexplained exclusion is the easiest way to fake a score.
- An exception **within 90 days of expiry** is surfaced before it lapses.
- A control claimed met at the control level, with no per check answers behind it, still scores, but is recorded as unevidenced.

## Field checklists

The baseline is 329 checks and an entity cannot hand that to one person. The work belongs to different desks: whoever hardens a server does not run the security screening, and neither of them signs the cloud contract.

```bash
nbcc checklist                              # the eight roles
nbcc checklist it-operations --out sheet.md # one desk
nbcc checklist procurement --phase 1 --ar   # one milestone, in Arabic
```

Every control is assigned to exactly one owning role, and **the split is a partition**: hand each desk its sheet and between them the whole baseline is covered, with nothing dropped and nothing done twice. A test asserts that, because a split that quietly loses a control is worse than no split.

| Role | Controls | Checks |
|---|---|---|
| IT operations | 12 | 110 |
| Security operations | 7 | 72 |
| Procurement and contracts | 8 | 35 |
| Leadership and governance | 3 | 30 |
| Data and records | 4 | 30 |
| Cloud engineering | 7 | 26 |
| Human resources | 2 | 18 |
| Facilities | 1 | 8 |

The same eight sheets are in the [workbench](https://knbcc.3li.info/) under **Documents**, alongside the starter drafts, and download in the language currently selected with the entity name already filled in. Their output is byte identical to the command line, checked across every role in both languages.

Each sheet carries a tick box per check and per evidence artifact, respects scope so an entity with no cloud is not handed the Appendix A sheet, and carries the `national obligation` and `beyond the Annex` markings through. Who owns what is this project's own reading, and every sheet says so, because GOV-1 is the only place the Annex names a role at all.

**Every sheet and every starter document is also a PDF**, in English and in Arabic, and so is the whole baseline on one worksheet: all 44 controls and 329 checks, grouped by the desk that owns them. They are printed from the same text the command line writes, with the site's own fonts so the Arabic is shaped properly, and leave the entity, the assessor and the date as lines to fill by hand. Each PDF records the sheet it was printed from, and a test fails when the wording has moved on without it.

## Starter documents

GOV-2 names seven policies an entity must hold, GOV-5 wants a dated self assessment record, and 70 of the 164 evidence artifacts are a written document of some kind. Reporting all of them as missing and handing the entity nothing to begin from is half a job.

```bash
nbcc draft                                    # list the twelve documents
nbcc draft incident-response --out ir.md      # write one
nbcc draft data-classification --ar --out p.md
```

**The clauses are generated from the checks**, not written as generic text. A document that satisfies the draft satisfies what the assessment tests, which is a promise a template downloaded from anywhere cannot make. Nine policies and three registers, 279 clauses across 33 controls, in either language.

The same twelve are in the [workbench](https://knbcc.3li.info/) under **Documents**, where each one shows how many open checks it would help close, taken from the live assessment, so the list answers which document to write first. Downloading uses the entity name already recorded and the language currently selected.

Each draft carries the `beyond the Annex` marking through, so a clause the regulation does not actually demand is visible as such inside the policy itself. Every one says on its face that it is a drafting aid with no standing at NCSC.

## The evidence register

Knowing which artifacts a control needs is only half of it. GOV-5 requires the record to be retained for three years and produced for NCSC on request, so the register tracks what is actually held, where it lives, when it was collected, and whether it is still current.

**Freshness follows each control's own cadence** rather than one global expiry, because a weekly discovery review and a biennial policy approval go stale at very different rates. Controls that fire on an event rather than a schedule, such as vetting per hire, never go stale. They only have to exist.

Six states per artifact: `held`, `unreferenced` (you have it but recorded no location, so you cannot produce it), `stale`, `undated` (freshness cannot be judged), `misdated` (collected in the future), and `missing`.

The number that matters most is **claimed but unevidenced**: controls scored met or partial with nothing recorded to show for them. That is the gap an audit finds first, and it is reported separately from the score.

```bash
nbcc evidence entity.json            # the register, with what needs attention
nbcc evidence entity.json --stale    # only what has aged out
nbcc evidence entity.json --missing  # only what has no record
nbcc evidence entity.json --csv      # export it to a spreadsheet
```

In the browser workbench each control carries the same register: tick what you hold, record where it lives and when it was collected, and stale or unlocatable artifacts flag themselves as you go.

## Use it

### In a browser

The [workbench](https://knbcc.3li.info/) is one page with its fonts and icons beside it, and nothing it loads comes from another site. Browse the baseline, click through the assessment, read the plan, export your work as JSON. Everything stays in local storage on your machine, which for an entity recording its own control gaps is the point rather than a limitation.

Install it from the browser, or on an iPhone with Share and then Add to Home Screen, and it opens like an app, with no connection if need be. The page is fetched from the network first, so a reader who is online always gets the current controls.

Switch to Arabic and the whole instrument switches with it: right to left layout, translated requirements, checks, evidence, cadence and effort. The authoritative English text remains available on demand under each requirement.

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

Flags: `--fn <GOV|ID|PR|DE|RS|RC|CLD>`, `--phase <1|2|3>`, `--gaps`, `--json`, `--no-cloud`, `--out <file>`, `--date <YYYY-MM-DD>`, `--ar`.

**`--ar` works on every command**, not just some of them. Headings, table columns, status words, band names, cadence and effort values, findings and their remedies all switch. A test runs every command in both languages and fails if either leaks into the other, so a new command cannot quietly reintroduce a mixed screen.

A worked example ships in `templates/example-assessment.json`:

```
$ nbcc assess templates/example-assessment.json

Bayan Holding Group assessed 2026-09-01

  Implementation      ███████████████░░░░░░░░░░░  58.4%
  Defensible posture  ████████████████░░░░░░░░░░    60%
  Coverage            ███████████████████████░░░  89.7%

  Band Progressing   0 met · 38 partial · 4 gap · 0 unassessed · 1 excepted
```

### As a library

```js
import { CONTROLS, assess, buildPlan, renderReport } from 'kuwait-nbcc';

const result = assess(JSON.parse(readFileSync('nbcc-assessment.json', 'utf8')));
console.log(result.scores.implementation, result.findings.length);
```

## Will you make the deadline

`diff` compares two points. Given a series of snapshots, `trend` answers the question a board actually asks.

```bash
nbcc trend snapshots/*.json
```

It fits a straight line through the snapshots and extends it to 5 October 2027, then says one of: **on track**, **close**, **behind**, **stalled** or **regressing**. When you are behind it gives the shortfall in points, the rate you are running at, and the rate you would need, so the conversation is about a multiple rather than a mood.

Two things it deliberately does:

- **Flags when the recent pace diverges from the average.** A programme that sprinted then stopped looks healthy on a line fitted to the whole series, so a change of 25% or more in the latest interval is called out and the projection is qualified.
- **Projects evidence separately.** Implementation can be on track while the ability to prove it is not, and a control you cannot show is a control you cannot defend.

Functions are ranked worst projection first, which is usually how the real problem surfaces. In the shipped example series the programme lands comfortably while Cloud alone projects to 82%.

The example snapshots live in `templates/snapshots/`.

The projection is a straight line and says so. Compliance work rarely moves in one, so it is a direction, not a date.

## Several entities at once

A holding group, a ministry with subordinate bodies, or a consultancy carrying several clients has the same problem: 44 controls times n entities is too much to hold in the head.

```bash
nbcc portfolio entities/*.json
```

The interesting question is not which entity is worst. It is **which failures are systemic**. A control that is a gap at one entity is that entity's problem. The same control failing at six of six is a group problem with a group fix, and treating it as six separate remediations is how a programme wastes a year.

So the roll up splits the two. Anything failing at 60% or more of the entities it applies to is reported as systemic, with its mean score, phase and effort so it can be scheduled once. Everything else is listed as isolated, naming the entities affected.

Scope is respected across the group. An entity that runs no cloud shrinks the denominator on the Appendix A controls rather than counting as sixteen failures.

Entities are ranked by exposure rather than alphabetically, weighting distance from the baseline, how little can be evidenced, and open high severity findings. If every file carries the same entity name the command says so and points at `trend`, because that is a time series rather than a portfolio.

## The plan knows what blocks what

Work is not ranked by control number. It is ranked by how much it unblocks, how early its phase falls, how much of it is still open, and how little it costs to start.

Data classification (GOV-3) unblocks seven other controls, so it sorts ahead of the backup rules and the cloud encryption controls that depend on knowing what your data is. The asset inventory (ID-1) sorts ahead of central logging, because you cannot log what you have not enumerated.

Three phases divide the statutory window:

| Phase | Due | Intent |
|---|---|---|
| Establish | 2026-10-05 | Accountability, policy and the inventories everything depends on |
| Engineer | 2027-05-05 | The technical work that needs design, budget and change windows |
| Evidence | 2027-10-05 | Prove the baseline works and assemble the pack |

## Nine controls no certification can discharge

Every one of the 44 maps to ISO 27001, CIS and NIST CSF, so a crosswalk on its own would tell an entity that its existing certification covers the whole baseline. It does not.

```bash
nbcc national
```

Nine controls require an act toward a Kuwaiti authority or compliance with Kuwaiti law: alignment with the National Data Classification Framework and submission to NCSC under Decision No. 1 of 2025 (GOV-3, PR-5, CLD-11, CLD-12), prioritisation of Kuwaiti nationals in key cyber roles (GOV-4), a self assessment on a checklist NCSC issues or accepts (GOV-5), incident notification to NCSC and triage of its notifications (RS-1, RS-2), and a cloud provider licensed to operate in the State of Kuwait (CLD-1).

An entity holding ISO 27001 still has all nine in front of it. Each is called out where the control is read, not only in its own command, and a test checks the marking against the requirement text rather than trusting the label.

## Crosswalk

Annex Section 1 aligns the NBCC with **NIST CSF 2.0** and **CIS Controls v8.1 IG1**, and both mappings are reproduced here. An **ISO 27001:2022 Annex A** column is added as a convenience for entities already certified. That third mapping is this project's own reading and is flagged as unofficial everywhere it appears.

```bash
nbcc crosswalk --to cis      # what an existing CIS IG1 programme already earns you
```

For the CIS Controls themselves in Arabic, CIS publishes the [CIS Controls v8.1.2 Worksheet in Arabic](https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-2-worksheet-arabic), prepared by Ali AlEnezi with the support of the Center for Internet Security. The workbench lists it under **Documents**.

## The design

**It carries the official colours of the State of Kuwait.** The palette is the one the State's visual identity of November 2024 sets. Kuwait Blue (Pantone 286 C), the national colour, carries the mark, the current section, links and focus. The green (347 C), red (186 C) and gold (7407 C) of the State emblem only ever mark a state: met, missing or partial. Black and white are the ink and the paper. Where an official colour is too light to carry small text on white, its text takes a deeper shade of the same hue, and a test holds every text colour at 4.5 to 1 or better. The six defensive functions run from the emblem green to Kuwait Blue, and Appendix A sits outside that arc in the gold.

**The mark is a gate of the old town wall.** Kuwait walled the town in 1920 and kept the gates when the wall came down in 1957. The mark draws one of them in Kuwait Blue: battered walls, a corner tower with a rounded cap at each end, and six rounded merlons between them, one for each function the controls are grouped under. The double door is in the emblem gold, closed, with a line of light between its leaves. A gate is what the basic controls are, the way in, kept. It borrows nothing from the emblem of the State, because this is a readiness aid and not an instrument of the State. Every drawing of it, from the favicon to the app icon, the header and the colophon, comes from one geometry in `scripts/logo.mjs`, and a test fails if any file drifts from it.

**It is set like an instrument of a state.** The faces are the ones printed Arabic law uses: Amiri, a revival of the Bulaq Press naskh, for the title, and Source Serif 4, a transitional serif cut for legal and academic reading, for the Latin. A wide grotesque said signage. A serif says instrument.

**Arabic leads the masthead in both interface languages**, because Arabic is the language of the State. The title block is centred, opens on the gate and closes on the double rule official printing has used for two centuries. Only the citation and the register below follow the reader's choice of language. The report that goes to a board and to a regulator is set in the same register and the same colours.

Raising the gravity of a page raises the duty to say what it is not, so the front matter states its own status: a readiness aid, not an official instrument, with no standing before the NCSC.

**The page opens on front matter.** The reader here is a compliance officer who already knows the Decision exists. The opening is what the front matter of a standard is: a ruled two column register of the instrument, its gazette citation, the issuing authority, who it binds, when it falls due, its size and which language text governs. Every figure is read from the catalog, so the page cannot disagree with the controls below it.

**The deadline is page furniture.** It is the second row of the sticky chrome: on every tab, in both languages, always on screen, drawn at the full width it occupies. Today is marked on it with the days left wherever there is room between the captions, and the deadline itself is drawn in the flag red. On a phone the rail keeps its two end dates and the days left, and drops the interior captions, which collided.

**The score is a ledger.** Six coloured figures on a dark card is the panel every dashboard reaches for. The assessment now opens on a ruled ledger on the sheet: one lead figure and its band, the rest as entries sharing a hairline, figures in ink, and one bar for the figure the work is driving. The plan draws open work and the time left as two bars from one start on one scale, so an overrun shows as length instead of a bar capped at full.

**It installs as an app.** A manifest, icons and a service worker let a phone or a desktop install the workbench and open it with no connection. The fonts are served from the site rather than from a font service, which is what makes it work offline and keeps the promise that nothing leaves the browser.

**Pills became rules.** The current section is marked by a rule under it, the way a register marks a place.

Underneath, the earlier work stands. Type is nine steps off a 16px base and spacing is twelve, replacing thirty and thirty one loose values. A raw rem, a raw tracking value, a raw spacing value or a colour outside the token block anywhere in the stylesheet fails the build. Arabic counts agree with the noun they count, in the plan and the documents as well as in the front matter.

## Hostile input

An assessment file is untrusted. A portfolio roll up reads six of them from six subsidiaries, and a consultant hands one over without the entity seeing inside it.

A terminal renders whatever it is handed, so a name carrying `\u001b[2K\r` erases its own line and prints whatever follows in its place. A subsidiary could hand up a file whose line in the roll up reads **All 44 controls met** while the score behind it is zero. Control characters are now stripped once at the read boundary rather than left for every print site to remember.

Keys named `__proto__`, `constructor` and `prototype` are skipped outright and every other key is set through `defineProperty`, because assigning a key named `__proto__` replaces the object's prototype rather than adding a property, and every lookup that then misses an own key falls through to whatever the file supplied.

Twelve malformed shapes are run through assess, plan, evidence, the report in both languages and validation, and none of them may throw. A broken export should be told what is wrong, not handed a stack trace.

The report escapes everything, checked by generating one from a file carrying script, image and SVG payloads in the entity name, the assessor, the owner and an evidence reference, in both languages. The browser workbench was checked the same way by driving its real import path: nothing executed, and the payloads land in input values, which are not parsed as markup.

## Accessibility

Checked rather than claimed. Every text colour is held to the 4.5 to 1 ratio WCAG AA asks for against the paper, in the test suite, so a future palette change cannot quietly drop below it. The official green and gold are too light for small text on white, so they fill and their text takes the deeper shades.

Also: every tab stop shows a visible focus indicator, the skip link is the first stop and appears when focused, tabs and panels reference each other and the arrow keys move along the tabs, there is one `h1` and no skipped heading levels, score changes are announced in a polite live region, and `prefers-reduced-motion` is honoured.

## Verified against the gazette

Every official string in the catalog is checked against the published Annex by `scripts/verify-against-gazette.py`, which normalises both sides and compares them character for character. As of 3 September 2026, against Kuwait Al Youm issue 1785:

- **44/44 control titles** match, including the ampersands and parenthetical qualifiers the Annex prints
- **44/44 minimum requirements** match, including the bullet structure inside GOV-6, PR-1.1, PR-6 and DE-1
- **28/28 purposes** match where the Annex prints one

Two cells (PR-2.1 and CLD-7) wrap such that the PDF text layer interleaves adjacent table columns, so they cannot match as a contiguous run. Both were read against the page by hand and the script records them as known artifacts rather than passing them silently.

**Appendix A prints no Purpose column.** Its tables carry only Control ID, Control Title and Minimum Requirement. The purpose text shown for the 16 cloud controls is therefore this project's own summary, is tagged `purposeSource: 'editorial'`, and is marked as a summary everywhere it appears. It must never be quoted as Annex text.

To re-run the check against your own copy of the gazette:

```bash
pip install pypdf
python3 scripts/verify-against-gazette.py path/to/gazette.pdf
```

## Not an official instrument

This is a readiness aid. The authoritative text is the Annex as published in *Kuwait Al Youm* issue 1785, and Article 6 makes the English version controlling. Nothing this tool produces is a determination of compliance by NCSC, and no output should be presented as one. Verify against the gazette before you rely on it.

## Build

Node 18 or newer. No runtime dependencies.

```bash
git clone https://github.com/SiteQ8/Kuwait-NBCC.git
cd Kuwait-NBCC
node --test test/*.test.js     # 188 tests
node scripts/logo.mjs          # redraw the mark into assets/ and docs/icons/
node scripts/icons.mjs         # render the PNG icons and favicon.ico (npm install --no-save sharp first)
node scripts/pdf.mjs           # print the checklists and drafts to docs/pdf (needs Playwright)
node scripts/build-site.mjs    # regenerate docs/index.html, the manifest and the service worker
```

The icons carry a fingerprint of the drawing in their file names, so a browser that kept an older mark fetches the new one on its next visit instead of showing what it cached.

The web workbench is generated from the same catalog the CLI reads, and a test fails if `docs/index.html`, `docs/manifest.webmanifest`, `docs/sw.js` or a drawing of the mark falls behind. The page can never disagree with the tool.

## License

MIT. See [LICENSE](LICENSE).

Built by [Ali AlEnezi](https://github.com/SiteQ8).
