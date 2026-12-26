'use client';

import { Button } from '@/components/ui/button';

export function PrintButton() {
  return <Button variant="outline" onClick={() => window.print()} className="no-print border-foreground h-12 px-6 text-base shadow-none">Print or save as PDF</Button>;
}
