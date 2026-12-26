import Link from 'next/link';
import type { Faq } from '@/lib/content';

export function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <div className="border-t">
      {faqs.map(({ q, a, links }) => (
        <details key={q} className="group border-b">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 hover:text-primary text-lg font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-primary text-2xl leading-none font-normal group-open:rotate-45">+</span></summary>
          <div className="max-w-[65ch] pb-6">
            <p>{a}</p>
            {links && <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">{links.map(({ href, label }) => <Link key={href} href={href} className="text-link underline underline-offset-4">{label}</Link>)}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(id: string, faqs: readonly Faq[]) {
  return { '@type': 'FAQPage', '@id': id, mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}
