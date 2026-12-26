'use client';

import Link from 'next/link';
import { MenuIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { navigation } from './navigation';

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline" size="icon-lg" className="md:hidden" aria-label="Open menu"><MenuIcon /></Button></SheetTrigger>
      <SheetContent className="p-6">
        <SheetTitle>Menu</SheetTitle>
        <SheetDescription className="sr-only">Site pages</SheetDescription>
        <nav aria-label="Mobile navigation" className="flex flex-col text-xl font-semibold">
          {[...navigation, { label: 'Hire me', href: '/hire/' }].map(({ href, label }) => (
            <SheetClose asChild key={href}><Link href={href} className="border-b py-4">{label}</Link></SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
