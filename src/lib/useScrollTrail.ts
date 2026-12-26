import { useEffect, type RefObject } from 'react';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Scrolling, as a share of the screen height, that draws the whole line while pinned. */
const PIN_DISTANCE = 0.8;

/**
 * Scroll-driven line through a StepList (the list right after `heading`).
 *
 * Pinned: when the heading and list (wrapped in .pin > .pin-inner) fit on
 * the screen below the sticky header, they stick in the middle of the
 * screen while the next PIN_DISTANCE of scrolling draws the line, then the
 * page scrolls on. Scrolling is never blocked; the wrapper is made taller so
 * the scroll has somewhere to go.
 *
 * Not pinned (too tall for the screen): progress runs from 0, when the
 * list's top reaches 85% of the way down the screen, to 1, when its bottom
 * reaches the middle.
 *
 * Each step gets:
 * - --s: how much of its own line segment is drawn (0 to 1), following the
 *   scroll both ways;
 * - .live while its segment is partly drawn (shows the glowing head);
 * - .reached once the line has got to its dot (dot pops, text jumps out).
 *   This one stays, so text never disappears again.
 *
 * Runs only when the heading's reveal is armed (JavaScript on, motion
 * allowed); otherwise the list keeps its normal, fully drawn look.
 */
export function useScrollTrail(heading: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const h2 = heading.current;
    const list = h2?.nextElementSibling as HTMLElement | null;
    if (!h2 || !list || !h2.classList.contains('armed')) return;
    const steps = [...list.children] as HTMLElement[];
    // On phones the line runs down the side and stops at the last dot.
    const stacked = matchMedia('(max-width: 600px)');
    const pin = h2.closest<HTMLElement>('.pin');
    const inner = pin?.firstElementChild as HTMLElement | null;
    let pinned = false;
    let pinTop = 0;
    let distance = 0;
    let raf = 0;

    /** Decide whether to pin, and size the wrapper for the scroll distance. */
    const layout = () => {
      if (!pin || !inner) return;
      const vh = window.innerHeight;
      const headerH = document.querySelector('.hd')?.getBoundingClientRect().height ?? 0;
      const free = vh - headerH;
      const h = inner.offsetHeight;
      pinned = h + 32 <= free;
      pin.classList.toggle('pinned', pinned);
      if (!pinned) {
        pin.style.height = '';
        return;
      }
      distance = Math.max(400, vh * PIN_DISTANCE);
      pinTop = headerH + Math.max(16, (free - h) / 2);
      pin.style.height = `${h + distance}px`;
      pin.style.setProperty('--pin-top', `${pinTop}px`);
    };

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let p: number;
      if (pinned && pin) {
        p = clamp((pinTop - pin.getBoundingClientRect().top) / distance);
      } else {
        const r = list.getBoundingClientRect();
        p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      }
      // Once the line starts, the heading must already be there: cancel any
      // wait for the card above (--sd, set in Home.tsx).
      if (p > 0) h2.parentElement?.style.setProperty('--sd', '0ms');
      const segments = stacked.matches ? steps.length - 1 : steps.length;
      steps.forEach((li, i) => {
        const s = clamp(p * segments - i);
        li.style.setProperty('--s', s.toFixed(4));
        li.classList.toggle('live', s > 0 && s < 1);
        if (p > 0 && p * segments >= i - 1e-6) li.classList.add('reached');
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      layout();
      schedule();
    };

    layout();
    update();
    // Web fonts can change the block's height after it is first measured.
    document.fonts?.ready.then(onResize);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      pin?.classList.remove('pinned');
      if (pin) pin.style.height = '';
    };
  }, [heading]);
}
