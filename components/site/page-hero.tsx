import type { ReactNode } from 'react';
import { tones, type Tone } from '@/lib/tones';
import { cn } from '@/lib/utils';
import { Breadcrumb } from './breadcrumb';

/** Full-width colour band that opens every inner page. */
export function PageHero({ tone, trail, current, title, lead, aside, children }: {
  tone: Tone; trail?: { href: string; label: string }[]; current: string; title: ReactNode; lead?: ReactNode; aside?: ReactNode; children?: ReactNode;
}) {
  return (
    <header className={cn(tones[tone], 'print:bg-white print:text-black')}>
      <div className={cn('shell pt-8 pb-12 md:pt-10 md:pb-16 print:p-0', aside && 'grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16')}>
        <div>
          <Breadcrumb trail={trail} current={current} />
          <h1 className="mt-8 max-w-4xl text-4xl md:text-6xl print:mt-0">{title}</h1>
          {lead && <div className="mt-6 max-w-[58ch] text-lg md:text-xl">{lead}</div>}
          {children}
        </div>
        {aside}
      </div>
    </header>
  );
}
