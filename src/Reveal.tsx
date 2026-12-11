import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * يخلّي المحتوى يظهر بتأثير fade in لما تنزل شوي وتوصل له.
 * يشتغل مرة وحدة (once) وبيحترم إعداد "تقليل الحركة" بالجهاز.
 */
export default function Reveal({ id, children }: { id?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`reveal${seen ? ' is-seen' : ''}`}>
      {children}
    </section>
  );
}
