import { ArrowRight, Download, FileText, PlayCircle } from 'lucide-react';
import PageShell from './PageShell';
import { SECTIONS, findCourse } from '../data/courses';
import { useContent, type MaterialItem, type SectionKey } from '../data/content';
import { asset, linkProps } from './utils';

function BookCard({ item }: { item: MaterialItem }) {
  return (
    <a
      href={item.href}
      {...linkProps(item.href)}
      className="sm-book group"
      title="افتح الكتاب للتنزيل"
    >
      <div className="sm-book-cover">
        {item.coverUrl ? (
          <img src={asset(item.coverUrl)} alt={item.label} loading="lazy" decoding="async" />
        ) : (
          <span className="sm-book-nocover">لا يوجد غلاف</span>
        )}
        <span className="sm-book-spine" aria-hidden="true" />
      </div>
      <span className="sm-book-label">{item.label}</span>
      <span className="sm-book-download"><Download size={14} /> تنزيل</span>
    </a>
  );
}

function MaterialButton({ item, section }: { item: MaterialItem; section: SectionKey }) {
  const Icon = section === 'videos' ? PlayCircle : FileText;
  return (
    <a
      href={item.href}
      {...linkProps(item.href)}
      className="sm-material"
      title="افتح الملف للتنزيل"
    >
      <Icon size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
      <span className="flex-1 font-bold leading-snug">{item.label}</span>
      <Download size={17} strokeWidth={2.5} className="shrink-0 opacity-60" aria-hidden="true" />
    </a>
  );
}

// صفحة المادة: كل الملفات ظاهرة مباشرة (كتب بصور غلاف، ملخصات، ميد، فاينال)
// والضغط على أي ملف بيفتحه للتنزيل بدون ما نروح لصفحة تانية.
export default function CoursePage({ id }: { id: string }) {
  const course = findCourse(id);
  const links = useContent().courses[id] ?? {};

  if (!course) {
    return (
      <PageShell title="المادة غير موجودة">
        <a href="#/materials" className="font-bold underline">رجوع للمواد</a>
      </PageShell>
    );
  }

  const filled = SECTIONS.filter((s) => (links[s.key] ?? []).length > 0);

  return (
    <PageShell title={course.name} subtitle="كل ملفات المادة هنا — اضغط على أي ملف لفتحه وتنزيله مباشرة." wide>
      <a href="#/materials" className="mb-6 inline-flex items-center gap-2 font-bold no-underline" style={{ color: 'var(--sm-mid)' }}>
        <ArrowRight size={18} strokeWidth={2.5} /> رجوع للخطة الشجرية
      </a>

      {filled.length === 0 && (
        <div className="sm-card sm-card-off" aria-disabled="true">
          <span className="sm-card-title">لا توجد ملفات بعد</span>
          <span className="sm-card-desc">قريباً</span>
        </div>
      )}

      <div className="flex flex-col gap-12">
        {filled.map((s) => {
          const items = links[s.key] ?? [];
          return (
            <section key={s.key} aria-labelledby={`section-${s.key}`}>
              <div className="sm-section-head">
                <h2 id={`section-${s.key}`} className="sm-title text-2xl sm:text-3xl">{s.title}</h2>
                <span className="sm-count">{items.length}</span>
              </div>
              <p className="sm-section-desc">{s.desc}</p>

              {s.key === 'book' ? (
                <div className="sm-books">
                  {items.map((item, i) => <BookCard key={`${item.href}-${i}`} item={item} />)}
                </div>
              ) : (
                <div className="sm-materials">
                  {items.map((item, i) => <MaterialButton key={`${item.href}-${i}`} item={item} section={s.key} />)}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
