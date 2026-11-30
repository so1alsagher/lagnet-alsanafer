import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, Download, FileText, Folder, PlayCircle } from 'lucide-react';
import PageShell from './PageShell';
import { SECTIONS, findCourse } from '../data/courses';
import { isFolder, useContent, type MaterialItem, type MaterialLink, type SectionKey } from '../data/content';
import { asset, linkProps } from './utils';

function BookCard({ item }: { item: MaterialLink }) {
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

function MaterialButton({ item, section }: { item: MaterialLink; section: SectionKey }) {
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

// المجلدات قابلة للفتح والطي، وفيها ملفات أو مجلدات تانية (زي الموقع المرجعي).
type RenderCtx = {
  section: SectionKey;
  open: Record<string, boolean>;
  toggle: (path: string) => void;
};

function ItemView({ item, ctx, path }: { item: MaterialItem; ctx: RenderCtx; path: string }) {
  if (!isFolder(item)) {
    return ctx.section === 'book'
      ? <BookCard item={item} />
      : <MaterialButton item={item} section={ctx.section} />;
  }

  const expanded = !!ctx.open[path];
  return (
    <div className={`sm-folder${path.includes('/') ? ' sm-folder-nested' : ''}`}>
      <button
        type="button"
        className="sm-folder-head"
        onClick={() => ctx.toggle(path)}
        aria-expanded={expanded}
      >
        <Folder size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
        <span className="flex-1 font-bold leading-snug">{item.label}</span>
        <span className="sm-count">{item.items.length}</span>
        {expanded
          ? <ChevronDown size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
          : <ChevronLeft size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />}
      </button>
      {expanded && (
        <div className="sm-folder-body">
          {item.items.map((child, i) => (
            <ItemView key={`${path}-${i}`} item={child} ctx={ctx} path={`${path}/${i}`} />
          ))}
        </div>
      )}
    </div>
  );
}

// صفحة المادة: كل الملفات ظاهرة مباشرة (كتب بصور غلاف، ملخصات، ميد، فاينال)
// والضغط على أي ملف بيفتحه للتنزيل بدون ما نروح لصفحة تانية.
export default function CoursePage({ id }: { id: string }) {
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});
  const course = findCourse(id);
  const links = useContent().courses[id] ?? {};

  if (!course) {
    return (
      <PageShell title="المادة غير موجودة">
        <a href="#/materials" className="font-bold underline">رجوع للمواد</a>
      </PageShell>
    );
  }

  const toggle = (path: string) => setOpenFolders((prev) => ({ ...prev, [path]: !prev[path] }));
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
          const ctx: RenderCtx = { section: s.key, open: openFolders, toggle };
          return (
            <section key={s.key} aria-labelledby={`section-${s.key}`}>
              <div className="sm-section-head">
                <h2 id={`section-${s.key}`} className="sm-title text-2xl sm:text-3xl">{s.title}</h2>
                <span className="sm-count">{items.length}</span>
              </div>
              <p className="sm-section-desc">{s.desc}</p>

              <div className={s.key === 'book' ? 'sm-books' : 'sm-materials'}>
                {items.map((item, i) => (
                  <ItemView key={`${s.key}-${i}`} item={item} ctx={ctx} path={`${s.key}-${i}`} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
