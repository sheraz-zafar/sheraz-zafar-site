import Link from 'next/link';

export function Breadcrumb({ trail, current }: { trail?: { href: string; label: string }[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
      <ol className="flex flex-wrap gap-x-2">
        {[{ href: '/', label: 'Home' }, ...(trail ?? [])].map(({ href, label }) => (
          <li key={href} className="after:ml-2 after:content-['/']"><Link href={href} className="hover:text-foreground underline underline-offset-4">{label}</Link></li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
