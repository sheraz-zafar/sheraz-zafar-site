import Link from 'next/link';
import { contactEmail, profileLinks } from '@/lib/profile';
import { serviceList } from '@/lib/services';
import { navigation } from './navigation';

const link = 'underline-offset-4 hover:underline';

export function SiteFooter() {
  return (
    <footer className="no-print on-navy border-t">
      <div className="shell grid gap-10 py-14 md:grid-cols-[2fr_1fr_1.4fr_1fr]">
        <div>
          <p className="text-xl font-semibold">Sheraz Zafar</p>
          <p className="mt-2 max-w-sm text-muted-foreground">Senior full-stack and systems engineer. Based in Pakistan, open to remote jobs and contracts worldwide.</p>
          <a href={`mailto:${contactEmail}`} data-analytics-contact="email" className="mt-4 inline-block underline underline-offset-4">{contactEmail}</a>
        </div>
        <nav aria-label="Footer navigation"><ul className="space-y-2">
          {[...navigation, { href: '/hire/full-time/', label: 'Hire full-time' }, { href: '/hire/', label: 'Hire for a contract' }].map(({ href, label }) => <li key={href}><Link href={href} className={link}>{label}</Link></li>)}
        </ul></nav>
        <nav aria-label="Services"><ul className="space-y-2">
          {serviceList.map(({ href, name }) => <li key={href}><Link href={href} className={link}>{name}</Link></li>)}
        </ul></nav>
        <nav aria-label="Profiles"><ul className="space-y-2">
          <li><a href={profileLinks.github} rel="me" className={link}>GitHub</a></li>
          <li><a href={profileLinks.linkedin} rel="me" className={link}>LinkedIn</a></li>
          <li><a href={profileLinks.fiverr} rel="me" className={link}>Fiverr reviews</a></li>
        </ul></nav>
      </div>
    </footer>
  );
}
