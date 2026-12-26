import Link from 'next/link';
import { serviceList, type ServiceKey } from '@/lib/services';
import { tones } from '@/lib/tones';
import { cn } from '@/lib/utils';

// A 12-column colour wall on desktop, two columns on tablets, one on phones.
const span: Partial<Record<ServiceKey, string>> = {
  'product-engineering': 'sm:col-span-2 lg:col-span-6', 'ai-integration': 'lg:col-span-3', 'mobile-apps': 'lg:col-span-3',
  'voice-ai': 'lg:col-span-3', 'backend-development': 'lg:col-span-5', 'computer-vision': 'lg:col-span-4',
  'realtime-systems': 'lg:col-span-4', 'cloud-devops': 'lg:col-span-3', 'production-reliability': 'sm:col-span-2 lg:col-span-5',
};

export function CapabilityMural({ heading: Heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-12">
      {serviceList.map(({ key, area, href, short, tools, tone }) => (
        <li key={key} className={cn('group relative flex flex-col px-5 py-8 md:p-10 lg:min-h-72', tones[tone], span[key])}>
          <Heading className="text-[1.75rem] leading-[1.05] md:text-4xl">
            <Link href={href} className="decoration-[3px] underline-offset-[6px] group-hover:underline after:absolute after:inset-0">{area}</Link>
          </Heading>
          <p className="mt-3 max-w-[42ch]">{short}</p>
          <p className="mt-auto pt-6 font-semibold">{tools}</p>
        </li>
      ))}
      <li className="bg-ink relative flex flex-col gap-6 px-5 py-10 text-white sm:col-span-2 md:p-10 lg:col-span-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Heading className="text-[1.75rem] leading-[1.05] md:text-4xl">Something else? Good.</Heading>
          <p className="mt-3 max-w-[60ch] text-white/85">An unusual language, an old codebase, a problem two other developers gave up on. Send it. I’ll tell you how I’d solve it.</p>
        </div>
        <Link href="/hire/#project-inquiry" data-analytics-contact="form" className="bg-sun text-ink hover:bg-white inline-flex h-12 w-fit shrink-0 items-center rounded-md px-6 font-semibold transition-colors">Send me the hard one</Link>
      </li>
    </ul>
  );
}
