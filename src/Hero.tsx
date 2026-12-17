import { ChevronDown, ChevronLeft } from 'lucide-react';
import { asset } from './pages/utils';

function goExplore() {
  document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// قبعة تخرج (SVG)
function Cap({ fill = '#1d4f9c', dark = '#153a7c', tassel = '#3fa9f5' }: { fill?: string; dark?: string; tassel?: string }) {
  return (
    <g>
      <path d="M60 4 4 30l56 26 56-26L60 4Z" fill={fill} />
      <path d="M60 4 4 30l56 26V4Z" fill="#fff" opacity="0.12" />
      <path d="M26 48v22c0 9 15 18 34 18s34-9 34-18V48L60 60 26 48Z" fill={dark} />
      <path d="M110 33v36" stroke={tassel} strokeWidth="4" strokeLinecap="round" />
      <rect x="105" y="66" width="10" height="20" rx="4" fill={tassel} />
    </g>
  );
}

function Sparkle({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <path
      className="hero-twinkle"
      style={{ animationDelay: `${delay}s`, transformOrigin: `${x}px ${y}px` }}
      d={`M${x} ${y - 14 * s}Q${x + 2 * s} ${y - 2 * s} ${x + 14 * s} ${y}Q${x + 2 * s} ${y + 2 * s} ${x} ${y + 14 * s}Q${x - 2 * s} ${y + 2 * s} ${x - 14 * s} ${y}Q${x - 2 * s} ${y - 2 * s} ${x} ${y - 14 * s}Z`}
      fill="#8fc2f4"
    />
  );
}

export default function Hero() {
  return (
    <section className="hero" dir="rtl" lang="ar" aria-label="مقدمة">
      {/* زخارف الخلفية (SVG) */}
      <svg className="hero-blob" viewBox="0 0 420 300" aria-hidden="true">
        <path d="M0 0h420c-30 60-120 70-170 120S150 280 40 290L0 300Z" fill="var(--hero-blob, #cfe3fb)" />
      </svg>
      <svg className="hero-corner" viewBox="0 0 220 380" aria-hidden="true">
        <circle cx="0" cy="190" r="190" fill="var(--hero-corner, #2f7fd9)" />
      </svg>
      <svg className="hero-bgcap" viewBox="0 0 120 90" aria-hidden="true">
        <Cap fill="var(--hero-bgcap-1, #d3e5fa)" dark="var(--hero-bgcap-2, #c5dcf6)" tassel="var(--hero-bgcap-2, #c5dcf6)" />
      </svg>
      <svg className="hero-bgbook" viewBox="0 0 160 110" aria-hidden="true">
        <path d="M8 22c30-8 52-6 72 6v76c-20-12-42-14-72-6Z" fill="var(--hero-book-1, #d9e8fa)" />
        <path d="M152 22c-30-8-52-6-72 6v76c20-12 42-14 72-6Z" fill="var(--hero-book-2, #cfe1f8)" />
        <path d="M22 40c18-4 32-3 46 4M22 56c18-4 32-3 46 4M22 72c18-4 32-3 46 4M138 40c-18-4-32-3-46 4M138 56c-18-4-32-3-46 4M138 72c-18-4-32-3-46 4" stroke="var(--hero-book-line, #bcd6f3)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      <div className="hero-dots hero-dots-a" aria-hidden="true" />
      <div className="hero-dots hero-dots-b" aria-hidden="true" />
      <div className="hero-dots-seam" aria-hidden="true" />

      <div className="hero-inner">
        {/* النص */}
        <div className="hero-text">
          <span className="hero-badge hero-in" style={{ animationDelay: '0.05s' }}>
            <svg viewBox="0 0 120 90" width="26" height="20" aria-hidden="true">
              <Cap fill="#fff" dark="#dbeafe" tassel="#bfe0ff" />
            </svg>
            لجنة السنافر
          </span>
          <h1 className="hero-title">
            <span className="hero-in hero-navy" style={{ animationDelay: '0.15s' }}>لجنة السنافر ..</span>
            <span className="hero-in hero-blue" style={{ animationDelay: '0.3s' }}>معك في كل خطوة</span>
          </h1>
          <p className="hero-lead hero-in" style={{ animationDelay: '0.45s' }}>منصة طلابية لخدمة وإرشاد الطلبة</p>
          <p className="hero-sub hero-in" style={{ animationDelay: '0.55s' }}>تجمع بين الفائدة الأكاديمية والأنشطة المتكاملة.</p>
          <button type="button" className="hero-cta hero-in" style={{ animationDelay: '0.7s' }} onClick={goExplore}>
            <ChevronLeft size={22} strokeWidth={3} aria-hidden="true" />
            تصفح الآن
          </button>
        </div>

        {/* المشهد: الشعار فوق منصة + قبعة تخرج */}
        <div className="hero-visual hero-in" style={{ animationDelay: '0.25s' }}>
          <svg viewBox="0 0 540 420" role="img" aria-label="شعار لجنة السنافر">
            <defs>
              <linearGradient id="hp1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--hero-plat-top, #f3f9ff)" />
                <stop offset="1" stopColor="var(--hero-plat-bot, #cfe2fb)" />
              </linearGradient>
            </defs>
            <ellipse cx="270" cy="352" rx="236" ry="46" fill="var(--hero-plat-shadow, #b9d4f5)" opacity="0.7" />
            <ellipse cx="270" cy="338" rx="228" ry="44" fill="var(--hero-plat-rim, #c8def8)" />
            <ellipse cx="270" cy="322" rx="214" ry="40" fill="url(#hp1)" />
            <ellipse cx="270" cy="316" rx="190" ry="32" fill="var(--hero-plat-inner, #e8f2fe)" />
            <Sparkle x={70} y={150} s={0.9} />
            <Sparkle x={468} y={118} s={0.7} delay={0.8} />
            <Sparkle x={440} y={250} s={0.6} delay={1.4} />
            <path d="M482 84l14-24M498 100l26-12M462 66l6-28" stroke="#6fb2f2" strokeWidth="5" strokeLinecap="round" />
            <g className="hero-float">
              <image href={asset('/assets/aistudio/logo_no_circle_0b4c15e4.png')} x="80" y="18" width="380" height="380" preserveAspectRatio="xMidYMid meet" />
              <g transform="translate(334 72) rotate(10) scale(0.9)">
                <Cap />
              </g>
            </g>
          </svg>
        </div>
      </div>

      <button type="button" className="hero-scroll" onClick={goExplore} aria-label="انزل لتصفح الأقسام">
        <ChevronDown size={22} strokeWidth={3} aria-hidden="true" />
      </button>
    </section>
  );
}
