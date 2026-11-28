import { useState } from 'react';
import { Search } from 'lucide-react';
import PageShell from './PageShell';
import PlanSvg from './PlanSvg';
import LinkList from './LinkList';
import { COURSES, LEVELS, courseHref, levelOf } from '../data/courses';

export default function MaterialsPage() {
  const [q, setQ] = useState('');
  const query = q.trim();
  const shown = COURSES.filter((c) => !query || c.name.includes(query));

  return (
    <PageShell
      wide
      title="المواد الدراسية"
      subtitle="اضغط على المادة من الخطة الشجرية لتفتح صفحتها."
    >
      <PlanSvg maxWidth={1100} />

      <h2 className="sm-title mb-3 mt-10 text-3xl">كل المواد</h2>
      <div className="mb-4 flex items-center gap-3 sm-input" style={{ borderRadius: 999 }}>
        <Search size={20} strokeWidth={2.5} className="shrink-0" style={{ color: 'var(--sm-blue)' }} />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث عن مادة..."
          aria-label="بحث عن مادة"
          className="w-full bg-transparent outline-none"
          style={{ color: 'var(--sm-navy)' }}
        />
      </div>
      {shown.length ? (
        LEVELS.map((lv) => {
          const items = shown.filter((c) => levelOf(c.id) === lv.key);
          if (!items.length) return null;
          return (
            <section key={lv.key} className="mb-8">
              <h3 className="sm-title mb-3 text-2xl sm:text-3xl">{lv.title}</h3>
              <LinkList items={items.map((c) => ({ label: c.name, href: courseHref(c.id) }))} />
            </section>
          );
        })
      ) : (
        <p className="py-8 text-center font-bold">ما في نتائج مطابقة.</p>
      )}
    </PageShell>
  );
}
