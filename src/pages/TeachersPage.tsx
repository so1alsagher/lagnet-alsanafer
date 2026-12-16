import { useMemo, useState } from 'react';
import { Atom, BookOpen, Building2, ChevronDown, Search, UserRound, type LucideIcon } from 'lucide-react';
import PageShell from './PageShell';
import LinkList from './LinkList';
import { GROUPS, RANK_LABEL, TEACHERS, teacherSlug, type GroupKey, type Teacher } from '../data/faculty';
import { LIST_TITLES, useContent } from '../data/content';

// تطبيع للبحث: يتجاهل التشكيل والهمزات والتاء المربوطة
const norm = (s: string) =>
  s
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

type Tab = 'all' | GroupKey;

const GROUP_ICONS: Record<GroupKey, LucideIcon> = {
  eng: Building2,
  sci: Atom,
  hum: BookOpen,
};

function Card({ t }: { t: Teacher }) {
  return (
    <li>
      <a className="t-card t-card-link" href={`#/teacher/${teacherSlug(t.name)}`}>
        <span className="t-avatar" aria-hidden="true">
          {t.photo ? (
            <img
              className="t-avatar-img"
              src={t.photo}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fb = e.currentTarget.nextElementSibling as HTMLElement | null;
                if (fb) fb.style.display = 'flex';
              }}
            />
          ) : null}
          <span className="t-avatar-fallback" style={t.photo ? { display: 'none' } : undefined} aria-hidden="true">
            <UserRound size={32} strokeWidth={2} />
          </span>
        </span>
        <span className="t-body">
          <span className="t-name">
            {t.rank === 'prof' ? 'أ.د. ' : t.rank === 'lect' || t.rank === 'ta' ? '' : 'د. '}
            {t.name}
          </span>
          <span className="t-meta">{RANK_LABEL[t.rank]}</span>
          {t.role && <span className="t-role">{t.role}</span>}
        </span>
      </a>
    </li>
  );
}

export default function TeachersPage() {
  const { lists } = useContent();
  const [tab, setTab] = useState<Tab>('all');
  const [q, setQ] = useState('');
  const [openDepts, setOpenDepts] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => {
    const c: Record<Tab, number> = { all: TEACHERS.length, eng: 0, sci: 0, hum: 0 };
    TEACHERS.forEach((t) => (c[t.group] += 1));
    return c;
  }, []);

  const query = norm(q);
  const shown = useMemo(
    () =>
      TEACHERS.filter(
        (t) =>
          (tab === 'all' || t.group === tab) &&
          (!query || norm(`${t.name} ${RANK_LABEL[t.rank]} ${t.dept} ${t.role ?? ''}`).includes(query)),
      ),
    [tab, query],
  );

  const tabs: { key: Tab; label: string }[] = [{ key: 'all', label: 'الكل' }, ...GROUPS.map((g) => ({ key: g.key as Tab, label: g.title }))];

  const toggleDept = (key: string) => setOpenDepts((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <PageShell wide title={LIST_TITLES.teachers} subtitle="أعضاء هيئة التدريس (الدكاترة) في كلية الهندسة التكنولوجية، مقسمين حسب الأقسام.">
      {/* الفلتر فوق مربع البحث */}
      <div className="sm-tabs" role="tablist" aria-label="تصنيف الدكاترة">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className={`sm-tab${tab === t.key ? ' is-active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            <span className="sm-tab-count">{counts[t.key]}</span>
          </button>
        ))}
      </div>

      <div className="t-search">
        <Search size={20} strokeWidth={2.25} className="t-search-icon" aria-hidden="true" />
        <input
          type="search"
          className="sm-input t-search-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث بالاسم أو القسم..."
          aria-label="بحث عن دكتور"
        />
      </div>
      <p className="t-count" aria-live="polite">
        {shown.length} نتيجة
      </p>

      {shown.length === 0 && <p className="py-10 text-center font-semibold">ما في نتائج مطابقة.</p>}

      <div className="flex flex-col gap-6 mt-4">
        {GROUPS.map((g) => {
          const inGroup = shown.filter((t) => t.group === g.key);
          if (!inGroup.length) return null;
          const depts = Array.from(new Set(inGroup.map((t) => t.dept)));
          const GroupIcon = GROUP_ICONS[g.key];

          return (
            <section key={g.key} className="t-group" style={{ marginTop: 0 }} aria-label={g.title}>
              <h2 className="t-group-title">
                {g.title}
                <span className="sm-tab-count">{inGroup.length}</span>
              </h2>
              <div className="flex flex-col gap-4">
                {depts.map((d) => {
                  const deptTeachers = inGroup.filter((t) => t.dept === d);
                  const deptKey = `${g.key}-${d}`;
                  const isOpen = Boolean(query) || Boolean(openDepts[deptKey]);
                  const panelId = `t-dept-${deptKey.replace(/\s+/g, '-')}`;

                  return (
                    <div key={deptKey} className="sm-panel">
                      <button
                        type="button"
                        className={`deg-head deg-toggle${isOpen ? ' is-open' : ''}`}
                        onClick={() => toggleDept(deptKey)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                      >
                        <span className="deg-icon" aria-hidden="true">
                          <GroupIcon size={26} strokeWidth={2} />
                        </span>
                        <div className="min-w-0 flex-1 text-start">
                          <h3 className="deg-title">{d}</h3>
                          <p className="deg-hint">اضغط لعرض أعضاء القسم</p>
                        </div>
                        <span className="deg-meta">
                          <span className="sm-tab-count deg-count">{deptTeachers.length}</span>
                          <ChevronDown
                            size={22}
                            strokeWidth={2.6}
                            className={`deg-chevron${isOpen ? ' is-open' : ''}`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      <div
                        id={panelId}
                        className={`deg-collapse${isOpen ? ' is-open' : ''}`}
                        aria-hidden={!isOpen}
                      >
                        <div className="deg-collapse-inner">
                          <ul className="t-grid pt-2">
                            {deptTeachers.map((t) => (
                              <Card key={`${d}-${t.name}`} t={t} />
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {lists.teachers.length > 0 && (
        <div className="mt-10">
          <h2 className="t-group-title">إضافات أخرى</h2>
          <LinkList items={lists.teachers} />
        </div>
      )}
      <p className="mt-8 text-sm font-semibold" style={{ color: 'var(--sm-mid)' }}>
        المصدر: موقع جامعة البلقاء التطبيقية - صفحات أقسام كلية الهندسة التكنولوجية. القائمة تشمل حملة الدكتوراه فقط وقد تتغير.
      </p>
    </PageShell>
  );
}
