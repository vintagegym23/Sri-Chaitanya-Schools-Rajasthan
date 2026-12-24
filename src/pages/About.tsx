import { MainLayout } from '../components/MainLayout';
import { CardGrid, EnquirySection, ImageSplit, PageHero, TermRows } from '../components/sections';
import { SHOW_PLACEHOLDERS } from '../lib/placeholders';

/** Founders. Photos are waiting on the school. */
const founders: { name: string; role: string; photo: string | null }[] = [
  { name: 'Dr. B. S. Rao', role: 'Founder', photo: null },
  { name: 'Dr. Jhansi Lakshmi Bai', role: 'Founder', photo: null },
];

const values: [string, string][] = [
  ['Morals', 'Telling right from wrong.'],
  ['Values', 'The beliefs and feelings that make each person who they are.'],
  ['Ethics', 'The principles behind how we behave.'],
  ['Problem solving', 'The skill of working through difficulties.'],
  ['A positive attitude', 'The mark of a healthy personality.'],
];

const sharedWork = [
  { title: 'Strong basics', text: 'A solid foundation in the skills everything else is built on.' },
  { title: 'Good work habits', text: 'A positive attitude to effort, from the early years on.' },
  { title: 'Respect', text: 'A school where children are tolerant and kind to each other.' },
  { title: 'Curiosity', text: 'A love of asking questions that lasts beyond school.' },
];

export default function About() {
  return (
    <MainLayout>
      <PageHero
        title="Started by two doctors. Built for students."
        intro="Sri Chaitanya began in 1986, and has grown from one founding idea into an education group with schools across India."
        image="/images/girls-listening.jpg"
        alt="Pupils in uniform listening in class"
      />

      <ImageSplit
        id="story"
        bg="bg-white"
        image="/images/girls-studying.jpg"
        alt="Two pupils reading and writing in class"
        height="h-[380px]"
      >
        <h2 className="my-0 t-h2">How it began.</h2>
        <p className="mt-[18px] mb-0 text-[19px]">
          Dr. B. S. Rao and Dr. Jhansi Lakshmi Bai had a successful medical practice abroad. They came back to Andhra
          Pradesh with one aim: to help students from their home town aim higher than an average career.
        </p>
        <p className="mt-[16px] mb-0 text-[19px]">
          Their schools and colleges prepared students for leading engineering and medical institutions. The group then
          spread beyond the state, and opened Techno Schools and Star Kids for younger children.
        </p>
      </ImageSplit>

      <section id="founders" className="sec bg-mint py-[80px]">
        <div className="shell">
          <h2 className="mt-0 mb-[34px] t-h2">The people behind it.</h2>
          <div className="duo">
            {founders.map((f) => (
              <FounderCard key={f.name} {...f} />
            ))}
          </div>
          <p className="mt-[26px] mb-0 max-w-[760px] text-[19px]">
            A second generation of directors now works alongside them, bringing new ideas to what the founders began.
          </p>
        </div>
      </section>

      <section id="vision" className="sec bg-white py-[80px]">
        <div className="shell">
          <div className="duo">
            <div className="bg-teal text-on-teal rounded-[22px_120px_22px_22px] p-[clamp(28px,4vw,48px)]">
              <h2 className="my-0 t-h2 text-white">Our mission.</h2>
              <p className="mt-[18px] mb-0 text-[19px]">
                To give students real problems to work on, and an education that develops the whole child. We balance
                the syllabus with activities outside it, so each child grows up capable, confident and complete.
              </p>
            </div>
            <div className="bg-salmon rounded-[22px] p-[clamp(28px,4vw,48px)] text-ink-2">
              <h2 className="my-0 t-h2">Our vision.</h2>
              <p className="mt-[18px] mb-0 text-[19px]">
                To give every student a place to discover what they can do, and the chance to do it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="values" className="sec bg-blush py-[76px]">
        <div className="shell">
          <h2 className="mt-0 mb-[32px] t-h2 max-w-[780px]">Five things we hope they carry for life.</h2>
          <TermRows items={values} />
        </div>
      </section>

      <section className="sec bg-white py-[80px]">
        <div className="shell">
          <h2 className="mt-0 mb-[36px] t-h2 max-w-[860px]">What staff, parents and students work on together.</h2>
          <CardGrid cards={sharedWork} />
        </div>
      </section>

      <EnquirySection />
    </MainLayout>
  );
}

/** Photo beside name and role. Without a photo, production shows the text alone. */
function FounderCard({ name, role, photo }: { name: string; role: string; photo: string | null }) {
  const slot = photo ? (
    <img className="w-full h-[230px] object-cover" src={photo} alt={name} loading="lazy" />
  ) : SHOW_PLACEHOLDERS ? (
    <div
      data-picture-slot=""
      className="w-full h-[230px] bg-slot text-ink text-[16px] font-semibold flex items-center justify-center text-center"
    >
      Founder photo
    </div>
  ) : null;
  return (
    <div
      className={`bg-white rounded-[22px] overflow-hidden grid ${slot ? 'grid-cols-[minmax(120px,200px)_1fr]' : 'grid-cols-[1fr]'} gap-[24px] items-center`}
    >
      {slot}
      <div className={slot ? 'py-[20px] pr-[20px] pl-0' : 'p-[20px]'}>
        <h3 className="mt-0 mb-[4px] t-card-27">{name}</h3>
        <p className="my-0">{role}</p>
      </div>
    </div>
  );
}
