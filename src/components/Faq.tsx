import type { ReactNode } from 'react';

export interface FaqItem {
  q: string;
  a: ReactNode;
}

/** Native <details> list. The first item starts open, as in the reference. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <>
      {items.map((it, i) => (
        <details key={it.q} open={i === 0} className="[border-top:1.5px_solid_var(--color-rule)]">
          <summary className="text-ink">{it.q}</summary>
          <p className="mt-0 mb-[22px] max-w-[700px]">{it.a}</p>
        </details>
      ))}
    </>
  );
}
