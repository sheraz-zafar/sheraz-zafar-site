import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import ts from 'typescript';

const fixtureSource = await readFile(new URL('../app/case-studies/logistics-quote-comparison/quote-fixture.ts', import.meta.url), 'utf8');
const fixtureJs = ts.transpileModule(fixtureSource, {compilerOptions: {module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022}}).outputText;
const {compareFixtureQuotes, syntheticQuotes} = await import('data:text/javascript,' + encodeURIComponent(fixtureJs));

test('synthetic logistics fixture does not mistake an unknown charge for zero', () => {
  assert.deepEqual(compareFixtureQuotes(syntheticQuotes), [
    {supplier: 'Sample A', total: 14000},
    {supplier: 'Sample B', total: 13500},
    {supplier: 'Sample C', total: null},
  ]);
});

test('comparison excludes mixed terms, currency, corrupt amounts and overflow', () => {
  const quote = syntheticQuotes[0];
  const bad = [
    {...quote, basis: 'one container'},
    {...quote, currency: 'EUR'},
    {...quote, freight: NaN},
    {...quote, surcharge: -1},
    {...quote, surcharge: 0.5},
    {...quote, freight: Number.MAX_SAFE_INTEGER},
  ];
  assert.ok(compareFixtureQuotes(bad).every(({total}) => total === null));
  assert.equal(compareFixtureQuotes([{...quote, surcharge: 0}])[0].total, 12000);
});

test('statically built evidence pages include canonicals, architecture and attributable schema', async () => {
  const host = 'https://www.sherazdevsolutions.com';
  const root = new URL('../.next/server/app/', import.meta.url);
  const sitemap = await readFile(new URL('sitemap.xml.body', root), 'utf8');
  const slugs = ['logistics-quote-comparison', 'cited-document-retrieval', 'realtime-session-recovery'];
  for (const slug of slugs) {
    const path = `/case-studies/${slug}/`;
    const canonical = host + path;
    const html = await readFile(new URL(`case-studies/${slug}.html`, root), 'utf8');
    assert.match(html, /<h1[^>]*>/);
    assert.match(html, /<figure[^>]+aria-label=/);
    assert.match(html, /<figure[\s\S]+?<svg/);
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
    assert.ok(html.includes(`property="og:url" content="${canonical}"`));
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
    assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .flatMap(([, json]) => {const data = JSON.parse(json); return data['@graph'] ?? [data];});
    const article = schema.find((s) => s['@type'] === 'TechArticle');
    assert.equal(article?.author['@id'], host + '/#person');
    assert.equal(article?.mainEntityOfPage, canonical);
    const crumbs = schema.find((s) => s['@type'] === 'BreadcrumbList');
    assert.equal(crumbs?.itemListElement.at(-1).item, canonical);
  }
});
