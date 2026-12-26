import { NodeHtmlMarkdown } from 'node-html-markdown';
import { pages } from './pages';
import { siteUrl } from './site';

const converter = new NodeHtmlMarkdown({ bulletMarker: '-', ignore: ['nav', 'form', 'svg', 'img', 'button', 'input'] });

/**
 * The same page a visitor sees, as Markdown. It is converted from the page's
 * own HTML, so the two versions can never say different things.
 */
export async function pageMarkdown(path: string, origin: string): Promise<string | null> {
  const page = pages.find(([known]) => known === path);
  if (!page) return null;
  const response = await fetch(origin + path, { headers: { accept: 'text/html' } });
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);
  const html = await response.text();
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!-- -->/g, '').replace(/<span aria-hidden="true"[^>]*>[^<]*<\/span>/g, '');
  if (!main) throw new Error(`${path} has no main content`);
  const body = converter.translate(main).replace(/\]\(\//g, `](${siteUrl}/`).replace(/\]\(#/g, `](${siteUrl}${path}#`).trim();
  return `Source: ${siteUrl}${path}\nUpdated: ${page[1]}\n\n${body}\n`;
}

export const markdownHeaders = {
  'Content-Type': 'text/markdown; charset=utf-8',
  'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
  Vary: 'Accept',
};
