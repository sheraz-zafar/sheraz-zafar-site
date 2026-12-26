import { ContactForm } from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { contactEmail, contactPhone, profileLinks } from '@/lib/profile';

export function ContactSection({ id, source, title, intro }: { id: string; source: 'home' | 'hire'; title: string; intro: string }) {
  const formReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  const mailto = `mailto:${contactEmail}?subject=Project%20inquiry`;
  return (
    <section className="on-navy" id={id} aria-labelledby={`${id}-title`}>
      <div className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="mt-5 max-w-[46ch]">{intro}</p>
          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-muted-foreground">Email</dt><dd className="break-all"><a href={mailto} data-analytics-contact="email" className="underline underline-offset-4">{contactEmail}</a></dd>
            <dt className="text-muted-foreground">Phone</dt><dd><a href={contactPhone.href} data-analytics-contact="phone" className="underline underline-offset-4">{contactPhone.label}</a></dd>
            <dt className="text-muted-foreground">LinkedIn</dt><dd><a href={profileLinks.linkedin} className="underline underline-offset-4">Sheraz Zafar</a></dd>
          </dl>
        </div>
        <div data-reveal className="on-light self-start p-6 md:p-9">
        {formReady ? <ContactForm source={source} /> : (
          <div>
            <h3 className="text-2xl">Email me about your project</h3>
            <p className="mt-3">The web form is temporarily unavailable. Send a short note with your stack, the problem and your timing.</p>
            <Button asChild size="xl" className="mt-6"><a href={mailto} data-analytics-contact="email">Open email to Sheraz</a></Button>
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
