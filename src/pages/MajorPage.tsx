import { ArrowRight, BookOpen, Briefcase, Clock, Download, ExternalLink, GraduationCap, ListChecks, Users } from 'lucide-react';
import PageShell from './PageShell';
import { findMajor } from '../data/faculty';
import { linkProps } from './utils';

const yearsLabel = (years: number) =>
  years === 1 ? 'سنة دراسية واحدة' : years === 2 ? 'سنتان دراسيتان' : `${years} سنوات دراسية`;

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
  const rows: { label: string; value: string }[] = [
    { label: 'اسم التخصص', value: major.name },
    { label: 'الدرجة العلمية', value: major.degreeTitle || degree.title },
    { label: 'القسم', value: major.dept },
    { label: 'عدد الساعات المعتمدة', value: `${major.hours} ساعة دراسية` },
    { label: 'مدة الدراسة', value: yearsLabel(major.years) },
    ...(major.teamName ? [{ label: 'الفريق الطلابي', value: major.teamName }] : []),
  ];

  return (
    <PageShell wide title={major.name} subtitle={degree.hint}>
      <a className="sm-back" href="#/majors">
        <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
        الرجوع للتخصصات الجامعية
      </a>

      <section className="sm-panel t-detail-panel mt-4">
        {major.bannerImage && (
          <img
            src={major.bannerImage}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ width: '100%', maxHeight: 320, objectFit: 'cover', borderRadius: 16, display: 'block' }}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        )}

        <div className="t-profile">
          <span className="t-avatar t-avatar-lg" aria-hidden="true">
            <GraduationCap size={48} strokeWidth={2} />
          </span>
          <div className="t-profile-head">
            <h2 className="t-profile-name">{major.name}</h2>
            <p className="t-meta">{major.degreeTitle || degree.title}</p>
            <p className="t-meta">{major.dept}</p>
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
          <h3 className="text-lg font-extrabold flex items-center gap-2" style={{ color: 'var(--sm-text)' }}>
            <BookOpen size={20} strokeWidth={2.2} aria-hidden="true" />
            التعريف بالتخصص وأهدافه
          </h3>
          <p className="mt-2 font-semibold leading-8" style={{ color: 'var(--sm-text)' }}>{major.desc}</p>
        </div>

        {major.topics.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-extrabold flex items-center gap-2" style={{ color: 'var(--sm-text)' }}>
              <ListChecks size={20} strokeWidth={2.2} aria-hidden="true" />
              أهم المحاور والمواضيع
            </h3>
            <div className="mt-3" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {major.topics.map((t) => (
                <span key={t} className="maj-new" style={{ fontSize: '0.9rem', padding: '5px 12px' }}># {t}</span>
              ))}
            </div>
          </div>
        )}

        {major.careers.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-extrabold flex items-center gap-2" style={{ color: 'var(--sm-text)' }}>
              <Briefcase size={20} strokeWidth={2.2} aria-hidden="true" />
              مجالات العمل والفرص الوظيفية للخريجين
            </h3>
            <ul className="mt-3" style={{ listStyle: 'none', padding: 0, margin: 0, marginTop: '0.75rem', display: 'grid', gap: 8 }}>
              {major.careers.map((c, i) => (
                <li key={c} className="font-semibold" style={{ color: 'var(--sm-text)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--sm-blue)', fontWeight: 900 }}>{i + 1}.</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {major.teams.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-extrabold flex items-center gap-2" style={{ color: 'var(--sm-text)' }}>
              <Users size={20} strokeWidth={2.2} aria-hidden="true" />
              الأفرقة الطلابية للتخصص
            </h3>
            <div className="mt-3" style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}>
              {major.teams.map((t) => (
                <div key={t.id} className="sm-panel t-team-card" style={{ padding: 16, borderTop: `4px solid ${t.accent || 'var(--sm-blue)'}` }}>
                  <div className="flex flex-col items-center text-center gap-2">
                    {t.logo && (
                      <img src={t.logo} alt="" loading="lazy" referrerPolicy="no-referrer" style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }} />
                    )}
                    <div className="min-w-0">
                      <strong style={{ color: 'var(--sm-text)' }}>{t.name}</strong>
                      <div style={{ fontSize: '0.85rem', color: 'var(--sm-mid)' }}>{t.dept}</div>
                      <span className="maj-new" style={{ display: 'inline-block', marginTop: 6, marginInlineStart: 0, fontSize: '0.8rem' }}>{t.spec}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 12 }}>
                    <a className="sm-material" href={t.url} {...linkProps(t.url)}>صفحة الفريق</a>
                    {t.groupUrl && <a className="sm-material" href={t.groupUrl} {...linkProps(t.groupUrl)}>المجموعة</a>}
                    {t.website && <a className="sm-material" href={t.website} {...linkProps(t.website)}>الموقع</a>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <h3 className="text-lg font-extrabold flex items-center gap-2" style={{ color: 'var(--sm-text)' }}>
            <Clock size={20} strokeWidth={2.2} aria-hidden="true" />
            الخطة الدراسية والشجرية للتخصص
          </h3>
          {major.planImage && (
            <a href={major.planDriveUrl || major.planImage} {...linkProps(major.planDriveUrl || major.planImage)} style={{ display: 'block', marginTop: 12 }}>
              <img
                src={major.planImage}
                alt={`الخطة الشجرية - ${major.name}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{ width: '100%', maxHeight: 520, objectFit: 'contain', borderRadius: 12, border: '1px solid #e1eefb', display: 'block' }}
              />
            </a>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
            {major.planDriveUrl && (
              <a className="sm-material" href={major.planDriveUrl} {...linkProps(major.planDriveUrl)}>
                <Download size={16} strokeWidth={2.4} aria-hidden="true" />
                تحميل الخطة بدقة عالية
              </a>
            )}
            <a className="sm-material" href="#/materials">
              <BookOpen size={16} strokeWidth={2.4} aria-hidden="true" />
              تصفح المواد الدراسية
            </a>
            <a className="sm-material" href={major.sourceUrl} {...linkProps(major.sourceUrl)}>
              <ExternalLink size={16} strokeWidth={2.4} aria-hidden="true" />
              صفحة التخصص على الموقع المصدر
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
