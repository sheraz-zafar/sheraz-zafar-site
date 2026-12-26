'use client';

import { Button } from '@/components/ui/button';

export function PrintButton() {
  return <Button variant="outline-light" size="xl" onClick={() => window.print()} className="no-print">Print or save as PDF</Button>;
}
