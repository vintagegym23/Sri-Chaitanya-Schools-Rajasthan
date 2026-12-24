import { useState } from 'react';
import { Link } from 'react-router';
import { branches, branchPath, news, site, testimonials, unnamedBranchNumbers, type NewsItem } from '../data';
import { pending, SHOW_PLACEHOLDERS } from '../lib/placeholders';
import { admissionsBadge } from '../lib/copy';
import { Arrow } from '../components/Icons';
import { EnquiryForm } from '../components/EnquiryForm';
import { Faq } from '../components/Faq';
import { MainLayout } from '../components/MainLayout';

export default function Home() {
  return (
    <MainLayout homeHref="#top" enquireHref="#contact">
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
      <section className="sec py-[76px]">
        <div className="shell max-w-[900px]">
          <h2 className="mt-0 mb-[24px] t-h2">Parents often ask.</h2>
          <Faq items={homeFaqs} />
        </div>
      </section>
      <Contact />
      <Disclosure />
    </MainLayout>
  );
}

function Hero() {
  return (
    <section className="bg-mint">
      <div className="split shell grid grid-cols-[1.25fr_1fr] gap-x-[64px] gap-y-[36px] items-end">
        <div className="ht self-center py-[64px]">
          <p className="mt-0 mb-[22px] inline-block bg-white rounded-[10px] py-[8px] px-[16px] text-[16px] font-semibold text-ink">
            {admissionsBadge()}
          </p>
          <h1 className="my-0 t-hero">Big futures start at the right school.</h1>
          <p className="mt-[24px] mb-[32px] max-w-[530px] text-[20px]">
            CBSE schooling from Nursery upwards, with teachers who notice your child, lessons they take part in, and a
            branch close to home.
          </p>
          <div className="cta flex flex-wrap gap-[12px]">
            <a className="btn coral bg-ink text-coral" href="#contact">
              <span className="text-coral">Enquire now</span> <Arrow />
            </a>
            <a className="btn line" href="#branches">
              Find your branch
            </a>
          </div>
        </div>
        <div className="ha pt-[48px]">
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
    <section className="text-ink bg-coral">
      <div
        className="facts shell grid gap-x-[28px] gap-y-0"
        style={{ gridTemplateColumns: `repeat(${facts.length}, 1fr)` }}
      >
        {facts.map(([value, label]) => (
          <div key={label} className="py-[32px]">
            <div className="t-stat">{value}</div>
            <div className="mt-[8px]">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Practice() {
  return (
    <section className="sec py-[84px]">
      <div className="split shell grid grid-cols-[1.1fr_1fr] gap-x-[72px] gap-y-[44px] items-center">
        <img
          className="pimg w-full h-[370px] object-cover rounded-[22px_120px_22px_22px]"
          src="/images/girls-studying.jpg"
          alt="Two pupils in uniform reading and writing in class"
          loading="lazy"
        />
        <div>
          <h2 className="my-0 t-h2">Four decades of practice.</h2>
          <p className="mt-[18px] mb-[16px] text-[20px]">
            Sri Chaitanya is an education group whose academic programmes have helped students enter leading
            engineering and medical institutions.
          </p>
          <p className="my-0 font-bold text-ink">{site.totalBranches} branches. One of them could be yours.</p>
        </div>
      </div>
    </section>
  );
}

const worries: [string, string][] = [
  ['“Will anyone notice if my child falls behind?”', 'Regular assessments, with personal feedback for each child.'],
  ['“Will it be all marks and no childhood?”', 'Sports, music, art and drama sit alongside academics.'],
  ['“Will they be ready for the big exams?”', 'Strong basics first, then exam preparation in the senior years.'],
];

function Worries() {
  return (
    <section className="sec bg-blush py-[76px]">
      <div className="shell">
        <h2 className="mt-0 mb-[32px] t-h2 max-w-[780px]">Choosing a school keeps parents up at night.</h2>
        {worries.map(([worry, answer]) => (
          <div
            key={worry}
            className="q grid grid-cols-[1fr_1.15fr] gap-x-[64px] gap-y-[24px] items-center py-[26px] [border-top:1.5px_solid_var(--color-blush-line)]"
          >
            <p className="my-0 text-[20px]">{worry}</p>
            <h3 className="my-0 t-card-25">{answer}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export const stageCards = [
  { name: 'Nursery', bg: 'bg-peach', icon: '/images/stage-nursery.svg', text: 'Learning through play. Creativity, social skills and plenty of personal attention.' },
  { name: 'Primary', bg: 'bg-butter', icon: '/images/stage-primary.svg', text: 'Reading, writing and numbers done well, with the confidence to think for themselves.' },
  { name: 'Middle', bg: 'bg-sage', icon: '/images/stage-middle.svg', text: 'Deeper academics, more activities, and room to find out what they enjoy.' },
  { name: 'Senior', bg: 'bg-sky', icon: '/images/stage-senior.svg', text: 'Competitive exam preparation, career counselling and leadership.' },
];

function Stages() {
  return (
    <section id="academics" className="sec py-[80px]">
      <div className="shell">
        <div className="flex flex-wrap gap-[20px] items-end justify-between mb-[36px]">
          <h2 className="my-0 t-h2 flex-[1_1_480px] max-w-[660px]">We grow with your child, stage by stage.</h2>
          <Link className="btn line" to="/academics">
            Explore academics <Arrow />
          </Link>
        </div>
        <div className="stages grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-[16px]">
          {stageCards.map((s) => (
            <div key={s.name} className={`stage ${s.bg} rounded-[22px] p-[26px]`}>
              <img className="h-[112px] w-auto mt-[4px] mx-0 mb-[34px]" src={s.icon} alt="" loading="lazy" />
              <h3 className="mt-0 mb-[6px] t-card-27">{s.name}</h3>
              <p className="my-0 text-[17px] text-ink-2">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-[22px] mb-0 text-[16px]">Classes offered differ by branch. Check yours below.</p>
      </div>
    </section>
  );
}

const tuesday = [
  { cls: 'l1', src: '/images/classroom.jpg', alt: 'A teacher in a sari helping pupils in a classroom', title: 'Voices get heard.', text: 'Smartboards, discussions, debates and presentations.' },
  { cls: 'l2', src: '/images/lab.jpg', alt: 'A pupil in a lab coat holding a test tube', title: 'Ideas get tested.', text: 'Experiments, projects and field trips.' },
  { cls: 'l3', src: '/images/football.jpg', alt: 'Two boys playing football on grass', title: 'Energy gets used.', text: 'Playgrounds, games and sports meets.' },
  { cls: 'l3', src: '/images/dance.jpg', alt: 'Two classical dancers performing on stage', title: 'Talent gets a stage.', text: 'Music, dance, drama and art.' },
];

function Tuesday() {
  return (
    <section className="sec bg-mint py-[76px]">
      <div className="shell">
        <h2 className="mt-0 mb-[34px] t-h2">Picture an ordinary Tuesday here.</h2>
        <div className="life">
          {tuesday.map((f) => (
            <figure key={f.src} className={`${f.cls} min-w-0 m-0 flex flex-col`}>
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
        <p className="mt-[26px] mb-0 text-[16px]">Facilities differ by branch. Each branch page lists its own.</p>
      </div>
    </section>
  );
}

function BranchPicker() {
  const [slug, setSlug] = useState(site.defaultBranch);
  const b = branches.find((x) => x.slug === slug) ?? branches[0];
  const rows: [string, string | null, boolean?][] = [
    ['Classes', b.classes],
    ['Address', b.address],
    ['Phone', pending(b.phone, '[To be supplied]')],
    ['Email', pending(b.email, '[To be supplied]'), true],
  ];
  return (
    <section id="branches" className="sec dark bg-teal py-[78px] text-on-teal">
      <div className="brw shell flex flex-wrap gap-x-[56px] gap-y-[36px] items-stretch">
        <div
          className="brp flex-[1_1_360px] min-w-0 rounded-[22px] p-[34px] box-border bg-white text-body flex flex-col gap-[16px]"
          aria-live="polite"
        >
          <h3 className="mt-0 mb-[6px] t-card-38">{b.displayName}</h3>
          {rows.map(
            ([label, value, wrap]) =>
              value && (
                <div key={label} className={wrap ? '[overflow-wrap:anywhere]' : undefined}>
                  <strong className="text-ink">{label}</strong>
                  <br />
                  {value}
                </div>
              ),
          )}
          <Link className="btn coral mt-auto" to={branchPath(b)}>
            Open branch page <Arrow />
          </Link>
        </div>
        <div className="brl flex-[1.5_1_480px] min-w-0 order-[-1]">
          <h2 className="my-0 t-h2 text-white">{site.totalBranches} school branches. Which one is near you?</h2>
          <p className="mt-[14px] mb-[28px] text-[19px]">Pick a branch to see its classes, address and contact details.</p>
          <div className="brg flex flex-wrap gap-[10px]">
            {branches.map((x) => (
              <button
                key={x.slug}
                type="button"
                className={`br${x.slug === b.slug ? ' on' : ''} min-h-[52px] border-0 rounded-[12px] py-[10px] px-[20px] [font:700_17px_var(--font-text)] cursor-pointer`}
                aria-pressed={x.slug === b.slug}
                onClick={() => setSlug(x.slug)}
              >
                {x.displayName}
              </button>
            ))}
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

const steps: [string, string | null, string?][] = [
  ['1. You enquire', 'Tell us your child’s class and the branch you prefer.'],
  ['2. You visit', 'Tour the school, meet the team and ask anything.'],
  ['3. You apply', 'Depending on the class, this may include a test, an interview and past records.'],
  ['4. Your child joins', null, '[Joining steps and dates to be supplied]'],
];

function Admissions() {
  const session = pending(site.admissionSession, '[session to be confirmed]');
  return (
    <section id="admissions" className="sec py-[80px]">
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
        <h2 className="mt-0 mb-[52px] t-h2">From first call to first day.</h2>
        <ol className="steps list-none m-0 p-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-0 gap-y-[40px]">
          {steps.map(([title, text, placeholder]) => {
            const body = text ?? pending(null, placeholder ?? '');
            return (
              <li key={title}>
                <h3 className="mt-0 mb-[6px] t-card-25">{title}</h3>
                {body && <p className="my-0 pr-[28px]">{body}</p>}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Testimonial() {
  const t = testimonials[0];
  const quote = pending(t?.quote, '[A real parent’s words about what changed for their child, to be supplied]');
  if (!t || !quote) return null;
  const who = t.parent ? [t.parent, t.branch].filter(Boolean).join(', ') : pending(null, '[Parent name], [branch]');
  return (
    <section className="pt-0 pb-[84px]">
      <div className="shell">
        <div className="bg-salmon rounded-[22px_120px_22px_22px] overflow-hidden flex flex-wrap items-stretch">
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

function LatestNews() {
  const items = news.map((n) => ({ n, text: newsText(n) })).filter((x) => x.text);
  if (items.length === 0) return null;
  const [lead, ...rest] = items;
  return (
    <section id="news" className="sec bg-mint py-[76px]">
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

function Contact() {
  return (
    <section id="contact" className="sec bg-coral py-[72px] text-ink">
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

function Disclosure() {
  return (
    <section id="disclosure" className="py-[48px] px-[20px]">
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
