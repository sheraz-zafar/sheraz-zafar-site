import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import net from 'node:net';

let server;
let baseUrl;
let serverOutput = '';

async function unusedPort() {
  const listener = net.createServer();
  listener.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const { port } = listener.address();
  await new Promise((resolve, reject) => listener.close(error => error ? reject(error) : resolve()));
  return port;
}

before(async () => {
  const port = await unusedPort();
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {
    cwd: process.cwd(),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  server.stdout.on('data', chunk => { serverOutput += chunk; });
  server.stderr.on('data', chunk => { serverOutput += chunk; });

  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`Next production server exited early:\n${serverOutput}`);
    try {
      const response = await fetch(baseUrl);
      if (response.status === 200) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error(`Next production server did not become ready:\n${serverOutput}`);
});

after(async () => {
  if (!server || server.exitCode !== null) return;
  server.kill('SIGTERM');
  await once(server, 'exit');
});

async function page(path) {
  const response = await fetch(new URL(path, baseUrl));
  assert.equal(response.status, 200, `${path} status`);
  return response.text();
}

test('homepage presents the product engineering brand, early evidence and contact', async () => {
  const html = await page('/');
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.sherazdevsolutions\.com\//);
  assert.match(html, /<title>Sheraz Zafar \| Senior Full-Stack &amp; Systems Engineer \| Pakistan<[/]title>/);
  assert.match(html, /<h1[^>]*><span[^>]*>Sheraz Zafar\. <\/span>One engineer for the whole system\.<\/h1>/);
  assert.match(html, /Web, mobile, backend, AI, voice, vision and cloud\. You bring the problem, I build all of it\./);
  assert.match(html, /href="\/hire\/full-time\/">Hire me full-time/);
  assert.match(html, /href="\/hire\/#project-inquiry">Start a contract/);
  assert.match(html, /Can I hire Sheraz for a full-time remote job or a contract\?/);
  assert.match(html, /Based in Pakistan, open to remote work anywhere in the world/);
  assert.match(html, /id="case-studies"/);
  assert.match(html, /id="journey"/);
  assert.ok(html.indexOf('id="case-studies"') < html.indexOf('id="journey"'), 'case studies precede background');
  assert.match(html, /src="[/]assets[/]sz-monogram\.svg"/);
  assert.match(html, /How does Sheraz approach product design\?/);
  assert.match(html, /<h2[^>]*id="journey-heading"[^>]*>About Sheraz Zafar<\/h2>/);
  assert.match(html, /Does Sheraz Zafar work with remote teams\?/);
  assert.doesNotMatch(html, /52\+ COMPLETED CLIENT ENGAGEMENTS/);
  if (process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL) {
    assert.match(html, /<input[^>]*type="email"[^>]*required|<input[^>]*required[^>]*type="email"/);
    assert.match(html, /<textarea[^>]*required/);
  } else {
    assert.match(html, /Open email to Sheraz/);
    assert.match(html, /href="mailto:sherazzafar148@gmail.com\?subject=Project%20inquiry"/);
    assert.doesNotMatch(html, /Send inquiry/);
  }
  assert.match(html, /id="services"/);
  assert.match(html, /contract projects can start with paid discovery, a defined feature or a production investigation/);
  assert.match(html, /Tell me what’s hard right now/);
  assert.match(html, /href="\/services\/product-engineering\/"/);
  assert.match(html, /href="\/hire\/"/);
});

test('all service routes render with www canonicals', async () => {
  for (const route of [
    '/services/product-engineering/',
    '/services/ai-integration/',
    '/services/production-reliability/',
  ]) {
    const html = await page(route);
    assert.ok(html.includes(`href="https://www.sherazdevsolutions.com${route}"`), `${route} canonical`);
  }
});

test('all indexable pages have unique titles, self canonicals, index directives, and valid structured data', async () => {
  const routes = [
    '/',
    '/hire/',
    '/case-studies/pos-saas-reporting/',
    '/case-studies/logistics-quote-comparison/',
    '/case-studies/cited-document-retrieval/',
    '/case-studies/realtime-session-recovery/',
    '/case-studies/property-valuation-platform/',
    '/case-studies/live-market-dashboard/',
    '/case-studies/digital-key-delivery/',
    '/services/product-engineering/',
    '/services/ai-integration/',
    '/services/production-reliability/',
    '/case-studies/order-inventory-consistency/',
  ];
  const titles = new Set();
  const retired = await fetch(new URL('/case-studies/wildlife-detection/', baseUrl), { redirect: 'manual' });
  assert.equal(retired.status, 404, 'removed case study returns 404');

  for (const route of routes) {
    const html = await page(route);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title, `${route} title exists`);
    assert.equal(titles.has(title), false, `${route} has unique title`);
    titles.add(title);
    const canonical = `https://www.sherazdevsolutions.com${route}`;
    assert.ok(html.includes(`href="${canonical}"`), `${route} self canonical`);
    assert.ok(html.includes(`<meta property="og:url" content="${canonical}"`), `${route} Open Graph URL matches canonical`);
    assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/i, `${route} is indexable`);

    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map(([, json]) => JSON.parse(json));
    assert.ok(schemas.length > 0, `${route} structured data exists`);
    assert.ok(schemas.every(schema => schema['@context'] === 'https://schema.org'), `${route} JSON-LD parses`);

    if (route !== '/') {
      assert.ok(schemas.every(schema => !schema['@graph']?.some(entity => entity['@type'] === 'ProfilePage')));
    }

    if (route.startsWith('/services/')) {
      const service = schemas.find(schema => schema['@type'] === 'Service');
      assert.ok(service, `${route} Service entity exists`);
      assert.equal(service.provider['@id'], 'https://www.sherazdevsolutions.com/#person');
      assert.ok(html.includes('Engineering evidence'));
      assert.ok(html.includes('How to start'));
      if (route.includes('ai-integration')) {
        assert.ok(html.includes('href="https://github.com/sheraz-zafar/cited-document-retrieval-reference"'));
        assert.ok(html.includes('Run the cited document retrieval reference on GitHub'));
        assert.ok(html.includes('href="/case-studies/cited-document-retrieval/"'));
        assert.ok(!html.includes('href="/case-studies/wildlife-detection/"'), 'removed case study is not linked');
      } else {
        assert.ok(html.includes('href="/case-studies/order-inventory-consistency/"'));
        assert.ok(html.includes('/lib/order-inventory-model.mjs'));
        assert.ok(html.includes('/tests/order-inventory-model.test.mjs'));
      }
    }
    if (route.startsWith('/case-studies/')) {
      const article = schemas.flatMap(schema => schema['@graph'] ?? [schema]).find(schema => ['Article', 'TechArticle'].includes(schema['@type']));
      assert.ok(article, 'case study Article entity exists');
      assert.equal(article.author['@id'], 'https://www.sherazdevsolutions.com/#person');
      assert.equal('isBasedOn' in article, false, 'does not use an invalid text-valued isBasedOn property');
      if (route === '/case-studies/order-inventory-consistency/') assert.match(html, /not a client project report/i);
    }
    if (route === '/') {
      const graph = schemas.find(schema => Array.isArray(schema['@graph']))['@graph'];
      assert.ok(graph.some(entity => entity['@type'] === 'Person' && entity.name === 'Sheraz Zafar'));
      assert.ok(graph.some(entity => entity['@type'] === 'WebSite'));
      const profilePage = graph.find(entity => entity['@type'] === 'ProfilePage');
      assert.ok(profilePage);
      assert.match(profilePage.dateModified, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/, 'ProfilePage dateModified is a full ISO 8601 datetime with a timezone');
      if (!process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
        assert.doesNotMatch(html, /googletagmanager\.com\/gtag|gtag\('config'/i, 'analytics is not emitted without provider configuration');
      }
    }
  }
});

test('interactive case study renders with its canonical and controls', async () => {
  const route = '/case-studies/order-inventory-consistency/';
  const html = await page(route);
  assert.ok(html.includes(`href="https://www.sherazdevsolutions.com${route}"`));
  assert.match(html, /ILLUSTRATIVE/);
  assert.match(html, /Provider timeout|provider timeout/i);
  assert.match(html, /id="validation"/);
  assert.match(html, /automated checks cover the model/);
  assert.match(html, /github\.com\/sheraz-zafar\/sheraz-zafar-site\/blob\/main\/lib\/order-inventory-model\.mjs/);
  assert.match(html, /github\.com\/sheraz-zafar\/sheraz-zafar-site\/blob\/main\/tests\/order-inventory-model\.test\.mjs/);
  assert.match(html, /not test a payment provider, database durability, production concurrency, or any client deployment/i);
});

test('legacy resume path permanently redirects to the about page', async () => {
  for (const [route, expectedStatuses] of [['/resume', [308, 308]], ['/resume/', [308]]]) {
    let current = new URL(route, baseUrl);
    let response;
    const statuses = [];
    for (let hop = 0; hop < 3; hop += 1) {
      response = await fetch(current, { redirect: 'manual' });
      if (![301, 302, 307, 308].includes(response.status)) break;
      statuses.push(response.status);
      current = new URL(response.headers.get('location'), current);
      if (current.pathname === '/about/') break;
    }
    assert.deepEqual(statuses, expectedStatuses, `${route} redirect statuses`);
    assert.equal(current.pathname, '/about/', `${route} destination path`);
    assert.equal(current.hash, '', `${route} has no obsolete fragment`);
    const about = await page(current.pathname);
    assert.match(about, /<h1[^>]*>Sheraz Zafar<\/h1>/);
    assert.match(about, /id="experience"/);
    assert.match(about, /id="skills"/);
  }
});

test('robots and sitemap point crawlers to the canonical host', async () => {
  const robots = await (await fetch(new URL('/robots.txt', baseUrl))).text();
  assert.match(robots, /Sitemap: https:\/\/www\.sherazdevsolutions\.com\/sitemap\.xml/);
  const sitemap = await (await fetch(new URL('/sitemap.xml', baseUrl))).text();
  assert.match(sitemap, /https:\/\/www\.sherazdevsolutions\.com\/services\/product-engineering\//);
  assert.match(sitemap, /https:\/\/www\.sherazdevsolutions\.com\/case-studies\/order-inventory-consistency\//);
  assert.doesNotMatch(sitemap, /https:\/\/www\.sherazdevsolutions\.com\/case-studies\/wildlife-detection\//);
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
  assert.ok(urls.includes('https://www.sherazdevsolutions.com/hire/'));
  assert.ok(urls.includes('https://www.sherazdevsolutions.com/case-studies/realtime-session-recovery/'));
  assert.ok(urls.includes('https://www.sherazdevsolutions.com/case-studies/logistics-quote-comparison/'));
  assert.ok(urls.includes('https://www.sherazdevsolutions.com/case-studies/cited-document-retrieval/'));
  const expectedPaths = [
    '/', '/about/', '/hire/', '/hire/full-time/', '/expertise/',
    '/services/', '/services/backend-development/', '/services/mobile-apps/',
    '/services/voice-ai/', '/services/realtime-systems/', '/services/computer-vision/',
    '/services/cloud-devops/', '/services/product-engineering/', '/services/ai-integration/',
    '/services/production-reliability/', '/case-studies/', '/case-studies/logistics-quote-comparison/',
    '/case-studies/pos-saas-reporting/', '/case-studies/cited-document-retrieval/',
    '/case-studies/realtime-session-recovery/', '/case-studies/property-valuation-platform/',
    '/case-studies/live-market-dashboard/', '/case-studies/digital-key-delivery/',
    '/case-studies/order-inventory-consistency/',
  ];
  assert.equal(urls.length, 24);
  assert.deepEqual(urls.toSorted(), expectedPaths.map(path => 'https://www.sherazdevsolutions.com' + path).toSorted());
  assert.doesNotMatch(sitemap, /\/resume[\/<]/, 'exclude redirect aliases');
  const dated = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  assert.deepEqual(dated.map(match => match[1]).toSorted(), urls.toSorted(), 'every sitemap URL has a lastmod');
  for (const [, , modified] of dated) assert.match(modified, /^2026-12-26/);
  const groups = new Map(robots.trim().split(/\n\s*\n/).filter(group => group.startsWith('User-Agent: ')).map(group => {
    const [agent, ...rules] = group.split('\n');
    return [agent.slice('User-Agent: '.length), rules];
  }));
  for (const bot of ['*', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended']) {
    assert.ok(groups.has(bot), `${bot} has its own robots group`);
    assert.deepEqual(groups.get(bot), ['Allow: /', 'Disallow: /api/'], `${bot} can crawl public pages, not API routes`);
  }
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(urls.every(url => url.startsWith('https://www.sherazdevsolutions.com/')));
});

test('favicon, profile derivatives, and original image are served with expected types', async () => {
  const checks = [
    ['/favicon.ico', 'image/x-icon'],
    ['/assets/sz-monogram.svg', 'image/svg+xml'],
    ['/apple-icon.png', 'image/png'],
    ['/assets/sheraz-portrait.png', 'image/png'],
    ['/assets/sheraz-portrait-720.webp', 'image/webp'],
    ['/assets/sheraz-portrait-960.webp', 'image/webp'],
  ];
  for (const [route, type] of checks) {
    const response = await fetch(new URL(route, baseUrl));
    assert.equal(response.status, 200, route);
    assert.equal(response.headers.get('content-type')?.split(';', 1)[0], type);
    assert.ok((await response.arrayBuffer()).byteLength > 0, `${route} response body`);
  }
});

test('contact endpoint rejects GET and unmatched routes remain 404', async () => {
  const contact = await fetch(new URL('/api/contact', baseUrl));
  assert.equal(contact.status, 405);
  const missing = await fetch(new URL('/not-a-real-route/', baseUrl));
  assert.equal(missing.status, 404);
});

test('realtime lab is discoverable and links to evidence and contact', async () => {
  const route = '/case-studies/realtime-session-recovery/';
  const [home, study] = await Promise.all([page('/'), page(route)]);
  assert.ok(home.includes(`href="${route}"`));
  assert.ok(study.includes(`href="https://www.sherazdevsolutions.com${route}"`));
  assert.ok(study.includes('href="https://github.com/sheraz-zafar/realtime-session-recovery-lab"'));
  assert.ok(study.includes('href="/hire/#project-inquiry"'));
  assert.match(await page('/hire/'), /id="project-inquiry"/);
  assert.match(study, /Open-source reliability lab/);
  assert.match(study, /I built the simulation, status indicators, state reducer and tests\./);
  assert.match(study, /href="\/about\/" rel="author"|rel="author"[^>]*href="\/about\/"/);
  assert.match(await page('/about/'), /id="experience"/);
  assert.match(study, /Why can a connected WebSocket still be signed out\?/);
  const article = [...study.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(([, json]) => { const schema = JSON.parse(json); return schema['@graph'] ?? [schema]; })
    .find(schema => schema['@type'] === 'TechArticle');
  assert.equal(article?.author['@id'], 'https://www.sherazdevsolutions.com/#person');
  assert.equal(article?.mainEntityOfPage, 'https://www.sherazdevsolutions.com' + route);
});

test('production POS case is crawlable from home and hire with bounded public evidence', async () => {
  const route = '/case-studies/pos-saas-reporting/';
  const [home, hire, study, sitemap] = await Promise.all([page('/'), page('/hire/'), page(route), page('/sitemap.xml')]);
  assert.ok(home.includes(`href="${route}"`));
  assert.ok(hire.includes(`href="${route}"`));
  assert.match(hire, /Ongoing SaaS maintenance/);
  assert.ok(study.includes(`rel="canonical" href="https://www.sherazdevsolutions.com${route}"`));
  assert.ok(sitemap.includes(`<loc>https://www.sherazdevsolutions.com${route}</loc>`));
  assert.match(study, /seven admin reporting screens/);
  assert.match(study, /The backend and source data were shared team work/);
  assert.match(study, /uses synthetic data/);
  assert.ok(study.includes('href="https://github.com/sheraz-zafar/csv-reconcile"'));
  assert.ok(study.includes('href="/hire/"'));
});


test('home exposes canonical identity and answers and POS has an inspectable breadcrumb', async () => {
  const [home, pos, robots, work] = await Promise.all([page('/'), page('/case-studies/pos-saas-reporting/'), page('/robots.txt'), page('/case-studies/')]);
  assert.match(home, /Can Sheraz build and maintain a SaaS product\?/);
  assert.match(home, /href="\/case-studies\/logistics-quote-comparison\/"/);
  assert.match(home, /href="\/case-studies\/"/);
  assert.match(work, /href="\/case-studies\/cited-document-retrieval\/"/);
  const entities = [...home.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map(([, json]) => JSON.parse(json)).flatMap(schema => schema['@graph'] ?? [schema]);
  const person = entities.find(entity => entity['@type'] === 'Person');
  assert.equal(person.jobTitle, 'Senior Full-Stack & Systems Engineer');
  for (const profile of person.sameAs) assert.ok(home.includes('href="' + profile + '"'));
  assert.match(pos, /"@type":"BreadcrumbList"/);
  assert.match(pos, /High-level interface and ownership map/);
  assert.match(pos, /<meta property="og:image" content="https:\/\/www\.sherazdevsolutions\.com\/assets\/social-card\.png"/);
  for (const bot of ['OAI-SearchBot', 'Claude-SearchBot', 'Google-Extended', 'GPTBot', 'ClaudeBot']) {
    assert.ok(robots.includes('User-Agent: ' + bot + '\nAllow: /\nDisallow: /api/'), `${bot} can crawl public pages only`);
  }
});


test('selected systems cards link to permanent case study pages', async () => {
  const [home, work] = await Promise.all([page('/'), page('/case-studies/')]);
  const selectedSystems = home.match(/<section[^>]*id="case-studies"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  assert.match(selectedSystems, /href="\/case-studies\/logistics-quote-comparison\/">The cheapest quote was missing a fee/);
  assert.match(selectedSystems, /href="\/case-studies\/realtime-session-recovery\/">Connected, but signed out/);
  assert.match(selectedSystems, /href="\/case-studies\/pos-saas-reporting\/">Reporting for a multi-location POS/);
  assert.match(selectedSystems, /href="\/case-studies\/">See all/);
  assert.match(work, /href="\/case-studies\/cited-document-retrieval\/">Cited document retrieval/);
});


test('portrait prioritizes the responsive image selected by the browser', async () => {
  const home = await page('/');
  const portrait = home.match(/<img[^>]*src="\/assets\/sheraz-cutout-1100\.webp"[^>]*>/)?.[0] ?? '';
  assert.match(portrait, /srcSet="\/assets\/sheraz-cutout-640\.webp 640w, \/assets\/sheraz-cutout-1100\.webp 1100w"/);
  assert.match(portrait, /sizes="\(max-width: 1024px\) 90vw, 46vw"/);
  assert.match(portrait, /fetchPriority="high"/);
  assert.match(portrait, /width="1100" height="1062"/);
  assert.doesNotMatch(home, /<link[^>]*rel="preload"[^>]*href="\/assets\/sheraz-cutout-1100\.webp"/);
  for (const asset of ['sheraz-cutout-640.webp', 'sheraz-cutout-1100.webp']) {
    const response = await fetch(new URL('/assets/' + asset, baseUrl));
    assert.equal(response.status, 200, asset);
    assert.equal(response.headers.get('content-type')?.split(';', 1)[0], 'image/webp');
    assert.ok((await response.arrayBuffer()).byteLength > 0, asset);
  }
});

test('Hire routes founders to bounded project proof, then a working contact entry point', async () => {
  const html = await page('/hire/');
  assert.match(html, /<h1[^>]*>Hire a Senior <span[^>]*>Full-Stack<\/span> Engineer, Full-Time or Contract\.<\/h1>/);
  assert.match(html, /Build the next feature\. Keep the rest working\./);
  assert.match(html, /based in Pakistan/);
  assert.match(html, /full-time remote job or a remote contract, wherever your company is/);
  assert.match(html, /availability and time-zone overlap/);
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1])).find(data => data['@graph']?.some(node => node['@type'] === 'Service'))['@graph'];
  const service = graph.find(node => node['@type'] === 'Service');
  assert.equal(service.provider['@id'], 'https://www.sherazdevsolutions.com/#person');
  assert.equal(service.areaServed, 'Worldwide');
  assert.equal(graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement[1].item, 'https://www.sherazdevsolutions.com/hire/');
  assert.match(html, /sherazzafar176/);
  assert.match(html, /href="#project-inquiry"/);
  assert.match(html, /id="project-inquiry"/);
  for (const slug of ['pos-saas-reporting', 'logistics-quote-comparison', 'cited-document-retrieval']) {
    assert.ok(html.includes('href="/case-studies/' + slug + '/"'));
  }
  assert.match(html, /https:\/\/github\.com\/sheraz-zafar\/saas-reliability-reference/);
  assert.match(html, /not a commercial deployment/);
  assert.match(html, /href="mailto:sherazzafar148@gmail.com\?subject=Project%20inquiry"/);
  if (process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL) {
    assert.match(html, /<textarea[^>]*required/);
  } else {
    assert.doesNotMatch(html, /<textarea[^>]*required/);
  }
});

test('service pages connect buyer questions to specific evidence and the founder inquiry', async () => {
  const evidenceByService = {
    'product-engineering': ['/case-studies/pos-saas-reporting/', '/case-studies/logistics-quote-comparison/'],
    'ai-integration': ['/case-studies/cited-document-retrieval/'],
    'production-reliability': ['/case-studies/realtime-session-recovery/', 'https://github.com/sheraz-zafar/saas-reliability-reference'],
  };
  for (const [service, evidence] of Object.entries(evidenceByService)) {
    const html = await page('/services/' + service + '/');
    assert.equal((html.match(/href="\/hire\/#project-inquiry"/g) || []).length, 2);
    for (const href of evidence) {
      assert.ok(html.includes('href="' + href + '"'), service + ' evidence ' + href);
      if (href.startsWith('/')) await page(href);
    }
  }
  assert.match(await page('/hire/'), /id="project-inquiry"/);
});

test('homepage leads with varied engineering evidence, with POS retained as supporting proof', async () => {
  const html = await page('/');
  const hero = html.match(/<section class="hero[^"]*"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  assert.match(hero, /One engineer for the whole system/);
  assert.match(hero, /Web, mobile, backend, AI, voice, vision and cloud/);
  assert.match(hero, /Senior full-stack and systems engineer, now a team lead/);
  assert.doesNotMatch(hero, /\bPOS\b|payment|inventory/i);

  const evidence = html.match(/<section[^>]*id="case-studies"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  assert.match(evidence, /Proof, not promises/);
  const paths = [...evidence.matchAll(/<h[34][^>]*><a[^>]*href="([^"]+)"/g)].map(([, path]) => path);
  assert.deepEqual(paths, [
    '/case-studies/logistics-quote-comparison/',
    '/case-studies/realtime-session-recovery/',
    '/case-studies/pos-saas-reporting/',
    '/case-studies/property-valuation-platform/',
    '/case-studies/live-market-dashboard/',
    '/case-studies/digital-key-delivery/',
  ]);
  assert.match(evidence, /Client delivery, anonymized\. The figures here are fictional/);
  assert.match(evidence, /Open-source simulation with tests\. Not a customer deployment/);
  assert.match(evidence, /<h4[^>]*>Partner operations portal<\/h4>/);

  const work = await page('/case-studies/');
  assert.match(evidence, /href="\/case-studies\/"/);
  for (const path of [
    '/case-studies/property-valuation-platform/', '/case-studies/live-market-dashboard/',
    '/case-studies/digital-key-delivery/', '/case-studies/logistics-quote-comparison/',
    '/case-studies/realtime-session-recovery/', '/case-studies/cited-document-retrieval/',
    'https://github.com/sheraz-zafar/saas-reliability-reference', '/case-studies/pos-saas-reporting/',
    '/case-studies/order-inventory-consistency/',
  ]) assert.ok(work.includes(`href="${path}"`), `${path} discoverable from work index`);
  assert.doesNotMatch(work, /href="\/case-studies\/wildlife-detection\/"/);
  assert.doesNotMatch(evidence, /href="\/case-studies\/wildlife-detection\/"/);
  assert.match(work, /Client delivery, name changed/);
  assert.match(work, /Client MVP, name changed/);
  assert.match(work, /Client delivery, anonymized/);
  assert.match(work, /Open-source lab/);
  assert.match(work, /Synthetic reference on GitHub/);
  assert.match(work, /<h3[^>]*>Partner operations portal<\/h3>/);
});
