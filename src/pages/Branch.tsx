/**
 * The one branch page template. The slug picks a branch from the data, and
 * that branch's name, colours, photo, details, FAQs, map, forms and popup fill
 * the page. Adding a branch needs data only.
 *
 * Client decision (2026-12-24): the branch "News" menu item and section are
 * left out. Branch news stays in the data.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { branchArea, stagesFor, telHref, type Branch } from '../data';
import { stageCards } from '../data/content';
import { facilities } from '../data/facilities';
import { AdmissionsPopup } from '../components/AdmissionsPopup';
import { DrawnMap } from '../components/BranchMap';
import { EnquiryStatus, Honeypot, useEnquiry } from '../components/EnquiryForm';
import { Faq, type FaqItem } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header, type NavLink } from '../components/Header';
import { admissionsBadge, admissionsSessionSentence } from '../lib/copy';
import { mapsEmbed, mapsLink } from '../lib/maps';
import { pending, SHOW_PLACEHOLDERS } from '../lib/placeholders';

/** Session storage key: the popup opens by itself once per branch per session. */
const popupKey = (slug: string) => `admissions-popup:${slug}`;
const POPUP_DELAY = 1500;

export default function BranchPage({ branch: b }: { branch: Branch }) {
  const [popup, setPopup] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(popupKey(b.slug))) return;
    } catch {
      return;
    }
    timer.current = window.setTimeout(() => {
      sessionStorage.setItem(popupKey(b.slug), '1');
      setPopup(true);
    }, POPUP_DELAY);
    return () => window.clearTimeout(timer.current);
  }, [b.slug]);

  const openPopup = useCallback(() => {
    window.clearTimeout(timer.current);
    try {
      sessionStorage.setItem(popupKey(b.slug), '1');
    } catch {}
    setPopup(true);
  }, [b.slug]);

  const showFacilities = b.facilitiesConfirmed || SHOW_PLACEHOLDERS;
  const links: NavLink[] = [
    { label: 'About', href: '#about' },
    { label: 'Classes', href: '#classes' },
    { label: 'Admissions', href: '#admissions' },
    ...(showFacilities ? [{ label: 'Facilities', href: '#facilities' }] : []),
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];
  const theme = { '--d': b.theme.dark, '--b': b.theme.bright, '--t': b.theme.tint } as CSSProperties;

  return (
    <div id="top" className="page overflow-clip">
      <div className="bp" style={theme}>
        <div className="bbar">
          <div className="bw">
            <span>{admissionsBadge()}</span>
            <button type="button" onClick={openPopup}>
              Apply now
            </button>
          </div>
        </div>
        <Header label={b.displayName} homeHref="#top" enquireHref="#enquire" accent={b.theme.dark} localLinks={links} />
        <main>
          <Hero b={b} onApply={openPopup} />
          <InfoStrip b={b} />
          <Principal b={b} />
          <About b={b} />
          <Classes b={b} />
          <Admissions b={b} onApply={openPopup} />
          {showFacilities && <Facilities b={b} />}
          <Gallery spaced={!showFacilities} />
          <Visit b={b} />
          <Questions b={b} />
          <Enquire b={b} />
        </main>
        <Footer
          label={b.displayName}
          address={b.address}
          phones={b.phone ? [b.phone] : []}
          phonePlaceholder="[To be supplied]"
          email={b.email}
          emailPlaceholder="[To be supplied]"
        />
        {popup && <AdmissionsPopup branch={b} onClose={() => setPopup(false)} />}
      </div>
    </div>
  );
}

function Hero({ b, onApply }: { b: Branch; onApply: () => void }) {
  return (
    <section className="bhero">
      <img src={b.heroPhoto} alt="" fetchPriority="high" />
      <div>
        <div className="bw">
          <p className="text-[20px] font-semibold mb-[10px]">Sri Chaitanya School</p>
          <h1>{b.name}</h1>
          <p className="text-[20px] mt-[12px] mx-0 mb-[26px]">{branchArea(b)}. CBSE schooling, close to home.</p>
          <div className="flex flex-wrap gap-[12px]">
            <button type="button" className="btn bb" onClick={onApply}>
              Apply for admission
            </button>
            {b.phone && (
              <a className="btn bo" href={telHref(b.phone)}>
                Call us
              </a>
            )}
            <a className="btn bo" href="#contact">
              Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoStrip({ b }: { b: Branch }) {
  const items: [string, string | null][] = [
    ['Classes', b.classes],
    ['School timings', pending(b.timings, '[To be supplied]')],
    ['Phone', pending(b.phone, '[To be supplied]')],
    ['Address', b.address],
  ];
  const shown = items.filter(([, v]) => v);
  // The design's column widths; Address keeps the widest column when others are hidden.
  const widths: Record<string, string> = { Classes: '1fr', 'School timings': '1.1fr', Phone: '1fr', Address: '1.7fr' };
  const cols = shown.length === 4 ? undefined : { gridTemplateColumns: shown.map(([k]) => widths[k]).join(' ') };
  return (
    <section className="binfo">
      <div className="bw">
        <div style={cols}>
          {shown.map(([label, value]) => (
            <dl key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Hidden in production until the school sends the principal's details. */
function Principal({ b }: { b: Branch }) {
  const { name, photo, message } = b.principal;
  const welcome = message ?? pending(null, `[A short welcome from the principal of ${b.name}]`);
  const who = pending(name, '[Principal’s name]');
  if (!welcome && !who) return null;
  return (
    <section className="bs">
      <div className="bw bpr">
        {photo ? (
          <img className="w-full aspect-[4/5] max-h-[420px] rounded-[10px] object-cover" src={photo} alt={name ?? ''} loading="lazy" />
        ) : SHOW_PLACEHOLDERS ? (
          <div
            data-picture-slot=""
            className="w-full aspect-[4/5] max-h-[420px] rounded-[10px] bg-slot text-ink text-[16px] font-semibold flex items-center justify-center text-center"
          >
            Principal photo
          </div>
        ) : (
          <div />
        )}
        <div>
          {welcome && <h2>{welcome}</h2>}
          <p className={`${welcome ? 'mt-[22px] ' : ''}text-[19px]`}>
            {who && (
              <>
                <strong className="text-ink">{who}</strong>
                <br />
              </>
            )}
            Principal, {b.name}
          </p>
        </div>
      </div>
    </section>
  );
}

function About({ b }: { b: Branch }) {
  const about = pending(b.about, '[Two or three lines about this campus: when it opened, its buildings and what it’s known for]');
  return (
    <section id="about" className="bs bg-(--t)">
      <div className="bw bab">
        <div>
          <h2>About our {b.name} campus.</h2>
          <p className="mt-[18px] text-[19px]">
            You get the teaching, programmes and exam experience of the wider Sri Chaitanya group, in a school close to
            home.
          </p>
          {about && <p className="mt-[14px] text-[19px]">{about}</p>}
        </div>
        <div className="bph">
          <img className="h-[380px]" src="/images/classroom.jpg" alt="A teacher helping pupils in class" loading="lazy" />
          <img className="h-[260px]" src="/images/lab.jpg" alt="A pupil holding a test tube" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

function Classes({ b }: { b: Branch }) {
  const stages = stageCards.filter((s) => stagesFor(b).includes(s.title));
  return (
    <section id="classes" className="bs">
      <div className="bw blist">
        <div>
          <h2>Classes at {b.name}.</h2>
          <p className="mt-[14px]">This branch runs {b.classes}.</p>
        </div>
        <div>
          {stages.map((s) => (
            <div key={s.title} className="brow">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Admissions({ b, onApply }: { b: Branch; onApply: () => void }) {
  const session = admissionsSessionSentence();
  const dates = pending(null, '[Dates to be supplied]');
  const steps: [string, string][] = [
    ['Collect the form', `From the principal’s office at ${b.name}.`],
    ['Send it in', 'Return it signed, with the documents listed here.'],
    ['Meet the teachers', 'If seats are available, your child has a short oral test with subject teachers.'],
    ['Hear from us', `The principal makes the final decision.${dates ? ` ${dates}` : ''}`],
  ];
  return (
    <section id="admissions" className="bs bg-(--d) text-[#E9EFF1]">
      <div className="bw badm">
        <div>
          <h2 className="text-white">Admissions are open at {b.name}.</h2>
          <p className="mt-[16px] text-[19px]">
            {session ? `${session} ` : ''}Places are offered on merit, if seats are available.
          </p>
          <h3 className="text-white mt-[32px]">What to bring</h3>
          <ul className="mt-[10px] mx-0 mb-[30px] pl-[20px] grid gap-[6px]">
            <li>Application form, signed by a parent or guardian</li>
            <li>A copy of the birth certificate</li>
            <li>Transfer certificate from the last school</li>
          </ul>
          <button type="button" className="btn bb" onClick={onApply}>
            Apply for admission
          </button>
        </div>
        <ol className="bst">
          {steps.map(([title, text]) => (
            <li key={title}>
              <h3 className="text-white">{title}</h3>
              <p className="mt-[4px]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Facilities({ b }: { b: Branch }) {
  const transport = pending(b.transport, '[Routes to be supplied]');
  const items = facilities.map((f) => (f.key === 'transport' ? { ...f, text: transport } : f)).filter((f) => f.text);
  return (
    <section id="facilities" className="bs">
      <div className="bw">
        <h2 className="mb-[34px]">What’s on campus.</h2>
        <div className="bfa">
          {items.map((f) => (
            <div key={f.key}>
              {f.icon}
              <h3>{f.title}</h3>
              <p className="mt-[4px]">{f.text}</p>
            </div>
          ))}
        </div>
        {!b.facilitiesConfirmed && SHOW_PLACEHOLDERS && (
          <p className="mt-[18px] text-[16px]">[Facilities at {b.name} to be confirmed by the school]</p>
        )}
      </div>
    </section>
  );
}

const gallery = [
  { src: '/images/yoga.jpg', alt: 'Pupils practising yoga' },
  { src: '/images/football.jpg', alt: 'Boys playing football' },
  { src: '/images/dance.jpg', alt: 'Classical dancers on stage' },
  { src: '/images/pupils-waving.jpg', alt: 'Smiling pupils waving' },
  { src: '/images/boys-studying.jpg', alt: 'Two pupils at a desk' },
  { src: '/images/girls-listening.jpg', alt: 'Pupils listening in class' },
];

/** `spaced`: adds section spacing on top when Facilities, which normally provides it, is hidden. */
function Gallery({ spaced }: { spaced: boolean }) {
  return (
    <section id="gallery" className={spaced ? 'bs pb-0' : undefined}>
      <div className="bw pb-[30px]">
        <h2>A look around.</h2>
      </div>
      <div className="bga">
        {gallery.map((g) => (
          <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />
        ))}
      </div>
    </section>
  );
}

/** Address card over a lazy-loaded Google map (the drawn map shows until it loads). */
function Visit({ b }: { b: Branch }) {
  const phone = pending(b.phone, '[To be supplied]');
  const email = pending(b.email, '[To be supplied]');
  return (
    <section id="contact" className="bmap">
      <DrawnMap className="absolute inset-0 w-full h-full" pin="translate(430 215) scale(.62)" />
      <iframe
        className="mapframe"
        src={mapsEmbed(b)}
        title={`Map of Sri Chaitanya School, ${b.displayName}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="bw w-full">
        <div className="card">
          <h2>Visit us.</h2>
          <div>
            <strong className="text-ink">Address</strong>
            <br />
            {b.address}
          </div>
          {phone && (
            <div>
              <strong className="text-ink">Phone</strong>
              <br />
              {phone}
            </div>
          )}
          {email && (
            <div>
              <strong className="text-ink">Email</strong>
              <br />
              {email}
            </div>
          )}
          <a className="btn bd" href={mapsLink(b)} target="_blank" rel="noopener">
            Open in Google Maps
          </a>
          {SHOW_PLACEHOLDERS && <p className="text-[15px]">[Live Google map of this branch loads here]</p>}
        </div>
      </div>
    </section>
  );
}

function Questions({ b }: { b: Branch }) {
  const transport = pending(b.transport, `[Routes for ${b.name} to be supplied]`);
  const timings = pending(b.timings, `[Timings for ${b.name} to be supplied]`);
  const items: FaqItem[] = [
    { q: 'Which syllabus do you follow?', a: 'CBSE.' },
    { q: 'Which classes are at this branch?', a: `${b.classes}.` },
    { q: 'What are the fees?', a: `Fees vary by class. Send an enquiry and our ${b.name} team will share the current details.` },
    { q: 'Is there an entrance test?', a: 'If seats are available, your child will have a short oral test with the subject teachers.' },
    ...(transport ? [{ q: 'Is there school transport?', a: transport }] : []),
    ...(timings ? [{ q: 'What are the school timings?', a: timings }] : []),
  ];
  return (
    <section className="bs">
      <div className="bw blist">
        <h2>Questions from parents.</h2>
        <div>
          <Faq items={items} />
        </div>
      </div>
    </section>
  );
}

/** The short branch enquiry form. */
function Enquire({ b }: { b: Branch }) {
  const { status, onSubmit, onPhoneInput } = useEnquiry('branch-form');
  return (
    <section id="enquire" className="bg-(--b) py-[56px]">
      <div className="bw">
        <h2 className="mb-[24px]">Ask us anything about {b.name}.</h2>
        <form className="bfo relative" noValidate onSubmit={onSubmit}>
          <Honeypot />
          <input type="hidden" name="branch" value={b.slug} />
          <label>
            Parent’s name
            <input className="mt-[6px]" type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            Phone number
            <input
              className="mt-[6px]"
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              required
              onInput={onPhoneInput}
            />
          </label>
          <label>
            Class
            <select className="mt-[6px]" name="class" defaultValue="">
              <option value="">Choose a class</option>
              {stagesFor(b).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <button className="btn bd" type="submit" disabled={status.kind === 'sending'}>
            Send enquiry
          </button>
        </form>
        <EnquiryStatus status={status} className="mt-[14px] text-(--d) font-semibold" />
      </div>
    </section>
  );
}
