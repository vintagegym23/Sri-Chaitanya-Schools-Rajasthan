import { Link } from 'react-router';
import { MainLayout } from '../components/MainLayout';
import { CardGrid, EnquirySection, ImageSplit, PageHero, PhotoGrid, TermRows } from '../components/sections';
import { stageCards } from '../data/content';

const syllabus: [string, string][] = [
  ['The syllabus', 'We follow the syllabus prescribed by CBSE.'],
  ['Core subjects', 'Teachers work together to give focused coaching in maths, physics, chemistry and biology in the middle years.'],
  ['Along the way', 'Regular assessment shows us where a child needs help, while there’s still time to give it.'],
];

const doing = [
  { src: '/images/classroom.jpg', alt: 'Pupils in a classroom with their teacher', title: 'Audio-visual lessons.', text: 'Sound and pictures work alongside everyday teaching.' },
  { src: '/images/lab.jpg', alt: 'A pupil in a lab coat holding a test tube', title: 'Laboratory.', text: 'Experiments build practical skills: recording data, analysing it and solving problems.' },
  { src: '/images/boys-studying.jpg', alt: 'Two pupils working together', title: 'Projects.', text: 'Students take charge of their own learning.' },
  { src: '/images/pupil-smiling.jpg', alt: 'A smiling pupil in class', title: 'Language club.', text: 'Vocabulary, grammar and confident speaking.' },
];

const yogaBenefits = [
  'Better focus, memory and listening',
  'Healthy ways to handle emotions',
  'Less worry before tests and performances',
  'More confidence and self-esteem',
  'Respect for themselves and others',
];

const smart: [string, string][] = [
  ['S', 'Self-discipline'],
  ['M', 'Moral values'],
  ['A', 'Awareness of health'],
  ['R', 'Responsibility to society'],
  ['T', 'Technology'],
];

export default function Academics() {
  return (
    <MainLayout>
      <PageHero
        title="Lessons they take part in."
        intro="We follow the CBSE syllabus, and teach it through discussion, experiments, projects and plenty of practice."
        image="/images/boys-studying.jpg"
        alt="Two pupils working at a desk"
      />

      <section id="stages" className="sec bg-white py-[80px]">
        <div className="shell">
          <h2 className="mt-0 mb-[36px] t-h2 max-w-[660px]">We grow with your child, stage by stage.</h2>
          <CardGrid cards={stageCards} />
          <p className="mt-[22px] mb-0 text-[16px]">
            Classes offered differ by branch. <Link to="/admissions#classes">See the classes at each branch.</Link>
          </p>
        </div>
      </section>

      <ImageSplit bg="bg-mint" image="/images/girls-listening.jpg" alt="Pupils listening in class" height="h-[380px]">
        <h2 className="my-0 t-h2">Middle school is where they start to dig in.</h2>
        <p className="mt-[18px] mb-0 text-[19px]">
          In primary school, children learn to read a subject. In middle school they learn to question it. Each idea is
          taken apart and discussed in class, with a teacher guiding them.
        </p>
        <p className="mt-[16px] mb-0 text-[19px]">
          Because every subject gets the same care, students can choose a career later, once they know what they’re good
          at and what they enjoy.
        </p>
      </ImageSplit>

      <section id="syllabus" className="sec bg-blush py-[76px]">
        <div className="shell">
          <h2 className="mt-0 mb-[32px] t-h2 max-w-[780px]">CBSE, taught as a team.</h2>
          <TermRows items={syllabus} />
        </div>
      </section>

      <section id="doing" className="sec bg-white py-[80px]">
        <div className="shell">
          <h2 className="mt-0 mb-[34px] t-h2">They learn it by doing it.</h2>
          <PhotoGrid photos={doing} />
        </div>
      </section>

      <ImageSplit
        id="yoga"
        bg="bg-mint"
        image="/images/yoga.jpg"
        alt="Pupils practising yoga outdoors"
        height="h-[380px]"
        radius="rounded-[120px_22px_22px]"
        imageLast
      >
        <h2 className="my-0 t-h2">Yoga, for calmer and clearer minds.</h2>
        <p className="mt-[18px] mb-0 text-[19px]">
          Yoga is part of school life here. It supports the whole child, in class and out of it.
        </p>
        <ul className="mt-[18px] mb-0 pl-[22px] text-[19px] grid gap-[8px]">
          {yogaBenefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </ImageSplit>

      <section id="smart" className="sec dark bg-teal py-[80px] text-on-teal">
        <div className="shell">
          <h2 className="my-0 t-h2 text-white max-w-[760px]">Smart Living: character is on the timetable too.</h2>
          <p className="mt-[16px] mb-[36px] max-w-[640px] text-[19px]">
            Our programme for personality and values. Each month takes up one topic, from personal growth to an issue in
            society.
          </p>
          <div className="five">
            {smart.map(([letter, label]) => (
              <div key={letter} className="bg-teal-card rounded-[22px] p-[24px]">
                <div aria-hidden="true" className="[font:900_64px/1_var(--font-display)] text-coral">
                  {letter}
                </div>
                <h3 className="mt-[18px] mb-0 t-card-21 text-white">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </MainLayout>
  );
}
