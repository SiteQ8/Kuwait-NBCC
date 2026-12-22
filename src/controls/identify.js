// IDENTIFY (ID) controls of the Kuwait NBCC baseline.

export const IDENTIFY = [
  {
    id: 'ID-1',
    fn: 'ID',
    title: 'Asset & Service Inventory',
    titleAr: 'حصر الأصول والخدمات',
    purpose: 'Maintain an up-to-date view of hardware and key services.',
    purposeAr: 'الاحتفاظ بصورة محدثة عن الأجهزة والخدمات الرئيسية.',
    purposeSource: 'annex',
    requirement:
      'Maintain a central electronic inventory of hardware assets (servers, workstations, laptops, network equipment, IoT/OT devices, etc.) and key on-premises services. Record at least: owner, location, purpose, criticality, and lifecycle state (in use, spare, retired). For physical assets, use unique, machine-readable labels (e.g., barcode/QR-style) to support scanning and tracking. At least weekly, review network discovery or similar tools to identify unauthorized devices and either remove, block, or formally approve them.',
        requirementAr:
      'تحفظ الجهة حصرا إلكترونيا مركزيا للأجهزة، ومنها الخوادم ومحطات العمل والحواسيب المحمولة ومعدات الشبكة وأجهزة إنترنت الأشياء والتقنيات التشغيلية وغيرها، وللخدمات الرئيسية داخل المقر، ويسجل فيه على الأقل المالك والموقع والغرض ودرجة الأهمية وحالة الأصل في دورة حياته، أي قيد الاستخدام أو احتياطي أو خارج الخدمة، أما الأصول المادية فتوسم بملصقات فريدة تقرأ آليا مثل الباركود أو رمز الاستجابة السريعة تيسيرا لمسحها وتتبعها، وتراجع الجهة أسبوعيا على الأقل نتائج أدوات اكتشاف الشبكة أو ما شابهها لتعرف الأجهزة غير المصرح بها، ثم تزيلها أو تحجبها أو تعتمدها رسميا.',
checks: [
      'A central electronic inventory of hardware assets is maintained.',
      'The inventory covers servers, workstations, laptops, network equipment and IoT or OT devices.',
      'Key on premises services are recorded in the inventory.',
      'Each asset record captures an owner.',
      'Each asset record captures a location.',
      'Each asset record captures a purpose.',
      'Each asset record captures a criticality rating.',
      'Each asset record captures a lifecycle state of in use, spare or retired.',
      'Physical assets carry unique machine readable labels.',
      'Network discovery output is reviewed at least weekly.',
      'Unauthorized devices found are removed, blocked or formally approved.'
    ],
    checksAr: [
      'يحفظ حصر إلكتروني مركزي للأجهزة.',
      'يشمل الحصر الخوادم ومحطات العمل والحواسيب المحمولة ومعدات الشبكة وأجهزة إنترنت الأشياء أو التقنيات التشغيلية.',
      'الخدمات الرئيسية داخل المقر مسجلة في الحصر.',
      'لكل أصل في الحصر مالك مسجل.',
      'لكل أصل في الحصر موقع مسجل.',
      'لكل أصل في الحصر غرض مسجل.',
      'لكل أصل في الحصر درجة أهمية مسجلة.',
      'لكل أصل في الحصر حالة مسجلة، أي قيد الاستخدام أو احتياطي أو خارج الخدمة.',
      'على الأصول المادية ملصقات فريدة تقرأ آليا.',
      'تراجع نتائج اكتشاف الشبكة أسبوعيا على الأقل.',
      'إذا اكتشفت أجهزة غير مصرح بها أزيلت أو حجبت أو اعتمدت رسميا.'
    ],
    evidence: [
      'Export of the asset inventory showing all mandatory fields',
      'Photographs or samples of asset labels',
      'Weekly discovery review log with disposition per finding',
      'Approval records for devices retained by exception'
    ],
    evidenceAr: [
      'نسخة مصدرة من حصر الأصول تبين الحقول الإلزامية كلها',
      'صور أو عينات من ملصقات الأصول',
      'سجل المراجعة الأسبوعية لنتائج الاكتشاف والإجراء المتخذ في كل منها',
      'سجلات اعتماد الأجهزة التي أبقيت على سبيل الاستثناء'
    ],
    cadence: 'weekly',
    effort: 'high',
    phase: 1,
    appliesWhen: [],
    crosswalk: { csf: ['ID.AM-01', 'ID.AM-02'], cis: ['1.1', '1.2'] }
  },
  {
    id: 'ID-2',
    fn: 'ID',
    title: 'Software & Provider Inventory',
    titleAr: 'حصر البرمجيات ومزودي الخدمة',
    purpose: 'Maintain visibility of software in use and service providers.',
    purposeAr: 'معرفة البرمجيات المستخدمة ومزودي الخدمة باستمرار.',
    purposeSource: 'annex',
    requirement:
      'Maintain a list of authorized software (including version families) and service providers (including cloud and SaaS). At least monthly, review systems for unauthorized software and either remove it or record a documented exception. The list register SHOULD include owner, contact details, service description, criticality, and data sensitivity (which classifications are processed). Review provider information at least annually.',
        requirementAr:
      'تحفظ الجهة قائمة بالبرمجيات المصرح بها وعائلات إصداراتها، وقائمة بمزودي الخدمة ومنهم مزودو الخدمات السحابية والبرمجيات كخدمة، وتراجع الأنظمة شهريا على الأقل بحثا عن برمجيات غير مصرح بها فتزيلها أو تسجل لها استثناء موثقا، وينبغي أن يتضمن السجل المالك وبيانات الاتصال ووصف الخدمة ودرجة الأهمية وحساسية البيانات، أي التصنيفات التي تعالج، وتراجع معلومات المزودين سنويا على الأقل.',
checks: [
      'A list of authorized software is maintained.',
      'The software list records version families.',
      'A list of service providers is maintained and includes cloud and SaaS.',
      'Systems are reviewed at least monthly for unauthorized software.',
      'Unauthorized software found is removed or covered by a documented exception.',
      'The register records an owner for each entry.',
      'The register records contact details for each entry.',
      'The register records a service description for each entry.',
      'The register records criticality for each entry.',
      'The register records which data classifications are processed.',
      'Provider information is reviewed at least annually.'
    ],
    checksAr: [
      'تحفظ قائمة بالبرمجيات المصرح بها.',
      'تبين قائمة البرمجيات عائلات الإصدارات.',
      'تحفظ قائمة بمزودي الخدمة تشمل الخدمات السحابية والبرمجيات كخدمة.',
      'تراجع الأنظمة شهريا على الأقل بحثا عن برمجيات غير مصرح بها.',
      'إذا اكتشفت برمجيات غير مصرح بها أزيلت أو سجل لها استثناء موثق.',
      'يبين السجل مالك كل مدخل.',
      'يبين السجل بيانات الاتصال لكل مدخل.',
      'يبين السجل وصف الخدمة لكل مدخل.',
      'يبين السجل درجة الأهمية لكل مدخل.',
      'يبين السجل تصنيفات البيانات التي تعالج.',
      'تراجع معلومات المزودين سنويا على الأقل.'
    ],
    evidence: [
      'Authorized software list with version families',
      'Monthly unauthorized software scan reports and dispositions',
      'Provider register with the five register fields populated',
      'Dated annual provider review record'
    ],
    evidenceAr: [
      'قائمة البرمجيات المصرح بها مع عائلات الإصدارات',
      'تقارير الفحص الشهري للبرمجيات غير المصرح بها والإجراءات المتخذة',
      'سجل المزودين وحقوله الخمسة مستوفاة',
      'محضر مؤرخ للمراجعة السنوية للمزودين'
    ],
    cadence: 'monthly',
    effort: 'medium',
    phase: 1,
    appliesWhen: [],
    crosswalk: { csf: ['ID.AM-02', 'GV.SC-04'], cis: ['2.1', '2.3', '15.1'] }
  },
  {
    id: 'ID-3',
    fn: 'ID',
    title: 'Data & Account Inventory',
    titleAr: 'حصر البيانات والحسابات',
    purpose: 'Understand what data and accounts exist and who owns them.',
    purposeAr: 'معرفة البيانات والحسابات القائمة ومالكيها.',
    purposeSource: 'annex',
    requirement:
      'Maintain an inventory of critical and sensitive data sets, including classification, location, and business owner. Maintain an inventory of user and service accounts including privileges and last activity. Review accounts at least quarterly. Disable or remove dormant interactive user accounts that have not been used for 90 days, where the technology supports it. Review service accounts at least quarterly to validate continued business need. Ensure high-risk or privileged accounts are clearly identified.',
        requirementAr:
      'تحفظ الجهة حصرا لمجموعات البيانات الحرجة والحساسة يبين تصنيفها وموقعها ومالكها من جهة الأعمال، وحصرا لحسابات المستخدمين وحسابات الخدمة يبين الصلاحيات وآخر نشاط، وتراجع الحسابات كل ثلاثة أشهر على الأقل، وتعطل حسابات المستخدمين التفاعلية الخاملة التي لم تستخدم تسعين يوما أو تزيلها متى كانت التقنية تدعم ذلك، وتراجع حسابات الخدمة كل ثلاثة أشهر على الأقل للتحقق من استمرار الحاجة إليها، وتحدد الحسابات عالية الخطورة أو ذات الصلاحيات الحساسة تحديدا واضحا.',
checks: [
      'An inventory of critical and sensitive data sets is maintained.',
      'Each data set record carries a classification.',
      'Each data set record carries a location.',
      'Each data set record carries a business owner.',
      'An inventory of user and service accounts is maintained.',
      'Account records capture privileges.',
      'Account records capture last activity.',
      'Accounts are reviewed at least quarterly.',
      'Dormant interactive user accounts unused for 90 days are disabled or removed where supported.',
      'Service accounts are reviewed at least quarterly to validate continued business need.',
      'High risk and privileged accounts are clearly identified.'
    ],
    checksAr: [
      'يحفظ حصر لمجموعات البيانات الحرجة والحساسة.',
      'لكل مجموعة بيانات في الحصر تصنيف مسجل.',
      'لكل مجموعة بيانات في الحصر موقع مسجل.',
      'لكل مجموعة بيانات في الحصر مالك من جهة الأعمال.',
      'يحفظ حصر لحسابات المستخدمين وحسابات الخدمة.',
      'تبين سجلات الحسابات الصلاحيات.',
      'تبين سجلات الحسابات آخر نشاط.',
      'تراجع الحسابات كل ثلاثة أشهر على الأقل.',
      'تعطل حسابات المستخدمين التفاعلية التي لم تستخدم تسعين يوما أو تزال حيثما أتاحت التقنية ذلك.',
      'تراجع حسابات الخدمة كل ثلاثة أشهر على الأقل للتحقق من استمرار الحاجة إليها.',
      'الحسابات عالية الخطورة وذات الصلاحيات الحساسة محددة بوضوح.'
    ],
    evidence: [
      'Data set inventory export with classification, location and owner',
      'Account inventory export with privilege and last logon columns',
      'Quarterly account review sign off',
      'Report of accounts disabled under the 90 day dormancy rule'
    ],
    evidenceAr: [
      'نسخة مصدرة من حصر مجموعات البيانات تبين التصنيف والموقع والمالك',
      'نسخة مصدرة من حصر الحسابات تبين الصلاحيات وآخر دخول',
      'محضر معتمد لمراجعة الحسابات كل ثلاثة أشهر',
      'تقرير الحسابات المعطلة وفق قاعدة الخمول تسعين يوما'
    ],
    cadence: 'quarterly',
    effort: 'medium',
    phase: 1,
    appliesWhen: [],
    crosswalk: { csf: ['ID.AM-07', 'PR.AA-01', 'PR.AA-05'], cis: ['3.1', '5.1', '5.3'] }
  }
];

