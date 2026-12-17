import PageShell from './PageShell';
import PlanSvg from './PlanSvg';
import { asset, linkProps } from './utils';

/**
 * ====== هون بتعدّل ======
 * CAMPAIGN_IMAGE: صورة الحملة (موجودة بمجلد public). لتبديلها ارفع صورة بنفس الاسم campaign.jpg.
 * CAMPAIGN_HREF: الرابط اللي بيفتح لما حدا يكبس على الصورة. اكتب رابط كامل مثل 'https://...'
 *                لو تركته فاضي ('') بتظهر الصورة بدون رابط.
 */
const CAMPAIGN_IMAGE = '/campaign.jpg';
const CAMPAIGN_HREF = '';
const CAMPAIGN_ALT = 'حملة فيد الطلاب: ساعد الطلاب بعلمك';

export default function MaterialsPage() {
  const img = (
    <img
      src={asset(CAMPAIGN_IMAGE)}
      alt={CAMPAIGN_ALT}
      draggable={false}
      className="block h-auto w-full select-none rounded-2xl"
      style={{ boxShadow: '0 10px 30px rgba(18, 48, 107, 0.25)' }}
    />
  );

  return (
    <PageShell
      wide
      title="المواد الدراسية"
      subtitle="اضغط على أي مادة في الخطة الشجرية لتفتح كتبها وملخصاتها وأسئلة سنواتها."
    >
      <PlanSvg maxWidth={1100} />

      <div className="mx-auto mt-12" style={{ maxWidth: 520 }}>
        {CAMPAIGN_HREF ? (
          <a
            href={CAMPAIGN_HREF}
            {...linkProps(CAMPAIGN_HREF)}
            aria-label={CAMPAIGN_ALT}
            className="block rounded-2xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12306b]"
          >
            {img}
          </a>
        ) : (
          img
        )}
      </div>
    </PageShell>
  );
}
