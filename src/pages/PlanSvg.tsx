import { useMemo } from 'react';
import { planSvg } from '../data/plan';
import { asset } from './utils';

// الخطة الشجرية كـ SVG مضمّن بالصفحة: حادة بأي حجم، وكل مربع رابط لصفحة مادته
export default function PlanSvg({ maxWidth = 1100 }: { maxWidth?: number }) {
  const html = useMemo(() => planSvg({ logoHref: asset('/plan-logo.png') }), []);
  return <div className="plan-svg mx-auto" style={{ maxWidth }} dangerouslySetInnerHTML={{ __html: html }} />;
}
