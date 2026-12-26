import Link from 'next/link';
import { AppWindowIcon, CloudIcon, FileSearchIcon, PhoneCallIcon, RadioIcon, ScanEyeIcon, ServerIcon, SmartphoneIcon, WrenchIcon, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { serviceList, type ServiceKey } from '@/lib/services';

const icons: Record<ServiceKey, LucideIcon> = {
  'product-engineering': AppWindowIcon, 'ai-integration': FileSearchIcon, 'mobile-apps': SmartphoneIcon,
  'voice-ai': PhoneCallIcon, 'backend-development': ServerIcon, 'computer-vision': ScanEyeIcon,
  'realtime-systems': RadioIcon, 'cloud-devops': CloudIcon, 'production-reliability': WrenchIcon,
};

/** One ruled table of services: three columns on desktop, two on tablets, one on phones. */
export function ServiceGrid({ heading: Heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
  return (
    <div data-reveal className="overflow-hidden rounded-lg border">
      <ul className="bg-border grid gap-px sm:grid-cols-2 lg:grid-cols-3">
        {serviceList.map(({ key, area, href, short, tools }) => {
          const Icon = icons[key];
          return <li key={key} className="group hover:bg-mist relative flex flex-col bg-white p-6 transition-colors sm:max-lg:last:col-span-2 md:p-8">
            <Icon aria-hidden="true" strokeWidth={1.75} className="text-primary size-7 transition-transform duration-300 group-hover:-translate-y-1" />
            <Heading className="mt-5 text-xl"><Link href={href} className="group-hover:text-primary transition-colors after:absolute after:inset-0">{area}</Link></Heading>
            <p className="mt-2">{short}</p>
            <p className="text-muted-foreground mt-auto pt-5 text-[0.9375rem]">{tools}</p>
          </li>;
        })}
      </ul>
      <div className="bg-mist flex flex-col gap-5 border-t p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Heading className="text-xl">Something else? Good.</Heading>
          <p className="mt-2 max-w-[68ch]">An unusual language, an old codebase, a problem two other developers gave up on. Send it. I’ll tell you how I’d solve it.</p>
        </div>
        <Button asChild size="xl" variant="outline" className="w-fit"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Send me the hard one</Link></Button>
      </div>
    </div>
  );
}
