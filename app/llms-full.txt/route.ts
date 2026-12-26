import { markdownHeaders, pageMarkdown } from '@/lib/markdown';
import { pages } from '@/lib/pages';

/** The whole site in one plain-text file, for assistants that read a single document. */
export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  const documents = await Promise.all(pages.map(([path]) => pageMarkdown(path, origin)));
  if (documents.some((document) => !document)) return new Response('Temporarily unavailable\n', { status: 503 });
  return new Response(documents.join('\n---\n\n'), { headers: { ...markdownHeaders, 'Content-Type': 'text/plain; charset=utf-8' } });
}
