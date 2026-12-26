import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';

// Everything here is public profile content, so search, AI answer engines and
// AI training/grounding crawlers are all welcome. '*' already covers them; the
// named entries make the decision explicit and hard to undo by accident.
const aiCrawlers = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ['*', ...aiCrawlers].map((userAgent) => ({ userAgent, allow: '/', disallow: '/api/' })),
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
