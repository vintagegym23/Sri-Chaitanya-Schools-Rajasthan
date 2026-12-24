import { useState } from 'react';
import { branches, site } from '../data';
import { BranchButtons, BranchCard } from '../components/BranchPicker';
import { BranchMap } from '../components/BranchMap';
import { MainLayout } from '../components/MainLayout';
import { EnquirySection, PageHero } from '../components/sections';
import { SHOW_PLACEHOLDERS } from '../lib/placeholders';

/** "90009 11965" -> "tel:+919000911965" */
const tel = (phone: string) => {
  const digits = phone.replace(/\D/g, '');
  return `tel:+${digits.length === 10 ? `91${digits}` : digits}`;
};

export default function Contact() {
  const [slug, setSlug] = useState(site.defaultBranch);
  const branch = branches.find((b) => b.slug === slug) ?? branches[0];
  const { office } = site;
  const officeExtras = [office.email, office.hours].filter(Boolean) as string[];

  return (
    <MainLayout enquireHref="#contact">
      <PageHero
        title="Talk to us."
        intro="Call the Jaipur office, or go straight to the branch nearest you."
        image="/images/pupils-waving.jpg"
        alt="Smiling pupils in school uniform waving"
      >
        <div className="cta wrap flex flex-wrap gap-[12px] mt-[30px]">
          {office.phones.map((p, i) => (
            <a key={p} className={i === 0 ? 'btn coral' : 'btn line'} href={tel(p)}>
              {p}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="sec bg-white py-[64px]">
        <div className="shell">
          <div className="split grid grid-cols-[1fr_1.3fr] gap-x-[64px] gap-y-[28px] items-start">
            <h2 className="my-0 t-h2">Jaipur office.</h2>
            <div className="text-[20px]">
              <strong className="text-ink">{office.name}</strong>
              <br />
              {office.address}
              {officeExtras.length > 0 ? (
                officeExtras.map((line) => (
                  <span key={line}>
                    <br />
                    {line}
                  </span>
                ))
              ) : (
                SHOW_PLACEHOLDERS && (
                  <>
                    <br />
                    [Email and office hours to be supplied]
                  </>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="sec dark bg-teal py-[78px] text-on-teal">
        <div className="shell">
          <h2 className="mt-0 mb-[28px] t-h2 text-white">Find your branch.</h2>
          <div className="flex flex-wrap gap-[10px]">
            <BranchButtons selected={branch.slug} onSelect={setSlug} />
          </div>
          <div className="flex flex-wrap gap-[24px] mt-[28px]">
            <BranchCard branch={branch} showClasses={false} />
            <BranchMap branch={branch} />
          </div>
        </div>
      </section>

      <EnquirySection />
    </MainLayout>
  );
}
