import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ClipboardList,
  Download,
  ExternalLink,
  FileText,
  Folder,
  FolderOpen,
  GraduationCap,
  NotebookPen,
  PlayCircle,
  type LucideIcon,
} from 'lucide-react';
import PageShell from './PageShell';
import { SECTIONS, findCourse } from '../data/courses';
import { isFolder, useContent, type MaterialItem, type MaterialLink, type SectionKey } from '../data/content';
import { asset, linkProps } from './utils';

const SECTION_ICONS: Record<SectionKey, LucideIcon> = {
  book: BookOpen,
  notes: NotebookPen,
  videos: PlayCircle,
  midterm: ClipboardList,
  final: GraduationCap,
};

// ربط أغلفة الكتب الموجودة في public/BooksCover بموادها وأسماء الملفات تلقائياً
const COURSE_DEFAULT_COVERS: Record<string, string> = {
  calc1: '/BooksCover/textbook-calculus-101-10th-edition.webp',
  calc2: '/BooksCover/Calculus2-Textbook.webp',
  chemistry: '/BooksCover/Chemistry1-Textbook.webp',
  'chemistry-lab': '/BooksCover/Chemistry-Lab-Manual.webp',
  'physics1-lab': '/BooksCover/Physics-lab.webp',
  'physics2-lab': '/BooksCover/Physics-lab.webp',
  innovation: '/BooksCover/Innovation-Textbook.webp',
  'linear-algebra': '/BooksCover/Linear-Algebra-Anton-12th-Edition.webp',
  programming: '/BooksCover/cpp-course-book.webp',
  'diff-eq1': '/BooksCover/differential-equations-textbook.webp',
  statics: '/BooksCover/engineering-mechanics-statics.webp',
  'technical-writing': '/BooksCover/technical-writing-part-1.webp',
  'arabic-applied': '/BooksCover/textbook-applied-arabic.webp',
  'engineering-economics': '/BooksCover/textbook-engineering-economy.webp',
  'english-applied1': '/BooksCover/textbook-english-101.webp',
  'english-applied2': '/BooksCover/textbook-english-102.webp',
  military: '/BooksCover/textbook-military-science.webp',
  numerical: '/BooksCover/textbook-numerical-methods.webp',
};

function resolveBookCover(courseId: string, label: string, explicit?: string): string | undefined {
  if (explicit) return explicit;
  const low = label.toLowerCase();
  if (courseId === 'linear-algebra') {
    if (low.includes('kolman') || low.includes('كولمان')) return '/BooksCover/Linear-Algebra-Kolman-8th-Edition-Spanish.webp';
    if (low.includes('manga') || low.includes('مانغا')) return '/BooksCover/Linear-Algebra-Manga-Guide.webp';
    if (low.includes('strang') || low.includes('سترانغ')) return '/BooksCover/Linear-Algebra-Strang-4th-Edition.webp';
    return '/BooksCover/Linear-Algebra-Anton-12th-Edition.webp';
  }
  if (courseId === 'programming') {
    if (low.includes('how to program') || low.includes('ديتل')) return '/BooksCover/cpp-how-to-program-7th-edition.webp';
    return '/BooksCover/cpp-course-book.webp';
  }
  if (courseId === 'technical-writing') {
    if (low.includes('اخلاق') || low.includes('ethics')) return '/BooksCover/professional-ethics-part-2.webp';
    return '/BooksCover/technical-writing-part-1.webp';
  }
  if (courseId === 'engineering-operator') {
    if (low.includes('نجار') || low.includes('carpentry')) return '/BooksCover/Book_Workshop-Carpentry-and-Decor.webp';
    if (low.includes('كهرب') || low.includes('electrical')) return '/BooksCover/Book_Workshop-Electrical.webp';
    if (low.includes('خراط') || low.includes('lathe')) return '/BooksCover/Book_Workshop-Lathe-and-Fitting.webp';
    if (low.includes('لحام') || low.includes('welding')) return '/BooksCover/Book_Workshop-Welding.webp';
  }
  return COURSE_DEFAULT_COVERS[courseId];
}

function countItems(items: MaterialItem[]): number {
  let n = 0;
  for (const it of items) {
    if (isFolder(it)) n += countItems(it.items);
    else n += 1;
  }
  return n;
}

function BookCard({ item, courseId }: { item: MaterialLink; courseId: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const cover = resolveBookCover(courseId, item.label, item.coverUrl);

  return (
    <a
      href={item.href}
      {...linkProps(item.href)}
      className="sm-book group"
      title="افتح الكتاب للتنزيل"
    >
      <div className="sm-book-cover">
        {cover && !imgFailed ? (
          <img
            src={asset(cover)}
            alt={item.label}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="sm-book-nocover">
            <span className="sm-book-nocover-icon" aria-hidden="true">
              <BookOpen size={22} strokeWidth={2.2} />
            </span>
            <span className="sm-book-nocover-title">{item.label}</span>
          </div>
        )}
        <span className="sm-book-spine" aria-hidden="true" />
      </div>
      <span className="sm-book-label">{item.label}</span>
      <span className="sm-book-download">
        <Download size={14} strokeWidth={2.5} aria-hidden="true" />
        <span>فتح / تنزيل</span>
      </span>
    </a>
  );
}

function MaterialButton({ item, section }: { item: MaterialLink; section: SectionKey }) {
  const isVideo = section === 'videos';
  const Icon = isVideo ? PlayCircle : section === 'midterm' ? ClipboardList : section === 'final' ? GraduationCap : FileText;

  return (
    <a
      href={item.href}
      {...linkProps(item.href)}
      className={`sm-material${isVideo ? ' sm-material-video' : ''}`}
      title={isVideo ? 'مشاهدة الشرح' : 'افتح الملف للتنزيل'}
    >
      <span className="sm-material-icon" aria-hidden="true">
        <Icon size={18} strokeWidth={2.4} />
      </span>
      <span className="flex-1 font-bold leading-snug">{item.label}</span>
      <span className="sm-material-action" aria-hidden="true">
        {isVideo ? <ExternalLink size={16} strokeWidth={2.4} /> : <Download size={16} strokeWidth={2.4} />}
      </span>
    </a>
  );
}

type RenderCtx = {
  courseId: string;
  section: SectionKey;
  open: Record<string, boolean>;
  toggle: (path: string) => void;
};

function ItemView({
  item,
  ctx,
  path,
  inFolder = false,
}: {
  item: MaterialItem;
  ctx: RenderCtx;
  path: string;
  inFolder?: boolean;
}) {
  if (!isFolder(item)) {
    return ctx.section === 'book' && !inFolder ? (
      <BookCard item={item} courseId={ctx.courseId} />
    ) : (
      <MaterialButton item={item} section={ctx.section} />
    );
  }

  const expanded = !!ctx.open[path];
  const nestedCount = countItems(item.items);

  return (
    <div className={`sm-folder${inFolder ? ' sm-folder-nested' : ''}`}>
      <button
        type="button"
        className="sm-folder-head"
        onClick={() => ctx.toggle(path)}
        aria-expanded={expanded}
      >
        <span className="sm-folder-icon" aria-hidden="true">
          {expanded ? <FolderOpen size={18} strokeWidth={2.4} /> : <Folder size={18} strokeWidth={2.4} />}
        </span>
        <span className="flex-1 font-bold leading-snug">{item.label}</span>
        <span className="sm-count">{nestedCount}</span>
        {expanded ? (
          <ChevronDown size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
        ) : (
          <ChevronLeft size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
        )}
      </button>
      {expanded && (
        <div className="sm-folder-body">
          {item.items.length === 0 ? (
            <p className="sm-folder-empty">لا توجد ملفات داخل هذا المجلد حالياً.</p>
          ) : (
            item.items.map((child, i) => (
              <ItemView
                key={`${path}-${i}`}
                item={child}
                ctx={ctx}
                path={`${path}-${i}`}
                inFolder
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default function CoursePage({ id }: { id: string }) {
  const [openSections, setOpenSections] = useState<Partial<Record<SectionKey, boolean>>>({});
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});

  const course = findCourse(id);
  const links = useContent().courses[id] ?? {};

  const filled = useMemo(() => SECTIONS.filter((s) => (links[s.key] ?? []).length > 0), [links]);

  if (!course) {
    return (
      <PageShell title="المادة غير موجودة" subtitle="تأكد من الرابط أو اختر مادة من صفحة المواد الدراسية.">
        <a href="#/materials" className="sm-back">
          <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          <span>رجوع للخطة الشجرية</span>
        </a>
      </PageShell>
    );
  }

  const toggleSection = (key: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleFolder = (path: string) =>
    setOpenFolders((prev) => ({ ...prev, [path]: !prev[path] }));

  return (
    <PageShell
      title={course.name}
      subtitle="اضغط على أي قسم لفتحه واستعراض ملفاته."
      wide
    >
      <div className="mb-6">
        <a href="#/materials" className="sm-back">
          <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          <span>رجوع للخطة الشجرية</span>
        </a>
      </div>

      {filled.length === 0 ? (
        <div className="sm-panel text-center py-10">
          <p className="text-xl font-extrabold" style={{ color: 'var(--sm-text)' }}>
            لا توجد ملفات مرفوعة لهذه المادة بعد
          </p>
          <p className="mt-2 font-semibold" style={{ color: 'var(--sm-mid)' }}>
            سيتم إضافة الكتب والملخصات وأسئلة السنوات قريباً.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {filled.map((s) => {
            const SectionIcon = SECTION_ICONS[s.key];
            const items = links[s.key] ?? [];
            const sectionCount = countItems(items);
            const isOpen = !!openSections[s.key];
            const ctx: RenderCtx = {
              courseId: course.id,
              section: s.key,
              open: openFolders,
              toggle: toggleFolder,
            };

            return (
              <section key={s.key} className="sm-panel" aria-labelledby={`sec-head-${s.key}`}>
                <button
                  type="button"
                  className={`deg-head deg-toggle${isOpen ? ' is-open' : ''}`}
                  onClick={() => toggleSection(s.key)}
                  aria-expanded={isOpen}
                  aria-controls={`sec-body-${s.key}`}
                >
                  <span className="deg-icon" aria-hidden="true">
                    <SectionIcon size={26} strokeWidth={2.1} />
                  </span>
                  <div className="min-w-0 flex-1 text-start">
                    <h2 id={`sec-head-${s.key}`} className="deg-title">{s.title}</h2>
                    <p className="deg-hint">{s.desc}</p>
                  </div>
                  <span className="deg-meta">
                    <span className="sm-tab-count deg-count">{sectionCount}</span>
                    <ChevronDown
                      size={22}
                      strokeWidth={2.6}
                      className={`deg-chevron${isOpen ? ' is-open' : ''}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div
                  id={`sec-body-${s.key}`}
                  className={`deg-collapse${isOpen ? ' is-open' : ''}`}
                  aria-hidden={!isOpen}
                >
                  <div className="deg-collapse-inner">
                    <div className={`course-drop-body ${s.key === 'book' ? 'sm-books' : 'sm-materials'}`}>
                      {items.map((item, i) => (
                        <ItemView
                          key={`${s.key}-${i}`}
                          item={item}
                          ctx={ctx}
                          path={`${s.key}-${i}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </PageShell>
  );
}
