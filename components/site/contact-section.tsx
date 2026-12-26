import { ContactForm } from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { contactEmail, contactPhone, profileLinks } from '@/lib/profile';

export function ContactSection({ id, source, title, intro }: { id: string; source: 'home' | 'hire'; title: string; intro: string }) {
  const formReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  const mailto = `mailto:${contactEmail}?subject=Project%20inquiry`;
  return (
    <section className="bg-muted" id={id} aria-labelledby={`${id}-title`}>
      <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 id={`${id}-title`} className="text-3xl md:text-[2.75rem]">{title}</h2>
          <p className="mt-5 max-w-[46ch]">{intro}</p>
          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-muted-foreground">Email</dt><dd className="break-all"><a href={mailto} data-analytics-contact="email" className="text-link underline underline-offset-4">{contactEmail}</a></dd>
            <dt className="text-muted-foreground">Phone</dt><dd><a href={contactPhone.href} data-analytics-contact="phone" className="text-link underline underline-offset-4">{contactPhone.label}</a></dd>
            <dt className="text-muted-foreground">LinkedIn</dt><dd><a href={profileLinks.linkedin} className="text-link underline underline-offset-4">Sheraz Zafar</a></dd>
          </dl>
        </div>
        {formReady ? <ContactForm source={source} /> : (
          <div className="self-start bg-white p-8 md:p-10">
            <h3 className="text-2xl">Email me about your project</h3>
            <p className="mt-3">The web form is temporarily unavailable. Send a short note with your stack, the problem and your timing.</p>
            <Button asChild className="mt-6 h-12 px-6 text-base"><a href={mailto} data-analytics-contact="email">Open email to Sheraz</a></Button>
          </div>
        )}
      </div>
    </section>
  );
}
