import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MobileNav } from './mobile-nav';
import { navigation } from './navigation';

export function SiteHeader() {
  return (
    <header className="no-print bg-background/95 sticky top-0 z-40 border-b">
      <div className="shell flex h-16 items-center gap-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-semibold tracking-tight" aria-label="Sheraz Zafar, home">
          <img src="/assets/sz-monogram.svg" width="32" height="32" alt="" />
          Sheraz Zafar
        </Link>
        <nav aria-label="Main navigation" className="ml-auto hidden gap-7 md:flex">
          {navigation.map(({ href, label }) => <Link key={href} href={href} className="underline-offset-8 hover:underline">{label}</Link>)}
        </nav>
        <Button asChild className="ml-auto md:ml-0"><Link href="/hire/" data-analytics-contact="form">Hire me</Link></Button>
        <MobileNav />
      </div>
    </header>
  );
}
