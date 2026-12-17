import type { ReactNode } from 'react';

export default function Reveal({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="reveal is-seen">
      {children}
    </section>
  );
}
