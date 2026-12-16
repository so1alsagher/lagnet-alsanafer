import { ArrowRight, ExternalLink, UserRound } from 'lucide-react';
import PageShell from './PageShell';
import { RANK_LABEL, findTeacher, type GroupKey } from '../data/faculty';
import { linkProps } from './utils';

const GROUP_LABEL: Record<GroupKey, string> = {
  eng: 'قسم هندسي (علمي)',
  sci: 'العلوم الأساسية العلمية',
  hum: 'العلوم الأساسية الإنسانية',
};

export default function TeacherPage({ name }: { name: string }) {
  const t = findTeacher(name);

  if (!t) {
    return (
      <PageShell title="العضو غير موجود" subtitle="تأكد من الرابط.">
        <a className="sm-back" href="#/teachers">
          <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
          الرجوع لأعضاء هيئة التدريس
        </a>
      </PageShell>
    );
  }

  const prefix = t.rank === 'prof' ? 'أ.د. ' : t.rank === 'lect' || t.rank === 'ta' ? '' : 'د. ';
  const rows: { label: string; value: string }[] = [
    { label: 'الاسم', value: `${prefix}${t.name}` },
    { label: 'الرتبة الأكاديمية', value: RANK_LABEL[t.rank] },
    { label: 'القسم', value: t.dept },
    { label: 'التصنيف', value: GROUP_LABEL[t.group] },
    ...(t.role ? [{ label: 'المنصب / ملاحظة', value: t.role }] : []),
  ];

  return (
    <PageShell wide title={`${prefix}${t.name}`} subtitle={t.dept}>
      <a className="sm-back" href="#/teachers">
        <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
        الرجوع لأعضاء هيئة التدريس
      </a>

      <section className="sm-panel t-detail-panel mt-4">
        <div className="t-profile">
          <span className="t-avatar t-avatar-lg" aria-hidden="true">
            {t.photo ? <img className="t-avatar-img" src={t.photo} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display='none'; const fb = e.currentTarget.nextElementSibling as HTMLElement | null; if (fb) fb.style.display='flex'; }} /> : null}
            <span className="t-avatar-fallback" style={t.photo ? { display: 'none' } : undefined} aria-hidden="true"><UserRound size={48} strokeWidth={2} /></span>
          </span>
          <div className="t-profile-head">
            <h2 className="t-profile-name">{prefix}{t.name}</h2>
            <p className="t-meta">{RANK_LABEL[t.rank]}</p>
            {t.role && <span className="t-role">{t.role}</span>}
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

        {t.profile && (
          <a className="sm-material t-profile-link" href={t.profile} {...linkProps(t.profile)}>
            <ExternalLink size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
            <span className="flex-1 font-bold leading-snug">الملف الأكاديمي على موقع الجامعة</span>
          </a>
        )}
      </section>
    </PageShell>
  );
}
