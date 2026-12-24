import { Link } from 'react-router';
import { branches, branchPath, site, unnamedBranchNumbers } from '../data';
import { Faq, type FaqItem } from '../components/Faq';
import { Arrow } from '../components/Icons';
import { MainLayout } from '../components/MainLayout';
import { CardGrid, EnquirySection, PageHero, StepList, type Card } from '../components/sections';
import { numberWord } from '../lib/copy';
import { pending, SHOW_PLACEHOLDERS } from '../lib/placeholders';

const steps = [
  { title: '1. Collect the form', text: 'Application forms are available from the principal’s office at your branch.' },
  { title: '2. Send it in', text: 'Return it filled in and signed by a parent or guardian, with the documents below.' },
  { title: '3. Meet the teachers', text: 'If seats are available, your child has a short oral test with subject teachers, with the principal present.' },
  { title: '4. Hear from us', text: 'Places are offered on merit. The final decision rests with the principal.' },
];

export default function Admissions() {
  const extra = pending(site.extraDocuments, '[Photos, ID or reports to be confirmed by the school]');
  const documents: Card[] = [
    { title: 'Application form', text: 'Completed, and signed by a parent or guardian.' },
    { title: 'Birth certificate', text: 'A copy is enough.' },
    { title: 'Transfer certificate', text: 'From the last school your child attended.' },
    ...(extra ? [{ title: 'Anything else', text: extra }] : []),
  ];

  const opens = pending(site.admissionDates, '[Session and dates to be supplied]');
  const faqs: FaqItem[] = [
    { q: 'What are the fees?', a: 'Fees vary by class. Contact the admissions team at your branch for the current fee details.' },
    { q: 'Is there an entrance test?', a: 'If seats are available, your child will have an oral test with the subject teachers.' },
    ...(opens ? [{ q: 'When do admissions open?', a: opens }] : []),
    { q: 'Is there school transport?', a: 'Transport differs by branch. Ask your branch about routes near you.' },
  ];

  const unnamed = unnamedBranchNumbers.length;

  return (
    <MainLayout>
      <PageHero
        title="From first call to first day."
        intro="Here’s what happens, what to bring, and which classes each branch offers."
        image="/images/parent-child.jpg"
        alt="A mother laughing with her young daughter"
      >
        <div className="cta flex flex-wrap gap-[12px] mt-[30px]">
          <a className="btn coral" href="#contact">
            Enquire now <Arrow />
          </a>
          <a className="btn line" href="#classes">
            See classes
          </a>
        </div>
      </PageHero>

      <section className="sec bg-white py-[80px]">
        <div className="shell">
          <h2 className="mt-0 mb-[52px] t-h2">How admission works.</h2>
          <StepList steps={steps} />
        </div>
      </section>

      <section className="sec bg-mint py-[76px]">
        <div className="shell">
          <h2 className="mt-0 mb-[34px] t-h2">What to bring.</h2>
          <CardGrid cards={documents} />
        </div>
      </section>

      <section id="classes" className="sec bg-white py-[80px]">
        <div className="shell">
          <h2 className="mt-0 mb-[34px] t-h2">Classes at each branch.</h2>
          <table className="t">
            <thead>
              <tr>
                <th scope="col" className="w-[36%]">Branch</th>
                <th scope="col" className="w-[36%]">Classes</th>
                <th scope="col" className="w-[28%]">Details</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((b) => (
                <tr key={b.slug}>
                  <th scope="row">{b.displayName}</th>
                  <td>{b.classes}</td>
                  <td>
                    <Link to={branchPath(b)}>View branch</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {unnamed > 0 && (
            <p className="mt-[20px] mb-0 text-[16px]">
              {numberWord(unnamed)} more branches will be added here.
              {SHOW_PLACEHOLDERS && ' [Names and classes to be supplied]'}
            </p>
          )}
        </div>
      </section>

      <section className="sec bg-blush py-[76px]">
        <div className="shell max-w-[900px]">
          <h2 className="mt-0 mb-[24px] t-h2">Parents often ask.</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <EnquirySection />
    </MainLayout>
  );
}
