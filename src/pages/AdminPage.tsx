import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Lock, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import { ALL_COURSES, COURSES, LEVELS, SECTIONS, levelOf } from '../data/courses';
import { LINK_ICONS } from '../icons';
import {
  DEFAULT_CONTENT,
  LIST_TITLES,
  isFolder,
  mergeContent,
  setContent,
  type Content,
  type LinkItem,
  type ListKey,
  type MaterialItem,
  type SectionKey,
} from '../data/content';

/**
 * ====== Ù„ÙˆØ­Ø© Ø§Ù„Ø£Ø¯Ù…Ù† (Ù…Ø®ÙÙŠØ©: #/adminØŒ Ù…Ø´ Ù…Ø±Ø¨ÙˆØ·Ø© Ø¨Ø£ÙŠ Ø±Ø§Ø¨Ø· Ø¨Ø§Ù„Ù…ÙˆÙ‚Ø¹) ======
 *
 * Ø§Ù„Ù…ÙˆÙ‚Ø¹ Ø«Ø§Ø¨Øª Ø¹Ù„Ù‰ GitHub PagesØŒ ÙÙ…Ø§ÙÙŠ Ø³ÙŠØ±ÙØ±. Ø§Ù„Ø­Ù…Ø§ÙŠØ© Ø§Ù„Ø­Ù‚ÙŠÙ‚ÙŠØ© Ù‡ÙŠ "ØªÙˆÙƒÙ†" GitHub:
 *  - Ø¨ØªØ¹Ù…Ù„ ØªÙˆÙƒÙ† (Fine-grained) Ø¥Ù„Ù‡ ØµÙ„Ø§Ø­ÙŠØ© Contents: Read and write Ø¹Ù„Ù‰ Ù…Ø³ØªÙˆØ¯Ø¹ Ø§Ù„Ù…ÙˆÙ‚Ø¹ Ø¨Ø³.
 *  - Ø£ÙˆÙ„ Ù…Ø±Ø© Ø¨ØªØ¯Ø®Ù„ Ø§Ù„ØªÙˆÙƒÙ† + Ø¨ØªØ®ØªØ§Ø± Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯. Ø§Ù„ØªÙˆÙƒÙ† Ø¨ÙŠÙ†Ø­ÙØ¸ Ø¨Ù…ØªØµÙØ­Ùƒ Ù…Ø´ÙÙ‘Ø± Ø¨Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ (AES-GCM).
 *  - Ø¨Ø¹Ø¯Ù‡Ø§ Ø¨ØªØ¯Ø®Ù„ Ø¨Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø¨Ø³. Ø£ÙŠ Ø­Ø¯Ø§ Ø¨ÙŠÙØªØ­ Ø§Ù„ØµÙØ­Ø© Ø¨Ø¯ÙˆÙ† Ø§Ù„ØªÙˆÙƒÙ† Ù…Ø§ Ø¨ÙŠÙ‚Ø¯Ø± ÙŠØ¹Ø¯Ù‘Ù„ Ø´ÙŠ.
 *  - Ø§Ù„Ø­ÙØ¸ = commit Ø¹Ù„Ù‰ Ù…Ù„Ù public/content.jsonØŒ ÙˆØ§Ù„Ù…ÙˆÙ‚Ø¹ Ø¨ÙŠØªØ­Ø¯Ù‘Ø« Ø¨Ø¹Ø¯ ~1-2 Ø¯Ù‚ÙŠÙ‚Ø©.
 */

const STORE_KEY = 'sm-admin-v1';
const enc = new TextEncoder();
const dec = new TextDecoder();

type Settings = { repo: string; branch: string; path: string };
type Stored = Settings & { salt: string; iv: string; ct: string };

// ---------- ØªØ´ÙÙŠØ± Ø§Ù„ØªÙˆÙƒÙ† ----------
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
  if (r.status === 401) throw new Error('Ø§Ù„ØªÙˆÙƒÙ† ØºÙ„Ø· Ø£Ùˆ Ù…Ù†ØªÙ‡ÙŠ.');
  if (r.status === 404) throw new Error('Ø§Ù„Ù…Ø³ØªÙˆØ¯Ø¹ Ù…Ø´ Ù…ÙˆØ¬ÙˆØ¯ØŒ Ø£Ùˆ Ø§Ù„ØªÙˆÙƒÙ† Ù…Ø§ Ù…Ø¹Ù‡ ØµÙ„Ø§Ø­ÙŠØ© Ø¹Ù„ÙŠÙ‡. ØªØ£ÙƒØ¯ Ù…Ù† Ø§Ù„Ø§Ø³Ù… (owner/repo).');
  if (!r.ok) throw new Error(`Ø®Ø·Ø£ Ù…Ù† GitHub (${r.status}).`);
  const j = await r.json();
  if (j.permissions && !j.permissions.push) throw new Error('Ø§Ù„ØªÙˆÙƒÙ† Ù…Ø§ Ù…Ø¹Ù‡ ØµÙ„Ø§Ø­ÙŠØ© ÙƒØªØ§Ø¨Ø© (Contents: Read and write).');
}

async function loadFile(s: Settings, token: string): Promise<{ sha?: string; content: Content }> {
  const r = await fetch(`${fileUrl(s)}?ref=${encodeURIComponent(s.branch)}`, { headers: headers(token), cache: 'no-store' });
  if (r.status === 404) return { content: DEFAULT_CONTENT };
  if (!r.ok) throw new Error(`ØªØ¹Ø°Ù‘Ø± ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ù…Ø­ØªÙˆÙ‰ (${r.status}).`);
  const j = await r.json();
  const text = dec.decode(fromB64(String(j.content).replace(/\s/g, '')));
  return { sha: j.sha, content: mergeContent(JSON.parse(text)) };
}

async function saveFile(s: Settings, token: string, content: Content, sha?: string): Promise<string> {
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
  if (r.status === 409 || r.status === 422) throw new Error('Ø§Ù„Ù…Ù„Ù ØªØºÙŠÙ‘Ø± Ø¹Ù„Ù‰ GitHub Ù…Ù† Ù…ÙƒØ§Ù† Ø«Ø§Ù†ÙŠ. Ø­Ø¯Ù‘Ø« Ø§Ù„ØµÙØ­Ø© ÙˆØ­Ù…Ù‘Ù„ Ø§Ù„Ù…Ø­ØªÙˆÙ‰ Ù…Ù† Ø¬Ø¯ÙŠØ¯.');
  if (r.status === 401 || r.status === 403 || r.status === 404) throw new Error('GitHub Ø±ÙØ¶ Ø§Ù„Ø­ÙØ¸: ØªØ£ÙƒØ¯ Ù…Ù† ØµÙ„Ø§Ø­ÙŠØ§Øª Ø§Ù„ØªÙˆÙƒÙ†.');
  if (!r.ok) throw new Error(`ÙØ´Ù„ Ø§Ù„Ø­ÙØ¸ (${r.status}).`);
  const j = await r.json();
  return j.content.sha as string;
}

// ---------- ØªÙ†Ø¸ÙŠÙ Ø§Ù„Ø±ÙˆØ§Ø¨Ø· Ù‚Ø¨Ù„ Ø§Ù„Ø­ÙØ¸ ----------
function cleanHref(v: string): string {
  const t = (v ?? '').trim();
  if (!t) return '';
  if (/^(javascript|data|vbscript):/i.test(t)) throw new Error('Ø±Ø§Ø¨Ø· ØºÙŠØ± Ù…Ø³Ù…ÙˆØ­: ' + t);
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

// ---------- Ø§Ù„ØµÙØ­Ø© ----------
export default function AdminPage() {
  const [stored, setStored] = useState<Stored | null>(readStored);
  const [session, setSession] = useState<{ token: string; settings: Settings } | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Ù„ÙˆØ­Ø© Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  return (
    <div dir="rtl" lang="ar" className="sm-page w-full" style={{ minHeight: '100vh' }}>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="sm-title text-4xl sm:text-5xl">Ù„ÙˆØ­Ø© Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©</h1>
        <div className="mt-6">
          {session ? (
            <Editor session={session} onLogout={() => setSession(null)} />
          ) : stored ? (
            <Login
              stored={stored}
              onOk={(token) => setSession({ token, settings: { repo: stored.repo, branch: stored.branch, path: stored.path } })}
              onReset={() => {
                if (confirm('Ù‡ÙŠÙƒ Ø¨ØªÙ†Ù…Ø³Ø­ Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§Ù„Ù„ÙˆØ­Ø© Ù…Ù† Ù‡Ø§Ù„Ù…ØªØµÙØ­ (Ø¨ØªØ­ØªØ§Ø¬ ØªØ¯Ø®Ù„ Ø§Ù„ØªÙˆÙƒÙ† Ù…Ù† Ø¬Ø¯ÙŠØ¯). Ù…ØªØ£ÙƒØ¯ØŸ')) {
                  localStorage.removeItem(STORE_KEY);
                  setStored(null);
                }
              }}
            />
          ) : (
            <Setup
              onDone={(s, token) => {
                setStored(readStored());
                setSession({ token, settings: { repo: s.repo, branch: s.branch, path: s.path } });
              }}
            />
          )}
        </div>
        <p className="mt-10 text-sm font-semibold" style={{ color: 'var(--sm-mid)' }}>
          <a href="#/" style={{ color: 'inherit' }}>â† Ø±Ø¬ÙˆØ¹ Ù„Ù„Ù…ÙˆÙ‚Ø¹</a>
        </p>
      </div>
    </div>
  );
}

function Notice({ kind, children }: { kind: 'err' | 'ok' | 'info'; children: React.ReactNode }) {
  const color = kind === 'err' ? '#b3261e' : kind === 'ok' ? '#1b7a3d' : 'var(--sm-mid)';
  return (
    <div className="sm-card" style={{ borderColor: color, boxShadow: 'none', color, fontWeight: 700, fontSize: 15 }}>
      {children}
    </div>
  );
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-bold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs" style={{ color: 'var(--sm-mid)' }}>{hint}</span>}
    </label>
  );
}

// ---------- Ø£ÙˆÙ„ Ù…Ø±Ø©: Ø¥Ø¹Ø¯Ø§Ø¯ Ø§Ù„ØªÙˆÙƒÙ† ÙˆØ§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ ----------
function Setup({ onDone }: { onDone: (s: Settings, token: string) => void }) {
  const [repo, setRepo] = useState('');
  const [branch, setBranch] = useState('main');
  const [token, setToken] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async () => {
    setErr('');
    const r = repo.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/\/$/, '');
    if (!/^[\w.-]+\/[\w.-]+$/.test(r)) return setErr('Ø§ÙƒØªØ¨ Ø§Ù„Ù…Ø³ØªÙˆØ¯Ø¹ Ø¨Ø´ÙƒÙ„ owner/repo.');
    if (!token.trim()) return setErr('Ø£Ø¯Ø®Ù„ Ø§Ù„ØªÙˆÙƒÙ†.');
    if (pw.length < 8) return setErr('Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ù„Ø§Ø²Ù… ÙŠÙƒÙˆÙ† 8 Ø£Ø­Ø±Ù Ø£Ùˆ Ø£ÙƒØ«Ø±.');
    if (pw !== pw2) return setErr('Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ ÙˆØªØ£ÙƒÙŠØ¯Ù‡ Ù…Ø´ Ù…ØªØ·Ø§Ø¨Ù‚ÙŠÙ†.');
    if (!window.crypto?.subtle) return setErr('Ø§Ù„Ù…ØªØµÙØ­ Ù…Ø§ Ø¨ÙŠØ¯Ø¹Ù… Ø§Ù„ØªØ´ÙÙŠØ± (Ù„Ø§Ø²Ù… Ø§Ù„Ù…ÙˆÙ‚Ø¹ ÙŠÙƒÙˆÙ† Ø¹Ù„Ù‰ https).');
    setBusy(true);
    try {
      const s: Settings = { repo: r, branch: branch.trim() || 'main', path: 'public/content.json' };
      await checkRepo(s, token.trim());
      const e = await encryptToken(token.trim(), pw);
      localStorage.setItem(STORE_KEY, JSON.stringify({ ...s, ...e } satisfies Stored));
      onDone(s, token.trim());
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'ØµØ§Ø± Ø®Ø·Ø£.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-4">
      <Notice kind="info">
        <span>
          Ø¥Ø¹Ø¯Ø§Ø¯ Ø£ÙˆÙ„ Ù…Ø±Ø©. Ø§Ù„Ø­Ù…Ø§ÙŠØ© Ø§Ù„Ø­Ù‚ÙŠÙ‚ÙŠØ© Ù‡ÙŠ Ø§Ù„ØªÙˆÙƒÙ†: Ø¨Ø¯ÙˆÙ†Ù‡ Ø­Ø¯Ø§ Ù…Ø§ Ø¨ÙŠÙ‚Ø¯Ø± ÙŠØ­ÙØ¸ ØªØ¹Ø¯ÙŠÙ„. Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ø¨ÙŠØ´ÙÙ‘Ø± Ø§Ù„ØªÙˆÙƒÙ† Ø¹Ù„Ù‰ Ù…ØªØµÙØ­Ùƒ Ø¨Ø³.
        </span>
      </Notice>
      <details className="sm-card" style={{ display: 'block', boxShadow: 'none' }}>
        <summary className="cursor-pointer font-bold">ÙƒÙŠÙ Ø¨Ø¹Ù…Ù„ Ø§Ù„ØªÙˆÙƒÙ†ØŸ</summary>
        <ol className="mt-3 list-decimal pr-5 text-sm" style={{ lineHeight: 2 }}>
          <li>GitHub â† Settings â† Developer settings â† Personal access tokens â† Fine-grained tokens â† Generate new token.</li>
          <li>Repository access: Only select repositoriesØŒ ÙˆØ§Ø®ØªØ± Ù…Ø³ØªÙˆØ¯Ø¹ Ø§Ù„Ù…ÙˆÙ‚Ø¹.</li>
          <li>Permissions â† Repository permissions â† Contents: Read and write.</li>
          <li>Ø­Ø· Ù…Ø¯Ø© Ø§Ù†ØªÙ‡Ø§Ø¡ (Ù…Ø«Ù„Ø§Ù‹ Ø³Ù†Ø©)ØŒ ÙˆØ§Ù†Ø³Ø® Ø§Ù„ØªÙˆÙƒÙ† ÙˆØ£Ù„ØµÙ‚Ù‡ ØªØ­Øª.</li>
        </ol>
      </details>
      <Field label="Ø§Ù„Ù…Ø³ØªÙˆØ¯Ø¹" hint="Ù…Ø«Ø§Ù„: username/smurfs-site">
        <input className="sm-input" dir="ltr" value={repo} onChange={(e) => setRepo(e.target.value)} placeholder="owner/repo" />
      </Field>
      <Field label="Ø§Ù„ÙØ±Ø¹ (branch)">
        <input className="sm-input" dir="ltr" value={branch} onChange={(e) => setBranch(e.target.value)} />
      </Field>
      <Field label="ØªÙˆÙƒÙ† GitHub">
        <input className="sm-input" dir="ltr" type="password" autoComplete="off" value={token} onChange={(e) => setToken(e.target.value)} placeholder="github_pat_..." />
      </Field>
      <Field label="Ø§Ø®ØªØ± Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ Ù„Ù„ÙˆØ­Ø©">
        <input className="sm-input" type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
      </Field>
      <Field label="Ø£ÙƒÙ‘Ø¯ Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯">
        <input className="sm-input" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} />
      </Field>
      {err && <Notice kind="err">{err}</Notice>}
      <div>
        <button type="button" className="sm-btn" disabled={busy} onClick={submit}>
          <Lock size={18} /> {busy ? 'Ø¬Ø§Ø±ÙŠ Ø§Ù„ØªØ­Ù‚Ù‚...' : 'ØªÙØ¹ÙŠÙ„ ÙˆØ¯Ø®ÙˆÙ„'}
        </button>
      </div>
    </div>
  );
}

// ---------- ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„ ----------
function Login({ stored, onOk, onReset }: { stored: Stored; onOk: (token: string) => void; onReset: () => void }) {
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const submit = async () => {
    if (!pw || busy) return;
    setBusy(true);
    setErr('');
    try {
      onOk(await decryptToken(stored, pw));
    } catch {
      await new Promise((r) => setTimeout(r, 1200)); // ØªØ¨Ø·ÙŠØ¡ Ø§Ù„Ù…Ø­Ø§ÙˆÙ„Ø§Øª Ø§Ù„Ø®Ø§Ø·Ø¦Ø©
      setErr('Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ ØºÙ„Ø·.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <Field label="Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯">
        <input className="sm-input" type="password" autoFocus autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} />
      </Field>
      {err && <Notice kind="err">{err}</Notice>}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="sm-btn" disabled={busy || !pw}>
          <Lock size={18} /> {busy ? '...' : 'Ø¯Ø®ÙˆÙ„'}
        </button>
        <button type="button" className="text-sm font-bold underline" style={{ color: 'var(--sm-mid)' }} onClick={onReset}>
          Ù†Ø³ÙŠØª Ø§Ù„Ø¨Ø§Ø³ÙˆÙˆØ±Ø¯ / Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯
        </button>
      </div>
    </form>
  );
}

// ---------- Ø§Ù„Ù…Ø­Ø±Ù‘Ø± ----------
type Tab = 'courses' | 'hub' | 'social' | ListKey;
const TABS: { key: Tab; label: string }[] = [
  { key: 'courses', label: 'Ø±ÙˆØ§Ø¨Ø· Ø§Ù„Ù…ÙˆØ§Ø¯' },
  { key: 'hub', label: 'Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠØ©' },
  { key: 'social', label: 'Ø§Ù„Ø³ÙˆØ´ÙŠØ§Ù„' },
  ...(Object.keys(LIST_TITLES) as ListKey[]).map((k) => ({ key: k as Tab, label: LIST_TITLES[k] })),
];

function Editor({ session, onLogout }: { session: { token: string; settings: Settings }; onLogout: () => void }) {
  const { token, settings } = session;
  const [draft, setDraft] = useState<Content>(DEFAULT_CONTENT);
  const [base, setBase] = useState(JSON.stringify(DEFAULT_CONTENT));
  const [sha, setSha] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'err' | 'ok'; text: string } | null>(null);
  const [tab, setTab] = useState<Tab>('courses');

  useEffect(() => {
    let alive = true;
    loadFile(settings, token)
      .then((r) => {
        if (!alive) return;
        setDraft(r.content);
        setBase(JSON.stringify(r.content));
        setSha(r.sha);
      })
      .catch((e) => alive && setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'ØªØ¹Ø°Ù‘Ø± Ø§Ù„ØªØ­Ù…ÙŠÙ„.' }))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [settings, token]);

  const dirty = JSON.stringify(draft) !== base;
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
      const newSha = await saveFile(settings, token, cleaned, sha);
      setSha(newSha);
      setDraft(cleaned);
      setBase(JSON.stringify(cleaned));
      setContent(cleaned);
      setMsg({ kind: 'ok', text: 'Ø§Ù†Ø­ÙØ¸ Ø¹Ù„Ù‰ GitHub. Ø§Ù„ØªØºÙŠÙŠØ± Ø¨ÙŠØ¸Ù‡Ø± Ù„Ù„Ø²ÙˆØ§Ø± Ø¨Ø¹Ø¯ Ø¯Ù‚ÙŠÙ‚Ø© Ø£Ùˆ Ø¯Ù‚ÙŠÙ‚ØªÙŠÙ† (Ù„Ù…Ø§ ÙŠØ®Ù„Øµ Ø§Ù„Ù†Ø´Ø±).' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'ÙØ´Ù„ Ø§Ù„Ø­ÙØ¸.' });
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Notice kind="info">Ø¬Ø§Ø±ÙŠ ØªØ­Ù…ÙŠÙ„ Ø§Ù„Ù…Ø­ØªÙˆÙ‰...</Notice>;

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="sm-btn" disabled={busy || !dirty} onClick={save}>
          <Save size={18} /> {busy ? 'Ø¬Ø§Ø±ÙŠ Ø§Ù„Ø­ÙØ¸...' : 'Ø­ÙØ¸ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„Ø§Øª'}
        </button>
        <button
          type="button"
          className="sm-btn sm-btn-ghost"
          onClick={() => {
            if (!dirty || confirm('ÙÙŠ ØªØ¹Ø¯ÙŠÙ„Ø§Øª Ù…Ø§ Ø§Ù†Ø­ÙØ¸Øª. ØªØ·Ù„Ø¹ Ø¨Ø¯ÙˆÙ† Ø­ÙØ¸ØŸ')) onLogout();
          }}
        >
          <LogOut size={18} /> Ø®Ø±ÙˆØ¬
        </button>
        {dirty && <span className="text-sm font-bold" style={{ color: '#b3261e' }}>â— ØªØ¹Ø¯ÙŠÙ„Ø§Øª ØºÙŠØ± Ù…Ø­ÙÙˆØ¸Ø©</span>}
      </div>
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className="sm-nav-link"
            aria-current={tab === t.key ? 'page' : undefined}
            style={{ border: '2px solid var(--sm-blue)', background: tab === t.key ? undefined : '#fff', cursor: 'pointer' }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'courses' && <CoursesTab draft={draft} setDraft={setDraft} />}
      {tab === 'hub' && (
        <div className="grid gap-4">
          <Field label="Ø±Ø§Ø¨Ø· Ù…Ù†ØµØ© Ù…ÙˆØ¯Ù„">
            <input className="sm-input" dir="ltr" value={draft.hub.moodle} onChange={(e) => setDraft({ ...draft, hub: { ...draft.hub, moodle: e.target.value } })} placeholder="https://..." />
          </Field>
          <Field label="Ø±Ø§Ø¨Ø· Ø¨ÙˆØ§Ø¨Ø© Ø§Ù„Ø·Ø§Ù„Ø¨">
            <input className="sm-input" dir="ltr" value={draft.hub.portal} onChange={(e) => setDraft({ ...draft, hub: { ...draft.hub, portal: e.target.value } })} placeholder="https://..." />
          </Field>
        </div>
      )}
      {tab === 'social' && (
        <div className="grid gap-4">
          {(
            [
              ['youtube', 'ÙŠÙˆØªÙŠÙˆØ¨'],
              ['whatsapp', 'ÙˆØ§ØªØ³Ø§Ø¨'],
              ['instagram', 'Ø§Ù†Ø³ØªØºØ±Ø§Ù…'],
              ['facebook', 'ÙÙŠØ³Ø¨ÙˆÙƒ'],
            ] as const
          ).map(([k, label]) => (
            <Field key={k} label={label} hint="Ø§ØªØ±ÙƒÙ‡ ÙØ§Ø¶ÙŠ Ù„Ø¥Ø®ÙØ§Ø¡ Ø§Ù„Ø±Ø§Ø¨Ø· (Ø¨ØªØ¶Ù„ Ø§Ù„Ø£ÙŠÙ‚ÙˆÙ†Ø© Ø¨Ø§Ù‡ØªØ©).">
              <input className="sm-input" dir="ltr" value={draft.social[k]} onChange={(e) => setDraft({ ...draft, social: { ...draft.social, [k]: e.target.value } })} placeholder="https://..." />
            </Field>
          ))}
        </div>
      )}
      {tab !== 'courses' && tab !== 'hub' && tab !== 'social' && (
        <ListTab listKey={tab} draft={draft} setDraft={setDraft} />
      )}
    </div>
  );
}

function serializeMaterials(items: MaterialItem[] = [], indent = ''): string {
  return items
    .map((item) => {
      if (isFolder(item)) {
        const head = `${indent}Ù…Ø¬Ù„Ø¯: ${item.label}`;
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

    if (line.startsWith('Ù…Ø¬Ù„Ø¯:')) {
      const folder: MaterialItem = { label: line.slice(5).trim(), type: 'folder', items: [] };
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
  const [id, setId] = useState(COURSES[0]?.id ?? '');
  const links = draft.courses[id] ?? {};
  const filled = useMemo(
    () => Object.values(draft.courses).filter((l) => Object.values(l).some((v) => Array.isArray(v) && v.length > 0)).length,
    [draft.courses],
  );

  return (
    <div className="grid gap-4">
      <Field label="Ø§Ù„Ù…Ø§Ø¯Ø©" hint={`${filled} Ù…Ù† ${COURSES.length} Ù…Ø§Ø¯Ø© ÙÙŠÙ‡Ø§ Ø±ÙˆØ§Ø¨Ø·.`}>
        <select className="sm-input" value={id} onChange={(e) => setId(e.target.value)}>
          {LEVELS.map((lv) => (
            <optgroup key={lv.key} label={lv.title}>
              {ALL_COURSES.filter((c) => (COURSES.some(pc=>pc.id===c.id) ? levelOf(c.id) : 'online') === lv.key).map((c) => (
                <option key={c.id} value={c.id}>
                  {Object.values(draft.courses[c.id] ?? {}).some((v) => Array.isArray(v) && v.length > 0) ? 'âœ“ ' : ''}
                  {c.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>
      {SECTIONS.map((s) => (
        <Field key={s.key} label={s.title} hint="Ø³Ø·Ø± Ù„ÙƒÙ„ Ù…Ù„Ù: Ø§Ù„Ø§Ø³Ù… | Ø§Ù„Ø±Ø§Ø¨Ø· (Ø£Ùˆ Ù…Ø¬Ù„Ø¯: Ø§Ù„Ø§Ø³Ù… ÙˆØ§Ù„Ù…Ù„ÙØ§Øª ØªØ­ØªÙ‡ Ø¨Ù…Ø³Ø§ÙØªÙŠÙ†).">
          <textarea
            className="sm-input"
            dir="ltr"
            rows={4}
            value={serializeMaterials(links[s.key])}
            placeholder="Ø§Ù„Ø§Ø³Ù… | https://..."
            onChange={(e) =>
              setDraft({
                ...draft,
                courses: {
                  ...draft.courses,
                  [id]: { ...links, [s.key]: parseMaterials(e.target.value) },
                },
              })
            }
          />
        </Field>
      ))}
    </div>
  );
}

function ListTab({ listKey, draft, setDraft }: { listKey: ListKey; draft: Content; setDraft: (c: Content) => void }) {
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

  return (
    <div className="grid gap-4">
      {items.length === 0 && <Notice kind="info">Ø§Ù„Ù‚Ø§Ø¦Ù…Ø© ÙØ§Ø¶ÙŠØ©. Ø§Ø¶ØºØ· "Ø¥Ø¶Ø§ÙØ© Ø¹Ù†ØµØ±".</Notice>}
      {items.map((it, i) => (
        <div key={i} className="sm-card" style={{ display: 'grid', gap: 10, boxShadow: 'none' }}>
          <input className="sm-input" value={it.label} onChange={(e) => update(i, { label: e.target.value })} placeholder="Ø§Ù„Ø§Ø³Ù…" />
          <input className="sm-input" value={it.desc ?? ''} onChange={(e) => update(i, { desc: e.target.value })} placeholder="ÙˆØµÙ Ù‚ØµÙŠØ± (Ø§Ø®ØªÙŠØ§Ø±ÙŠ)" />
          {listKey === 'uniLinks' && (
            <select className="sm-input" value={it.icon ?? 'link'} onChange={(e) => update(i, { icon: e.target.value })} aria-label="Ø§Ù„Ø£ÙŠÙ‚ÙˆÙ†Ø©">
              {Object.entries(LINK_ICONS).map(([k, v]) => (
                <option key={k} value={k}>
                  {'Ø§Ù„Ø£ÙŠÙ‚ÙˆÙ†Ø©: ' + v.label}
                </option>
              ))}
            </select>
          )}
          <input className="sm-input" dir="ltr" value={it.href} onChange={(e) => update(i, { href: e.target.value })} placeholder="https://..." />
          <div className="flex gap-2">
            <button type="button" className="sm-btn sm-btn-ghost" style={{ padding: '6px 12px' }} onClick={() => move(i, -1)} aria-label="ÙÙˆÙ‚">
              <ArrowUp size={16} />
            </button>
            <button type="button" className="sm-btn sm-btn-ghost" style={{ padding: '6px 12px' }} onClick={() => move(i, 1)} aria-label="ØªØ­Øª">
              <ArrowDown size={16} />
            </button>
            <button type="button" className="sm-btn sm-btn-ghost" style={{ padding: '6px 12px', color: '#b3261e' }} onClick={() => set(items.filter((_, j) => j !== i))} aria-label="Ø­Ø°Ù">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
      <div>
        <button type="button" className="sm-btn" onClick={() => set([...items, { label: '', href: '' }])}>
          <Plus size={18} /> Ø¥Ø¶Ø§ÙØ© Ø¹Ù†ØµØ±
        </button>
      </div>
    </div>
  );
}

