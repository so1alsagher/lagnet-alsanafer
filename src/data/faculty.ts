/**
 * ====== بيانات كلية الهندسة التكنولوجية - جامعة البلقاء التطبيقية ======
 * المصدر: موقع الجامعة (صفحات الكلية وأقسامها). لتعديل أي اسم أو تخصص عدّل السطر مباشرة.
 * آخر تحديث للهيئة التدريسية: مستخرج من صفحات "الكادر الأكاديمي" على موقع BAU.
 */

// ---------- التخصصات ----------
export type Major = { name: string; dept?: string; isNew?: boolean };
export type DegreeKey = 'bachelor' | 'technical' | 'diploma';

const MECH = 'الهندسة الميكانيكية';
const ELEC = 'الهندسة الكهربائية';
const CIVIL = 'الهندسة المدنية';
const CHEM = 'الهندسة الكيميائية';
const MECHA = 'هندسة الميكاترونكس';

export const DEGREES: { key: DegreeKey; title: string; hint: string; majors: Major[] }[] = [
  {
    key: 'bachelor',
    title: 'بكالوريوس',
    hint: 'برامج البكالوريوس الهندسية',
    majors: [
      { name: 'الهندسة الميكانيكية (عام)', dept: MECH },
      { name: 'هندسة الآلات الحرارية والهيدروليكية', dept: MECH },
      { name: 'هندسة الأوتوترونكس', dept: MECH },
      { name: 'هندسة القوى الكهربائية', dept: ELEC },
      { name: 'هندسة الاتصالات', dept: ELEC },
      { name: 'هندسة الحاسوب', dept: ELEC },
      { name: 'هندسة أنظمة وأمن الشبكات', dept: ELEC },
      { name: 'هندسة الميكاترونكس', dept: MECHA },
      { name: 'هندسة الصناعات الكيميائية', dept: CHEM },
      { name: 'هندسة الطرق والجسور', dept: CIVIL },
      { name: 'الفيزياء', dept: 'العلوم الأساسية العلمية' },
    ],
  },
  {
    key: 'technical',
    title: 'تقني',
    hint: 'برامج البكالوريوس التقني',
    majors: [
      { name: 'تكنولوجيا الطاقة الكهربائية', dept: ELEC },
      { name: 'تكنولوجيا خدمة المركبات الكهربائية والهجينة', dept: MECH },
      { name: 'تكنولوجيا الأنظمة الهيدروليكية في الآلات الثقيلة', dept: MECH },
      { name: 'تكنولوجيا العمارة الداخلية', dept: CIVIL, isNew: true },
    ],
  },
  {
    key: 'diploma',
    title: 'دبلوم',
    hint: 'الدبلوم (الشهادة الجامعية المتوسطة)',
    majors: [
      { name: 'التكييف والتبريد', dept: MECH },
      { name: 'الصيانة الكهروميكانيكية', dept: MECH },
      { name: 'صيانة المركبات الكهربائية والهجينة', dept: MECH },
      { name: 'هندسة النظم الهيدروليكية والآليات الثقيلة', dept: MECH },
      { name: 'تكنولوجيا الطاقة المتجددة', dept: MECH },
      { name: 'الاتصالات وشبكات الحاسوب', dept: ELEC },
      { name: 'تكنولوجيا الطاقة', dept: ELEC },
      { name: 'المعدات والتركيبات الكهربائية', dept: ELEC },
      { name: 'هندسة الذكاء الاصطناعي والروبوتات', dept: ELEC },
      { name: 'هندسة العمارة والتصميم الداخلي', dept: CIVIL },
      { name: 'تكنولوجيا إنشاء وصيانة المباني', dept: CIVIL },
      { name: 'مساحة الطرق وحصر الكميات', dept: CIVIL },
      { name: 'تكنولوجيا الصناعات الكيميائية', dept: CHEM },
      { name: 'تكنولوجيا التحكم الصناعي' },
      { name: 'التكنولوجيا الصناعية المحوسبة' },
      { name: 'هندسة هياكل ومحركات الطائرات' },
      { name: 'هندسة نظم الملاحة والاتصالات في الطائرات' },
    ],
  },
];

// ---------- أعضاء هيئة التدريس ----------
export type GroupKey = 'eng' | 'sci' | 'hum';
export type RankKey = 'prof' | 'assoc' | 'asst' | 'lect' | 'ta' | 'dr';
export type Teacher = { name: string; rank: RankKey; dept: string; group: GroupKey; role?: string; profile?: string };

export const GROUPS: { key: GroupKey; title: string }[] = [
  { key: 'eng', title: 'الأقسام الهندسية (العلمية)' },
  { key: 'sci', title: 'العلوم الأساسية العلمية' },
  { key: 'hum', title: 'العلوم الأساسية الإنسانية' },
];

export const RANK_LABEL: Record<RankKey, string> = {
  prof: 'أستاذ',
  assoc: 'أستاذ مشارك',
  asst: 'أستاذ مساعد',
  lect: 'مدرس',
  ta: 'مدرس مساعد',
  dr: 'دكتور',
};

type Row = [RankKey, string, string?, string?]; // [الرتبة، الاسم، منصب، رابط الملف الأكاديمي]
const make = (group: GroupKey, dept: string, rows: Row[]): Teacher[] =>
  rows.map(([rank, name, role, profile]) => ({
    name,
    rank,
    dept,
    group,
    ...(role ? { role } : {}),
    ...(profile ? { profile } : {}),
  }));

export const teacherSlug = (name: string) => encodeURIComponent(name.trim());

export const findTeacher = (slug: string): Teacher | undefined => {
  const name = decodeURIComponent(slug).trim();
  return TEACHERS.find((t) => t.name === name);
};

export const TEACHERS: Teacher[] = [
  ...make('eng', 'قسم الهندسة الميكانيكية', [
    ['prof', 'عمر بدران', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=nVG3/Srq57xSbaqApgXoEA=='],
    ['prof', 'محمد الحسن', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b4xqVQDP684qLD8oF3L3lQ=='],
    ['prof', 'جمال جابر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=PWKBVSg9tgobekqyVPQjpQ=='],
    ['prof', 'غازي المراحله', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6hSy+KqlpR5b/zJdC0c4WQ=='],
    ['prof', 'ممدوح البصول', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=IwD8DDtiAaGyhy8xzJi50Q=='],
    ['prof', 'فراس القرعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=u6Ge0g/nXywTERGdRG5saQ=='],
    ['prof', 'خليل ابوشقير', 'تكليف قائم بأعمال مدير مركز الرصد البيئي', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qprSp8Z2of9dxOLcvdX9mw=='],
    ['prof', 'محمد الدباس', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kCOqjaVjEwTuH1kdwK8V4g=='],
    ['prof', 'محمد غيث', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=R2j+IVNV+gsGLF4+FUX+cA=='],
    ['prof', 'احمد عيال عواد', 'عميد أكاديمية الامير الحسين بن عبدالله الثاني للحماية المدنية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WDt+Uj2bEm1FRYsKinbsTA=='],
    ['prof', 'عبدالرزاق الشقيرات', 'عميد كلية الهندسة التكنولوجية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=UWYYfMAJIe6pJi2FshZghg=='],
    ['assoc', 'سليمان ابوعين', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RPw9ZVgf94vRNu5UtIH6TQ=='],
    ['assoc', 'وليد المومني', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=aMaIEq8AdcPN1CVklW22rw=='],
    ['assoc', 'ايمن العلاوين', 'تكليفه مدير مركز التطوير وضمان الجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=T2g1cA1+uvpKsbrSh1AQLA=='],
    ['assoc', 'تيسير ابو رحمه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=+TdWG7ltet11h5PkCkxOvA=='],
    ['assoc', 'جميل حداد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=n/RaMutu3iKEl1zbTXo7HQ=='],
    ['assoc', 'فادي الفقس', 'تكليفه مساعد عميد البحث العلمي والابتكار لشؤون لتطوير والجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2/aDRZJCy5ca0JHyrsvL3g=='],
    ['assoc', 'عبدالله عليمات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=i0fLVJmlZuGzI2JwYtE4Aw=='],
    ['assoc', 'حسين المعايطة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=bB4iFve04j1mSPoFjRSogA=='],
    ['asst', 'عبدالسلام الصباغ', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=FKcrhtfXb2Dwgy/AzvZJwQ=='],
    ['asst', 'عمر القرعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=PmKN7tlrQmd9Bkammq5TQw=='],
    ['asst', 'مهند الرواشده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qfWPlzbbujYKrZE77F/ICQ=='],
    ['lect', 'دانا خادم الجامع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DfVeB5JPP4j7HtB1NiTgFw=='],
    ['lect', 'عاصم الكراسنه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=jWBwsfE9nQpkWJwk6LwVyg=='],
    ['lect', 'صخر العقباوى', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=GmuGg8ys2DRQVpCJCPVr/Q=='],
    ['ta', 'عبدالله الجبور', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=cPonGqLLFeU6wmkz9LTaKg=='],
    ['ta', 'هشام المجفت', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Eo1YnZV7ffqcnwJhmOb7vQ=='],
    ['ta', 'محمدنور الشريفين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=+vTNaQJeXY4PXG/Y4VqprQ=='],
    ['ta', 'ابراهيم خريس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=mNvZAaZJDNEDLqHuqgtGkQ=='],
  ]),
  ...make('eng', 'قسم الهندسة الكهربائية', [
    ['prof', 'يوسف الطوس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b3HyrJ5wBQomX5Zb+IDJMA=='],
    ['prof', 'عبدالرحمن الزبيدي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RLYJ9tUmOL0ZdOTqxk/kpQ=='],
    ['prof', 'جميل العزه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ILthC9iDG1Dnp6s/UpWrFA=='],
    ['prof', 'ماجد الدويري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=W8CayB26AdDOzv8vWZlgzw=='],
    ['prof', 'علي الدلابيح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CbEQx6mibvQzdDyq/g7t5w=='],
    ['prof', 'احمد شرادقه', 'نائب عميدكلية الهندسة التكنولوجية للشؤون الادارية والمالية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TERM9I4sNcxh67qws/DlEw=='],
    ['prof', 'بلال ايوب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=XM4qNpkUzDTfLCEBL9nVKQ=='],
    ['prof', 'ايمن الرواشده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qUlh0E7I5goNZxS2a6f6WQ=='],
    ['assoc', 'فاروق الطويل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=9Bieu37g0SnSPsek9SAvyg=='],
    ['assoc', 'رشاد رصرص', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=wOVLwjrf5+Zuog+ktszDMg=='],
    ['assoc', 'انس قطيشات', 'مساعد عميد كلية الهندسة التكنولوجية للتكنولوجيا والذكاء الاصطناعي والتعليم التقني', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Muq0xZz0E3pz4/wvOwtF+w=='],
    ['assoc', 'عماد عوادة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=krdO44dbZT+nQsFTOB8MlA=='],
    ['assoc', 'جهاد عبدالجليل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kmklGJqwP/8soEVLatmw0A=='],
    ['assoc', 'خلف الزيود', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CusJwh9/X5ZJH7HQ1X1HpQ=='],
    ['assoc', 'مهدي نصيرات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=4ZOwQNtXfcIVyXIGZ/g62A=='],
    ['assoc', 'امجد هندي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=mywsBXo/peZHanAVqxDuqQ=='],
    ['asst', 'طارق علاونه', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=a5AHXAWx9gCzeEq8ZcwQgA=='],
    ['asst', 'فايق الربيع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=7GbMBvyTNK6tuTPnCKpl0w=='],
    ['asst', 'اشرف الشرعه', 'تكليفه مساعد عميد كلية الهندسة التكنولوجية للشؤون الطلابية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ngL+GCdzruMxwUN+MtFTPw=='],
    ['asst', 'جودت الكساسبه', 'تكليفه مدير المركز الوطني للتدريب وتأهيل المدربين', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=NX5SiqHBrXFRb2sjosxP7g=='],
    ['asst', 'لؤي السباتين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Ou91IVfpRUHRMvEbral0hw=='],
    ['asst', 'علي محمد علي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I6VEZ95HzewoM99pu8BUAQ=='],
    ['asst', 'عماد النوافعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=oa7hV9vrzfNsGERECLdftg=='],
    ['asst', 'محمد عتوم', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=5kdSLKH7hfrFCydlx/sQsg=='],
    ['asst', 'احمد ابو خضره', 'تكليفه مساعد العميد لشؤون التطوير والتدريب والجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=EGfBlx31A1NGQjj0nmt1sA=='],
    ['lect', 'ياسين الشبول', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6DrT0AVfTHvLcJDMBixc6w=='],
    ['lect', 'انور الفليح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=5b87TAOiKJaKz3JfRyYvbg=='],
    ['lect', 'رفيده شمروخ', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=KfSJJusUivHemtR938nFUA=='],
    ['lect', 'خوله عمر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Ne4+7okafgCCPlGK1SvtIg=='],
    ['lect', 'روز القاسم', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=QXMotFHC4I578gSob8P7kQ=='],
    ['lect', 'مازن ابو زاهر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b1Q9wXRHnjWnlPSC8PDMbg=='],
    ['lect', 'سماح مساعده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Mfuh4h4nxzcnSFMa1JQkiQ=='],
    ['lect', 'نوال الزبن', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TfS/PB86ZNJ7nFt2a0BdVw=='],
    ['lect', 'سارا العمري', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=tnq7n7lH7kvORrKr72aJDQ=='],
    ['ta', 'مازن حمدان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=/776gs6YBUZNJit3pTWvnQ=='],
    ['ta', 'بسام صبيح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WBxjeE70Z/7N/upFweasQw=='],
    ['ta', 'عبدالله الزعبي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=23uC7uHFepCHdglENWjqOA=='],
    ['ta', 'صفاء المقبل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=3k4Fmt03HWCLHs4MB7DXNA=='],
    ['ta', 'الفيرا الدويري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=EmQfXjf9f9V/wzKPxK0eDQ=='],
  ]),
  ...make('eng', 'قسم الهندسة المدنية', [
    ['prof', 'زياد ابوحمته', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2mVd2VhL7Cnl7ScpDkd4Ew=='],
    ['prof', 'وليد بني سلامه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vGL/tKygKvVx5rPsiQpbFQ=='],
    ['prof', 'رائد الشرع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RNRpng+jRGmnAIlCRuGGaA=='],
    ['prof', 'نافذ عبدالهادي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=98QlIAAb5R9UVOlzlkzh7w=='],
    ['prof', 'محمد عواد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=OO7IHqcs356wsau5LgU0mA=='],
    ['prof', 'امجد ياسين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=luNF/WzPIybslZtcldu5tg=='],
    ['assoc', 'عمر قطيشات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=D1TFYf5GLMuWcKE0oInQOg=='],
    ['assoc', 'عيد السهاونه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1MFxcn+MNFT0hxP1Qls/+Q=='],
    ['assoc', 'جمال العدوان', 'تكليفه مدير دائرة الهندسة في وحدة اللوازم والاشغال', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=d05Vn7W5AFrLHE+U8Fp/zw=='],
    ['assoc', 'احمد ملكاوي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=gU1H+jHkRbVn1XMgyOR6UQ=='],
    ['asst', 'دانا ابو ديه', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I2dmOxaaPhcKw2czkFWeNw=='],
    ['asst', 'فاروق مرقه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=jrnByQeZsTJ5so+BTPkmNw=='],
    ['asst', 'يسرى الحديدى', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=9cTHOBOKwadLXFxe+zRJdQ=='],
    ['lect', 'اماني الطعامسه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=cf30VJ1uS0RuHAnV0qDDNA=='],
    ['lect', 'سلام الكساسبة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1mEQ1hVp3q3By0vfSWCrFg=='],
    ['lect', 'دانا عبد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DEytxmjKNFhDOaZSJljHZg=='],
    ['lect', 'اسلام الخرابشة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=/IW0Wa8R0CZy1MteVCumDQ=='],
    ['lect', 'علي المحاميد', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=SUDsEL53ZAQ/GOdqVev2PQ=='],
    ['lect', 'الاء ابو رمان', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=l307cf6WMZdirU0fnhVpmg=='],
    ['lect', 'انس الزيود', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2b3P2TmWTz3KLvAa+RQuMA=='],
    ['lect', 'رهف الحناقطه', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=VcuLU9+164bDaG5A6E3Hsg=='],
    ['ta', 'هدى قبلان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ym+M7QGivUgp1MYqpce0Gg=='],
  ]),
  ...make('eng', 'قسم الهندسة الكيميائية', [
    ['dr', 'زكريا القضاه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kXALbkxHoJBAdoyib4FyrQ=='],
    ['prof', 'وعيد عمر', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Up6ZzSsxlyx5NmQk6yREaw=='],
    ['prof', 'محمد ابوديه معتوق', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=yNS0A2QVFUraQlM0l92/SQ=='],
    ['prof', 'احمد شواقفه', 'نائب عميد كلية الهندسة التكنولوجية للشؤون الاكاديمية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qMH5uZ1sYxr5r/bWJi5clA=='],
    ['prof', 'مازن ابوخضر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=nYysYqEZz14n/cw6UDEkBA=='],
    ['prof', 'زيد العنبر', 'نائب رئيس للشؤون الاكاديمية والتعليم التقني', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Kh8AJVLCe0BtGEL5VnAl2A=='],
    ['prof', 'عمر العايد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1ouifUY4NlK6efX8qMx/lw=='],
    ['assoc', 'بنان هديب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=0dAb0wqh8TLhjZ8mJu2gEg=='],
    ['assoc', 'ابراهيم سليمان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=z5YYWOxdwKAt1l2e21WRbg=='],
    ['asst', 'انشراح دعنا', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=VjjFXDx9AXQXSXuG1R0cjw=='],
    ['asst', 'مها الرجبي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=8St3DY5d+574rmTD9Xv8fw=='],
    ['asst', 'اسماء عيسخان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=73Rd3DtC4XHAey5aXC55Iw=='],
    ['lect', 'ياسر عبدالهادي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=YejL/ze5/qNN9P3NLHA/8w=='],
    ['ta', 'بسام ملكاوي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vRxA8lMHgxhu8HH5hSoONQ=='],
  ]),
  ...make('eng', 'قسم هندسة الميكاترونكس', [
    ['prof', 'مهدي الشماسين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=c4KSnlHknetOWwNuA9Se2w=='],
    ['prof', 'زائر ابو حمور', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=AaDVXwdZivf2v/acWQe1qw=='],
    ['prof', 'طارق يونس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CNicmh+lJBUgJG4foBvNBg=='],
    ['prof', 'ابراهيم العدوان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vhuyGn/xWwW9c2c01JNfUA=='],
    ['assoc', 'محمد الخوالده', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=p6HtnwPXIBV+LZ5C0Yc6aQ=='],
    ['assoc', 'غازي القريوتي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=rgAu14+i/Aujob79o0M27g=='],
    ['assoc', 'محمد خريسات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Gt0B03+CiqffD7jiLosDUA=='],
    ['lect', 'زياد الاسمر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=4L4UbM1fuA48zTr4/RKJ3w=='],
    ['lect', 'منذر كنعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Pg9LJOKGsoeM5S+P/4nxeQ=='],
  ]),
  ...make('sci', 'قسم العلوم الأساسية العلمية', [
    ['prof', 'زياد العليمات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=J+eanuTbXY1D+AOXIm6iuQ=='],
    ['prof', 'جعفر العمري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=FypJwcKrFenmjlgMEFPivw=='],
    ['prof', 'مفلح الحميديين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=0YXT2rLoBwaTymY7rYVVcg=='],
    ['prof', 'منصور نواصره', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TxKjlc4bvPmTSpRfyBEzzg=='],
    ['prof', 'علي الشوابكه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=B9Wctiu3bpZxp2tDTX9rbw=='],
    ['prof', 'محمد ناصر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Q3VK4oFgmEpqYXTS4bsCRg=='],
    ['prof', 'غالب جمعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=POuOrTYPQdqeUfzHVtBzVQ=='],
    ['assoc', 'وسن ال غربه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I/8JUcynKHEpiQEwdIFF4A=='],
    ['assoc', 'عمر بدير', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=zOUQ8K8zQwXfpKgwXoI2Tw=='],
    ['assoc', 'عمر العبيدات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=t/kH3cIJopHS6SA06Lzdhw=='],
    ['assoc', 'مأمون الحرايزه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WYCQvKqoj5kRKsuAijeH+Q=='],
    ['asst', 'سكينه الرواشده', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=h4ofbbnNp6VS+3m+HRHEwA=='],
    ['asst', 'ايمان ابو التين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DcL2w5ZhKuxapUf2yTLrHg=='],
    ['asst', 'ريم دبايبه', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=HFtrHNdkKW0OR4PDwXkqgA=='],
    ['lect', 'شادي شواقفه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=7uazB30e2Q5gFmyNk4sPiw=='],
    ['lect', 'عمار عيسى', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=BXO0dyYfoou9b6jqr/utRA=='],
    ['lect', 'كامل فليفل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kzJfsBPK1kB9PTBiQlx1jA=='],
    ['lect', 'هبه العمايره', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qRkcfAKClbTbHd4f6NrwSg=='],
    ['ta', 'احمد ابوزايد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6PAKUqu4Hmbp0yBfd6+hCw=='],
  ]),
  ...make('hum', 'قسم العلوم الأساسية الإنسانية', [
    ['prof', 'احمد الربابعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Y2BzQ/mn4Rh1ptC2sh6Ufg=='],
    ['prof', 'احمد النعيمي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=QEzJbfRsKJygKJ+Frr7vgQ=='],
    ['prof', 'عبدالرحمن الفواز', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=MiooAzn8r0kzbrx6uErT4g=='],
    ['prof', 'نايف الجبور', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=wbvYFHoeE020Df0IHCSlyA=='],
    ['assoc', 'محمد خطاب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Yxr6o3X9xY+X0BdEUpko1Q=='],
    ['assoc', 'محمد الذنيبات', 'رئيس قسم اكاديمي', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kwBHiJDpOldeaTZegMYXCw=='],
    ['assoc', 'ايمان القبيلات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=HWhFq+8PZxTs2Zp9g88xJA=='],
    ['lect', 'نبيهه الشروع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=eIP6lpxy9cHyEFjGLIMFew=='],
    ['lect', 'نضال المساعيد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=UvxTsIjKLAJyjqM61hdCdw=='],
    ['ta', 'كوثر الرقاد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=zOtvOzZmkY4BuAQttklW0A=='],
  ]),
];
