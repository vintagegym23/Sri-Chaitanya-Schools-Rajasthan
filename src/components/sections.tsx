/**
 * Section patterns shared by the main pages. Class names such as split, hs,
 * hr, hp, pimg, stages, life, steps and q are targets of the reference
 * stylesheet's breakpoints, so they must stay on the same elements.
 */
import type { ReactNode } from 'react';
import { EnquiryForm } from './EnquiryForm';
import { StageIcon } from './StageIcons';
import { numberByRow, useReveal } from '../lib/useReveal';

/** Card backgrounds, in the order the design uses them. */
export const cardColours = ['bg-peach', 'bg-butter', 'bg-sage', 'bg-sky'];

/** Top of About, Academics, Admissions and Contact. */
export function PageHero({
  title,
  intro,
  image,
  alt,
  children,
}: {
  title: string;
  intro: string;
  image: string;
  alt: string;
  /** Buttons under the intro. */
  children?: ReactNode;
}) {
  return (
    <section className="hs bg-mint p-0">
      <div className="split shell grid grid-cols-[1.15fr_1fr] gap-x-[64px] gap-y-[36px] items-center">
        <div className="hr py-[72px]">
          <h1 className="my-0 t-page">{title}</h1>
          <p className="mt-[22px] mb-0 max-w-[530px] text-[20px]">{intro}</p>
          {children}
        </div>
        <div className="hp py-[40px]">
          <img className="hi" src={image} alt={alt} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}

/** Photo beside text, in a two-column grid that stacks on phones. */
export function ImageSplit({
  id,
  bg = '',
  image,
  alt,
  height,
  radius = 'rounded-[22px_120px_22px_22px]',
  imageLast = false,
  animate,
  children,
}: {
  id?: string;
  bg?: string;
  image: string;
  alt: string;
  /** Tailwind height class, e.g. h-[380px]. */
  height: string;
  radius?: string;
  /** Text first, photo second (and the wider column goes to the photo). */
  imageLast?: boolean;
  /** Class naming a scroll-triggered animation in additions.css, e.g. "pr-anim". */
  animate?: string;
  children: ReactNode;
}) {
  const ref = useReveal<HTMLElement>();
  const img = <img className={`pimg w-full ${height} object-cover ${radius}`} src={image} alt={alt} loading="lazy" />;
  return (
    <section id={id} ref={animate ? ref : undefined} className={`sec ${bg} py-[84px] ${animate ?? ''}`}>
      <div
        className={`split shell grid ${imageLast ? 'grid-cols-[1fr_1.1fr]' : 'grid-cols-[1.1fr_1fr]'} gap-x-[72px] gap-y-[44px] items-center`}
      >
        {!imageLast && img}
        <div>{children}</div>
        {imageLast && img}
      </div>
    </section>
  );
}

/** Term on the left, explanation on the right, divided by rules. */
export function TermRows({ items }: { items: [string, string][] }) {
  return (
    <>
      {items.map(([term, text]) => (
        <div
          key={term}
          className="q grid grid-cols-[1fr_1.4fr] gap-x-[64px] gap-y-[12px] items-baseline py-[24px] [border-top:1.5px_solid_var(--color-blush-line)]"
        >
          <h3 className="my-0 t-card-25">{term}</h3>
          <p className="my-0 text-[19px]">{text}</p>
        </div>
      ))}
    </>
  );
}

export interface Card {
  title: string;
  text: ReactNode;
  icon?: string;
}

/** Coloured cards (stages, values, documents), four across on desktop. */
export function CardGrid({
  cards,
  titleSize = 25,
  animatedIcons = false,
}: {
  cards: Card[];
  titleSize?: 25 | 27;
  /** Draw the stage icons inline so they can animate (home page). */
  animatedIcons?: boolean;
}) {
  const iconClass = 'h-[112px] w-auto mt-[4px] mx-0 mb-[34px]';
  return (
    <div className="stages grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-[16px]">
      {cards.map((c, i) => (
        <div key={c.title} className={`stage ${cardColours[i % 4]} rounded-[22px] p-[26px]`}>
          {c.icon &&
            ((animatedIcons && <StageIcon src={c.icon} className={`block ${iconClass}`} />) || (
              <img className={iconClass} src={c.icon} alt="" loading="lazy" />
            ))}
          <h3 className={`mt-0 mb-[6px] ${titleSize === 27 ? 't-card-27' : 't-card-25'}`}>{c.title}</h3>
          <p className="my-0 text-[17px] text-ink-2">{c.text}</p>
        </div>
      ))}
    </div>
  );
}

export interface Photo {
  src: string;
  alt: string;
  title: string;
  text: string;
}

/** One large photo, one wide, two small, each with a caption. */
export function PhotoGrid({ photos }: { photos: Photo[] }) {
  const cls = ['l1', 'l2', 'l3', 'l3'];
  return (
    <div className="life">
      {photos.map((f, i) => (
        <figure key={f.src} className={`${cls[i]} min-w-0 m-0 flex flex-col`}>
          <img
            className="flex-[1_1_0%] min-h-0 w-full h-full object-cover rounded-[22px]"
            src={f.src}
            alt={f.alt}
            loading="lazy"
          />
          <figcaption className="pt-[12px] text-[16px]">
            <strong className="text-ink">{f.title}</strong> {f.text}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Numbered timeline. Steps with no text show the heading alone. */
export function StepList({
  steps,
  trail = false,
}: {
  steps: { title: string; text: string | null }[];
  /** Add the glowing head and checkpoint ring used by the scroll-drawn line (home page). */
  trail?: boolean;
}) {
  return (
    <ol className="steps list-none m-0 p-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-0 gap-y-[40px]">
      {steps.map((s) => (
        <li key={s.title}>
          <h3 className="mt-0 mb-[6px] t-card-25">{s.title}</h3>
          {s.text && <p className="my-0 pr-[28px]">{s.text}</p>}
          {trail && (
            <>
              <span className="sx-head" aria-hidden="true" />
              <span className="sx-ring" aria-hidden="true" />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Coral "Come and see it for yourself." section with the full enquiry form. */
export function EnquirySection({ animate = false }: { animate?: boolean }) {
  const ref = useReveal<HTMLElement>((section) =>
    numberByRow(section.querySelectorAll<HTMLElement>('form > :not([aria-hidden])')),
  );
  return (
    <section
      id="contact"
      ref={animate ? ref : undefined}
      className={`sec bg-coral py-[72px] text-ink${animate ? ' eq-anim' : ''}`}
    >
      <div className="shell flex flex-wrap gap-x-[64px] gap-y-[36px] items-center">
        <div className="ct flex-[1_1_400px] min-w-0">
          <h2 className="mt-0 mb-[20px] t-shout">Come and see it for yourself.</h2>
          <p className="my-0 max-w-[430px] text-[20px]">
            Send your details and the admissions team at your chosen branch will get in touch.
          </p>
        </div>
        <div className="cf flex-[1.1_1_460px] min-w-0">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
