import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Breadcrumb } from './breadcrumb';

/** Navy band that opens every inner page. */
export function PageHero({ trail, current, title, lead, aside, children }: {
  trail?: { href: string; label: string }[]; current: string; title: ReactNode; lead?: ReactNode; aside?: ReactNode; children?: ReactNode;
}) {
  return (
    <header className="on-navy print:bg-white print:text-black">
      <div className={cn('shell py-10 md:py-14 lg:py-16 print:p-0', aside && 'grid items-center gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16')}>
        <div className="hero-in">
          <Breadcrumb trail={trail} current={current} />
          <h1 className="mt-6 max-w-3xl md:mt-8 print:mt-0">{title}</h1>
          {lead && <div className="mt-5 max-w-[60ch] text-lg text-white/90 print:text-black">{lead}</div>}
          {children}
        </div>
        {aside}
      </div>
    </header>
  );
}
