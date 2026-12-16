import PageShell from './PageShell';
import PlanSvg from './PlanSvg';
import { asset, linkProps } from './utils';
import { ALL_COURSES, courseHref } from '../data/courses';
import { useContent } from '../data/content';
import { BookOpen, ExternalLink, Library } from 'lucide-react';

/**
 * ====== هون بتعدّل ======
 * CAMPAIGN_IMAGE: صورة الحملة (موجودة بمجلد public). لتبديلها ارفع صورة بنفس الاسم campaign.jpg.
 * CAMPAIGN_HREF: الرابط اللي بيفتح لما حدا يكبس على الصورة. اكتب رابط كامل مثل 'https://...'
 *                لو تركته فاضي ('') بتظهر الصورة بدون رابط.
 */
const CAMPAIGN_IMAGE = '/campaign.jpg';
const CAMPAIGN_HREF = '';
const CAMPAIGN_ALT = 'حملة فيد الطلاب: ساعد الطلاب بعلمك';
const DRIVE_LIBRARY = 'https://drive.google.com/drive/folders/11Y8Ad0LmCeckwM-fDLMShueXkNBtu9A3?usp=sharing';

function countItems(items: any[]): number {
  let n = 0;
  for (const it of items || []) {
    if (it && it.type === 'folder' && Array.isArray(it.items)) n += countItems(it.items);
    else n += 1;
  }
  return n;
}

export default function MaterialsPage() {
  const content = useContent();
  const img = (
    <img
      src={asset(CAMPAIGN_IMAGE)}
      alt={CAMPAIGN_ALT}
      draggable={false}
      className="block h-auto w-full select-none rounded-2xl"
      style={{ boxShadow: '0 10px 30px rgba(18, 48, 107, 0.25)' }}
    />
  );

  return (
    <PageShell
      wide
      title="المواد الدراسية"
      subtitle="المكتبة الأكاديمية كاملة من Google Drive — اضغط على أي مادة لتفتح ملفاتها (كتب، ملخصات، سنوات، شروحات)."
    >
      <section className="sm-card mb-8" style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flex: '1 1 260px' }}>
          <span className="sm-link-icon" aria-hidden="true"><Library size={22} strokeWidth={2.2} /></span>
          <div>
            <h2 className="text-xl font-extrabold" style={{ color: 'var(--sm-navy)' }}>المكتبة الأكاديمية (Google Drive)</h2>
            <p className="font-semibold mt-1" style={{ color: 'var(--sm-mid)' }}>
              كل مواد المشتركة موجودة هون مرتبة داخل الموقع، والمصدر الأصلي متاح كمان على Drive.
            </p>
          </div>
        </div>
        <a className="sm-material" href={DRIVE_LIBRARY} {...linkProps(DRIVE_LIBRARY)}>
          <ExternalLink size={16} strokeWidth={2.4} aria-hidden="true" />
          فتح المكتبة على Drive
        </a>
      </section>

      <PlanSvg maxWidth={1100} />

      <section className="mt-10" aria-labelledby="all-courses-title">
        <div className="sm-section-head">
          <h2 id="all-courses-title" className="sm-title text-2xl sm:text-3xl">كل مواد المكتبة</h2>
          <span className="sm-count">{ALL_COURSES.length}</span>
        </div>
        <p className="sm-section-desc">قائمة كل المواد الموجودة بالمكتبة (بما فيها المواد اللي مش على الخطة الشجرية). اضغط على المادة لفتح ملفاتها.</p>
        <div className="sm-materials mt-4">
          {ALL_COURSES.map((c) => {
            const sections = (content.courses as any)[c.id] || {};
            const total = Object.values(sections).reduce((n: number, items: any) => n + countItems(items as any[]), 0);
            return (
              <a key={c.id} className="sm-material" href={courseHref(c.id)}>
                <BookOpen size={18} strokeWidth={2.4} className="shrink-0" aria-hidden="true" />
                <span className="flex-1 font-bold leading-snug">{c.name}</span>
                <span className="sm-count" aria-label={`${total} ملف`}>{total}</span>
              </a>
            );
          })}
        </div>
      </section>

      <div className="mx-auto mt-12" style={{ maxWidth: 520 }}>
        {CAMPAIGN_HREF ? (
          <a
            href={CAMPAIGN_HREF}
            {...linkProps(CAMPAIGN_HREF)}
            aria-label={CAMPAIGN_ALT}
            className="block rounded-2xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12306b]"
          >
            {img}
          </a>
        ) : (
          img
        )}
      </div>
    </PageShell>
  );
}
