/*
 * An invented entity about half way through the baseline.
 *
 * A tool full of empty answers shows nothing of what it is for, so the
 * workbench opens this one on request and the command line can write it to a
 * file. The entity does not exist. Its name says so, the report made from it
 * says so on every sheet, and no real body, person or product appears in it.
 *
 * Dates are counted from the day it is opened, so the evidence is as fresh and
 * the work as far off in a year as it is today.
 */

import { CONTROLS, DEFAULT_PROFILE } from './catalog.js';
import { REGULATION } from './regulation.js';

const DAY = 86400000;

const NAME = { en: 'Invented entity for practice', ar: 'جهة مختلقة للتجربة' };
const SECTOR = { en: 'Government body', ar: 'جهة حكومية' };
const ASSESSOR = { en: 'Governance and risk team', ar: 'فريق الحوكمة والمخاطر' };

const OWNERS = {
  cyber: { en: 'Cybersecurity manager', ar: 'مدير الأمن السيبراني' },
  risk: { en: 'Risk manager', ar: 'مدير إدارة المخاطر' },
  data: { en: 'Data office lead', ar: 'مسؤول مكتب البيانات' },
  hr: { en: 'Human resources manager', ar: 'مدير الموارد البشرية' },
  buy: { en: 'Procurement manager', ar: 'مدير المشتريات والعقود' },
  law: { en: 'Legal affairs manager', ar: 'مدير الشؤون القانونية' },
  it: { en: 'IT operations manager', ar: 'مدير عمليات تقنية المعلومات' },
  net: { en: 'Network section head', ar: 'رئيس قسم الشبكات' },
  soc: { en: 'Security operations lead', ar: 'رئيس مركز العمليات الأمنية' },
  media: { en: 'Public relations manager', ar: 'مدير العلاقات العامة' },
  site: { en: 'Facilities manager', ar: 'مدير المرافق' },
  cloud: { en: 'Cloud platform lead', ar: 'مسؤول المنصات السحابية' }
};

const ANSWER = { m: 'met', p: 'partial', g: 'gap', x: 'exception', n: 'na', u: 'unknown' };

/*
 * One line for each control: a letter for each of its checks, who owns it, how
 * many days from the opening its open work is due, and the evidence on file as
 * the number of the artifact, its age in days and the drawer it is kept in.
 */
const LINES = {
  'GOV-1': ['mmmmmmpmm', 'cyber', 45, [[0, 160, 'SEC'], [1, 150, 'SEC'], [2, 150, 'HR'], [3, 34, 'SEC']]],
  'GOV-2': ['mgmmmpgpmmmm', 'risk', 80, [[0, 190, 'POL'], [2, 40, 'GRC']], 'policies'],
  'GOV-3': ['mmmmmpgpmm', 'data', 120, [[0, 120, 'POL'], [1, 96, 'NCSC'], [3, 90, 'DATA']], 'classification'],
  'GOV-4': ['mmpmmgg', 'hr', 95, [[0, 75, 'HR'], [2, 140, 'HR']]],
  'GOV-5': ['mpmmmmpmg', 'risk', 60, [[0, 0, 'GRC'], [1, 0, 'GRC']], 'checklist'],
  'GOV-6': ['mmppppmggpgg', 'buy', 125, [[0, 88, 'PROC'], [2, 52, 'SEC']], 'contracts'],
  'ID-1': ['mpmpppppgpp', 'it', 100, [[0, 12, 'ITAM'], [2, 61, 'ITAM']]],
  'ID-2': ['mmppgpmpgpm', 'it', 100, [[0, 30, 'ITAM'], [2, 42, 'PROC']]],
  'ID-3': ['mppgmpgpggm', 'data', 110, [[1, 48, 'IAM'], [2, 48, 'IAM']]],
  'PR-1': ['mgggppmmppmg', 'it', 130, [[0, 110, 'ITS'], [2, 66, 'ITS'], [3, 40, 'ITS']]],
  'PR-1.1': ['ppmpgpmppgp', 'net', 130, [[0, 72, 'NET'], [1, 25, 'NET'], [2, 31, 'NET']]],
  'PR-1.2': ['mmmggppppgmp', 'soc', 75, [[0, 82, 'SEC'], [1, 18, 'SEC'], [2, 9, 'SEC'], [3, 21, 'ITS']]],
  'PR-2': ['mmmpmmpmpmmxm', 'it', 90, [[0, 28, 'IAM'], [1, 28, 'ITS'], [3, 14, 'IAM']], 'oldsystem'],
  'PR-2.1': ['mmmmmm', 'it', null, [[0, 40, 'POL'], [1, 33, 'ITS'], [2, 33, 'ITS']]],
  'PR-2.2': ['gppmpg', 'it', 125, [[0, 45, 'ITAM']]],
  'PR-3': ['mmgmmpmggpm', 'hr', 95, [[0, 130, 'HR'], [1, 58, 'HR'], [3, 58, 'HR']]],
  'PR-3.1': ['mmpgmpgg', 'media', 85, [[0, 64, 'COM'], [1, 22, 'COM']]],
  'PR-4': ['mmmmmmpmmmpmm', 'soc', 50, [[0, 11, 'SEC'], [1, 37, 'SEC'], [2, 6, 'SEC'], [3, 19, 'SEC']]],
  'PR-4.1': ['mppgpg', 'it', 120, [[0, 51, 'ITS']]],
  'PR-4.2': ['pgmgg', 'it', 120, [[0, 29, 'ITS'], [1, 29, 'ITS']]],
  'PR-5': ['mmmppggpppm', 'it', 85, [[0, 15, 'ITS'], [1, 170, 'ITS'], [2, 60, 'ITS']], 'restore'],
  'PR-6': ['mmmmmmmm', 'site', null, [[0, 200, 'SITE'], [1, 44, 'SITE'], [2, 44, 'SITE'], [3, 112, '']]],
  'DE-1': ['mmppmpmgmpggpg', 'soc', 130, [[0, 20, 'SEC'], [1, 20, 'SEC'], [2, 35, 'SEC']], 'logs'],
  'DE-2': ['mmmmm', 'net', null, [[0, 100, 'NET'], [1, 36, 'NET'], [2, 100, 'NET']]],
  'RS-1': ['mmmmmmpmmmpm', 'soc', 55, [[0, 24, 'SEC'], [1, 24, 'SEC'], [2, 16, 'SEC']], 'channel'],
  'RS-2': ['mmmmpmmppggpg', 'soc', 95, [[0, 90, 'SEC'], [1, 30, 'SEC']]],
  'RC-1': ['mppggpg', 'it', 110, [[0, 180, 'BCP'], [2, 77, 'BCP']]],
  'RC-2': ['ggpggg', 'it', 210, [], 'exercise'],
  'CLD-1': ['mmp', 'buy', 45, [[0, 70, 'PROC'], [2, 70, 'PROC']]],
  'CLD-2': ['mpg', 'risk', 45, [[0, 105, 'PROC'], [1, 105, 'GRC']]],
  'CLD-3': ['ggp', 'law', 100, []],
  'CLD-4': ['mpm', 'law', 70, [[0, 85, 'LAW'], [1, 52, 'SEC']]],
  'CLD-5': ['pgg', 'law', 100, [[0, 85, 'LAW']]],
  'CLD-6': ['ggg', 'law', 210, []],
  'CLD-7': ['ppmmp', 'cloud', 60, [[1, 47, 'CLD']]],
  'CLD-8': ['pggg', 'cloud', 120, [[0, 8, 'CLD']]],
  'CLD-9': ['mmm', 'cloud', null, [[0, 13, 'CLD'], [1, 13, 'CLD'], [2, 27, 'CLD']]],
  'CLD-10': ['ggg', 'cloud', 130, []],
  'CLD-11': ['mmnm', 'cloud', null, [[0, 10, 'CLD'], [1, 63, 'CLD']]],
  'CLD-12': ['mppm', 'cloud', 90, [[0, 41, 'CLD'], [2, 41, 'DATA']]],
  'CLD-13': ['uuuuu', 'cloud', 130, []],
  'CLD-14': ['mmmm', 'cloud', null, [[0, 17, 'CLD'], [1, 17, 'CLD'], [2, 49, 'CLD']]],
  'CLD-15': ['mpng', 'cloud', 120, [[0, 26, 'CLD']]],
  'CLD-16': ['mmmm', 'cloud', null, [[0, 23, 'NET'], [1, 23, 'CLD'], [2, 23, 'NET'], [3, 38, 'SEC']]]
};

const NOTES = {
  policies: {
    en: 'The secure configuration policy and the third party policy are being drafted from the starter documents.',
    ar: 'تكتب سياسة التهيئة الآمنة وسياسة أمن الجهات الخارجية انطلاقا من المسودات الجاهزة.'
  },
  classification: {
    en: 'The classification document has been sent to NCSC. Tagging inside the systems follows its approval.',
    ar: 'رفعت وثيقة التصنيف إلى المركز، ويكتمل وسم البيانات داخل الأنظمة بعد اعتمادها.'
  },
  checklist: {
    en: 'The checklist in use will be sent to NCSC for approval with the first annual record.',
    ar: 'ترسل قائمة التحقق المستخدمة إلى المركز لاعتمادها مع السجل السنوي الأول.'
  },
  contracts: {
    en: 'The time allowed for reporting an incident is added to each contract as it is renewed.',
    ar: 'تضاف مهلة الإبلاغ عن الحوادث إلى كل عقد عند تجديده.'
  },
  oldsystem: {
    en: 'The exception closes when the old system is replaced.',
    ar: 'يغلق الاستثناء حين يستبدل النظام القديم.'
  },
  restore: {
    en: 'The first full restore test covers the main database.',
    ar: 'تشمل أول تجربة استعادة كاملة قاعدة البيانات الرئيسية.'
  },
  logs: {
    en: 'Three systems are still to be connected to the central log platform.',
    ar: 'بقي ربط ثلاثة أنظمة بمنصة السجلات المركزية.'
  },
  channel: {
    en: 'The backup channel has been chosen and has not been tested yet.',
    ar: 'اختيرت القناة البديلة ولم تختبر بعد.'
  },
  exercise: {
    en: 'A tabletop exercise comes first, then a partial restore test.',
    ar: 'يبدأ العمل بتمرين مكتبي ثم اختبار استعادة جزئي.'
  }
};

// The one exception is complete, so it shelters its check until it expires.
const EXCEPTION = {
  'PR-2': {
    days: 170,
    reason: {
      en: 'An old system does not support multi-factor authentication and is due to be replaced.',
      ar: 'نظام قديم لا يدعم المصادقة متعددة العوامل، وقد تقرر استبداله.'
    },
    scope: { en: 'Four administrator accounts on one system', ar: 'أربعة حسابات إدارية على نظام واحد' },
    compensating: {
      en: 'Administrators reach it only through a monitored jump server, and every session is recorded.',
      ar: 'لا يصل إليه المديرون إلا من خادم وسيط مراقب، وتسجل كل جلسة.'
    },
    acceptedBy: { en: 'Director general', ar: 'المدير العام' }
  }
};

const NO_SENSITIVE = {
  en: 'The entity keeps no sensitive data in the cloud.',
  ar: 'لا تحفظ الجهة بيانات حساسة في السحابة.'
};

const iso = (t) => new Date(t).toISOString().slice(0, 10);

/*
 * The invented assessment in one language, as a file in the shape every
 * command reads. The mark `example` is what puts the label on its report.
 */
export function exampleAssessment({ lang = 'en', today = new Date() } = {}) {
  const l = lang === 'ar' ? 'ar' : 'en';
  const now = Math.floor(today.getTime() / DAY) * DAY;
  const end = Date.parse(`${REGULATION.deadline}T00:00:00Z`);
  // Work is due before the deadline however late the example is opened, and
  // once the deadline has passed it is due the same number of days ahead.
  const left = Math.round((end - now) / DAY);
  const ahead = (days) => iso(now + Math.round(left > 0 && left < 285 ? (days * left) / 285 : days) * DAY);

  const controls = {};
  CONTROLS.forEach((c, k) => {
    const [answers, owner, due, evidence, note] = LINES[c.id];
    const entry = {
      owner: OWNERS[owner][l],
      checks: [...answers].map((a) => ANSWER[a]),
      evidence: evidence.map(([item, age, drawer]) => {
        const collected = iso(now - age * DAY);
        return {
          item,
          held: true,
          reference: drawer ? `DMS/${drawer}/${collected.slice(0, 4)}/${String(10 + k * 3 + item).padStart(3, '0')}` : '',
          collected,
          collectedBy: '',
          note: ''
        };
      }),
      targetDate: due === null ? '' : ahead(due),
      notes: note ? NOTES[note][l] : ''
    };
    const ex = EXCEPTION[c.id];
    if (ex) {
      entry.exception = {
        reason: ex.reason[l],
        scope: ex.scope[l],
        compensating: ex.compensating[l],
        riskAccepted: true,
        acceptedBy: ex.acceptedBy[l],
        expiry: iso(now + ex.days * DAY)
      };
    }
    if (answers.includes('n')) entry.na = { justification: NO_SENSITIVE[l] };
    controls[c.id] = entry;
  });

  return {
    nbcc: '1',
    example: true,
    entity: { name: NAME[l], sector: SECTOR[l], contact: '' },
    assessor: ASSESSOR[l],
    assessmentDate: iso(now),
    profile: { ...DEFAULT_PROFILE },
    controls
  };
}

/* The two names the invented entity goes by, so a file that keeps one of them keeps its mark. */
export const EXAMPLE_NAMES = Object.freeze([NAME.en, NAME.ar]);
