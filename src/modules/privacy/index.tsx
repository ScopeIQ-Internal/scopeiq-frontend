import { ShieldCheck } from 'lucide-react';

import { PolicySectionBlock } from './components/PolicySectionBlock';
import { PRIVACY_CONTACT_EMAIL, PRIVACY_META, PRIVACY_SECTIONS } from './constants';

/** Privacy policy: what we collect, why, who gets it and how to ask for deletion. */
export function PrivacyModule() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto w-full max-w-3xl px-4 pb-8 pt-[clamp(56px,9vw,104px)] sm:px-6">
        <span className="mb-5 flex items-center gap-2.5 font-mono text-sm font-semibold text-[var(--primary)]">
          <ShieldCheck className="size-[18px]" />{PRIVACY_META.eyebrow}
        </span>
        <h1 className="text-balance font-mono text-[clamp(32px,4.6vw,52px)] font-bold leading-[1.06] tracking-[-0.05em]">{PRIVACY_META.title}</h1>
        <p className="mt-3 font-mono text-sm text-muted-foreground">Effective {PRIVACY_META.effectiveDate}</p>
        <p className="mt-6 text-[clamp(16px,1.5vw,18px)] leading-relaxed text-muted-foreground">{PRIVACY_META.lead}</p>
      </header>

      <div className="mx-auto grid w-full max-w-3xl gap-10 border-t border-border px-4 py-10 sm:px-6">
        {PRIVACY_SECTIONS.map((section) => <PolicySectionBlock key={section.id} section={section} />)}

        <section id="contact" aria-labelledby="contact-title" className="grid scroll-mt-28 gap-3">
          <h2 id="contact-title" className="font-mono text-xl font-bold tracking-[-0.03em]">Contact us</h2>
          <p className="leading-relaxed text-muted-foreground">
            Questions about this policy or your information? Email{' '}
            <a href={`mailto:${PRIVACY_CONTACT_EMAIL}`} className="font-semibold text-[var(--primary)] underline underline-offset-4">{PRIVACY_CONTACT_EMAIL}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
