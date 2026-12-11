import PageShell from './PageShell';
import { LIST_TITLES, useContent } from '../data/content';
import { iconFor } from '../icons';
import { linkProps } from './utils';

/**
 * الروابط الجامعية: شبكة أيقونات دائرية (SVG). الأسماء والروابط والأيقونات بتتعبى من لوحة الأدمن (#/admin).
 * الأيقونة اللي رابطها فاضي بتظهر باهتة وما بتنفتح.
 */
export default function UniLinksPage() {
  const { lists } = useContent();
  const items = lists.uniLinks;
  return (
    <PageShell wide title={LIST_TITLES.uniLinks} subtitle="مواقع جامعية مهمة بمكان واحد.">
      <ul className="uni-grid">
        {items.map((it, i) => {
          const Icon = iconFor(it.icon);
          const inner = (
            <>
              <span className="uni-circle" aria-hidden="true">
                <Icon size={46} strokeWidth={1.9} />
              </span>
              <span className="uni-label">{it.label}</span>
              {it.desc && <span className="uni-desc">{it.desc}</span>}
            </>
          );
          return (
            <li key={`${it.label}-${i}`}>
              {it.href ? (
                <a href={it.href} {...linkProps(it.href)} className="uni-item">
                  {inner}
                </a>
              ) : (
                <span className="uni-item uni-off" aria-disabled="true" title="الرابط غير مضاف بعد">
                  {inner}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
