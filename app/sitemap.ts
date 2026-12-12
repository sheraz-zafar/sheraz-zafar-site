import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: '2026-12-12' },
    { url: `${siteUrl}/hire/`, lastModified: '2026-12-12' },
    { url: `${siteUrl}/case-studies/pos-saas-reporting/` },
    { url: `${siteUrl}/case-studies/logistics-quote-comparison/` },
    { url: `${siteUrl}/case-studies/cited-document-retrieval/` },
    { url: `${siteUrl}/case-studies/order-inventory-consistency/` },
    { url: `${siteUrl}/case-studies/realtime-session-recovery/` },
    { url: `${siteUrl}/case-studies/wildlife-detection/` },
    { url: `${siteUrl}/services/product-engineering/` },
    { url: `${siteUrl}/services/ai-integration/` },
    { url: `${siteUrl}/services/production-reliability/` },
  ];
}
