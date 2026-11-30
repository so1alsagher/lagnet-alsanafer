import { useSyncExternalStore } from 'react';
import { asset } from '../pages/utils';

/**
 * ====== محتوى الموقع القابل للتعديل من لوحة الأدمن ======
 * كل شي هون بينحفظ بملف public/content.json (لوحة الأدمن #/admin بتعدّله وبتحفظه على GitHub).
 * القيم اللي هون هي الافتراضية لو الملف مش موجود أو فيه نقص.
 */
export type SectionKey = 'book' | 'notes' | 'videos' | 'midterm' | 'final';

/** ملف داخل قسم، أو مجلد بيحتوي ملفات/مجلدات تانية (زي تنظيم المواد في الموقع المرجعي). */
export type MaterialLink = { label: string; href: string; coverUrl?: string };
export type MaterialFolder = { label: string; type: 'folder'; items: MaterialItem[] };
export type MaterialItem = MaterialLink | MaterialFolder;

export const isFolder = (item: MaterialItem): item is MaterialFolder =>
  !!item && 'type' in item && item.type === 'folder';

export type LinkItem = { label: string; href: string; desc?: string };
export type ListKey = 'majors' | 'exams' | 'uniLinks' | 'otherSites' | 'teachers';

export type Content = {
  courses: Record<string, Partial<Record<SectionKey, MaterialItem[]>>>;
  hub: { moodle: string; portal: string };
  social: { youtube: string; whatsapp: string; instagram: string; facebook: string };
  lists: Record<ListKey, LinkItem[]>;
};

export const LIST_TITLES: Record<ListKey, string> = {
  majors: 'التخصصات الجامعية',
  exams: 'امتحانات المستوى',
  uniLinks: 'روابط جامعية',
  otherSites: 'مواقع أخرى',
  teachers: 'اعرف مدرسك',
};

export const DEFAULT_CONTENT: Content = {
  courses: {},
  hub: { moodle: '', portal: '' },
  social: { youtube: '', whatsapp: '', instagram: '', facebook: '' },
  lists: { majors: [], exams: [], uniLinks: [], otherSites: [], teachers: [] },
};

const FALLBACK_LABELS: Record<SectionKey, string> = {
  book: 'كتاب',
  notes: 'ملخص',
  videos: 'فيديو',
  midterm: 'ميد',
  final: 'فاينال',
};

// تنظيف عنصر مادة: ملف أو مجلد (بحد أقصى 4 مستويات عشان أي بيانات غلط ما تعلّقش الصفحة)
function cleanMaterial(raw: unknown, fallback: string, depth = 0): MaterialItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Partial<MaterialLink> & Partial<MaterialFolder>;
  const label = String(item.label ?? fallback);
  if (depth < 4 && item.type === 'folder' && Array.isArray(item.items)) {
    const items = item.items
      .map((child) => cleanMaterial(child, 'ملف', depth + 1))
      .filter((child): child is MaterialItem => child !== null);
    return items.length ? { label, type: 'folder', items } : null;
  }
  const href = typeof item.href === 'string' ? item.href.trim() : '';
  if (!href) return null;
  return {
    label,
    href,
    ...(item.coverUrl ? { coverUrl: String(item.coverUrl) } : {}),
  };
}

// دمج ملف المحتوى فوق الافتراضي (وأي حقل ناقص أو غلط بينتجاهل)
export function mergeContent(raw: unknown): Content {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Content>;
  const d = DEFAULT_CONTENT;
  const lists = { ...d.lists };
  const courses: Content['courses'] = {};
  Object.entries(r.courses ?? {}).forEach(([id, sections]) => {
    if (!sections || typeof sections !== 'object') return;
    const out: Partial<Record<SectionKey, MaterialItem[]>> = {};
    Object.entries(sections).forEach(([key, value]) => {
      const k = key as SectionKey;
      const rawValue: unknown = value;
      const items = Array.isArray(rawValue)
        ? rawValue
        : typeof rawValue === 'string' && rawValue.trim()
          ? [{ label: FALLBACK_LABELS[k] ?? 'ملف', href: rawValue }]
          : [];
      const clean = items
        .map((i) => cleanMaterial(i, FALLBACK_LABELS[k] ?? 'ملف'))
        .filter((i): i is MaterialItem => i !== null);
      if (clean.length) out[k] = clean;
    });
    if (Object.keys(out).length) courses[id] = out;
  });
  (Object.keys(lists) as ListKey[]).forEach((k) => {
    const v = r.lists?.[k];
    if (Array.isArray(v)) {
      lists[k] = v
        .filter((x) => x && typeof x.label === 'string')
        .map((x) => ({ label: x.label, href: String(x.href ?? ''), desc: x.desc ? String(x.desc) : undefined }));
    }
  });
  return {
    courses,
    hub: { ...d.hub, ...(r.hub ?? {}) },
    social: { ...d.social, ...(r.social ?? {}) },
    lists,
  };
}

// ---- مخزن بسيط (بدون مكتبات) ----
let current: Content = DEFAULT_CONTENT;
const listeners = new Set<() => void>();

export function setContent(c: Content) {
  current = c;
  listeners.forEach((l) => l());
}

export function useContent(): Content {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
  );
}

// تحميل الملف مرة وحدة عند فتح الموقع
export async function loadContent() {
  try {
    const res = await fetch(`${asset('/content.json')}?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) setContent(mergeContent(await res.json()));
  } catch {
    /* بنكمل بالافتراضي */
  }
}
