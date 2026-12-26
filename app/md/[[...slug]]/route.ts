import { markdownHeaders, pageMarkdown } from '@/lib/markdown';
import { siteUrl } from '@/lib/site';

// Reached through the rewrites in next.config.mjs: a page address plus ".md",
// or the normal address when the client asks for text/markdown.
export async function GET(request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  const path = slug.length ? `/${slug.join('/')}/` : '/';
  const markdown = await pageMarkdown(path, new URL(request.url).origin);
  if (!markdown) return new Response('Not found\n', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response(markdown, { headers: { ...markdownHeaders, Link: `<${siteUrl}${path}>; rel="canonical"` } });
}
