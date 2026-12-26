'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from './navigation';

export function NavLinks() {
  const path = usePathname();
  return <>{navigation.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(href) ? 'true' : undefined} className="hover:text-primary aria-[current]:text-primary font-medium transition-colors">{label}</Link>
  ))}</>;
}
