import { ArrowRight, BookOpen, Building2, GraduationCap } from 'lucide-react';
import PageShell from './PageShell';
import { findMajor, type DegreeKey } from '../data/faculty';

const DEGREE_LABEL: Record<DegreeKey, string> = {
  bachelor: 'بكالوريوس',
  technical: 'تقني (بكالوريوس تقني)',
  diploma: 'دبلوم (شهادة جامعية متوسطة)',
};

export default function MajorPage({ id }: { id: string }) {
  const found = findMajor(id);

  if (!found) {
    return (
      <PageShell title="التخصص غير موجود" subtitle="تأكد من الرابط.">
        <a className="sm-back" href="#/majors">
          <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          الرجوع للتخصصات الجامعية
        </a>
      </PageShell>
    );
  }

  const { major, degree } = found;
  const rows: { label: string; value: string; icon: typeof BookOpen }[] = [
    { label: 'اسم التخصص', value: major.name, icon: GraduationCap },
    { label: 'الدرجة العلمية', value: DEGREE_LABEL[degree.key], icon: BookOpen },
    ...(major.dept ? [{ label: 'القسم', value: major.dept, icon: Building2 }] : []),
  ];

  return (
    <PageShell wide title={major.name} subtitle={degree.hint}>
      <a className="sm-back" href="#/majors">
        <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
        الرجوع للتخصصات الجامعية
      </a>

      <section className="sm-card mt-4">
        <div className="t-profile">
          <span className="t-avatar t-avatar-lg" aria-hidden="true">
            <GraduationCap size={42} strokeWidth={2} />
          </span>
          <div className="t-profile-head">
            <h2 className="t-profile-name">{major.name}</h2>
            <p className="t-meta">{DEGREE_LABEL[degree.key]}</p>
            {major.isNew && <span className="maj-new">جديد</span>}
          </div>
        </div>

        <dl className="t-info">
          {rows.map((r) => (
            <div key={r.label} className="t-info-row">
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <h3 className="text-lg font-extrabold" style={{ color: 'var(--sm-navy)' }}>عن التخصص</h3>
          <p className="mt-2 font-semibold leading-8" style={{ color: 'var(--sm-navy)' }}>{major.desc}</p>
        </div>
      </section>
    </PageShell>
  );
}
