import { useRef } from 'react';
import { stagesFor, type Branch } from '../data';
import { admissionsSessionSentence } from '../lib/copy';
import { useFocusTrap } from '../lib/useFocusTrap';
import { EnquiryStatus, Honeypot, useEnquiry } from './EnquiryForm';

/**
 * Branch admissions popup. Closes with the X, Escape or a click outside.
 * Focus stays inside while open and goes back where it was on close.
 */
export function AdmissionsPopup({ branch, onClose }: { branch: Branch; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(dialogRef, true, closeRef);
  const { status, onSubmit, onPhoneInput } = useEnquiry('popup');
  const lead = admissionsSessionSentence();

  return (
    <div
      className="pop"
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-label="Admissions" ref={dialogRef}>
        <img className="ph" src={branch.heroPhoto} alt="" />
        <form noValidate onSubmit={onSubmit}>
          <Honeypot />
          <input type="hidden" name="branch" value={branch.slug} />
          <div className="pr-[40px]">
            <h2 className="text-[32px]">Admissions open at {branch.name}</h2>
            <p className="mt-[8px] font-normal text-body">
              {lead ? `${lead} ` : ''}Leave your number and we’ll call you back.
            </p>
          </div>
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
              {stagesFor(branch).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <button className="btn bd" type="submit" disabled={status.kind === 'sending'}>
            Request a call back
          </button>
          <EnquiryStatus status={status} className="my-0 font-medium" />
        </form>
        <button type="button" className="popx" aria-label="Close" ref={closeRef} onClick={onClose}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M3 3l12 12M15 3L3 15" />
          </svg>
        </button>
      </div>
    </div>
  );
}
