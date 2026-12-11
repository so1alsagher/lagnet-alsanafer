import { Award, GraduationCap, Wrench, type LucideIcon } from 'lucide-react';
import PageShell from './PageShell';
import LinkList from './LinkList';
import { DEGREES, type DegreeKey } from '../data/faculty';
import { LIST_TITLES, useContent } from '../data/content';

const ICONS: Record<DegreeKey, LucideIcon> = { bachelor: GraduationCap, technical: Wrench, diploma: Award };

export default function MajorsPage() {
  const { lists } = useContent();
  const extra = lists.majors; // أي تخصصات بتضيفها من لوحة الأدمن بتظهر تحت
  return (
    <PageShell wide title={LIST_TITLES.majors} subtitle="تخصصات كلية الهندسة التكنولوجية في جامعة البلقاء التطبيقية، حسب الدرجة العلمية.">
      <div className="grid gap-6 lg:grid-cols-3">
        {DEGREES.map((d) => {
          const Icon = ICONS[d.key];
          return (
            <section key={d.key} className="sm-panel" aria-labelledby={`deg-${d.key}`}>
              <header className="deg-head">
                <span className="deg-icon">
                  <Icon size={30} strokeWidth={2} />
                </span>
                <div>
                  <h2 id={`deg-${d.key}`} className="deg-title">{d.title}</h2>
                  <p className="deg-hint">{d.hint}</p>
                </div>
                <span className="sm-tab-count deg-count">{d.majors.length}</span>
              </header>
              <ul className="maj-list">
                {d.majors.map((m) => (
                  <li key={m.name} className="maj-item">
                    <span className="maj-name">
                      {m.name}
                      {m.isNew && <span className="maj-new">جديد</span>}
                    </span>
                    {m.dept && <span className="maj-dept">{m.dept}</span>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {extra.length > 0 && (
        <div className="mt-10">
          <h2 className="sm-title mb-4 text-2xl">برامج أخرى</h2>
          <LinkList items={extra} />
        </div>
      )}
      <p className="mt-8 text-sm font-semibold" style={{ color: 'var(--sm-mid)' }}>
        المصدر: موقع جامعة البلقاء التطبيقية - كلية الهندسة التكنولوجية. قد تتغير البرامج من عام لعام.
      </p>
    </PageShell>
  );
}
