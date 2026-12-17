import { useState } from 'react';
import { ExternalLink, Maximize, ZoomIn, ZoomOut } from 'lucide-react';
import PageShell from './PageShell';
import { asset } from './utils';

/** خريطة كلية الهندسة التكنولوجية - البوليتكنك */
const MAP = '/assets/aistudio/WhatsApp_Image_2026-12-17_at_5.53.22_PM_6d0a01fe.jpeg';
const STEPS = [1, 1.5, 2, 3];

export default function MapPage() {
  const [z, setZ] = useState(0);
  const zoom = STEPS[z];
  return (
    <PageShell wide title="الخريطة الجامعية" subtitle="خريطة كلية الهندسة التكنولوجية - البوليتكنك. كبّر الخريطة ومرّر لتشوف التفاصيل.">
      <div className="map-tools">
        <button type="button" className="sm-btn sm-btn-ghost" onClick={() => setZ((v) => Math.min(v + 1, STEPS.length - 1))} disabled={z === STEPS.length - 1} aria-label="تكبير">
          <ZoomIn size={18} /> تكبير
        </button>
        <button type="button" className="sm-btn sm-btn-ghost" onClick={() => setZ((v) => Math.max(v - 1, 0))} disabled={z === 0} aria-label="تصغير">
          <ZoomOut size={18} /> تصغير
        </button>
        <button type="button" className="sm-btn sm-btn-ghost" onClick={() => setZ(0)} disabled={z === 0} aria-label="الحجم الأصلي">
          <Maximize size={18} /> ملاءمة
        </button>
        <a className="sm-btn sm-btn-ghost" href={asset(MAP)} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={18} /> فتح بتبويب جديد
        </a>
      </div>
      <div className="sm-panel map-box">
        <img
          src={asset(MAP)}
          alt="خريطة كلية الهندسة التكنولوجية - البوليتكنك مع أرقام المباني والبوابات"
          draggable={false}
          style={{ display: 'block', width: `${zoom * 100}%`, maxWidth: 'none', height: 'auto', transition: 'width 250ms ease' }}
        />
      </div>
    </PageShell>
  );
}
