import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';

// Reads the prerendered HTML, so run `npm run build` first.
const root = new URL('../.next/server/app/', import.meta.url);
const pages = new Map();
for (const file of await readdir(root, { recursive: true })) {
  if (!file.endsWith('.html') || file.startsWith('_')) continue;
  const path = file === 'index.html' ? '/' : `/${file.slice(0, -5)}/`;
  pages.set(path, await readFile(new URL(file, root), 'utf8'));
}

test('internal links and fragments resolve on every page', () => {
  assert.ok(pages.size >= 14);
  for (const [path, html] of pages) {
    for (const [, href] of html.matchAll(/<a [^>]*href="([/#][^"]*)"/g)) {
      const { pathname, hash } = new URL(href, 'http://site' + path);
      assert.ok(pages.has(pathname), `${path} -> ${pathname}`);
      if (hash) assert.ok(pages.get(pathname).includes(`id="${hash.slice(1)}"`), `${path} -> ${pathname}${hash}`);
    }
  }
});

test('each page has one h1, a unique title and description, and its own canonical', () => {
  const seen = new Set();
  for (const [path, html] of pages) {
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${path} h1`);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    for (const value of [title, description]) {
      assert.ok(value && !seen.has(value), `${path}: ${value}`);
      seen.add(value);
    }
    assert.ok(html.includes(`rel="canonical" href="https://www.sherazdevsolutions.com${path}"`), `${path} canonical`);
  }
});

test('FAQ schema matches the visible answers on every page that has it', () => {
  const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
  let found = 0;
  for (const [path, html] of pages) {
    const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, ''));
    const faqs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .flatMap(([, json]) => { const data = JSON.parse(json); return data['@graph'] ?? [data]; })
      .filter((node) => node['@type'] === 'FAQPage');
    for (const { name, acceptedAnswer } of faqs.flatMap((faq) => faq.mainEntity)) {
      found += 1;
      assert.ok(visible.includes(name), `${path}: ${name}`);
      assert.ok(visible.includes(acceptedAnswer.text), `${path}: ${acceptedAnswer.text}`);
    }
  }
  assert.ok(found >= 20);
});
