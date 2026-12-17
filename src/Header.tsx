import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { asset } from './pages/utils';
import SearchBar from './SearchBar';
import { toggleTheme, useTheme } from './theme';

// روابط الهيدر: غيّر الاسم أو الرابط أو أضف سطر جديد
const NAV = [
  { label: 'المواد الدراسية', href: '#/materials' },
  { label: 'التخصصات الجامعية', href: '#/majors' },
  { label: 'امتحانات المستوى', href: '#/exams' },
  { label: 'روابط جامعية', href: '#/uni-links' },
  { label: 'الخريطة الجامعية', href: '#/map' },
  { label: 'اعرف مدرسك', href: '#/teachers' },
  { label: 'من نحن', href: '#/about' },
];

const isNavActive = (route: string, href: string) =>
  route === href || (href === '#/materials' && route.startsWith('#/course/'));

export default function Header({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isDark = theme === 'dark';

  // نسكّر قائمة الموبايل لما تتغير الصفحة
  useEffect(() => {
    setOpen(false);
  }, [route]);

  return (
    <header
      dir="rtl"
      lang="ar"
      className="sm-header sticky top-0 z-[100] w-full"
      style={{ fontFamily: "'Cairo', sans-serif", height: 'var(--header-h)', boxSizing: 'border-box' }}
    >
      <div className="flex h-full w-full items-center justify-between gap-2 ps-3 pe-3 sm:gap-3 sm:ps-4 sm:pe-6">
        {/* اليمين: الشعار (يرجّع للرئيسية) + الروابط */}
        <div className="flex min-w-0 items-center gap-3 xl:gap-5">
          <a href="#/" aria-label="لجنة السنافر - الصفحة الرئيسية" className="flex shrink-0 items-center">
            <img
              src={asset('/assets/aistudio/logo__1__a264bee9.png')}
              alt="لجنة السنافر"
              draggable={false}
              className="rounded-full"
              style={{ height: 'calc(var(--header-h) - 16px)', width: 'calc(var(--header-h) - 16px)', objectFit: 'contain' }}
            />
          </a>
          <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="sm-nav-link"
                aria-current={isNavActive(route, n.href) ? 'page' : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>

        {/* اليسار: شريط البحث + زر الوضع الليلي + زر القائمة للموبايل */}
        <div className="flex shrink-0 items-center gap-2">
          <SearchBar route={route} />

          <button
            type="button"
            className="sm-icon-btn sm-theme-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
            aria-pressed={isDark}
            title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
          >
            {isDark ? <Sun size={19} strokeWidth={2.4} /> : <Moon size={19} strokeWidth={2.4} />}
          </button>

          <button
            type="button"
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="sm-icon-btn lg:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={21} strokeWidth={2.5} /> : <Menu size={21} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="absolute inset-x-0 flex flex-col gap-1 px-4 pb-3 lg:hidden"
          style={{
            top: 'var(--header-h)',
            background: 'var(--sm-surface)',
            borderBottom: '4px solid var(--sm-blue)',
          }}
        >
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="sm-nav-link"
              style={{ borderRadius: 12, padding: '12px 12px' }}
              aria-current={isNavActive(route, n.href) ? 'page' : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
