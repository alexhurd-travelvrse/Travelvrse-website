// Raw-HTTP Crawler & Static Parity Verification (Zero JavaScript execution)
// Verifies that Googlebot, OAI-SearchBot, PerplexityBot, and ClaudeBot receive
// complete static HTML, concise titles/descriptions, self-contained JSON-LD, FAQ DOM parity, and valid internal links.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  TRAVELVRSE_ORG_NODE,
  buildPlaceFaqsList,
  buildStayFaqsList,
  getAllLondonNeighbourhoods,
  getLondonNeighbourhoodBySlug
} from '../src/data/buildDestinationJsonLd.js';
import { LONDON_COMPARISONS } from '../src/data/londonComparisons.js';
import { SITE_ORIGIN } from '../src/data/southBankCanonicalData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const BASE_URL = process.env.SEO_TEST_BASE_URL || 'http://localhost:5174';

function unescHtml(str = '') {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&pound;/g, '£')
    .replace(/&middot;/g, '·')
    .replace(/&rarr;/g, '→')
    .replace(/&rsaquo;/g, '›');
}

function buildTargets() {
  const hoods = getAllLondonNeighbourhoods();
  const targets = [];

  for (const h of hoods) {
    const storySnippets = Object.values(h.storyBeats || {}).flatMap((b) => [b.left?.whisper, b.right?.whisper]).filter(Boolean);
    const venueSnippets = (h.stays || []).flatMap((s) => (s.onsiteVenues || []).map((v) => v.name));
    const tourSnippets = (h.tours || []).flatMap((t) => [
      t.designAndSetting?.headline,
      t.hostVibe?.warmthVerdict,
      t.insiderTip,
      t.skipThisIf
    ]).filter(Boolean);

    targets.push({
      path: `/destinations/london/${h.slug}`,
      expectedCanonical: `${SITE_ORIGIN}/destinations/london/${h.slug}`,
      kind: 'hub',
      expectIsBasedOn: true,
      expectBreadcrumb: true,
      mustContain: [
        '<h1',
        'Sleep &amp; Sound',
        'Design &amp; Light',
        'Host Vibe',
        'Best Time of Day',
        'Time-of-Day Shift',
        'Editorial Independence',
        'application/ld+json',
        ...(h.stays || []).map((s) => s.name),
        ...(h.gems || []).map((g) => g.name)
      ],
      mustContainDecoded: [...storySnippets, ...venueSnippets, ...tourSnippets]
    });

    for (const s of h.stays || []) {
      targets.push({
        path: `/destinations/london/${h.slug}/stays/${s.id}`,
        expectedCanonical: `${SITE_ORIGIN}/destinations/london/${h.slug}/stays/${s.id}`,
        kind: 'stay',
        stay: s,
        hood: h,
        expectIsBasedOn: true,
        expectBreadcrumb: true,
        minFaqs: 2,
        mustContain: [
          '<h1',
          'Sleep &amp; Sound',
          'Design &amp; Light',
          'Time-of-Day Shift',
          'Host Vibe',
          'Best Time of Day',
          'Love this stay if:',
          'Skip if:',
          'Editorial Independence',
          'application/ld+json'
        ],
        mustContainDecoded: [
          s.officialUrl,
          s.sensoryScores ? `${s.sensoryScores.acousticCalm}/100` : null
        ].filter(Boolean)
      });
    }

    for (const g of h.gems || []) {
      targets.push({
        path: `/destinations/london/${h.slug}/places/${g.id}`,
        expectedCanonical: `${SITE_ORIGIN}/destinations/london/${h.slug}/places/${g.id}`,
        kind: 'place',
        gem: g,
        hood: h,
        expectIsBasedOn: true,
        expectBreadcrumb: true,
        minFaqs: 2,
        mustContain: [
          '<h1',
          'Sound &amp; Atmosphere',
          'Design &amp; Setting',
          'Time-of-Day Shift',
          'Host Vibe',
          'Best Time of Day',
          'Closest Verified Stays',
          'Editorial Independence',
          'application/ld+json'
        ],
        mustContainDecoded: [
          g.sensoryScores ? `${g.sensoryScores.acousticCalm}/100` : null
        ].filter(Boolean)
      });
    }

    if (h.slug !== 'south-bank') {
      const mPath = `/vibe-match/${h.matchSlug || h.slug}`;
      targets.push({
        path: mPath,
        expectedCanonical: `${SITE_ORIGIN}${mPath}`,
        kind: 'vibe-match',
        expectIsBasedOn: true,
        mustContain: ['<h1', `${h.cityName}, London Vibe Match`, `/destinations/london/${h.slug}`, 'application/ld+json'],
        mustContainDecoded: storySnippets
      });
    }
  }

  for (const c of LONDON_COMPARISONS) {
    const h = getLondonNeighbourhoodBySlug(c.neighbourhoodSlug);
    const stayA = h?.stays?.find((s) => s.id === c.stayAId);
    const stayB = h?.stays?.find((s) => s.id === c.stayBId);
    targets.push({
      path: `/compare/${c.slug}`,
      expectedCanonical: `${SITE_ORIGIN}/compare/${c.slug}`,
      kind: 'compare',
      expectIsBasedOn: true,
      expectBreadcrumb: true,
      expectArticleImage: true,
      minFaqs: 3,
      mustContain: [
        '<h1',
        'Verified Side-by-Side Comparison',
        'Evening Acoustic Feel',
        'Editorial Independence',
        'Alex Hurd',
        stayA?.name || '',
        stayB?.name || '',
        'application/ld+json'
      ].filter(Boolean)
    });
  }

  const southBank = getLondonNeighbourhoodBySlug('south-bank');
  const sbStories = Object.values(southBank.storyBeats || {}).flatMap((b) => [b.left?.whisper, b.right?.whisper]).filter(Boolean);

  targets.push(
    {
      path: '/scouts/alex-hurd',
      expectedCanonical: `${SITE_ORIGIN}/scouts/alex-hurd`,
      kind: 'scout',
      expectIsBasedOn: false,
      mustContain: ['<h1', 'Alex Hurd', 'Verified On-Site Field Audits', '2026-11-18', 'application/ld+json']
    },
    {
      path: '/pull/southbank',
      expectedCanonical: `${SITE_ORIGIN}/pull/southbank`,
      kind: 'vibe-match',
      expectIsBasedOn: true,
      mustContain: ['<h1', 'South Bank, London Vibe Match', '/media/southbank/pull-golden-hour.jpg', 'application/ld+json'],
      mustContainDecoded: sbStories
    },
    {
      path: '/vibe-match/southbank',
      expectedCanonical: `${SITE_ORIGIN}/pull/southbank`,
      skipSitemapParity: true,
      kind: 'vibe-match',
      expectIsBasedOn: true,
      mustContain: ['<h1', 'South Bank, London Vibe Match', '/media/southbank/pull-golden-hour.jpg', 'application/ld+json'],
      mustContainDecoded: sbStories
    },
    {
      path: '/pull/copenhagen',
      expectedCanonical: `${SITE_ORIGIN}/pull/copenhagen`,
      kind: 'vibe-match',
      expectIsBasedOn: false,
      mustContain: ['<h1', 'Copenhagen Indre By Vibe Match', '/media/copenhagen/nyhavn-dusk.jpg', 'application/ld+json']
    },
    {
      path: '/marketplace',
      expectedCanonical: `${SITE_ORIGIN}/marketplace`,
      kind: 'marketplace',
      expectIsBasedOn: true,
      mustContain: ['<h1', 'All Destinations', '/destinations/london/south-bank', 'application/ld+json']
    },
    {
      path: '/creator',
      expectedCanonical: `${SITE_ORIGIN}/creator`,
      kind: 'creator',
      expectIsBasedOn: true,
      mustContain: ['<h1', 'Local Scouts', '/scouts/alex-hurd', 'application/ld+json']
    },
    {
      path: '/partner',
      expectedCanonical: `${SITE_ORIGIN}/partner`,
      kind: 'partner',
      expectIsBasedOn: false,
      minFaqs: 5,
      allowSoftwareApp: true,
      mustContain: ['<h1', 'White-label mobile discovery', 'Common Questions from Travel Brands', 'Atmosvibe', 'application/ld+json']
    },
    {
      path: '/about',
      expectedCanonical: `${SITE_ORIGIN}/about`,
      kind: 'about',
      expectIsBasedOn: false,
      mustContain: ['<h1', 'Travelvrse', 'application/ld+json']
    }
  );

  return targets;
}

function verifyStaticParity(targets) {
  let parityFailed = false;
  const vercelJson = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8'));
  const rewrites = vercelJson.rewrites || [];
  const catchAllIdx = rewrites.findIndex((r) => r.source === '/(.*)');
  const sitemapXml = fs.readFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(ROOT_DIR, 'public', 'llms.txt'), 'utf8');

  for (const t of targets) {
    const rwIdx = rewrites.findIndex((r) => r.source === t.path && r.destination === `${t.path}/index.html`);
    if (rwIdx === -1 || (catchAllIdx !== -1 && rwIdx > catchAllIdx)) {
      console.error(`PARITY FAIL [vercel.json]: missing or misplaced rewrite for ${t.path}`);
      parityFailed = true;
    }
    if (!t.skipSitemapParity && !sitemapXml.includes(`<loc>${t.expectedCanonical}</loc>`)) {
      console.error(`PARITY FAIL [sitemap.xml]: missing <loc>${t.expectedCanonical}</loc>`);
      parityFailed = true;
    }
    if (!t.skipSitemapParity && t.kind !== 'vibe-match' && !llmsTxt.includes(t.expectedCanonical)) {
      console.error(`PARITY FAIL [llms.txt]: missing ${t.expectedCanonical}`);
      parityFailed = true;
    }
  }

  if (!llmsTxt.includes('https://www.travelvrse.com/pull/copenhagen')) {
    console.error('PARITY FAIL [llms.txt]: missing https://www.travelvrse.com/pull/copenhagen');
    parityFailed = true;
  }

  // Verify local media paths referenced by all 6 neighbourhoods exist on disk
  const hoods = getAllLondonNeighbourhoods();
  const checkedPaths = new Set();
  for (const h of hoods) {
    const mediaPaths = [
      h.heroPhoto,
      ...(h.stays || []).flatMap((s) => [s.image, ...(s.onsiteVenues || []).map((v) => v.photo)]),
      ...(h.gems || []).map((g) => g.image),
      ...(h.tours || []).map((tr) => tr.image)
    ].filter((p) => typeof p === 'string' && (p.startsWith('/media/') || p.startsWith('/seasonal/')));

    for (const rel of mediaPaths) {
      if (checkedPaths.has(rel)) continue;
      checkedPaths.add(rel);
      const absPath = path.join(ROOT_DIR, 'public', rel.replace(/^\//, ''));
      if (!fs.existsSync(absPath)) {
        console.error(`MEDIA FAIL: referenced local asset missing at ${absPath}`);
        parityFailed = true;
      }
    }
  }

  if (parityFailed) {
    process.exit(1);
  }
  console.log(`Static parity OK (${targets.length} routes in vercel.json/sitemap/llms.txt, ${checkedPaths.size} local assets verified).`);
}

const TARGETS = buildTargets();
verifyStaticParity(TARGETS);

const PRERENDER_ROUTE_SET = new Set([
  ...TARGETS.map((t) => t.path),
  '/',
  '/play/sea-containers',
  '/play/25-hours',
  '/play/ted-lasso'
]);

let failed = false;
let passedCount = 0;

for (const target of TARGETS) {
  const url = `${BASE_URL}${target.path}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'PerplexityBot/1.0' } });
  const html = await res.text();
  const xRobots = res.headers.get('x-robots-tag') || '';

  const titleMatch = html.match(/<title(?:\s+[^>]*)?>([\s\S]*?)<\/title>/i);
  const titleText = unescHtml(titleMatch?.[1] || '');
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const descText = unescHtml(descMatch?.[1] || '');

  const titleCount = (html.match(/<title(?:\s+[^>]*)?>/gi) || []).length;
  const canonicalCount = (html.match(/<link\s+(?:data-rh=["']true["']\s+)?rel=["']canonical["']/gi) || []).length;
  const ldMatches = [...html.matchAll(/<script\s+(?:data-rh=["']true["']\s+)?type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const jsonLdCount = ldMatches.length;

  let parsedJsonLd = null;
  let validJsonLd = false;
  if (ldMatches[0]?.[1]) {
    try {
      parsedJsonLd = JSON.parse(ldMatches[0][1]);
      validJsonLd = Array.isArray(parsedJsonLd['@graph']) && parsedJsonLd['@graph'].length >= 2;
    } catch {
      validJsonLd = false;
    }
  }

  const ldText = ldMatches[0]?.[1] || '';
  const graph = parsedJsonLd?.['@graph'] || [];
  const hasDatasetLeak = /"@type"\s*:\s*"Dataset"/i.test(ldText);
  const hasSameAsLeak = /sameAs[^}]*atmosvibe\.io/i.test(ldText);
  const hasOrgRef = ldText.includes(TRAVELVRSE_ORG_NODE['@id']);
  const hasOrgNode = graph.some((n) => n['@type'] === 'Organization' && n['@id'] === TRAVELVRSE_ORG_NODE['@id']);
  const isBasedOnNode = graph.find((n) => n.isBasedOn?.['@id']);
  const hasValidIsBasedOn = !target.expectIsBasedOn || Boolean(isBasedOnNode?.isBasedOn?.['@id']?.startsWith('https://atmosvibe.io/signatures/london/'));
  const hasBreadcrumb = !target.expectBreadcrumb || graph.some((n) => n['@type'] === 'BreadcrumbList');
  const articleNode = graph.find((n) => n['@type'] === 'Article');
  const hasArticleImage = !target.expectArticleImage || Boolean(articleNode?.image);

  const shellHtml = html.split('<div class="prerender-seo-shell">')[1] || '';
  const decodedShell = unescHtml(shellHtml);

  const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
  const faqItems = faqNode?.mainEntity || [];
  const faqParityOk = faqItems.every(
    (item) => decodedShell.includes(item.name) && decodedShell.includes(item.acceptedAnswer?.text || '')
  );
  const minFaqsOk = !target.minFaqs || faqItems.length >= target.minFaqs;

  const stayPlaceFaqHelperOk =
    target.kind === 'stay'
      ? buildStayFaqsList(target.hood, target.stay).length >= 2
      : target.kind === 'place'
        ? buildPlaceFaqsList(target.hood, target.gem).length >= 2
        : true;

  const internalHrefs = [...shellHtml.matchAll(/href=["'](\/[^"'#?]*)/g)].map((m) => (m[1] === '/' ? '/' : m[1].replace(/\/$/, '')));
  const unprerenderedLinks = internalHrefs.filter((href) => !PRERENDER_ROUTE_SET.has(href));

  const checks = [
    ['HTTP 200', res.status === 200],
    ['No X-Robots-Tag noindex', !/noindex/i.test(xRobots)],
    ['HTML robots index,follow', /<meta\s+(?:data-rh=["']true["']\s+)?name=["']robots["']\s+content=["']index,\s*follow["']/i.test(html)],
    ['Exactly 1 <title>', titleCount === 1],
    [`Title <= 70 chars (got ${titleText.length})`, titleText.length > 0 && titleText.length <= 70],
    [`Description <= 165 chars (got ${descText.length})`, descText.length > 0 && descText.length <= 165],
    ['Exactly 1 canonical', canonicalCount === 1],
    ['Exactly 1 JSON-LD block', jsonLdCount === 1],
    ['Zero @type: Dataset leak', !hasDatasetLeak],
    ['Zero atmosvibe sameAs leak', !hasSameAsLeak],
    ['Zero dangling #organization ref', !hasOrgRef || hasOrgNode],
    ['Zero B2B cruise/SoftwareApplication leak', target.allowSoftwareApp || !/SoftwareApplication|cruise operators/i.test(html)],
    ['Self-referencing / intentional canonical', html.includes(`href="${target.expectedCanonical}"`)],
    ['Valid JSON-LD @graph', validJsonLd],
    ['isBasedOn points to atmosvibe.io', hasValidIsBasedOn],
    ['BreadcrumbList present when expected', hasBreadcrumb],
    ['Article.image present when expected', hasArticleImage],
    ['FAQPage DOM-vs-JSON-LD 1:1 parity', faqParityOk],
    ['Meets minimum FAQ count', minFaqsOk && stayPlaceFaqHelperOk],
    [`All internal links resolve to static/canonical routes (${unprerenderedLinks.join(', ')})`, unprerenderedLinks.length === 0],
    ...target.mustContain.map((snippet) => [`Contains "${snippet}"`, html.includes(snippet)]),
    ...(target.mustContainDecoded || []).map((snippet) => [`Contains decoded "${snippet.slice(0, 48)}"`, decodedShell.includes(snippet)])
  ];

  const allOk = checks.every(([, ok]) => ok);
  if (allOk) {
    passedCount++;
  } else {
    console.log(`\nFAIL ${target.path} (HTTP ${res.status}, ${(html.length / 1024).toFixed(1)} KB)`);
    for (const [label, ok] of checks) {
      if (!ok) {
        console.log(`  [X] ${label}`);
        failed = true;
      }
    }
  }
}

if (failed) {
  process.exit(1);
}
console.log(`\nAll ${passedCount}/${TARGETS.length} raw-HTTP SEO/GEO/AEO checks passed with zero JavaScript!`);
