'use client';

import { useEffect, useState } from 'react';
import { initializeAnalytics, isAnalyticsConfigured, trackAnalyticsEvent, trackContactClickFromTarget, updateAnalyticsConsent } from '../lib/analytics.mjs';
import type { AnalyticsEvent } from '../lib/analytics.mjs';
import { Button } from '@/components/ui/button';

const consentKey = 'sheraz-analytics-consent-v1';
const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER;
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const configured = isAnalyticsConfigured(provider, measurementId);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __sherazGa4Configured?: string;
    __sherazGa4ScriptRequested?: boolean;
  }
}

export function Analytics() {
  const [consent, setConsent] = useState<'accepted' | 'rejected' | null>(null);
  const [showPreferences, setShowPreferences] = useState(true);

  useEffect(() => {
    if (!configured) return;
    const saved = window.localStorage.getItem(consentKey);
    if (saved === 'accepted' || saved === 'rejected') {
      setConsent(saved);
      setShowPreferences(false);
    }
  }, []);

  useEffect(() => {
    if (consent !== 'accepted' || !configured || !measurementId) return;
    initializeAnalytics(measurementId, window);
  }, [consent]);

  useEffect(() => {
    if (consent !== 'accepted' || !configured) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      trackContactClickFromTarget(target, window);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [consent]);

  if (!configured) return null;

  function chooseConsent(choice: 'accepted' | 'rejected') {
    updateAnalyticsConsent(choice, window);
    setConsent(choice);
    setShowPreferences(false);
  }

  return <>
    {consent !== null && !showPreferences && <Button variant="outline" size="sm" className="no-print fixed right-4 bottom-4 z-30" type="button" onClick={() => setShowPreferences(true)}>Analytics preferences</Button>}
    {(consent === null || showPreferences) && <aside className="no-print bg-background fixed right-4 bottom-4 z-30 w-[min(28rem,calc(100vw-2rem))] rounded-md border p-5 text-sm shadow-lg" aria-label="Analytics preferences">
      <p>Optional site analytics help measure visits and successful inquiries. Form details are never sent to analytics.</p>
      <div className="mt-4 flex flex-wrap gap-2"><Button variant="outline" type="button" onClick={() => chooseConsent('rejected')}>Reject analytics</Button><Button variant="outline" type="button" onClick={() => chooseConsent('accepted')}>Allow analytics</Button></div>
    </aside>}
  </>;
}

export function trackSuccessfulLead(submissionId: string, source: 'home' | 'hire') {
  const event: AnalyticsEvent = { name: 'lead_submission_success', method: 'contact_form', submissionId, source };
  trackAnalyticsEvent(event, window);
}
