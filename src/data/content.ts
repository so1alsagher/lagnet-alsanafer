import { useSyncExternalStore } from 'react';
import { asset } from '../pages/utils';

/**
 * ====== محتوى الموقع القابل للتعديل من لوحة الأدمن ======
 * كل شي هون بينحفظ بملف public/content.json (لوحة الأدمن #/admin بتعدّله وبتحفظه على GitHub).
 * القيم اللي هون هي الافتراضية لو الملف مش موجود أو فيه نقص.
 */
export type SectionKey = 'book' | 'notes' | 'videos' | 'midterm' | 'final';
export type MaterialLink = { label: string; href: string; coverUrl?: string };
export type MaterialFolder = { label: string; type: 'folder'; items: MaterialItem[] };
export type MaterialItem = MaterialLink | MaterialFolder;

export const isFolder = (item: MaterialItem): item is MaterialFolder =>
  !!item && 'type' in item && item.type === 'folder';

export type LinkItem = { label: string; href: string; desc?: string; icon?: string };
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

// الروابط الجامعية الافتراضية (بتظهر لحد ما تعبيها من لوحة الأدمن؛ الرابط الفاضي = أيقونة معطّلة)
const DEFAULT_UNI_LINKS: LinkItem[] = [
  { label: 'موقع الجامعة', href: '', icon: 'university' },
  { label: 'دليل الطالب', href: '', icon: 'guide' },
  { label: 'حساب المعدل', href: '', icon: 'calculator' },
  { label: 'التقويم الجامعي', href: '', icon: 'calendar' },
  { label: 'تقييم المدرسين', href: '', icon: 'rating' },
  { label: 'جريدة المواد', href: '', icon: 'news' },
];

export const DEFAULT_CONTENT: Content = {
  courses: {},
  hub: { moodle: '', portal: '' },
  social: { youtube: '', whatsapp: '', instagram: '', facebook: '' },
  lists: { majors: [], exams: [], uniLinks: DEFAULT_UNI_LINKS, otherSites: [], teachers: [] },
};

// دمج ملف المحتوى فوق الافتراضي (وأي حقل ناقص أو غلط بينتجاهل)
export function mergeContent(raw: unknown): Content {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Content>;
  const d = DEFAULT_CONTENT;
  const lists = { ...d.lists };
  (Object.keys(lists) as ListKey[]).forEach((k) => {
    const v = r.lists?.[k];
    if (Array.isArray(v)) {
      const cleaned = v
        .filter((x) => x && typeof x.label === 'string')
        .map((x) => ({
          label: x.label,
          href: String(x.href ?? ''),
          desc: x.desc ? String(x.desc) : undefined,
          icon: typeof x.icon === 'string' && x.icon ? x.icon : undefined,
        }));
      // لو قائمة الروابط الجامعية فاضية نضل على الافتراضي
      if (cleaned.length || k !== 'uniLinks') lists[k] = cleaned;
    }
  });
  return {
    courses: r.courses && typeof r.courses === 'object' ? r.courses : {},
    hub: { ...d.hub, ...(r.hub ?? {}) },
    social: { ...d.social, ...(r.social ?? {}) },
    lists,
  };
}

// ---- مخزن بسيط (بدون مكتبات) ----
export const PREVIEW_KEY = 'sm-content-preview-v1';
let current: Content = DEFAULT_CONTENT;
const listeners = new Set<() => void>();

export function setContent(c: Content) {
  current = c;
  listeners.forEach((l) => l());
}

export function savePreviewContent(c: Content) {
  try {
    localStorage.setItem(PREVIEW_KEY, JSON.stringify(c));
  } catch {
    /* تجاهل */
  }
  setContent(c);
}

export function hasPreviewContent(): boolean {
  try {
    return !!localStorage.getItem(PREVIEW_KEY);
  } catch {
    return false;
  }
}

export async function clearPreviewContent() {
  try {
    localStorage.removeItem(PREVIEW_KEY);
  } catch {
    /* تجاهل */
  }
  await loadContent();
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
    const preview = localStorage.getItem(PREVIEW_KEY);
    if (preview) {
      setContent(mergeContent(JSON.parse(preview)));
      return;
    }
  } catch {
    /* تجاهل */
  }
  try {
    const res = await fetch(`${asset('/content.json')}?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) setContent(mergeContent(await res.json()));
  } catch {
    /* بنكمل بالافتراضي */
  }
}
