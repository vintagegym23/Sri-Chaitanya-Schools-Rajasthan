import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { branches, news, site, testimonials, unnamedBranchNumbers, type NewsItem } from '../data';
import { pending, SHOW_PLACEHOLDERS } from '../lib/placeholders';
import { admissionsBadge } from '../lib/copy';
import { Arrow } from '../components/Icons';
import { Faq } from '../components/Faq';
import { BranchButtons, BranchCard } from '../components/BranchPicker';
import { CardGrid, EnquirySection, ImageSplit, PhotoGrid, StepList } from '../components/sections';
import { MainLayout } from '../components/MainLayout';
import { stageCards } from '../data/content';
import { useReveal } from '../lib/useReveal';

export default function Home() {
  return (
    <MainLayout homeHref="#top" enquireHref="#contact" intro>
      <Hero />
      <Facts />
      <Practice />
      <Worries />
      <Stages />
      <Tuesday />
      <BranchPicker />
      <Admissions />
      <Testimonial />
      <LatestNews />
      <HomeFaq />
      <EnquirySection animate />
      <Disclosure />
    </MainLayout>
  );
}

function Hero() {
  return (
    <section className="bg-mint">
      <div className="split shell grid grid-cols-[1.25fr_1fr] gap-x-[64px] gap-y-[36px] items-end">
        <div className="ht self-center py-[64px]">
          <p className="hi-badge mt-0 mb-[22px] inline-block bg-white rounded-[10px] py-[8px] px-[16px] text-[16px] font-semibold text-ink">
            {admissionsBadge()}
          </p>
          <Typewriter className="my-0 t-hero" text="Big futures start at the right school." />
          <p className="hi-text mt-[24px] mb-[32px] max-w-[530px] text-[20px]">
            CBSE schooling from Nursery upwards, with teachers who notice your child, lessons they take part in, and a
            branch close to home.
          </p>
          <div className="cta flex flex-wrap gap-[12px]">
            <a className="hi-cta btn coral bg-ink text-coral" href="#contact">
              <span className="text-coral">Enquire now</span> <Arrow />
            </a>
            <a className="hi-cta btn line" href="#branches">
              Find your branch
            </a>
          </div>
        </div>
        <div className="ha hi-photo pt-[48px]">
          <img
            className="arch w-full h-[580px] mx-auto object-cover object-[47%_50%] rounded-[300px_300px_0_0]"
            src="/images/pupils-waving.jpg"
            alt="Smiling pupils in blue school uniform waving"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Hero heading typed out letter by letter. The whole text is in the HTML
 * (for search engines and screen readers); CSS reveals one letter at a time.
 */
function Typewriter({ text, className }: { text: string; className: string }) {
  const chars = [...text];
  return (
    <h1 className={`tw ${className}`}>
      {chars.map((ch, i) => (
        <span key={i} className="tw-c" style={{ '--c': i } as CSSProperties}>
          {ch}
        </span>
      ))}
    </h1>
  );
}

/* Stats count up from 0, this many ms after the stats bar starts fading in. */
const COUNT_FROM = 800;
const COUNT_FOR = 1500;

/**
 * A stat that counts up to its value. The HTML carries the real value; the
 * count only runs if the stats bar's intro animation is still near its start
 * (so no count with reduced motion, or if the script arrives late).
 */
function CountUp({ value }: { value: string }) {
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!/^\d[\d,]*$/.test(value)) return;
    const t = ref.current?.closest('.hi-stats')?.getAnimations()[0]?.currentTime;
    if (typeof t !== 'number' || t > 600) return;
    const target = Number(value.replace(/,/g, ''));
    const format = (n: number) => (value.includes(',') ? n.toLocaleString('en-IN') : String(n));
    const begin = performance.now() - t + COUNT_FROM;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - begin) / COUNT_FOR));
      setShown(format(Math.round(target * (1 - (1 - p) ** 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setShown(format(0));
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setShown(value);
    };
  }, [value]);
  return (
    <div ref={ref} className="t-stat">
      {shown}
    </div>
  );
}

function Facts() {
  const students = pending(site.totalStudents?.toLocaleString('en-IN'), '[000]');
  const facts: [string, string][] = [
    [String(site.founded), 'the year the group began'],
    [String(site.totalBranches), 'school branches'],
    ['CBSE', 'syllabus'],
  ];
  if (students)
    facts.push([students, site.totalStudents ? 'students enrolled' : 'students enrolled, to be supplied']);
  return (
    <section className="hi-stats text-ink bg-coral">
      <div
        className="facts shell grid gap-x-[28px] gap-y-0"
        style={{ gridTemplateColumns: `repeat(${facts.length}, 1fr)` }}
      >
        {facts.map(([value, label]) => (
          <div key={label} className="py-[32px]">
            <CountUp value={value} />
            <div className="mt-[8px]">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Practice() {
  return (
    <ImageSplit animate="pr-anim" image="/images/girls-studying.jpg" alt="Two pupils in uniform reading and writing in class" height="h-[370px]">
      <h2 className="my-0 t-h2">Four decades of practice.</h2>
      <p className="mt-[18px] mb-[16px] text-[20px]">
        Sri Chaitanya is an education group whose academic programmes have helped students enter leading engineering
        and medical institutions.
      </p>
      <p className="my-0 font-bold text-ink">{site.totalBranches} branches. One of them could be yours.</p>
    </ImageSplit>
  );
}

const worries: [string, string][] = [
  ['“Will anyone notice if my child falls behind?”', 'Regular assessments, with personal feedback for each child.'],
  ['“Will it be all marks and no childhood?”', 'Sports, music, art and drama sit alongside academics.'],
  ['“Will they be ready for the big exams?”', 'Strong basics first, then exam preparation in the senior years.'],
];

function Worries() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="wq-anim sec bg-blush py-[76px]">
      <div className="shell">
        <h2 className="mt-0 mb-[32px] t-h2 max-w-[780px]">Choosing a school keeps parents up at night.</h2>
        {worries.map(([worry, answer], i) => (
          <div
            key={worry}
            style={{ '--i': i } as CSSProperties}
            className="q grid grid-cols-[1fr_1.15fr] gap-x-[64px] gap-y-[24px] items-center py-[26px] [border-top:1.5px_solid_var(--color-blush-line)]"
          >
            <p className="wq-q my-0 text-[20px]">{worry}</p>
            <h3 className="wq-a my-0 t-card-25">{answer}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}


/**
 * Before the stage cards animate, store each card's order and its offset to
 * the card before it, so it can slide out from under that card in any layout
 * (a row of four, two by two, or one column).
 */
function measureStageCards(section: HTMLElement) {
  const cards = [...section.querySelectorAll<HTMLElement>('.stage')];
  cards.forEach((card, i) => {
    card.style.setProperty('--i', String(i));
    if (i === 0) return;
    const a = cards[i - 1].getBoundingClientRect();
    const b = card.getBoundingClientRect();
    card.style.setProperty('--dx', `${a.left - b.left}px`);
    card.style.setProperty('--dy', `${a.top - b.top}px`);
  });
}

function Stages() {
  const ref = useReveal<HTMLElement>(measureStageCards);
  return (
    <section ref={ref} id="academics" className="st-anim sec py-[80px]">
      <div className="shell">
        <div className="flex flex-wrap gap-[20px] items-end justify-between mb-[36px]">
          <h2 className="my-0 t-h2 flex-[1_1_480px] max-w-[660px]">We grow with your child, stage by stage.</h2>
          <Link className="btn line" to="/academics">
            Explore academics <Arrow />
          </Link>
        </div>
        <CardGrid cards={stageCards} titleSize={27} />
        <p className="mt-[22px] mb-0 text-[16px]">Classes offered differ by branch. Check yours below.</p>
      </div>
    </section>
  );
}

const tuesday = [
  { src: '/images/classroom.jpg', alt: 'A teacher in a sari helping pupils in a classroom', title: 'Voices get heard.', text: 'Smartboards, discussions, debates and presentations.' },
  { src: '/images/lab.jpg', alt: 'A pupil in a lab coat holding a test tube', title: 'Ideas get tested.', text: 'Experiments, projects and field trips.' },
  { src: '/images/football.jpg', alt: 'Two boys playing football on grass', title: 'Energy gets used.', text: 'Playgrounds, games and sports meets.' },
  { src: '/images/dance.jpg', alt: 'Two classical dancers performing on stage', title: 'Talent gets a stage.', text: 'Music, dance, drama and art.' },
];

function Tuesday() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="tu-anim sec bg-mint py-[76px]">
      <div className="shell">
        <h2 className="mt-0 mb-[34px] t-h2">Picture an ordinary Tuesday here.</h2>
        <PhotoGrid photos={tuesday} />
        <p className="mt-[26px] mb-0 text-[16px]">Facilities differ by branch. Each branch page lists its own.</p>
      </div>
    </section>
  );
}

/**
 * Before the branch section animates: number the lines of the branch card
 * (they reveal top to bottom) and give each branch button a random delay
 * (they grow in in random order).
 */
function prepareBranchPicker(section: HTMLElement) {
  section.querySelectorAll<HTMLElement>('.brp > :not(.btn)').forEach((el, i) => el.style.setProperty('--k', String(i)));
  section.querySelectorAll<HTMLElement>('.brg > *').forEach((el) => el.style.setProperty('--d', `${(0.8 + Math.random() * 0.9).toFixed(2)}s`));
}

function BranchPicker() {
  const [slug, setSlug] = useState(site.defaultBranch);
  const b = branches.find((x) => x.slug === slug) ?? branches[0];
  const ref = useReveal<HTMLElement>(prepareBranchPicker);
  return (
    <section ref={ref} id="branches" className="bp-anim sec dark bg-teal py-[78px] text-on-teal">
      <div className="brw shell flex flex-wrap gap-x-[56px] gap-y-[36px] items-stretch">
        <BranchCard branch={b} />
        <div className="brl flex-[1.5_1_480px] min-w-0 order-[-1]">
          <h2 className="my-0 t-h2 text-white">{site.totalBranches} school branches. Which one is near you?</h2>
          <p className="mt-[14px] mb-[28px] text-[19px]">Pick a branch to see its classes, address and contact details.</p>
          <div className="brg flex flex-wrap gap-[10px]">
            <BranchButtons selected={b.slug} onSelect={setSlug} />
            {SHOW_PLACEHOLDERS &&
              unnamedBranchNumbers.map((n) => (
                <div
                  key={n}
                  className="pd min-h-[52px] box-border [border:1.5px_dashed_var(--color-dash)] rounded-[12px] py-[10px] px-[18px] flex items-center text-[16px]"
                >
                  [Branch {n} name]
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: '1. You enquire', text: 'Tell us your child’s class and the branch you prefer.' },
  { title: '2. You visit', text: 'Tour the school, meet the team and ask anything.' },
  { title: '3. You apply', text: 'Depending on the class, this may include a test, an interview and past records.' },
  { title: '4. Your child joins', text: pending(site.joiningSteps, '[Joining steps and dates to be supplied]') },
];

/* The steps animation must not start before the admissions card's has had this long. */
const CARD_ANIM_MS = 1200;

function Admissions() {
  const session = pending(site.admissionSession, '[session to be confirmed]');
  // Two triggers, as on phones the steps are well below the card. When both
  // come into view together, the steps wait for the card (--sd).
  const cardShownAt = useRef(0);
  const sectionRef = useReveal<HTMLElement>(() => {
    cardShownAt.current = performance.now();
  });
  const stepsRef = useReveal<HTMLHeadingElement>((h2) => {
    // The card's trigger may not have fired yet when both come into view at once.
    const cardStart = cardShownAt.current || performance.now();
    const wait = Math.max(0, cardStart + CARD_ANIM_MS - performance.now());
    h2.parentElement?.style.setProperty('--sd', `${Math.round(wait)}ms`);
  });
  return (
    <section ref={sectionRef} id="admissions" className="ad-anim sec py-[80px]">
      <div className="shell">
        <div className="adp bg-butter rounded-[22px_90px_22px_22px] py-[28px] px-[44px] mb-[44px] flex flex-wrap gap-x-[48px] gap-y-[20px] items-center">
          <div className="flex-[1_1_460px] min-w-0">
            <h2 className="my-0 t-h2">Admissions are open.</h2>
            <p className="mt-[10px] mb-0 max-w-[560px] text-[19px] text-ink-2">
              {session
                ? `For ${session}, from Nursery upwards, at our branches across Rajasthan.`
                : 'From Nursery upwards, at our branches across Rajasthan.'}
            </p>
          </div>
          <div className="cta flex flex-wrap gap-[12px]">
            <a className="btn teal" href="#contact">
              Apply now <Arrow />
            </a>
            <Link className="btn line" to="/admissions">
              How to apply
            </Link>
          </div>
        </div>
        <h2 ref={stepsRef} className="ad-steps mt-0 mb-[52px] t-h2">
          From first call to first day.
        </h2>
        <StepList steps={steps} />
      </div>
    </section>
  );
}

function Testimonial() {
  const ref = useReveal<HTMLElement>();
  const t = testimonials[0];
  const quote = pending(t?.quote, '[A real parent’s words about what changed for their child, to be supplied]');
  if (!t || !quote) return null;
  const who = t.parent ? [t.parent, t.branch].filter(Boolean).join(', ') : pending(null, '[Parent name], [branch]');
  return (
    <section ref={ref} className="tm-anim pt-0 pb-[84px]">
      <div className="shell">
        <div className="tm-card bg-salmon rounded-[22px_120px_22px_22px] overflow-hidden flex flex-wrap items-stretch">
          <div className="pbox flex-[1.5_1_420px] min-w-0 box-border py-[52px] px-[56px] flex items-center">
            <blockquote className="m-0">
              <p className="mt-0 mb-[20px] t-quote">{quote}</p>
              {who && <footer className="text-ink-2">{who}</footer>}
            </blockquote>
          </div>
          <img
            className="pimg2 flex-[1_1_300px] min-w-0 w-[300px] h-[360px] object-cover object-[50%_35%]"
            src={t.image}
            alt={t.imageAlt}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

const newsPlaceholder: Record<NewsItem['kind'], string> = {
  event: '[Event headline]',
  achievement: '[Student achievement]',
  notice: '[School notice]',
};

/** Headline and "date, branch" line, or null when the item is not confirmed. */
function newsText(n: NewsItem) {
  const headline = pending(n.headline, newsPlaceholder[n.kind]);
  if (!headline) return null;
  const meta = n.headline
    ? [n.date, n.branch].filter(Boolean).join(', ')
    : '[Date], [branch]';
  return { headline, meta };
}

/**
 * Before the news cards animate, store each small card's order and its offset
 * to the big card's centre, so it can slide out from under the big card.
 */
function measureNewsCards(section: HTMLElement) {
  const lead = section.querySelector('.ev')?.getBoundingClientRect();
  if (!lead) return;
  section.querySelectorAll<HTMLElement>('.side').forEach((card, i) => {
    const b = card.getBoundingClientRect();
    card.style.setProperty('--i', String(i));
    card.style.setProperty('--dx', `${lead.left + lead.width / 2 - (b.left + b.width / 2)}px`);
    card.style.setProperty('--dy', `${lead.top + lead.height / 2 - (b.top + b.height / 2)}px`);
  });
}

function LatestNews() {
  const ref = useReveal<HTMLElement>(measureNewsCards);
  const items = news.map((n) => ({ n, text: newsText(n) })).filter((x) => x.text);
  if (items.length === 0) return null;
  const [lead, ...rest] = items;
  return (
    <section ref={ref} id="news" className="nw-anim sec bg-mint py-[76px]">
      <div className="shell">
        <div className="flex flex-wrap gap-[16px] items-end justify-between mb-[34px]">
          <h2 className="my-0 t-h2">Lately at school.</h2>
          <Link className="btn line" to="/news">
            All news and events <Arrow />
          </Link>
        </div>
        <div className="flex flex-wrap gap-[20px] items-stretch">
          <article className="ev flex-[1.2_1_460px] min-w-[min(100%,300px)] bg-white rounded-[22px] overflow-hidden">
            <img className="evi w-full h-[330px] object-cover" src={lead.n.image} alt={lead.n.imageAlt} loading="lazy" />
            <div className="pt-[22px] px-[26px] pb-[26px]">
              <h3 className="mt-0 mb-[4px] t-card-29">{lead.text!.headline}</h3>
              {lead.text!.meta && <p className="my-0 text-[16px]">{lead.text!.meta}</p>}
            </div>
          </article>
          {rest.length > 0 && (
            <div className="evs flex-[1_1_380px] min-w-[min(100%,300px)] flex flex-col gap-[20px]">
              {rest.map(({ n, text }) => (
                <article
                  key={n.image}
                  className="side flex-[1_1_0%] bg-white rounded-[22px] overflow-hidden grid grid-cols-[200px_1fr] gap-[22px] items-center"
                >
                  <img className="w-full h-full min-h-[190px] object-cover" src={n.image} alt={n.imageAlt} loading="lazy" />
                  <div className="py-[18px] pr-[18px] pl-0">
                    <h3 className="mt-0 mb-[4px] t-card-24">{text!.headline}</h3>
                    {text!.meta && <p className="my-0 text-[16px]">{text!.meta}</p>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const homeFaqs = [
  { q: 'Which syllabus do you follow?', a: 'CBSE.' },
  { q: 'What are the fees?', a: 'Fees vary by class. Contact the admissions team at your branch for the current fee details.' },
  { q: 'How does admission work?', a: 'It depends on the class, and may include an entrance test, an interview and academic records.' },
  { q: 'Is there school transport?', a: 'Transport differs by branch. Ask your branch about routes near you.' },
  { q: 'How can parents stay involved?', a: 'Through parent-teacher meetings, workshops and school events.' },
];

/** Number the questions, so they reveal one after another. */
function numberFaqs(section: HTMLElement) {
  section.querySelectorAll<HTMLElement>('details').forEach((d, i) => d.style.setProperty('--i', String(i)));
}

function HomeFaq() {
  const ref = useReveal<HTMLElement>(numberFaqs);
  return (
    <section ref={ref} className="fq-anim sec py-[76px]">
      <div className="shell max-w-[900px]">
        <h2 className="mt-0 mb-[24px] t-h2">Parents often ask.</h2>
        <Faq items={homeFaqs} />
      </div>
    </section>
  );
}

function Disclosure() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="disclosure" className="dc-anim py-[48px] px-[20px]">
      <div className="max-w-[1200px] mx-auto flex flex-wrap gap-[20px] items-center justify-between">
        <div className="flex-[1_1_300px]">
          <h2 className="mt-0 mb-[4px] t-card-29">Public Disclosure</h2>
          <p className="my-0">CBSE disclosure documents and affiliation details for every branch, in one place.</p>
        </div>
        <Link className="btn line" to="/public-disclosure">
          View documents <Arrow />
        </Link>
      </div>
    </section>
  );
}
