import { COURSES, IMG_H, IMG_W, courseHref, type Course } from './courses';

/**
 * ====== الخطة الشجرية كـ SVG (مرسومة بالكود، مش صورة) ======
 * - المربعات ماخوذة من COURSES (نفس مكان وحجم الخطة)، وكل مربع رابط لصفحة مادته.
 * - الأسهم معرّفة تحت بـ ARROWS. أزرق = متطلب سابق، أحمر = متطلب متزامن.
 * - لتعديل اسم مادة أو مكانها: عدّل src/data/courses.ts
 */

type Pt = [number, number];
type Arrow = { kind: 'pre' | 'co'; d: string; head?: boolean };

const BLUE = '#1e66c2';
const RED = '#e0202f';
const NAVY = '#12306b';

const byId = (id: string): Course => {
  const c = COURSES.find((x) => x.id === id);
  if (!c) throw new Error('unknown course ' + id);
  return c;
};
const cx = (c: Course) => c.x + c.w / 2;
const cy = (c: Course) => c.y + c.h / 2;
const bottom = (c: Course): Pt => [cx(c), c.y + c.h];
const top = (c: Course): Pt => [cx(c), c.y];
const left = (c: Course): Pt => [c.x, cy(c)];
const right = (c: Course): Pt => [c.x + c.w, cy(c)];
const r = (n: number) => Math.round(n * 10) / 10;
const P = (p: Pt) => `${r(p[0])} ${r(p[1])}`;

const line = (a: Pt, b: Pt) => `M${P(a)} L${P(b)}`;
// سهم من أسفل مربع لأعلى مربع تحته مباشرة
const down = (a: string, b: string) => line(bottom(byId(a)), top(byId(b)));
// متفرّع: من أسفل مربع لأعلى عدة مربعات (خط أفقي بالنص)
function fan(from: string, tos: string[]): { d: string; head: boolean }[] {
  const f = byId(from);
  const ts = tos.map(byId);
  const yBus = (f.y + f.h + Math.min(...ts.map((t) => t.y))) / 2;
  const xs = [cx(f), ...ts.map(cx)];
  const out = [
    { d: `M${P(bottom(f))} L${r(cx(f))} ${r(yBus)}`, head: false },
    { d: `M${r(Math.min(...xs))} ${r(yBus)} L${r(Math.max(...xs))} ${r(yBus)}`, head: false },
  ];
  ts.forEach((t) => out.push({ d: `M${r(cx(t))} ${r(yBus)} L${P(top(t))}`, head: true }));
  return out;
}
// متطلب متزامن: خط أفقي أحمر من مربع لمربع على يساره
const co = (a: string, b: string) => {
  const A = byId(a);
  const B = byId(b);
  const y = (cy(A) + cy(B)) / 2;
  return `M${r(A.x)} ${r(y)} L${r(B.x + B.w)} ${r(y)}`;
};

function arrows(): Arrow[] {
  const pre = (d: string, head = true): Arrow => ({ kind: 'pre', d, head });
  const out: Arrow[] = [];
  out.push(pre(down('calc1', 'calc2')));
  {
    const a = byId('calc1');
    const s = byId('stats');
    const xm = (a.x + s.x + s.w) / 2;
    out.push(pre(`M${r(a.x)} ${r(cy(a))} L${r(xm)} ${r(cy(a))} L${r(xm)} ${r(cy(s))} L${r(s.x + s.w)} ${r(cy(s))}`));
  }
  fan('calc2', ['numerical', 'linear-algebra', 'diff-eq1']).forEach((a) => out.push(pre(a.d, a.head)));
  fan('physics1', ['statics', 'physics2']).forEach((a) => out.push(pre(a.d, a.head)));
  out.push({ kind: 'co', d: co('physics1', 'physics1-lab'), head: true });
  out.push({ kind: 'co', d: co('physics2', 'physics2-lab'), head: true });
  out.push({ kind: 'co', d: co('chemistry', 'chemistry-lab'), head: true });
  out.push(pre(down('computer-remedial', 'computer-skills')));
  fan('computer-skills', ['engineering-drawing', 'programming']).forEach((a) => out.push(pre(a.d, a.head)));
  out.push(pre(down('arabic-remedial', 'arabic-applied')));
  out.push(pre(down('english-remedial', 'english-applied1')));
  out.push(pre(down('english-applied1', 'english-applied2')));
  out.push(pre(down('english-applied2', 'technical-writing')));
  return out;
}

// أسماء بسطر واحد؛ الباقي بينقسم بسطرين متوازنين
const ONE_LINE = new Set(['linear-algebra', 'numerical', 'statics', 'sports-health', 'islam-life', 'traffic-safety']);

export function splitName(id: string, name: string): string[] {
  if (ONE_LINE.has(id)) return [name];
  const words = name.split(' ');
  if (words.length < 2) return [name];
  let best = 0;
  let bestMax = Infinity;
  for (let i = 1; i < words.length; i++) {
    const m = Math.max(words.slice(0, i).join(' ').length, words.slice(i).join(' ').length);
    if (m < bestMax) {
      bestMax = m;
      best = i;
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const FONT = "'Cairo','Tahoma','Arial',sans-serif";

type Palette = {
  blue: string;
  red: string;
  navy: string;
  boxFill: string;
  boxText: string;
  legendFill: string;
  legendStroke: string;
  bg1: string;
  bg2: string;
  bg3: string;
  wave1: string;
  wave2: string;
  dot: string;
  logoCard: string;
};

const LIGHT_PALETTE: Palette = {
  blue: BLUE,
  red: RED,
  navy: NAVY,
  boxFill: '#fff',
  boxText: NAVY,
  legendFill: '#fff',
  legendStroke: '#b9d3ee',
  bg1: '#d9ecfd',
  bg2: '#eef7ff',
  bg3: '#d4eafc',
  wave1: '#8fcdf9',
  wave2: '#2b8be0',
  dot: '#6db8f6',
  logoCard: '#fff',
};

const DARK_PALETTE: Palette = {
  blue: '#4da6ff',
  red: '#ff5d6c',
  navy: '#070e1b',
  boxFill: '#142644',
  boxText: '#eaf3ff',
  legendFill: '#142644',
  legendStroke: '#2e6fb8',
  bg1: '#0c182d',
  bg2: '#112240',
  bg3: '#0b1628',
  wave1: '#1d4f91',
  wave2: '#153b70',
  dot: '#3a86d6',
  logoCard: '#142644',
};

function box(c: Course, p: Palette): string {
  const lines = splitName(c.id, c.name);
  const longest = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(24, (c.w - 24) / (longest * 0.5));
  const lh = fs * 1.3;
  const y0 = cy(c) - ((lines.length - 1) * lh) / 2;
  const rx = c.h < 70 ? c.h / 2 : c.h * 0.4;
  const text = lines
    .map(
      (l, i) =>
        `<text x="${r(cx(c))}" y="${r(y0 + i * lh)}" font-size="${r(fs)}" text-anchor="middle" dominant-baseline="central">${esc(l)}</text>`,
    )
    .join('');
  return (
    `<a href="${courseHref(c.id)}" class="plan-box" aria-label="${esc(c.name)}">` +
    `<title>${esc(c.name)}</title>` +
    `<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="${r(rx)}" fill="${p.boxFill}" stroke="${p.blue}" stroke-width="3.2" filter="url(#planShadow)"/>` +
    `<g fill="${p.boxText}" font-weight="800" direction="rtl">${text}</g></a>`
  );
}

function legendRow(y: number, color: string, label: string, marker: string, p: Palette): string {
  return (
    `<rect x="40" y="${y}" width="306" height="50" rx="12" fill="${p.legendFill}" stroke="${p.legendStroke}" stroke-width="2"/>` +
    `<line x1="178" y1="${y + 25}" x2="84" y2="${y + 25}" stroke="${color}" stroke-width="3.2" marker-end="url(#${marker})"/>` +
    `<text x="326" y="${y + 26}" font-size="22" font-weight="800" fill="${p.boxText}" text-anchor="start" dominant-baseline="central" direction="rtl">${label}</text>`
  );
}

export function planSvg(opts: { logoHref: string; dark?: boolean }): string {
  const W = IMG_W;
  const H = IMG_H;
  const p = opts.dark ? DARK_PALETTE : LIGHT_PALETTE;
  const arr = arrows()
    .map(
      (a) =>
        `<path d="${a.d}" fill="none" stroke="${a.kind === 'co' ? p.red : p.blue}" stroke-width="3" stroke-linejoin="round"${a.head ? ` marker-end="url(#${a.kind === 'co' ? 'arrRed' : 'arrBlue'})"` : ''}/>`,
    )
    .join('');
  const boxes = COURSES.map((c) => box(c, p)).join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="100%" role="group" aria-label="الخطة الشجرية للمواد الهندسية المشتركة" lang="ar" style="display:block;height:auto;font-family:${FONT}">` +
    `<defs>` +
    `<linearGradient id="planBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.bg1}"/><stop offset=".55" stop-color="${p.bg2}"/><stop offset="1" stop-color="${p.bg3}"/></linearGradient>` +
    `<linearGradient id="planWave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.wave1}"/><stop offset="1" stop-color="${p.wave2}"/></linearGradient>` +
    `<pattern id="planDots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="2.6" fill="${p.dot}"/></pattern>` +
    `<linearGradient id="fadeR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>` +
    `<mask id="dotsMaskTR"><rect x="860" y="0" width="340" height="230" fill="url(#fadeR)"/></mask>` +
    `<linearGradient id="fadeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>` +
    `<mask id="dotsMaskL"><rect x="0" y="250" width="200" height="330" fill="url(#fadeL)"/></mask>` +
    `<filter id="planShadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="${p.blue}" flood-opacity=".28"/></filter>` +
    `<marker id="arrBlue" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${p.blue}"/></marker>` +
    `<marker id="arrRed" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${p.red}"/></marker>` +
    `</defs>` +
    // الخلفية
    `<rect width="${W}" height="${H}" fill="url(#planBg)"/>` +
    `<rect x="860" y="0" width="340" height="230" fill="url(#planDots)" mask="url(#dotsMaskTR)" opacity=".7"/>` +
    `<rect x="0" y="250" width="200" height="330" fill="url(#planDots)" mask="url(#dotsMaskL)" opacity=".55"/>` +
    `<path d="M0 690 C140 640 280 745 430 705 C560 672 650 640 780 690 C900 735 1050 745 1200 690 L1200 ${H} L0 ${H} Z" fill="url(#planWave)" opacity=".45"/>` +
    `<path d="M0 770 C150 735 290 810 450 780 C620 745 760 800 930 775 C1050 758 1130 770 1200 745 L1200 ${H} L0 ${H} Z" fill="url(#planWave)" opacity=".7"/>` +
    // أيقونات زينة
    `<g fill="none" stroke="${p.dot}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".9">` +
    `<g transform="translate(-6 -14)"><path d="M200 14 h28 M206 14 v26 L186 70 q-4 9 5 9 h46 q9 0 5-9 L222 40 V14"/><path d="M193 62 h42"/></g>` +
    `<rect x="1122" y="14" width="52" height="64" rx="8" transform="rotate(8 1148 46)"/><rect x="1132" y="24" width="32" height="14" rx="3" transform="rotate(8 1148 46)"/>` +
    `<circle cx="1135" cy="50" r="2" transform="rotate(8 1148 46)"/><circle cx="1148" cy="50" r="2" transform="rotate(8 1148 46)"/><circle cx="1161" cy="50" r="2" transform="rotate(8 1148 46)"/>` +
    `<circle cx="1135" cy="62" r="2" transform="rotate(8 1148 46)"/><circle cx="1148" cy="62" r="2" transform="rotate(8 1148 46)"/><circle cx="1161" cy="62" r="2" transform="rotate(8 1148 46)"/>` +
    `</g>` +
    // العنوان
    `<rect x="352" y="20" width="496" height="46" rx="23" fill="${BLUE}" stroke="${p.navy}" stroke-width="2.5"/>` +
    `<text x="600" y="44" font-size="24" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central" direction="rtl">الخطة الشجرية للمواد الهندسية المشتركة</text>` +
    // الأسهم ثم المربعات
    `<g>${arr}</g>` +
    `<g>${boxes}</g>` +
    // مفتاح الأسهم
    legendRow(703, p.blue, 'متطلب سابق', 'arrBlue', p) +
    legendRow(766, p.red, 'متطلب متزامن', 'arrRed', p) +
    // بطاقة الشعار
    `<rect x="432" y="696" width="263" height="174" rx="46" fill="${p.logoCard}" stroke="${p.blue}" stroke-width="5" filter="url(#planShadow)"/>` +
    `<image href="${esc(opts.logoHref)}" xlink:href="${esc(opts.logoHref)}" x="446" y="708" width="235" height="150" preserveAspectRatio="xMidYMid meet"/>` +
    // العبارة
    `<rect x="750" y="790" width="436" height="50" rx="25" fill="${BLUE}" stroke="${p.navy}" stroke-width="2.5"/>` +
    `<text x="968" y="816" font-size="23" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central" direction="rtl">خدمتكم عبادة نتقرب بها الى الله</text>` +
    `</svg>`
  );
}
