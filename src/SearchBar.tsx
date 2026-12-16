import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Compass, FileText, GraduationCap, Link2, Search, UserRound, X } from 'lucide-react';
import { COURSES, SECTIONS, courseHref, findCourse } from './data/courses';
import { DEGREES, RANK_LABEL, TEACHERS, majorSlug, teacherSlug } from './data/faculty';
import { isFolder, useContent, type MaterialItem, type SectionKey } from './data/content';
import { linkProps } from './pages/utils';

type ResultKind = 'course' | 'major' | 'teacher' | 'material' | 'page' | 'link';

type SearchResult = {
  id: string;
  kind: ResultKind;
  badge: string;
  title: string;
  subtitle?: string;
  href: string;
  searchTitle: string;
  searchFull: string;
};

const norm = (s: string) =>
  s
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const STATIC_PAGES: { title: string; subtitle: string; href: string; keywords: string }[] = [
  { title: 'المواد الدراسية', subtitle: 'الخطة الشجرية وملفات المواد الهندسية المشتركة', href: '#/materials', keywords: 'خطة شجرية كتب ملخصات ميد فاينال' },
  { title: 'التخصصات الجامعية', subtitle: 'تخصصات البكالوريوس الهندسي والتقني والدبلوم', href: '#/majors', keywords: 'هندسة تخصصات بكالوريوس تقني دبلوم' },
  { title: 'امتحانات المستوى', subtitle: 'مواعيد امتحانات المستوى ونماذج للتدرب', href: '#/exams', keywords: 'امتحان مستوى انجليزي عربي حاسوب' },
  { title: 'روابط جامعية', subtitle: 'مواقع جامعية مهمة بمكان واحد', href: '#/uni-links', keywords: 'جامعة البلقاء موقع حساب معدل تقويم دليل الطالب' },
  { title: 'الخريطة الجامعية', subtitle: 'خريطة كلية الهندسة التكنولوجية - البوليتكنك', href: '#/map', keywords: 'خريطة مباني بوابات بوليتكنك' },
  { title: 'اعرف مدرسك', subtitle: 'دليل أعضاء هيئة التدريس والدكاترة', href: '#/teachers', keywords: 'دكاترة مدرسين اساتذة هيئة تدريس' },
  { title: 'مواقع أخرى', subtitle: 'روابط مفيدة لمواقع وخدمات إضافية', href: '#/other-sites', keywords: 'مواقع روابط خدمات' },
  { title: 'من نحن', subtitle: 'التعريف بلجنة السنافر وأهدافها', href: '#/about', keywords: 'لجنة السنافر تواصل تعريف' },
];

const KIND_ICON: Record<ResultKind, typeof Search> = {
  course: BookOpen,
  major: GraduationCap,
  teacher: UserRound,
  material: FileText,
  page: Compass,
  link: Link2,
};

function collectMaterials(
  items: MaterialItem[],
  courseId: string,
  courseName: string,
  sectionTitle: string,
  out: SearchResult[],
  prefix: string,
) {
  items.forEach((item, idx) => {
    if (isFolder(item)) {
      const title = item.label;
      out.push({
        id: `mat-dir-${prefix}-${idx}`,
        kind: 'material',
        badge: 'مجلد مادة',
        title,
        subtitle: `${courseName} • ${sectionTitle}`,
        href: courseHref(courseId),
        searchTitle: norm(title),
        searchFull: norm(`${title} ${courseName} ${sectionTitle}`),
      });
      collectMaterials(item.items, courseId, courseName, `${sectionTitle} / ${item.label}`, out, `${prefix}-${idx}`);
    } else if (item.href) {
      out.push({
        id: `mat-${prefix}-${idx}`,
        kind: 'material',
        badge: sectionTitle,
        title: item.label,
        subtitle: courseName,
        href: item.href,
        searchTitle: norm(item.label),
        searchFull: norm(`${item.label} ${courseName} ${sectionTitle}`),
      });
    }
  });
}

export default function SearchBar({ route }: { route: string }) {
  const content = useContent();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  // أغلق النتائج وشريط الموبايل عند تغير الصفحة
  useEffect(() => {
    setOpen(false);
    setMobileOpen(false);
    setActiveIdx(-1);
  }, [route]);

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveIdx(-1);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  // اختصار لوحة المفاتيح: Ctrl+K أو /
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (window.innerWidth < 640) {
          setMobileOpen(true);
          window.setTimeout(() => mobileInputRef.current?.focus(), 20);
        } else {
          desktopInputRef.current?.focus();
        }
        setOpen(true);
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault();
        if (window.innerWidth < 640) {
          setMobileOpen(true);
          window.setTimeout(() => mobileInputRef.current?.focus(), 20);
        } else {
          desktopInputRef.current?.focus();
        }
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const index = useMemo<SearchResult[]>(() => {
    const out: SearchResult[] = [];

    // 1. المواد الدراسية
    COURSES.forEach((c) => {
      out.push({
        id: `course-${c.id}`,
        kind: 'course',
        badge: 'مادة',
        title: c.name,
        subtitle: 'الخطة الشجرية • ملفات المادة',
        href: courseHref(c.id),
        searchTitle: norm(c.name),
        searchFull: norm(`${c.name} ${c.id}`),
      });
    });

    // 2. التخصصات
    DEGREES.forEach((deg) => {
      deg.majors.forEach((m) => {
        out.push({
          id: `major-${m.id}`,
          kind: 'major',
          badge: deg.title,
          title: m.name,
          subtitle: m.dept,
          href: `#/major/${majorSlug(m.id)}`,
          searchTitle: norm(m.name),
          searchFull: norm(`${m.name} ${m.dept} ${deg.title} ${m.topics.join(' ')} ${m.desc}`),
        });
      });
    });

    // 3. أعضاء هيئة التدريس
    TEACHERS.forEach((t, i) => {
      const prefix = t.rank === 'prof' ? 'أ.د. ' : t.rank === 'lect' || t.rank === 'ta' ? '' : 'د. ';
      const title = `${prefix}${t.name}`;
      out.push({
        id: `teacher-${i}-${t.name}`,
        kind: 'teacher',
        badge: 'مدرّس',
        title,
        subtitle: `${RANK_LABEL[t.rank]} • ${t.dept}`,
        href: `#/teacher/${teacherSlug(t.name)}`,
        searchTitle: norm(title),
        searchFull: norm(`${title} ${t.name} ${t.dept} ${RANK_LABEL[t.rank]} ${t.role ?? ''}`),
      });
    });

    // 4. الصفحات والأقسام + روابط مودل والبوابة
    STATIC_PAGES.forEach((p) => {
      out.push({
        id: `page-${p.href}`,
        kind: 'page',
        badge: 'قسم',
        title: p.title,
        subtitle: p.subtitle,
        href: p.href,
        searchTitle: norm(p.title),
        searchFull: norm(`${p.title} ${p.subtitle} ${p.keywords}`),
      });
    });

    if (content.hub.moodle) {
      out.push({
        id: 'hub-moodle',
        kind: 'link',
        badge: 'منصة',
        title: 'منصة مودل (Moodle)',
        subtitle: 'المواد والمحاضرات والواجبات',
        href: content.hub.moodle,
        searchTitle: norm('منصة مودل moodle'),
        searchFull: norm('منصة مودل moodle محاضرات واجبات'),
      });
    }
    if (content.hub.portal) {
      out.push({
        id: 'hub-portal',
        kind: 'link',
        badge: 'منصة',
        title: 'بوابة الطالب',
        subtitle: 'الخدمات والبيانات الجامعية',
        href: content.hub.portal,
        searchTitle: norm('بوابة الطالب portal'),
        searchFull: norm('بوابة الطالب تسجيل علامات جدول'),
      });
    }

    // 5. ملفات وكتب المواد المضافة في content.json
    Object.entries(content.courses).forEach(([courseId, secMap]) => {
      const course = findCourse(courseId);
      const courseName = course?.name ?? courseId;
      (Object.keys(secMap) as SectionKey[]).forEach((secKey) => {
        const items = secMap[secKey];
        if (!items?.length) return;
        const secTitle = SECTIONS.find((s) => s.key === secKey)?.title ?? secKey;
        collectMaterials(items, courseId, courseName, secTitle, out, `${courseId}-${secKey}`);
      });
    });

    // 6. القوائم الديناميكية
    const listLabels: Record<keyof typeof content.lists, string> = {
      uniLinks: 'رابط جامعي',
      otherSites: 'موقع مفيد',
      exams: 'امتحان مستوى',
      majors: 'تخصص',
      teachers: 'مدرّس',
    };
    (Object.keys(content.lists) as (keyof typeof content.lists)[]).forEach((k) => {
      content.lists[k].forEach((item, idx) => {
        if (!item.href) return;
        out.push({
          id: `list-${k}-${idx}`,
          kind: 'link',
          badge: listLabels[k],
          title: item.label,
          subtitle: item.desc,
          href: item.href,
          searchTitle: norm(item.label),
          searchFull: norm(`${item.label} ${item.desc ?? ''}`),
        });
      });
    });

    return out;
  }, [content]);

  const normalizedQuery = norm(query);

  const results = useMemo(() => {
    if (!normalizedQuery) return [];
    const tokens = normalizedQuery.split(' ').filter(Boolean);
    const scored: { item: SearchResult; score: number }[] = [];

    for (const item of index) {
      if (!tokens.every((tok) => item.searchFull.includes(tok))) continue;
      let score = 1;
      if (item.searchTitle === normalizedQuery) score = 100;
      else if (item.searchTitle.startsWith(normalizedQuery)) score = 60;
      else if (item.searchTitle.includes(normalizedQuery)) score = 40;
      else if (tokens.every((tok) => item.searchTitle.includes(tok))) score = 25;

      // أولوية بسيطة للمواد والتخصصات والدكاترة
      if (item.kind === 'course' || item.kind === 'major') score += 5;
      else if (item.kind === 'teacher' || item.kind === 'page') score += 3;

      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 12).map((s) => s.item);
  }, [index, normalizedQuery]);

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const navigateToResult = (res: SearchResult, idx: number) => {
    setOpen(false);
    setMobileOpen(false);
    setActiveIdx(-1);
    if (/^https?:/i.test(res.href)) {
      linkRefs.current[idx]?.click();
    } else {
      window.location.hash = res.href;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false);
      setMobileOpen(false);
      setActiveIdx(-1);
      e.currentTarget.blur();
      return;
    }
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === 'Enter') {
      const idx = activeIdx >= 0 ? activeIdx : 0;
      const chosen = results[idx];
      if (chosen) {
        e.preventDefault();
        navigateToResult(chosen, idx);
      }
    }
  };

  const renderDropdown = () => {
    if (!open || !normalizedQuery) return null;
    return (
      <div className="sm-search-dropdown" role="listbox" aria-label="نتائج البحث">
        {results.length === 0 ? (
          <div className="sm-search-empty">لا توجد نتائج مطابقة لـ «{query.trim()}»</div>
        ) : (
          <>
            <div className="sm-search-meta">{results.length} نتيجة</div>
            <ul className="sm-search-list">
              {results.map((r, idx) => {
                const Icon = KIND_ICON[r.kind];
                const isActive = idx === activeIdx;
                return (
                  <li key={r.id}>
                    <a
                      ref={(el) => {
                        linkRefs.current[idx] = el;
                      }}
                      href={r.href}
                      {...linkProps(r.href)}
                      role="option"
                      aria-selected={isActive}
                      className={`sm-search-item${isActive ? ' is-active' : ''}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        setOpen(false);
                        setMobileOpen(false);
                        setActiveIdx(-1);
                      }}
                    >
                      <span className="sm-search-item-icon" aria-hidden="true">
                        <Icon size={17} strokeWidth={2.3} />
                      </span>
                      <span className="sm-search-item-body">
                        <span className="sm-search-item-title">{r.title}</span>
                        {r.subtitle && <span className="sm-search-item-sub">{r.subtitle}</span>}
                      </span>
                      <span className="sm-search-badge">{r.badge}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    );
  };

  return (
    <div ref={rootRef} className="sm-search-root">
      {/* شريط البحث للشاشات المتوسطة والكبيرة */}
      <div className="sm-search-box hidden sm:flex">
        <Search size={17} strokeWidth={2.5} className="sm-search-icon" aria-hidden="true" />
        <input
          ref={desktopInputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIdx(-1);
          }}
          onFocus={() => {
            if (query.trim()) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="ابحث عن مادة، تخصص، دكتور..."
          aria-label="بحث في الموقع"
          className="sm-search-input"
        />
        {query && (
          <button
            type="button"
            className="sm-search-clear"
            aria-label="مسح البحث"
            onClick={() => {
              setQuery('');
              setOpen(false);
              setActiveIdx(-1);
              desktopInputRef.current?.focus();
            }}
          >
            <X size={15} strokeWidth={2.6} />
          </button>
        )}
      </div>

      {/* قائمة النتائج للشاشات المتوسطة والكبيرة */}
      <div className="hidden sm:block">{renderDropdown()}</div>

      {/* زر فتح البحث في الموبايل (< 640px) */}
      <button
        type="button"
        className="sm-icon-btn sm:hidden"
        aria-label={mobileOpen ? 'إغلاق البحث' : 'فتح البحث'}
        aria-expanded={mobileOpen}
        onClick={() => {
          setMobileOpen((v) => {
            const next = !v;
            if (next) window.setTimeout(() => mobileInputRef.current?.focus(), 20);
            return next;
          });
        }}
      >
        {mobileOpen ? <X size={19} strokeWidth={2.5} /> : <Search size={19} strokeWidth={2.5} />}
      </button>

      {/* شريط البحث المنسدل للموبايل */}
      {mobileOpen && (
        <div className="sm-mobile-search sm:hidden">
          <div className="sm-search-box sm-search-box-mobile">
            <Search size={17} strokeWidth={2.5} className="sm-search-icon" aria-hidden="true" />
            <input
              ref={mobileInputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
                setActiveIdx(-1);
              }}
              onFocus={() => {
                if (query.trim()) setOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="ابحث عن مادة، تخصص، دكتور..."
              aria-label="بحث في الموقع"
              className="sm-search-input"
            />
            {query && (
              <button
                type="button"
                className="sm-search-clear"
                aria-label="مسح البحث"
                onClick={() => {
                  setQuery('');
                  setOpen(false);
                  setActiveIdx(-1);
                  mobileInputRef.current?.focus();
                }}
              >
                <X size={15} strokeWidth={2.6} />
              </button>
            )}
          </div>
          {renderDropdown()}
        </div>
      )}
    </div>
  );
}
