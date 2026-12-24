import { useEffect, useRef } from 'react';

/**
 * Scroll-triggered animation. On the client, adds "armed" to the element
 * (CSS hides its parts) and then "in" once it scrolls into view (CSS plays
 * the animation). Without JavaScript, or with reduced motion, nothing is
 * hidden, so the prerendered page always shows its content.
 * onReveal runs just before "in" is added, e.g. to measure the layout.
 */
export function useReveal<T extends HTMLElement>(onReveal?: (el: T) => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('armed');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // Wait for lazy-loaded photos (at most 1.5 s), so they don't animate in empty.
        const pending = [...el.querySelectorAll('img')].filter((img) => !img.complete);
        const loaded = Promise.all(pending.map((img) => img.decode().catch(() => {})));
        const timeout = new Promise((resolve) => setTimeout(resolve, 1500));
        Promise.race([loaded, timeout]).then(() => {
          onReveal?.(el);
          el.classList.add('in');
        });
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/**
 * Gives each element a --k equal to its row, counted from the top (elements
 * within 4 px of the same top share a row), so CSS can reveal them top to
 * bottom in whatever layout the screen size gives.
 */
export function numberByRow(elements: Iterable<HTMLElement>) {
  const items = [...elements].map((el) => ({ el, top: el.getBoundingClientRect().top }));
  const tops: number[] = [];
  for (const { top } of [...items].sort((a, b) => a.top - b.top)) {
    if (tops.length === 0 || top - tops[tops.length - 1] > 4) tops.push(top);
  }
  for (const { el, top } of items) {
    el.style.setProperty('--k', String(tops.findIndex((t) => Math.abs(top - t) <= 4 || t > top)));
  }
}
