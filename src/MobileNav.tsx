type DockItem = {
  id: string;
  label: string;
  href: string;
  match: (route: string) => boolean;
  icon: JSX.Element;
};

const ITEMS: DockItem[] = [
  {
    id: 'home',
    label: 'الرئيسية',
    href: '#/',
    match: (r) => !r || r === '#' || r === '#/' || r === '#explore',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M11.35 3.24a1 1 0 0 1 1.3 0l8 6.86a1 1 0 0 1-.65 1.76H19v7.64a1.5 1.5 0 0 1-1.5 1.5h-3.75a.75.75 0 0 1-.75-.75V15.5a1 1 0 0 0-2 0v4.75a.75.75 0 0 1-.75.75H6.5A1.5 1.5 0 0 1 5 19.5v-7.64H4a1 1 0 0 1-.65-1.76l8-6.86Z" />
      </svg>
    ),
  },
  {
    id: 'materials',
    label: 'المواد',
    href: '#/materials',
    match: (r) => r === '#/materials' || r.startsWith('#/course/'),
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M3.5 5.25A1.75 1.75 0 0 1 5.25 3.5h3.9c1.27 0 2.38.75 2.85 1.85.47-1.1 1.58-1.85 2.85-1.85h3.9a1.75 1.75 0 0 1 1.75 1.75v12.5a1.5 1.5 0 0 1-1.5 1.5h-4.4c-1.08 0-1.99.64-2.36 1.55a.26.26 0 0 1-.48 0c-.37-.91-1.28-1.55-2.36-1.55H5a1.5 1.5 0 0 1-1.5-1.5V5.25Z" />
      </svg>
    ),
  },
  {
    id: 'majors',
    label: 'التخصصات',
    href: '#/majors',
    match: (r) => r === '#/majors' || r.startsWith('#/major/'),
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M12 4 2 8.8 12 13.6l8.2-3.94V16h1.8V8.8L12 4ZM5.5 12.6V17c0 1.9 2.9 3.5 6.5 3.5s6.5-1.6 6.5-3.5v-4.4L12 15.7l-6.5-3.1Z" />
      </svg>
    ),
  },
  {
    id: 'teachers',
    label: 'المدرسين',
    href: '#/teachers',
    match: (r) => r === '#/teachers' || r.startsWith('#/teacher/'),
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M6.25 7.5a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5ZM2 18.25c0-2.35 1.9-3.75 4.25-3.75s4.25 1.4 4.25 3.75V19.5a.75.75 0 0 1-.75.75h-7A.75.75 0 0 1 2 19.5v-1.25ZM11.5 4.5h9a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5H13v-2h7V6.5h-8.5v-2Z" />
      </svg>
    ),
  },
  {
    id: 'uni-links',
    label: 'الروابط',
    href: '#/uni-links',
    match: (r) => r === '#/uni-links' || r === '#/other-sites',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm5.92 6h-2.55a13.4 13.4 0 0 0-1.23-3.5 7.53 7.53 0 0 1 3.78 3.5ZM12 4.55c.72 1.03 1.32 2.38 1.66 3.95h-3.32C10.68 6.93 11.28 5.58 12 4.55ZM4.63 14a7.43 7.43 0 0 1 0-4h3.09a15.3 15.3 0 0 0 0 4H4.63Zm1.45 2h2.55c.33 1.28.76 2.46 1.23 3.5A7.53 7.53 0 0 1 6.08 16ZM8.63 8H6.08a7.53 7.53 0 0 1 3.78-3.5C9.39 5.54 8.96 6.72 8.63 8ZM12 19.45c-.72-1.03-1.32-2.38-1.66-3.95h3.32c-.34 1.57-.94 2.92-1.66 3.95Zm2.03-5.45H9.97a13.3 13.3 0 0 1 0-4h4.06a13.3 13.3 0 0 1 0 4Zm.11 5.5c.47-1.04.9-2.22 1.23-3.5h2.55a7.53 7.53 0 0 1-3.78 3.5Zm2.14-5.5a15.3 15.3 0 0 0 0-4h3.09a7.43 7.43 0 0 1 0 4h-3.09Z" />
      </svg>
    ),
  },
];

export default function MobileNav({ route }: { route: string }) {
  return (
    <nav className="sm-mobile-dock lg:hidden" dir="rtl" lang="ar" aria-label="التنقل السريع">
      <div className="sm-mobile-dock-track">
        {ITEMS.map((item) => {
          const active = item.match(route);
          return (
            <a
              key={item.id}
              href={item.href}
              className={`sm-mobile-dock-item${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={(e) => {
                if (item.id === 'home' && active) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              <span className="sm-mobile-dock-icon">{item.icon}</span>
              <span className="sm-mobile-dock-label">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
