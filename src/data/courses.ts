import type { SectionKey } from './content';

/**
 * ====== بيانات المواد (هون بتعدّل) ======
 * كل مادة = سطر واحد: [الرمز, الاسم, x, y, w, h]
 * x,y,w,h = مكان المربع على صورة الخطة بالبكسل (الصورة 1200×896) — الموقع بيحوّلها لنسب تلقائياً.
 *
 * الملفات (كتب، ملخصات، ميد، فاينال) مش هون: بتتعدّل من لوحة الأدمن (#/admin) وبتنحفظ بملف content.json.
 * كل الملفات بتظهر مباشرة داخل صفحة المادة، وأي قسم فاضي بيظهر "قريباً".
 */
export const IMG_W = 1200;
export const IMG_H = 896;
export const PLAN_IMAGE = '/materials.jpg';

export const SECTIONS: { key: SectionKey; title: string; desc: string }[] = [
  { key: 'book', title: 'كتاب المادة وحلولها', desc: 'الكتاب المقرر مع حلول التمارين.' },
  { key: 'notes', title: 'ملخصات وشروحات', desc: 'ملخصات مختصرة وشروحات للمادة.' },
  { key: 'videos', title: 'فيديوهات', desc: 'شروحات فيديو للمادة.' },
  { key: 'midterm', title: 'أسئلة ميد', desc: 'نماذج وأسئلة سنوات سابقة للامتحان النصفي.' },
  { key: 'final', title: 'أسئلة فاينال', desc: 'نماذج وأسئلة سنوات سابقة للامتحان النهائي.' },
];

export type Course = {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

type Row = [string, string, number, number, number, number];

const ROWS: Row[] = [
  ['calc1', 'التفاضل والتكامل 1', 1050, 79, 131, 83],
  ['stats', 'إحصاء واحتمالات', 815, 117, 132, 83],
  ['calc2', 'التفاضل والتكامل 2', 1050, 198, 131, 83],
  ['numerical', 'تقنيات عددية', 1050, 321, 131, 83],
  ['linear-algebra', 'جبر خطي', 897, 321, 131, 83],
  ['diff-eq1', 'معادلات تفاضلية 1', 742, 321, 131, 83],
  ['physics1', 'الفيزياء العامة 1', 1050, 438, 131, 83],
  ['physics1-lab', 'مختبر الفيزياء العامة 1', 742, 437, 131, 84],
  ['statics', 'استاتيكا', 1050, 560, 131, 83],
  ['physics2', 'الفيزياء العامة 2', 900, 560, 131, 83],
  ['physics2-lab', 'مختبر الفيزياء العامة 2', 741, 561, 131, 82],
  ['chemistry', 'الكيمياء العامة', 1051, 670, 131, 83],
  ['chemistry-lab', 'مختبر الكيمياء العامة 1', 741, 666, 131, 84],
  ['computer-remedial', 'حاسوب استدراكي', 559, 77, 141, 83],
  ['engineering-operator', 'مشاغل هندسية', 383, 117, 141, 84],
  ['computer-skills', 'مهارات الحاسوب والتعلم الالكتروني', 559, 198, 141, 83],
  ['engineering-drawing', 'رسم هندسي', 559, 321, 141, 83],
  ['programming', 'البرمجة للمهندسين', 384, 321, 141, 83],
  ['engineering-economics', 'اقتصاد هندسي', 562, 438, 141, 84],
  ['national-education', 'التربية الوطنية', 385, 438, 141, 84],
  ['islamic-culture', 'الثقافة الإسلامية', 559, 562, 141, 82],
  ['rashidun', 'الخلفاء الراشدين', 385, 561, 141, 82],
  ['arabic-remedial', 'عربي استدراكي', 199, 75, 142, 83],
  ['english-remedial', 'انجليزي استدراكي', 30, 75, 144, 83],
  ['arabic-applied', 'عربي تطبيقي', 199, 198, 142, 83],
  ['english-applied1', 'انجليزي تطبيقي 1', 30, 198, 144, 83],
  ['innovation', 'الريادة والابتكار', 206, 319, 141, 85],
  ['english-applied2', 'انجليزي تطبيقي 2', 30, 321, 144, 83],
  ['military', 'علوم عسكرية', 207, 439, 142, 83],
  ['technical-writing', 'الكتابة التقنية والاخلاقيات', 30, 438, 144, 83],
  ['islam-life', 'اسلام وحياة', 207, 557, 144, 83],
  ['traffic-safety', 'السلامة المرورية', 194, 646, 169, 43],
  ['sports-health', 'الرياضة والصحة', 31, 557, 144, 82],
];

export const COURSES: Course[] = ROWS.map(([id, name, x, y, w, h]) => ({ id, name, x, y, w, h }));

// مواد موجودة بالمكتبة الأكاديمية (Google Drive) ومش مرسومة على الخطة الشجرية
export type ExtraCourse = { id: string; name: string };
export const EXTRA_COURSES: ExtraCourse[] = [
  { id: 'agriculture-jordan', name: 'الزراعة في الأردن' },
  { id: 'psychology', name: 'علم النفس' },
];

export const ALL_COURSES: { id: string; name: string }[] = [...COURSES, ...EXTRA_COURSES];

export const courseHref = (id: string) => `#/course/${id}`;
export const findCourse = (id: string) => ALL_COURSES.find((c) => c.id === id);

// ===== تقسيم المواد: مستوى أول / مستوى ثاني / أونلاين (الباقي) =====
const LEVEL1 = ['calc1', 'physics1', 'physics1-lab', 'chemistry', 'chemistry-lab', 'engineering-operator'];
const LEVEL2 = [
  'calc2', 'physics2', 'physics2-lab', 'diff-eq1', 'linear-algebra', 'numerical',
  'technical-writing', 'engineering-economics', 'stats',
];

export type LevelKey = 'level1' | 'level2' | 'online';
export const LEVELS: { key: LevelKey; title: string }[] = [
  { key: 'level1', title: 'المستوى الأول' },
  { key: 'level2', title: 'المستوى الثاني' },
  { key: 'online', title: 'أونلاين' },
];
export const levelOf = (id: string): LevelKey =>
  LEVEL1.includes(id) ? 'level1' : LEVEL2.includes(id) ? 'level2' : 'online';
