import type { MetadataRoute } from 'next';
import { pages } from '../lib/pages';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({ url: siteUrl + path, lastModified }));
}
