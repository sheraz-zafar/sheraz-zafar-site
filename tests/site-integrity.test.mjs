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

test('FAQ schema matches the visible answers', () => {
  const html = pages.get('/');
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, '');
  const faq = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(([, json]) => JSON.parse(json)['@graph']).find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq.mainEntity.length > 0);
  for (const { name, acceptedAnswer } of faq.mainEntity) {
    assert.ok(visible.includes(name), name);
    assert.ok(visible.includes(acceptedAnswer.text), acceptedAnswer.text);
  }
});
