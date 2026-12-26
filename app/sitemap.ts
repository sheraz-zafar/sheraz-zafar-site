import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';

// Bump a page's date only when its visible content really changes.
const pages: [path: string, lastModified: string][] = [
  ['/', '2026-12-26'],
  ['/about/', '2026-12-26'],
  ['/hire/', '2026-12-26'],
  ['/services/', '2026-12-26'],
  ['/hire/full-time/', '2026-12-26'],
  ['/expertise/', '2026-12-26'],
  ['/services/backend-development/', '2026-12-26'],
  ['/services/mobile-apps/', '2026-12-26'],
  ['/services/voice-ai/', '2026-12-26'],
  ['/services/realtime-systems/', '2026-12-26'],
  ['/services/computer-vision/', '2026-12-26'],
  ['/services/cloud-devops/', '2026-12-26'],
  ['/services/product-engineering/', '2026-12-26'],
  ['/services/ai-integration/', '2026-12-26'],
  ['/services/production-reliability/', '2026-12-26'],
  ['/case-studies/', '2026-12-26'],
  ['/case-studies/logistics-quote-comparison/', '2026-12-26'],
  ['/case-studies/pos-saas-reporting/', '2026-12-26'],
  ['/case-studies/property-valuation-platform/', '2026-12-26'],
  ['/case-studies/live-market-dashboard/', '2026-12-26'],
  ['/case-studies/digital-key-delivery/', '2026-12-26'],
  ['/case-studies/cited-document-retrieval/', '2026-12-26'],
  ['/case-studies/realtime-session-recovery/', '2026-12-26'],
  ['/case-studies/order-inventory-consistency/', '2026-12-26'],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({ url: siteUrl + path, lastModified }));
}
