import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  Github,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  Link2,
  Lock,
  LogOut,
  Moon,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings as SettingsIcon,
  Share2,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { ALL_COURSES, COURSES, LEVELS, SECTIONS, courseHref, levelOf, type LevelKey } from '../data/courses';
import { LINK_ICONS, iconFor } from '../icons';
import { asset } from './utils';
import { toggleTheme, useTheme } from '../theme';
import {
  DEFAULT_CONTENT,
  LIST_TITLES,
  clearPreviewContent,
  hasPreviewContent,
  isFolder,
  mergeContent,
  savePreviewContent,
  setContent,
  type Content,
  type LinkItem,
  type ListKey,
  type MaterialFolder,
  type MaterialItem,
  type MaterialLink,
  type SectionKey,
} from '../data/content';

/**
 * ====== لوحة الإدارة (#/admin — مخفية عن القوائم العامة) ======
 * - تدعم وضعين:
 *   1) وضع GitHub المباشر: يحفظ مباشرة على public/content.json بتوكن مشفّر محلياً (AES-GCM).
 *   2) وضع المعاينة المحلية: لتعديل المحتوى ومعاينته فوراً في المتصفح أو تصديره كملف content.json بدون توكن.
 */

const STORE_KEY = 'sm-admin-v1';
const enc = new TextEncoder();
const dec = new TextDecoder();

type Settings = { repo: string; branch: string; path: string };
type Stored = Settings & { salt: string; iv: string; ct: string };
type Session =
  | { mode: 'github'; token: string; settings: Settings }
  | { mode: 'local' };

const BOOK_COVERS: { label: string; value: string }[] = [
  { label: 'التفاضل والتكامل 1 (Calculus 101)', value: '/BooksCover/textbook-calculus-101-10th-edition.webp' },
  { label: 'التفاضل والتكامل 2 (Calculus 2)', value: '/BooksCover/Calculus2-Textbook.webp' },
  { label: 'الكيمياء العامة 1', value: '/BooksCover/Chemistry1-Textbook.webp' },
  { label: 'مختبر الكيمياء (Lab Manual)', value: '/BooksCover/Chemistry-Lab-Manual.webp' },
  { label: 'مختبر الفيزياء', value: '/BooksCover/Physics-lab.webp' },
  { label: 'الريادة والابتكار', value: '/BooksCover/Innovation-Textbook.webp' },
  { label: 'الجبر الخطي (Anton 12th)', value: '/BooksCover/Linear-Algebra-Anton-12th-Edition.webp' },
  { label: 'الجبر الخطي (Kolman 8th)', value: '/BooksCover/Linear-Algebra-Kolman-8th-Edition-Spanish.webp' },
  { label: 'الجبر الخطي (Manga Guide)', value: '/BooksCover/Linear-Algebra-Manga-Guide.webp' },
  { label: 'الجبر الخطي (Strang 4th)', value: '/BooksCover/Linear-Algebra-Strang-4th-Edition.webp' },
  { label: 'برمجة C++ (كتاب المادة)', value: '/BooksCover/cpp-course-book.webp' },
  { label: 'برمجة C++ (Deitel 7th)', value: '/BooksCover/cpp-how-to-program-7th-edition.webp' },
  { label: 'معادلات تفاضلية', value: '/BooksCover/differential-equations-textbook.webp' },
  { label: 'استاتيكا (Statics)', value: '/BooksCover/engineering-mechanics-statics.webp' },
  { label: 'الكتابة التقنية (الجزء 1)', value: '/BooksCover/technical-writing-part-1.webp' },
  { label: 'أخلاقيات المهنة (الجزء 2)', value: '/BooksCover/professional-ethics-part-2.webp' },
  { label: 'عربي تطبيقي', value: '/BooksCover/textbook-applied-arabic.webp' },
  { label: 'اقتصاد هندسي', value: '/BooksCover/textbook-engineering-economy.webp' },
  { label: 'انجليزي تطبيقي 1', value: '/BooksCover/textbook-english-101.webp' },
  { label: 'انجليزي تطبيقي 2', value: '/BooksCover/textbook-english-102.webp' },
  { label: 'علوم عسكرية', value: '/BooksCover/textbook-military-science.webp' },
  { label: 'تقنيات عددية', value: '/BooksCover/textbook-numerical-methods.webp' },
  { label: 'مشاغل: نجارة وديكور', value: '/BooksCover/Book_Workshop-Carpentry-and-Decor.webp' },
  { label: 'مشاغل: كهرباء', value: '/BooksCover/Book_Workshop-Electrical.webp' },
  { label: 'مشاغل: خراطة وتشكيل', value: '/BooksCover/Book_Workshop-Lathe-and-Fitting.webp' },
  { label: 'مشاغل: لحام', value: '/BooksCover/Book_Workshop-Welding.webp' },
];

// ---------- تشفير التوكن ----------
const toB64 = (u: Uint8Array) => {
  let s = '';
  u.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s);
};
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function deriveKey(password: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: 250000, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

async function encryptToken(token: string, password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv as BufferSource }, key, enc.encode(token)));
  return { salt: toB64(salt), iv: toB64(iv), ct: toB64(ct) };
}

async function decryptToken(s: Stored, password: string) {
  const key = await deriveKey(password, fromB64(s.salt));
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(s.iv) as BufferSource }, key, fromB64(s.ct) as BufferSource);
  return dec.decode(pt);
}

function readStored(): Stored | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Stored) : null;
  } catch {
    return null;
  }
}

// ---------- GitHub API ----------
const headers = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
});
const fileUrl = (s: Settings) => `https://api.github.com/repos/${s.repo}/contents/${s.path}`;

async function checkRepo(s: Settings, token: string) {
  const r = await fetch(`https://api.github.com/repos/${s.repo}`, { headers: headers(token), cache: 'no-store' });
  if (r.status === 401) throw new Error('التوكن غير صحيح أو منتهي الصلاحية.');
  if (r.status === 404) throw new Error('المستودع غير موجود، أو التوكن لا يملك صلاحية الوصول إليه. تأكد من الصيغة (owner/repo).');
  if (!r.ok) throw new Error(`خطأ من GitHub (${r.status}).`);
  const j = await r.json();
  if (j.permissions && !j.permissions.push) throw new Error('التوكن لا يملك صلاحية الكتابة (Contents: Read and write).');
}

async function loadFileFromGitHub(s: Settings, token: string): Promise<{ sha?: string; content: Content }> {
  const r = await fetch(`${fileUrl(s)}?ref=${encodeURIComponent(s.branch)}`, { headers: headers(token), cache: 'no-store' });
  if (r.status === 404) return { content: DEFAULT_CONTENT };
  if (!r.ok) throw new Error(`تعذّر تحميل المحتوى (${r.status}).`);
  const j = await r.json();
  const text = dec.decode(fromB64(String(j.content).replace(/\s/g, '')));
  return { sha: j.sha, content: mergeContent(JSON.parse(text)) };
}

async function loadLocalContentFile(): Promise<Content> {
  try {
    const preview = localStorage.getItem('sm-content-preview-v1');
    if (preview) return mergeContent(JSON.parse(preview));
  } catch {
    /* تجاهل */
  }
  const r = await fetch(`${asset('/content.json')}?t=${Date.now()}`, { cache: 'no-store' });
  if (!r.ok) return DEFAULT_CONTENT;
  return mergeContent(await r.json());
}

async function saveFileToGitHub(s: Settings, token: string, content: Content, sha?: string): Promise<string> {
  const body = {
    message: 'Update site content from admin panel',
    content: toB64(enc.encode(JSON.stringify(content, null, 2) + '\n')),
    branch: s.branch,
    ...(sha ? { sha } : {}),
  };
  const r = await fetch(fileUrl(s), {
    method: 'PUT',
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (r.status === 409 || r.status === 422) {
    throw new Error('تم تعديل الملف على GitHub من مكان آخر. اضغط "تحديث المحتوى" وحاول مجدداً.');
  }
  if (r.status === 401 || r.status === 403 || r.status === 404) {
    throw new Error('رفض GitHub الحفظ: تأكد من صلاحيات التوكن.');
  }
  if (!r.ok) throw new Error(`فشل الحفظ (${r.status}).`);
  const j = await r.json();
  return j.content.sha as string;
}

// ---------- تنظيف البيانات قبل الحفظ ----------
function cleanHref(v: string): string {
  const t = (v ?? '').trim();
  if (!t) return '';
  if (/^(javascript|data|vbscript):/i.test(t)) throw new Error('رابط غير مسموح: ' + t);
  if (/^(https?:\/\/|#|\/|mailto:|tel:)/i.test(t)) return t;
  return 'https://' + t;
}

function cleanMaterialItems(items: MaterialItem[]): MaterialItem[] {
  return items
    .map((item): MaterialItem | null => {
      if (isFolder(item)) {
        const label = item.label.trim();
        const children = cleanMaterialItems(item.items ?? []);
        return label ? { label, type: 'folder', items: children } : null;
      }
      const href = cleanHref(item.href ?? '');
      const label = item.label.trim();
      if (!href && !label) return null;
      return {
        label: label || href,
        href,
        ...(item.coverUrl?.trim() ? { coverUrl: item.coverUrl.trim() } : {}),
      };
    })
    .filter((x): x is MaterialItem => x !== null);
}

function cleanContent(c: Content): Content {
  const courses: Content['courses'] = {};
  Object.entries(c.courses).forEach(([id, links]) => {
    const out: Partial<Record<SectionKey, MaterialItem[]>> = {};
    Object.entries(links).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        const cleaned = cleanMaterialItems(v);
        if (cleaned.length) out[k as SectionKey] = cleaned;
      }
    });
    if (Object.keys(out).length) courses[id] = out;
  });
  const lists = { ...c.lists };
  (Object.keys(lists) as ListKey[]).forEach((k) => {
    lists[k] = lists[k]
      .filter((i) => i.label.trim())
      .map((i) => ({
        label: i.label.trim(),
        href: cleanHref(i.href),
        ...(i.desc?.trim() ? { desc: i.desc.trim() } : {}),
        ...(i.icon ? { icon: i.icon } : {}),
      }));
  });
  return {
    courses,
    hub: { moodle: cleanHref(c.hub.moodle), portal: cleanHref(c.hub.portal) },
    social: {
      youtube: cleanHref(c.social.youtube),
      whatsapp: cleanHref(c.social.whatsapp),
      instagram: cleanHref(c.social.instagram),
      facebook: cleanHref(c.social.facebook),
    },
    lists,
  };
}

function countCourseItems(items: MaterialItem[] = []): number {
  let n = 0;
  for (const it of items) {
    if (isFolder(it)) n += countCourseItems(it.items);
    else n += 1;
  }
  return n;
}

function totalCourseFiles(links: Partial<Record<SectionKey, MaterialItem[]>> | undefined): number {
  if (!links) return 0;
  return Object.values(links).reduce((sum, arr) => sum + (Array.isArray(arr) ? countCourseItems(arr) : 0), 0);
}

// ---------- الصفحة الرئيسية للأدمن ----------
export default function AdminPage() {
  const [stored, setStored] = useState<Stored | null>(readStored);
  const [session, setSession] = useState<Session | null>(null);
  const [previewActive, setPreviewActive] = useState<boolean>(hasPreviewContent);
  const theme = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'لوحة الإدارة | لجنة السنافر';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  const clearPreview = async () => {
    await clearPreviewContent();
    setPreviewActive(false);
  };

  return (
    <div dir="rtl" lang="ar" className="sm-page w-full" style={{ minHeight: '100vh' }}>
      {/* شريط علوي خاص بلوحة الإدارة */}
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          background: 'var(--sm-surface)',
          borderBottom: '4px solid var(--sm-blue)',
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <a href="#/" aria-label="العودة للموقع" className="shrink-0">
              <img
                src={asset('/assets/aistudio/logo__1__a264bee9.png')}
                alt="لجنة السنافر"
                className="h-11 w-11 rounded-full object-contain"
              />
            </a>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="sm-title text-2xl sm:text-3xl leading-none">لوحة الإدارة</h1>
                {session && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{
                      background: session.mode === 'github' ? 'rgba(27, 122, 61, 0.14)' : 'var(--sm-surface-pill)',
                      color: session.mode === 'github' ? '#1b7a3d' : 'var(--sm-blue)',
                      border: `1.5px solid ${session.mode === 'github' ? '#1b7a3d' : 'var(--sm-blue)'}`,
                    }}
                  >
                    {session.mode === 'github' ? (
                      <>
                        <Github size={13} />
                        <span dir="ltr">{session.settings.repo}</span>
                      </>
                    ) : (
                      <>
                        <Eye size={13} />
                        <span>وضع المعاينة المحلية</span>
                      </>
                    )}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs font-semibold truncate" style={{ color: 'var(--sm-mid)' }}>
                إدارة المواد الدراسية، الروابط، المنصات وقوائم الموقع بسهولة
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="sm-icon-btn sm-theme-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
              title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
            >
              {isDark ? <Sun size={18} strokeWidth={2.4} /> : <Moon size={18} strokeWidth={2.4} />}
            </button>
            <a
              href="#/"
              className="sm-btn sm-btn-ghost text-sm"
              style={{ padding: '7px 14px', fontSize: '0.95rem' }}
            >
              <ArrowRight size={16} />
              <span className="hidden sm:inline">رجوع للموقع</span>
            </a>
            {session && (
              <button
                type="button"
                className="sm-btn sm-btn-ghost text-sm"
                style={{ padding: '7px 14px', fontSize: '0.95rem' }}
                onClick={() => setSession(null)}
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">خروج</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
        {previewActive && (
          <div className="mb-5">
            <Notice kind="info">
              <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                <span>توجد معاينة محلية محفوظة على هذا المتصفح وتظهر حالياً عند تصفح الموقع.</span>
                <button
                  type="button"
                  className="sm-btn sm-btn-ghost"
                  style={{ padding: '5px 12px', fontSize: '0.85rem' }}
                  onClick={clearPreview}
                >
                  <RotateCcw size={14} /> مسح المعاينة والعودة للأصل
                </button>
              </div>
            </Notice>
          </div>
        )}

        {session ? (
          <Editor
            session={session}
            stored={stored}
            onUpdateSession={setSession}
            onSavedPreview={() => setPreviewActive(true)}
            onResetGitHub={() => {
              if (confirm('سيتم مسح بيانات GitHub المحفوظة من هذا المتصفح. هل أنت متأكد؟')) {
                localStorage.removeItem(STORE_KEY);
                setStored(null);
                setSession({ mode: 'local' });
              }
            }}
          />
        ) : (
          <AuthLanding
            stored={stored}
            onGitHubOk={(token, s) => {
              setStored(readStored());
              setSession({ mode: 'github', token, settings: s });
            }}
            onLocalMode={() => setSession({ mode: 'local' })}
            onReset={() => {
              if (confirm('سيتم مسح إعدادات لوحة الإدارة من هذا المتصفح (ستحتاج لإدخال التوكن مجدداً). هل أنت متأكد؟')) {
                localStorage.removeItem(STORE_KEY);
                setStored(null);
              }
            }}
          />
        )}
      </main>
    </div>
  );
}

// ---------- مكونات مساعدة ----------
function Notice({ kind, children }: { kind: 'err' | 'ok' | 'info'; children: React.ReactNode }) {
  const palette =
    kind === 'err'
      ? { border: '#dc2626', color: '#dc2626', bg: 'rgba(220, 38, 38, 0.08)' }
      : kind === 'ok'
        ? { border: '#16a34a', color: '#16a34a', bg: 'rgba(22, 163, 74, 0.08)' }
        : { border: 'var(--sm-blue)', color: 'var(--sm-text)', bg: 'var(--sm-surface-hover)' };

  return (
    <div
      className="rounded-2xl px-4 py-3 text-sm font-bold"
      style={{
        border: `2px solid ${palette.border}`,
        background: palette.bg,
        color: palette.color,
      }}
    >
      {children}
    </div>
  );
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-extrabold" style={{ color: 'var(--sm-text)' }}>
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1 block text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
          {hint}
        </span>
      )}
    </label>
  );
}

function PasswordInput({
  value,
  onChange,
  placeholder,
  autoComplete,
  autoFocus,
  dir,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  dir?: 'ltr' | 'rtl';
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative flex items-center">
      <input
        className="sm-input pl-11"
        dir={dir}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'إخفاء' : 'إظهار'}
        className="absolute left-2.5 flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
        style={{ color: 'var(--sm-mid)' }}
      >
        {show ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  );
}

// ---------- شاشة الدخول (GitHub أو معاينة محلية) ----------
function AuthLanding({
  stored,
  onGitHubOk,
  onLocalMode,
  onReset,
}: {
  stored: Stored | null;
  onGitHubOk: (token: string, settings: Settings) => void;
  onLocalMode: () => void;
  onReset: () => void;
}) {
  return (
    <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
      <div className="sm-panel">
        <div className="mb-4 flex items-center gap-3">
          <span className="sm-section-icon">
            <Github size={22} />
          </span>
          <div>
            <h2 className="text-xl font-extrabold">{stored ? 'تسجيل الدخول عبر GitHub' : 'ربط مستودع GitHub'}</h2>
            <p className="text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
              {stored
                ? `المستودع المربوط: ${stored.repo} (${stored.branch})`
                : 'اربط مستودع الموقع لحفظ التعديلات ونشرها مباشرة.'}
            </p>
          </div>
        </div>

        {stored ? (
          <Login
            stored={stored}
            onOk={(token) => onGitHubOk(token, { repo: stored.repo, branch: stored.branch, path: stored.path })}
            onReset={onReset}
          />
        ) : (
          <Setup onDone={(s, token) => onGitHubOk(token, s)} />
        )}
      </div>

      <div className="sm-panel flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="sm-section-icon">
            <Eye size={22} />
          </span>
          <div>
            <h2 className="text-xl font-extrabold">التعديل والمعاينة المحلية</h2>
            <p className="text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
              بدون توكن أو حساب GitHub
            </p>
          </div>
        </div>
        <p className="text-sm font-semibold leading-relaxed" style={{ color: 'var(--sm-mid)' }}>
          يمكنك فتح المحرر المرئي الآن لتعديل المواد والروابط ومعاينتها فوراً في الموقع، أو تنزيل ملف{' '}
          <code dir="ltr" className="rounded px-1.5 py-0.5 text-xs" style={{ background: 'var(--sm-surface-soft)' }}>
            content.json
          </code>{' '}
          الجاهز ورفعه لاحقاً.
        </p>
        <button type="button" className="sm-btn w-full" onClick={onLocalMode}>
          <Eye size={18} />
          فتح المحرر والمعاينة المحلية
        </button>
      </div>
    </div>
  );
}

// ---------- إعداد أول مرة ----------
function Setup({ onDone }: { onDone: (s: Settings, token: string) => void }) {
  const [repo, setRepo] = useState('so1alsagher/lagnet-alsanafer');
  const [branch, setBranch] = useState('main');
  const [token, setToken] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    const r = repo.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/\/$/, '');
    if (!/^[\w.-]+\/[\w.-]+$/.test(r)) return setErr('اكتب اسم المستودع بصيغة owner/repo.');
    if (!token.trim()) return setErr('أدخل التوكن الخاص بـ GitHub.');
    if (pw.length < 8) return setErr('كلمة المرور يجب أن تكون 8 أحرف أو أكثر.');
    if (pw !== pw2) return setErr('كلمة المرور وتأكيدها غير متطابقين.');
    if (!window.crypto?.subtle) return setErr('المتصفح لا يدعم التشفير (يجب أن يعمل الموقع عبر HTTPS).');
    setBusy(true);
    try {
      const s: Settings = { repo: r, branch: branch.trim() || 'main', path: 'public/content.json' };
      await checkRepo(s, token.trim());
      const encrypted = await encryptToken(token.trim(), pw);
      localStorage.setItem(STORE_KEY, JSON.stringify({ ...s, ...encrypted } satisfies Stored));
      onDone(s, token.trim());
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'حدث خطأ أثناء التحقق.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="grid gap-4" onSubmit={submit}>
      <details
        className="rounded-2xl px-4 py-3 text-sm"
        style={{ background: 'var(--sm-surface-hover)', border: '1.5px solid var(--sm-border-soft)' }}
      >
        <summary className="cursor-pointer font-extrabold">كيف أنشئ توكن GitHub بخطوات بسيطة؟</summary>
        <ol className="mt-3 list-decimal pr-5 text-xs font-semibold leading-7" style={{ color: 'var(--sm-mid)' }}>
          <li>
            افتح صفحة إنشاء التوكن على GitHub:{' '}
            <a
              href="https://github.com/settings/tokens?type=beta"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: 'var(--sm-blue)' }}
              dir="ltr"
            >
              github.com/settings/tokens
            </a>
          </li>
          <li>اختر Generate new token → Repository access: Only select repositories → اختر مستودع الموقع.</li>
          <li>من Permissions → Repository permissions → فعّل Contents: Read and write.</li>
          <li>انسخ التوكن والصقه هنا، ثم اختر كلمة مرور لحمايته على متصفحك فقط.</li>
        </ol>
      </details>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="المستودع (Repository)" hint="مثال: owner/repo أو رابط GitHub">
          <input className="sm-input" dir="ltr" value={repo} onChange={(e) => setRepo(e.target.value)} placeholder="owner/repo" />
        </Field>
        <Field label="الفرع (Branch)">
          <input className="sm-input" dir="ltr" value={branch} onChange={(e) => setBranch(e.target.value)} />
        </Field>
      </div>

      <Field label="توكن GitHub (Fine-grained PAT)">
        <PasswordInput dir="ltr" value={token} onChange={setToken} placeholder="github_pat_..." autoComplete="off" />
      </Field>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="كلمة مرور للوحة (8 أحرف+)">
          <PasswordInput value={pw} onChange={setPw} autoComplete="new-password" />
        </Field>
        <Field label="تأكيد كلمة المرور">
          <PasswordInput value={pw2} onChange={setPw2} autoComplete="new-password" />
        </Field>
      </div>

      {err && <Notice kind="err">{err}</Notice>}

      <button type="submit" className="sm-btn" disabled={busy}>
        <Lock size={18} />
        {busy ? 'جاري التحقق والربط...' : 'تفعيل والدخول للوحة'}
      </button>
    </form>
  );
}

// ---------- تسجيل الدخول بكلمة المرور ----------
function Login({ stored, onOk, onReset }: { stored: Stored; onOk: (token: string) => void; onReset: () => void }) {
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pw || busy) return;
    setBusy(true);
    setErr('');
    try {
      onOk(await decryptToken(stored, pw));
    } catch {
      await new Promise((r) => setTimeout(r, 900));
      setErr('كلمة المرور غير صحيحة.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="grid gap-4" onSubmit={submit}>
      <Field label="كلمة المرور">
        <PasswordInput value={pw} onChange={setPw} autoComplete="current-password" autoFocus />
      </Field>
      {err && <Notice kind="err">{err}</Notice>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="submit" className="sm-btn" disabled={busy || !pw}>
          <Lock size={18} /> {busy ? 'جاري الدخول...' : 'دخول'}
        </button>
        <button type="button" className="text-xs font-extrabold underline" style={{ color: 'var(--sm-mid)' }} onClick={onReset}>
          نسيت كلمة المرور / إعادة الربط
        </button>
      </div>
    </form>
  );
}

// ---------- المحرّر الرئيسي ----------
type Tab = 'courses' | 'hub' | 'social' | ListKey | 'settings';

function Editor({
  session,
  stored,
  onUpdateSession,
  onSavedPreview,
  onResetGitHub,
}: {
  session: Session;
  stored: Stored | null;
  onUpdateSession: (s: Session) => void;
  onSavedPreview: () => void;
  onResetGitHub: () => void;
}) {
  const [draft, setDraft] = useState<Content>(DEFAULT_CONTENT);
  const [base, setBase] = useState(JSON.stringify(DEFAULT_CONTENT));
  const [sha, setSha] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'err' | 'ok'; text: string } | null>(null);
  const [tab, setTab] = useState<Tab>('courses');
  const importRef = useRef<HTMLInputElement>(null);

  const reload = async () => {
    setLoading(true);
    setMsg(null);
    try {
      if (session.mode === 'github') {
        const r = await loadFileFromGitHub(session.settings, session.token);
        setDraft(r.content);
        setBase(JSON.stringify(r.content));
        setSha(r.sha);
      } else {
        const content = await loadLocalContentFile();
        setDraft(content);
        setBase(JSON.stringify(content));
        setSha(undefined);
      }
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'تعذّر تحميل المحتوى.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const dirty = useMemo(() => JSON.stringify(draft) !== base, [draft, base]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  const save = async () => {
    setMsg(null);
    setBusy(true);
    try {
      const cleaned = cleanContent(draft);
      if (session.mode === 'github') {
        const newSha = await saveFileToGitHub(session.settings, session.token, cleaned, sha);
        setSha(newSha);
        setDraft(cleaned);
        setBase(JSON.stringify(cleaned));
        setContent(cleaned);
        setMsg({
          kind: 'ok',
          text: 'تم الحفظ والنشر على GitHub بنجاح! سيظهر التعديل للزوار خلال دقيقة إلى دقيقتين.',
        });
      } else {
        savePreviewContent(cleaned);
        setDraft(cleaned);
        setBase(JSON.stringify(cleaned));
        onSavedPreview();
        setMsg({
          kind: 'ok',
          text: 'تم الحفظ للمعاينة المحلية! يمكنك الآن تصفح الموقع لرؤية التغييرات أو تصدير ملف content.json.',
        });
      }
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'فشل الحفظ.' });
    } finally {
      setBusy(false);
    }
  };

  const discard = () => {
    if (!dirty) return;
    if (confirm('هل تريد التراجع عن جميع التعديلات غير المحفوظة؟')) {
      setDraft(JSON.parse(base) as Content);
      setMsg(null);
    }
  };

  const exportJson = () => {
    try {
      const cleaned = cleanContent(draft);
      const blob = new Blob([JSON.stringify(cleaned, null, 2) + '\n'], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'content.json';
      a.click();
      URL.revokeObjectURL(url);
      setMsg({ kind: 'ok', text: 'تم تنزيل ملف content.json بنجاح.' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'تعذّر تصدير الملف.' });
    }
  };

  const importJson = async (file?: File | null) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = mergeContent(JSON.parse(text));
      setDraft(parsed);
      setMsg({ kind: 'ok', text: 'تم استيراد الملف بنجاح. لا تنسَ الضغط على "حفظ التعديلات".' });
    } catch {
      setMsg({ kind: 'err', text: 'الملف غير صالح. تأكد أنه بصيغة JSON صحيحة.' });
    } finally {
      if (importRef.current) importRef.current.value = '';
    }
  };

  const filledCoursesCount = useMemo(
    () => Object.values(draft.courses).filter((l) => totalCourseFiles(l) > 0).length,
    [draft.courses],
  );
  const activeSocialCount = useMemo(
    () => Object.values(draft.social).filter((v) => v.trim().length > 0).length,
    [draft.social],
  );
  const activeHubCount = useMemo(
    () => [draft.hub.moodle, draft.hub.portal].filter((v) => v.trim().length > 0).length,
    [draft.hub],
  );

  const tabs: { key: Tab; label: string; badge?: string; icon: typeof BookOpen }[] = [
    { key: 'courses', label: 'المواد الدراسية', badge: `${filledCoursesCount}/${ALL_COURSES.length}`, icon: BookOpen },
    { key: 'hub', label: 'المنصات الرئيسية', badge: `${activeHubCount}/2`, icon: LayoutGrid },
    { key: 'social', label: 'السوشيال ميديا', badge: `${activeSocialCount}/4`, icon: Share2 },
    { key: 'uniLinks', label: LIST_TITLES.uniLinks, badge: String(draft.lists.uniLinks.length), icon: Globe },
    { key: 'otherSites', label: LIST_TITLES.otherSites, badge: String(draft.lists.otherSites.length), icon: Link2 },
    { key: 'exams', label: LIST_TITLES.exams, badge: String(draft.lists.exams.length), icon: FileText },
    { key: 'majors', label: LIST_TITLES.majors, badge: String(draft.lists.majors.length), icon: FileText },
    { key: 'teachers', label: LIST_TITLES.teachers, badge: String(draft.lists.teachers.length), icon: FileText },
    { key: 'settings', label: 'الإعدادات', icon: SettingsIcon },
  ];

  if (loading) {
    return (
      <div className="sm-panel py-12 text-center">
        <p className="text-lg font-extrabold">جاري تحميل محتوى الموقع...</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {/* شريط الحفظ والأدوات */}
      <div className="sm-panel flex flex-wrap items-center justify-between gap-3" style={{ padding: '14px 18px' }}>
        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" className="sm-btn" disabled={busy || !dirty} onClick={save}>
            <Save size={18} />
            {busy ? 'جاري الحفظ...' : session.mode === 'github' ? 'حفظ ونشر على GitHub' : 'حفظ للمعاينة'}
          </button>

          {dirty && (
            <button
              type="button"
              className="sm-btn sm-btn-ghost"
              style={{ padding: '9px 14px', fontSize: '0.95rem' }}
              onClick={discard}
            >
              <RotateCcw size={16} />
              تراجع
            </button>
          )}

          {dirty ? (
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold" style={{ background: 'rgba(220, 38, 38, 0.1)', color: '#dc2626' }}>
              ● تعديلات غير محفوظة
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-extrabold" style={{ color: '#16a34a' }}>
              <Check size={15} strokeWidth={3} /> كل التغييرات محفوظة
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="course-action-btn"
            onClick={exportJson}
            title="تنزيل نسخة احتياطية من content.json"
          >
            <Download size={16} />
            <span>تصدير JSON</span>
          </button>
          <button
            type="button"
            className="course-action-btn"
            onClick={() => importRef.current?.click()}
            title="استيراد ملف content.json"
          >
            <Upload size={16} />
            <span>استيراد JSON</span>
          </button>
          <input
            ref={importRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => void importJson(e.target.files?.[0])}
          />
        </div>
      </div>

      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}

      {/* أزرار الأقسام */}
      <div className="sm-tabs" role="tablist" aria-label="أقسام الإدارة">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={`sm-tab${active ? ' is-active' : ''}`}
            >
              <Icon size={16} />
              <span>{t.label}</span>
              {t.badge !== undefined && <span className="sm-tab-count">{t.badge}</span>}
            </button>
          );
        })}
      </div>

      {/* محتوى التبويب النشط */}
      {tab === 'courses' && <CoursesTab draft={draft} setDraft={setDraft} />}

      {tab === 'hub' && (
        <div className="sm-panel grid gap-4">
          <h2 className="text-xl font-extrabold">روابط الواجهة الرئيسية (الكاروسيل)</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <UrlCard
              label="رابط منصة مودل (Moodle)"
              hint="يظهر عند الضغط على أيقونة مودل في الصفحة الرئيسية"
              value={draft.hub.moodle}
              onChange={(v) => setDraft({ ...draft, hub: { ...draft.hub, moodle: v } })}
            />
            <UrlCard
              label="رابط بوابة الطالب"
              hint="يظهر عند الضغط على أيقونة بوابة الطالب في الصفحة الرئيسية"
              value={draft.hub.portal}
              onChange={(v) => setDraft({ ...draft, hub: { ...draft.hub, portal: v } })}
            />
          </div>
        </div>
      )}

      {tab === 'social' && (
        <div className="sm-panel grid gap-4">
          <div>
            <h2 className="text-xl font-extrabold">روابط التواصل الاجتماعي (الفوتر)</h2>
            <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
              اترك الحقل فارغاً لإخفاء تفعيل الأيقونة (تظهر باهتة غير قابلة للضغط).
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ['youtube', 'قناة يوتيوب'],
                ['whatsapp', 'مجموعة / قناة واتساب'],
                ['instagram', 'حساب انستغرام'],
                ['facebook', 'صفحة فيسبوك'],
              ] as const
            ).map(([k, label]) => (
              <UrlCard
                key={k}
                label={label}
                value={draft.social[k]}
                onChange={(v) => setDraft({ ...draft, social: { ...draft.social, [k]: v } })}
              />
            ))}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <SettingsTab
          session={session}
          stored={stored}
          onReload={reload}
          onConnectGitHub={(token, s) => onUpdateSession({ mode: 'github', token, settings: s })}
          onResetGitHub={onResetGitHub}
        />
      )}

      {tab !== 'courses' && tab !== 'hub' && tab !== 'social' && tab !== 'settings' && (
        <ListTab listKey={tab} draft={draft} setDraft={setDraft} />
      )}
    </div>
  );
}

function UrlCard({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const active = value.trim().length > 0;
  return (
    <div
      className="rounded-2xl p-4"
      style={{
        background: 'var(--sm-surface-hover)',
        border: '2px solid var(--sm-border-soft)',
      }}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-extrabold">{label}</span>
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
          style={{
            background: active ? 'rgba(22, 163, 74, 0.14)' : 'var(--sm-surface-pill)',
            color: active ? '#16a34a' : 'var(--sm-mid)',
          }}
        >
          {active ? 'مفعّل' : 'غير مضاف'}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <input
          className="sm-input"
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
        />
        {active && (
          <a
            href={/^https?:/i.test(value.trim()) ? value.trim() : `https://${value.trim()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sm-icon-btn shrink-0"
            title="تجربة فتح الرابط"
            aria-label="تجربة فتح الرابط"
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>
      {hint && (
        <p className="mt-1.5 text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
          {hint}
        </p>
      )}
    </div>
  );
}

// ---------- محرّر المواد الدراسية المرئي ----------
function serializeMaterials(items: MaterialItem[] = [], indent = ''): string {
  return items
    .map((item) => {
      if (isFolder(item)) {
        const head = `${indent}مجلد: ${item.label}`;
        const body = serializeMaterials(item.items ?? [], indent + '  ');
        return body ? `${head}\n${body}` : head;
      }
      const parts = [item.label, item.href, item.coverUrl].filter(Boolean);
      return `${indent}${parts.join(' | ')}`;
    })
    .join('\n');
}

function parseMaterials(text: string): MaterialItem[] {
  const root: MaterialItem[] = [];
  const stack: { indent: number; items: MaterialItem[] }[] = [{ indent: -1, items: root }];

  for (const rawLine of text.split('\n')) {
    if (!rawLine.trim()) continue;
    const indent = rawLine.match(/^ */)?.[0].length ?? 0;
    const line = rawLine.trim();

    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop();
    }
    const target = stack[stack.length - 1].items;

    if (line.startsWith('مجلد:')) {
      const folder: MaterialFolder = { label: line.slice(5).trim(), type: 'folder', items: [] };
      target.push(folder);
      stack.push({ indent, items: folder.items });
    } else {
      const [label = '', href = '', coverUrl = ''] = line.split('|').map((s) => s.trim());
      target.push({
        label: href ? label : '',
        href: href || label,
        ...(coverUrl ? { coverUrl } : {}),
      });
    }
  }
  return root;
}

function CoursesTab({ draft, setDraft }: { draft: Content; setDraft: (c: Content) => void }) {
  const [selectedId, setSelectedId] = useState(ALL_COURSES[0]?.id ?? '');
  const [sectionKey, setSectionKey] = useState<SectionKey>('book');
  const [courseSearch, setCourseSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | LevelKey>('all');
  const [textMode, setTextMode] = useState(false);

  const selectedCourse = useMemo(() => ALL_COURSES.find((c) => c.id === selectedId) ?? ALL_COURSES[0], [selectedId]);
  const courseLinks = draft.courses[selectedId] ?? {};
  const sectionItems = courseLinks[sectionKey] ?? [];

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return ALL_COURSES.filter((c) => {
      const lv = COURSES.some((pc) => pc.id === c.id) ? levelOf(c.id) : 'online';
      if (levelFilter !== 'all' && lv !== levelFilter) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.id.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [courseSearch, levelFilter]);

  const setSectionItems = (next: MaterialItem[]) => {
    setDraft({
      ...draft,
      courses: {
        ...draft.courses,
        [selectedId]: {
          ...courseLinks,
          [sectionKey]: next,
        },
      },
    });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[300px_1fr] lg:items-start">
      {/* القائمة الجانبية لاختيار المادة */}
      <aside className="sm-panel flex flex-col gap-3" style={{ padding: 16 }}>
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--sm-mid)' }}
          />
          <input
            className="sm-input pr-9 text-sm"
            value={courseSearch}
            onChange={(e) => setCourseSearch(e.target.value)}
            placeholder="ابحث عن مادة..."
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'الكل'],
              ...LEVELS.map((l) => [l.key, l.title] as const),
            ] as const
          ).map(([k, title]) => {
            const active = levelFilter === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setLevelFilter(k)}
                className="rounded-full px-2.5 py-1 text-xs font-extrabold transition-colors"
                style={{
                  background: active ? 'var(--sm-blue)' : 'var(--sm-surface-soft)',
                  color: active ? '#fff' : 'var(--sm-text)',
                }}
              >
                {title}
              </button>
            );
          })}
        </div>

        <div className="grid max-h-[380px] gap-1.5 overflow-y-auto pl-1 lg:max-h-[540px]">
          {filteredCourses.length === 0 ? (
            <p className="py-6 text-center text-xs font-bold" style={{ color: 'var(--sm-mid)' }}>
              لا توجد مادة مطابقة.
            </p>
          ) : (
            filteredCourses.map((c) => {
              const count = totalCourseFiles(draft.courses[c.id]);
              const active = c.id === selectedId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-sm font-bold transition-all"
                  style={{
                    background: active ? 'var(--sm-blue)' : 'var(--sm-surface-hover)',
                    color: active ? '#fff' : 'var(--sm-text)',
                    border: `1.5px solid ${active ? 'var(--sm-blue)' : 'var(--sm-border-soft)'}`,
                  }}
                >
                  <span className="truncate">{c.name}</span>
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-extrabold"
                    style={{
                      background: active ? 'rgba(255,255,255,0.22)' : count > 0 ? 'var(--sm-surface-pill)' : 'transparent',
                      color: active ? '#fff' : count > 0 ? 'var(--sm-blue)' : 'var(--sm-mid)',
                    }}
                  >
                    {count > 0 ? `${count} ملف` : 'فارغة'}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* منطقة تعديل المادة المحددة */}
      <section className="sm-panel grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 pb-3" style={{ borderColor: 'var(--sm-border-soft)' }}>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold">{selectedCourse?.name}</h2>
            <p className="text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
              إجمالي الملفات في المادة: {totalCourseFiles(courseLinks)}
            </p>
          </div>
          <a
            href={courseHref(selectedId)}
            target="_blank"
            rel="noopener noreferrer"
            className="course-action-btn"
          >
            <ExternalLink size={15} />
            <span>فتح صفحة المادة</span>
          </a>
        </div>

        {/* تبويبات أقسام المادة الخمسة */}
        <div className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => {
            const active = sectionKey === s.key;
            const cnt = countCourseItems(courseLinks[s.key] ?? []);
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setSectionKey(s.key)}
                className={`sm-tab${active ? ' is-active' : ''}`}
                style={{ padding: '7px 13px', fontSize: '0.88rem' }}
              >
                <span>{s.title}</span>
                <span className="sm-tab-count">{cnt}</span>
              </button>
            );
          })}
        </div>

        {/* شريط التبديل بين المحرر المرئي والوضع النصي السريع */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2" style={{ background: 'var(--sm-surface-hover)' }}>
          <span className="text-xs font-bold" style={{ color: 'var(--sm-mid)' }}>
            {textMode
              ? 'الوضع النصي: سطر لكل ملف (الاسم | الرابط) — وللمجلد: "مجلد: الاسم" ثم مسافتين للداخل'
              : 'المحرر المرئي: أضف ملفات أو مجلدات ورتبها بضغطة زر'}
          </span>
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            onClick={() => setTextMode((v) => !v)}
          >
            <Code2 size={15} />
            <span>{textMode ? 'التبديل للمحرر المرئي' : 'إدخال نصي سريع'}</span>
          </button>
        </div>

        {textMode ? (
          <textarea
            className="sm-input font-mono text-sm"
            dir="ltr"
            rows={12}
            value={serializeMaterials(sectionItems)}
            placeholder={'اسم الملف | https://drive.google.com/...\nمجلد: ملخصات د. فلان\n  ملف 1 | https://...'}
            onChange={(e) => setSectionItems(parseMaterials(e.target.value))}
          />
        ) : (
          <MaterialListEditor
            items={sectionItems}
            onChange={setSectionItems}
            allowCover={sectionKey === 'book'}
          />
        )}
      </section>
    </div>
  );
}

function MaterialListEditor({
  items,
  onChange,
  allowCover,
  nested = false,
}: {
  items: MaterialItem[];
  onChange: (next: MaterialItem[]) => void;
  allowCover: boolean;
  nested?: boolean;
}) {
  const updateAt = (idx: number, nextItem: MaterialItem) =>
    onChange(items.map((it, i) => (i === idx ? nextItem : it)));

  const removeAt = (idx: number) =>
    onChange(items.filter((_, i) => i !== idx));

  const moveAt = (idx: number, delta: -1 | 1) => {
    const j = idx + delta;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[j]] = [copy[j], copy[idx]];
    onChange(copy);
  };

  const addFile = () => onChange([...items, { label: '', href: '' }]);
  const addFolder = () => onChange([...items, { label: 'مجلد جديد', type: 'folder', items: [] }]);

  return (
    <div className="grid gap-3">
      {items.length === 0 && (
        <div
          className="rounded-2xl border-2 border-dashed px-4 py-6 text-center text-sm font-bold"
          style={{ borderColor: 'var(--sm-border-dashed)', color: 'var(--sm-mid)' }}
        >
          {nested ? 'هذا المجلد فارغ حالياً.' : 'لا توجد ملفات أو مجلدات في هذا القسم بعد.'}
        </div>
      )}

      {items.map((item, idx) =>
        isFolder(item) ? (
          <FolderEditorCard
            key={idx}
            folder={item}
            allowCover={allowCover}
            canUp={idx > 0}
            canDown={idx < items.length - 1}
            onChange={(next) => updateAt(idx, next)}
            onMove={(d) => moveAt(idx, d)}
            onRemove={() => removeAt(idx)}
          />
        ) : (
          <FileEditorCard
            key={idx}
            item={item}
            allowCover={allowCover && !nested}
            canUp={idx > 0}
            canDown={idx < items.length - 1}
            onChange={(next) => updateAt(idx, next)}
            onMove={(d) => moveAt(idx, d)}
            onRemove={() => removeAt(idx)}
          />
        ),
      )}

      <div className="flex flex-wrap gap-2 pt-1">
        <button
          type="button"
          className="sm-btn"
          style={{ padding: '8px 16px', fontSize: '0.95rem' }}
          onClick={addFile}
        >
          <Plus size={16} />
          إضافة ملف / رابط
        </button>
        <button
          type="button"
          className="sm-btn sm-btn-ghost"
          style={{ padding: '8px 16px', fontSize: '0.95rem' }}
          onClick={addFolder}
        >
          <FolderPlus size={16} />
          إضافة مجلد
        </button>
      </div>
    </div>
  );
}

function FileEditorCard({
  item,
  allowCover,
  canUp,
  canDown,
  onChange,
  onMove,
  onRemove,
}: {
  item: MaterialLink;
  allowCover: boolean;
  canUp: boolean;
  canDown: boolean;
  onChange: (next: MaterialLink) => void;
  onMove: (d: -1 | 1) => void;
  onRemove: () => void;
}) {
  const [showCover, setShowCover] = useState(!!item.coverUrl);

  return (
    <div
      className="grid gap-2.5 rounded-2xl p-3.5"
      style={{
        background: 'var(--sm-surface-hover)',
        border: '2px solid var(--sm-border-soft)',
      }}
    >
      <div className="grid gap-2 sm:grid-cols-[1fr_1.2fr_auto]">
        <input
          className="sm-input text-sm"
          value={item.label}
          onChange={(e) => onChange({ ...item, label: e.target.value })}
          placeholder="اسم الملف أو الكتاب..."
          aria-label="اسم الملف"
        />
        <div className="flex items-center gap-1.5">
          <input
            className="sm-input text-sm"
            dir="ltr"
            value={item.href}
            onChange={(e) => onChange({ ...item, href: e.target.value })}
            placeholder="https://drive.google.com/..."
            aria-label="الرابط"
          />
          {item.href.trim() && (
            <a
              href={/^https?:/i.test(item.href.trim()) ? item.href.trim() : `https://${item.href.trim()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sm-icon-btn shrink-0"
              style={{ width: 38, height: 38 }}
              title="فتح الرابط"
              aria-label="فتح الرابط"
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>
        <div className="flex items-center justify-end gap-1.5">
          {allowCover && (
            <button
              type="button"
              className="course-action-btn"
              style={{ padding: '7px 10px' }}
              onClick={() => setShowCover((s) => !s)}
              title="تحديد غلاف الكتاب"
            >
              <ImageIcon size={15} />
            </button>
          )}
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '7px 10px', opacity: canUp ? 1 : 0.4 }}
            disabled={!canUp}
            onClick={() => onMove(-1)}
            aria-label="تحريك لأعلى"
          >
            <ArrowUp size={15} />
          </button>
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '7px 10px', opacity: canDown ? 1 : 0.4 }}
            disabled={!canDown}
            onClick={() => onMove(1)}
            aria-label="تحريك لأسفل"
          >
            <ArrowDown size={15} />
          </button>
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '7px 10px', color: '#dc2626' }}
            onClick={onRemove}
            aria-label="حذف الملف"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {allowCover && showCover && (
        <div
          className="grid gap-2 rounded-xl p-2.5 sm:grid-cols-[1fr_1fr_auto] sm:items-center"
          style={{ background: 'var(--sm-surface)', border: '1.5px solid var(--sm-border-soft)' }}
        >
          <select
            className="sm-input text-xs"
            value={BOOK_COVERS.some((c) => c.value === item.coverUrl) ? item.coverUrl : ''}
            onChange={(e) => onChange({ ...item, coverUrl: e.target.value || undefined })}
          >
            <option value="">اختر غلافاً جاهزاً (اختياري)...</option>
            {BOOK_COVERS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            className="sm-input text-xs"
            dir="ltr"
            value={item.coverUrl ?? ''}
            onChange={(e) => onChange({ ...item, coverUrl: e.target.value })}
            placeholder="/BooksCover/... أو رابط صورة"
          />
          {item.coverUrl?.trim() && (
            <img
              src={asset(item.coverUrl.trim())}
              alt=""
              className="h-12 w-9 rounded border object-cover"
            />
          )}
        </div>
      )}
    </div>
  );
}

function FolderEditorCard({
  folder,
  allowCover,
  canUp,
  canDown,
  onChange,
  onMove,
  onRemove,
}: {
  folder: MaterialFolder;
  allowCover: boolean;
  canUp: boolean;
  canDown: boolean;
  onChange: (next: MaterialFolder) => void;
  onMove: (d: -1 | 1) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(true);
  const count = countCourseItems(folder.items);

  return (
    <div className="sm-folder" style={{ boxShadow: 'none' }}>
      <div
        className="flex flex-wrap items-center gap-2 px-3.5 py-2.5"
        style={{ background: 'var(--sm-surface-soft)' }}
      >
        <button
          type="button"
          className="sm-folder-icon shrink-0"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          title={open ? 'طي المجلد' : 'فتح المجلد'}
        >
          {open ? <FolderOpen size={18} /> : <Folder size={18} />}
        </button>

        <input
          className="sm-input flex-1 text-sm font-bold"
          style={{ minWidth: 160, padding: '6px 12px' }}
          value={folder.label}
          onChange={(e) => onChange({ ...folder, label: e.target.value })}
          placeholder="اسم المجلد..."
        />

        <span className="sm-count">{count}</span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '6px 9px', opacity: canUp ? 1 : 0.4 }}
            disabled={!canUp}
            onClick={() => onMove(-1)}
            aria-label="تحريك المجلد لأعلى"
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '6px 9px', opacity: canDown ? 1 : 0.4 }}
            disabled={!canDown}
            onClick={() => onMove(1)}
            aria-label="تحريك المجلد لأسفل"
          >
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '6px 9px', color: '#dc2626' }}
            onClick={() => {
              if (folder.items.length === 0 || confirm(`حذف المجلد "${folder.label}" بكل ما بداخله؟`)) {
                onRemove();
              }
            }}
            aria-label="حذف المجلد"
          >
            <Trash2 size={14} />
          </button>
          <button
            type="button"
            className="course-action-btn"
            style={{ padding: '6px 9px' }}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'طي' : 'توسيع'}
          >
            {open ? <ChevronDown size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="p-3.5" style={{ borderTop: '2px dashed var(--sm-border-dashed)' }}>
          <MaterialListEditor
            items={folder.items}
            onChange={(nextItems) => onChange({ ...folder, items: nextItems })}
            allowCover={allowCover}
            nested
          />
        </div>
      )}
    </div>
  );
}

// ---------- محرّر القوائم (روابط جامعية، مواقع أخرى، امتحانات، ...) ----------
function ListTab({ listKey, draft, setDraft }: { listKey: ListKey; draft: Content; setDraft: (c: Content) => void }) {
  const [filter, setFilter] = useState('');
  const items = draft.lists[listKey];
  const set = (next: LinkItem[]) => setDraft({ ...draft, lists: { ...draft.lists, [listKey]: next } });
  const update = (i: number, patch: Partial<LinkItem>) => set(items.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  };
  const duplicate = (i: number) => {
    const copy = [...items];
    copy.splice(i + 1, 0, { ...items[i], label: `${items[i].label} (نسخة)` });
    set(copy);
  };

  const q = filter.trim().toLowerCase();
  const visible = items
    .map((it, idx) => ({ it, idx }))
    .filter(({ it }) => !q || it.label.toLowerCase().includes(q) || (it.desc ?? '').toLowerCase().includes(q));

  return (
    <div className="sm-panel grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold">{LIST_TITLES[listKey]}</h2>
          <p className="text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
            العنصر الذي بدون رابط يظهر كـ «قريباً» أو معطّل للزوار.
          </p>
        </div>
        <button type="button" className="sm-btn" onClick={() => set([...items, { label: '', href: '' }])}>
          <Plus size={18} /> إضافة عنصر
        </button>
      </div>

      {items.length > 4 && (
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--sm-mid)' }}
          />
          <input
            className="sm-input pr-9 text-sm"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="تصفية عناصر القائمة..."
          />
        </div>
      )}

      {visible.length === 0 ? (
        <Notice kind="info">
          {items.length === 0 ? 'القائمة فارغة. اضغط "إضافة عنصر" للبدء.' : 'لا توجد عناصر مطابقة للبحث.'}
        </Notice>
      ) : (
        <div className="grid gap-3">
          {visible.map(({ it, idx }) => {
            const PreviewIcon = iconFor(it.icon);
            const active = it.href.trim().length > 0;
            return (
              <div
                key={idx}
                className="grid gap-3 rounded-2xl p-4"
                style={{
                  background: 'var(--sm-surface-hover)',
                  border: '2px solid var(--sm-border-soft)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="sm-count">#{idx + 1}</span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                      style={{
                        background: active ? 'rgba(22, 163, 74, 0.14)' : 'var(--sm-surface-pill)',
                        color: active ? '#16a34a' : 'var(--sm-mid)',
                      }}
                    >
                      {active ? 'مفعّل' : 'قريباً (بدون رابط)'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      className="course-action-btn"
                      style={{ padding: '6px 10px', opacity: idx > 0 ? 1 : 0.4 }}
                      disabled={idx === 0}
                      onClick={() => move(idx, -1)}
                      aria-label="تحريك لأعلى"
                    >
                      <ArrowUp size={15} />
                    </button>
                    <button
                      type="button"
                      className="course-action-btn"
                      style={{ padding: '6px 10px', opacity: idx < items.length - 1 ? 1 : 0.4 }}
                      disabled={idx === items.length - 1}
                      onClick={() => move(idx, 1)}
                      aria-label="تحريك لأسفل"
                    >
                      <ArrowDown size={15} />
                    </button>
                    <button
                      type="button"
                      className="course-action-btn"
                      style={{ padding: '6px 10px' }}
                      onClick={() => duplicate(idx)}
                      title="تكرار العنصر"
                      aria-label="تكرار العنصر"
                    >
                      <Copy size={15} />
                    </button>
                    <button
                      type="button"
                      className="course-action-btn"
                      style={{ padding: '6px 10px', color: '#dc2626' }}
                      onClick={() => set(items.filter((_, j) => j !== idx))}
                      aria-label="حذف"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    className="sm-input text-sm"
                    value={it.label}
                    onChange={(e) => update(idx, { label: e.target.value })}
                    placeholder="الاسم الظاهر..."
                  />
                  <input
                    className="sm-input text-sm"
                    value={it.desc ?? ''}
                    onChange={(e) => update(idx, { desc: e.target.value })}
                    placeholder="وصف قصير (اختياري)..."
                  />
                </div>

                <div className={`grid gap-2.5 ${listKey === 'uniLinks' ? 'sm:grid-cols-[220px_1fr]' : ''}`}>
                  {listKey === 'uniLinks' && (
                    <div className="flex items-center gap-2">
                      <span className="sm-material-icon shrink-0">
                        <PreviewIcon size={18} />
                      </span>
                      <select
                        className="sm-input text-sm"
                        value={it.icon ?? 'link'}
                        onChange={(e) => update(idx, { icon: e.target.value })}
                        aria-label="الأيقونة"
                      >
                        {Object.entries(LINK_ICONS).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <input
                      className="sm-input text-sm"
                      dir="ltr"
                      value={it.href}
                      onChange={(e) => update(idx, { href: e.target.value })}
                      placeholder="https://..."
                    />
                    {active && (
                      <a
                        href={/^https?:/i.test(it.href.trim()) ? it.href.trim() : `https://${it.href.trim()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm-icon-btn shrink-0"
                        title="اختبار الرابط"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------- تبويب الإعدادات ----------
function SettingsTab({
  session,
  stored,
  onReload,
  onConnectGitHub,
  onResetGitHub,
}: {
  session: Session;
  stored: Stored | null;
  onReload: () => Promise<void>;
  onConnectGitHub: (token: string, s: Settings) => void;
  onResetGitHub: () => void;
}) {
  return (
    <div className="sm-panel grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold">إعدادات الاتصال والنشر</h2>
          <p className="text-xs font-semibold" style={{ color: 'var(--sm-mid)' }}>
            {session.mode === 'github'
              ? `متصل حالياً بالمستودع ${session.settings.repo} على الفرع ${session.settings.branch}`
              : 'أنت حالياً في وضع المعاينة المحلية. يمكنك ربط GitHub للنشر المباشر في أي وقت.'}
          </p>
        </div>
        <button type="button" className="course-action-btn" onClick={() => void onReload()}>
          <RotateCcw size={15} />
          <span>إعادة تحميل المحتوى من المصدر</span>
        </button>
      </div>

      {session.mode === 'github' ? (
        <div className="grid gap-3 rounded-2xl p-4" style={{ background: 'var(--sm-surface-hover)' }}>
          <p className="text-sm font-bold">
            المستودع: <code dir="ltr">{session.settings.repo}</code> • الفرع: <code dir="ltr">{session.settings.branch}</code> • الملف:{' '}
            <code dir="ltr">{session.settings.path}</code>
          </p>
          <div>
            <button
              type="button"
              className="sm-btn sm-btn-ghost"
              style={{ color: '#dc2626' }}
              onClick={onResetGitHub}
            >
              <Trash2 size={16} />
              فصل وحذف بيانات GitHub من المتصفح
            </button>
          </div>
        </div>
      ) : stored ? (
        <div className="rounded-2xl p-4" style={{ background: 'var(--sm-surface-hover)' }}>
          <h3 className="mb-3 text-base font-extrabold">الدخول لحساب GitHub المربوط ({stored.repo})</h3>
          <Login
            stored={stored}
            onOk={(token) => onConnectGitHub(token, { repo: stored.repo, branch: stored.branch, path: stored.path })}
            onReset={onResetGitHub}
          />
        </div>
      ) : (
        <div className="rounded-2xl p-4" style={{ background: 'var(--sm-surface-hover)' }}>
          <h3 className="mb-3 text-base font-extrabold">ربط مستودع GitHub للنشر المباشر</h3>
          <Setup onDone={(s, token) => onConnectGitHub(token, s)} />
        </div>
      )}
    </div>
  );
}
