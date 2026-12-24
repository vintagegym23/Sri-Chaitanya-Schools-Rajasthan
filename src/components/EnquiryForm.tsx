import { useState, type FormEvent } from 'react';
import { branches, getBranch, site } from '../data';
import { isIndianPhone, submitEnquiry, type EnquirySource } from '../lib/enquiry';

const PHONE_MESSAGE = 'Enter a 10-digit Indian phone number.';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent'; branch: string } | { kind: 'error' };

/** Shared submit logic for the three enquiry forms. */
export function useEnquiry(source: EnquirySource) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const phone = form.elements.namedItem('phone') as HTMLInputElement;
    phone.setCustomValidity(isIndianPhone(phone.value) ? '' : PHONE_MESSAGE);
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const branchSlug = get('branch');
    setStatus({ kind: 'sending' });
    try {
      await submitEnquiry({
        branch: branchSlug,
        name: get('name'),
        phone: get('phone'),
        email: get('email'),
        class: get('class'),
        message: get('message'),
        source,
        website: get('website'),
      });
      form.reset();
      setStatus({ kind: 'sent', branch: getBranch(branchSlug)?.displayName ?? '' });
    } catch {
      setStatus({ kind: 'error' });
    }
  };

  /** Clears the custom phone error as the visitor corrects the number. */
  const onPhoneInput = (e: FormEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    if (el.validationMessage === PHONE_MESSAGE && isIndianPhone(el.value)) el.setCustomValidity('');
  };

  return { status, onSubmit, onPhoneInput };
}

/** Message shown after submitting. Nothing renders until then. */
export function EnquiryStatus({ status, className = 'my-0' }: { status: Status; className?: string }) {
  let text = '';
  if (status.kind === 'sent')
    text = status.branch
      ? `Thank you. The admissions team at ${status.branch} will get in touch.`
      : 'Thank you. The admissions team will get in touch.';
  if (status.kind === 'error') text = 'Sorry, we could not send your enquiry. Please try again.';
  return (
    <p className={`${className} empty:hidden`} role="status">
      {text}
    </p>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute left-[-10000px] w-px h-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** The full enquiry form (home and contact pages). */
export function EnquiryForm({ defaultBranch = site.defaultBranch }: { defaultBranch?: string }) {
  const { status, onSubmit, onPhoneInput } = useEnquiry('enquiry-form');
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative bg-white rounded-[24px] p-[clamp(22px,3vw,36px)] box-border text-ink grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-[18px] text-[16px] font-semibold"
    >
      <Honeypot />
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
        Email
        <input className="mt-[6px]" type="email" name="email" autoComplete="email" />
      </label>
      <label>
        Class
        <select className="mt-[6px]" name="class" defaultValue="">
          <option value="">Choose a class</option>
          <option>Nursery</option>
          <option>Primary</option>
          <option>Middle</option>
          <option>Senior</option>
        </select>
      </label>
      <label className="col-[1/-1]">
        Branch
        <select className="mt-[6px]" name="branch" defaultValue={defaultBranch}>
          {branches.map((b) => (
            <option key={b.slug} value={b.slug}>
              {b.displayName}
            </option>
          ))}
        </select>
      </label>
      <label className="col-[1/-1]">
        Message (optional)
        <textarea className="mt-[6px] block resize-y" name="message" rows={3} />
      </label>
      <button
        className="btn teal col-[1/-1] min-h-[58px] text-[18px]"
        type="submit"
        disabled={status.kind === 'sending'}
      >
        Send enquiry
      </button>
      <EnquiryStatus status={status} className="col-[1/-1] my-0" />
    </form>
  );
}
