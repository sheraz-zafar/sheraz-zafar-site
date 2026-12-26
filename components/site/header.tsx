import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MobileNav } from './mobile-nav';
import { NavLinks } from './nav-links';

export function SiteHeader() {
  return (
    <header className="site-header no-print bg-background sticky top-0 z-40 border-b">
      <div className="shell flex h-18 items-center gap-4 md:gap-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold tracking-tight" aria-label="Sheraz Zafar, home">
          <img src="/assets/sz-monogram.svg" width="32" height="32" alt="" />
          Sheraz Zafar
        </Link>
        <nav aria-label="Main navigation" className="ml-auto hidden gap-8 md:flex">
          <NavLinks />
        </nav>
        <Button asChild size="lg" className="ml-auto px-5 md:ml-0"><Link href="/hire/" data-analytics-contact="form">Hire me</Link></Button>
        <MobileNav />
      </div>
    </header>
  );
}
