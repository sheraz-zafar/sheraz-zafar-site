'use client';

import { useRef, useState, type FormEvent } from 'react';
import { sendContactRequest } from '@/lib/contact-request.mjs';
import { trackSuccessfulLead } from './analytics';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';

type SubmissionState = { kind: 'success' | 'error'; message: string } | null;

export function ContactForm({ source = 'home' }: { source?: 'home' | 'hire' } = {}) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<SubmissionState>(null);
  const idempotencyKey = useRef<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (!idempotencyKey.current) idempotencyKey.current = crypto.randomUUID();

    setSending(true);
    setStatus(null);
    try {
      await sendContactRequest({
        name: data.get('name'),
        email: data.get('email'),
        company: data.get('company'),
        project: data.get('project'),
        problem: data.get('problem'),
        budget: data.get('budget'),
        timeline: data.get('timeline'),
        company_website: data.get('company_website'),
      }, idempotencyKey.current);

      if (!data.get('company_website')) trackSuccessfulLead(idempotencyKey.current, source);

      form.reset();
      idempotencyKey.current = null;
      setStatus({
        kind: 'success',
        message: 'Thanks for reaching out. Your message has been sent, and a confirmation email is on its way to your inbox.',
      });
    } catch (error) {
      setStatus({
        kind: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again or email Sheraz directly.',
      });
    } finally {
      setSending(false);
    }
  }

  function resetSubmissionKey() {
    idempotencyKey.current = null;
  }

  const control = 'h-11 bg-white text-base md:text-base';
  const select = (name: string, options: string[], fallback?: string) => (
    <div className="[&>[data-slot=native-select-wrapper]]:w-full">
      <NativeSelect id={name} name={name} defaultValue={fallback ?? ''} onChange={resetSubmissionKey} className={control}>
        {fallback === undefined && <NativeSelectOption value="">Choose a project type</NativeSelectOption>}
        {options.map((option) => <NativeSelectOption key={option}>{option}</NativeSelectOption>)}
      </NativeSelect>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-2"><Label htmlFor="name">Your name</Label><Input id="name" name="name" autoComplete="name" maxLength={120} required onChange={resetSubmissionKey} className={control} /></div>
      <div className="grid gap-2"><Label htmlFor="email">Work email</Label><Input id="email" name="email" type="email" autoComplete="email" maxLength={254} required onChange={resetSubmissionKey} className={control} /></div>
      <div className="grid gap-2"><Label htmlFor="company">Company (optional)</Label><Input id="company" name="company" autoComplete="organization" maxLength={160} onChange={resetSubmissionKey} className={control} /></div>
      <div className="grid gap-2"><Label htmlFor="project">Project type (optional)</Label>{select('project', ['Product engineering', 'Complex feature implementation', 'AI integration', 'Technical discovery', 'Modernization or reliability', 'Other'])}</div>
      <div className="grid gap-2 sm:col-span-2"><Label htmlFor="problem">What are you trying to solve?</Label><Textarea id="problem" name="problem" required maxLength={3000} rows={5} placeholder="The product, the problem, and what a useful first result would look like." onChange={resetSubmissionKey} className="min-h-36 bg-white text-base md:text-base" /></div>
      <div className="grid gap-2"><Label htmlFor="budget">Budget range (optional)</Label>{select('budget', ['Prefer not to say', 'Under $5,000', '$5,000–$15,000', '$15,000–$40,000', '$40,000+', 'To be discussed'], 'Prefer not to say')}</div>
      <div className="grid gap-2"><Label htmlFor="timeline">Timeline (optional)</Label>{select('timeline', ['Flexible / to be discussed', 'Within 2 weeks', 'Within a month', '1–3 months', 'Researching options'], 'Flexible / to be discussed')}</div>
      <p className="text-muted-foreground text-sm sm:col-span-2">Your inquiry is emailed to me and you’ll get a confirmation. The site does not store form submissions.</p>
      {status && <p className={`border-l-4 bg-white px-4 py-3 sm:col-span-2 ${status.kind === 'success' ? 'border-ring' : 'border-destructive text-destructive'}`} role={status.kind === 'error' ? 'alert' : 'status'} aria-live="polite">{status.message}</p>}
      <Button type="submit" disabled={sending} className="h-12 px-7 text-base sm:col-span-2 sm:w-fit">{sending ? 'Sending…' : 'Send inquiry'}</Button>
    </form>
  );
}
