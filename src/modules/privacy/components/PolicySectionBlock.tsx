import type { PolicySection } from '../types';

interface PolicySectionBlockProps {
  section: PolicySection;
}

/** One numbered policy section: a title, its paragraphs and an optional bullet list. */
export function PolicySectionBlock({ section }: PolicySectionBlockProps) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28 grid gap-3">
      <h2 id={`${section.id}-title`} className="font-mono text-xl font-bold tracking-[-0.03em]">
        {section.title}
      </h2>
      {section.paragraphs?.map((p) => (
        <p key={p} className="leading-relaxed text-muted-foreground">{p}</p>
      ))}
      {section.items && (
        <ul className="grid list-disc gap-2 pl-5 leading-relaxed text-muted-foreground marker:text-[var(--primary)]">
          {section.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
    </section>
  );
}
