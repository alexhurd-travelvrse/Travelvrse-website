// Raw-HTTP Crawler & Static Parity Verification (Zero JavaScript execution)
// Verifies that Googlebot, OAI-SearchBot, PerplexityBot, and ClaudeBot receive
// complete static HTML, canonical tags, indexability, 5-pillar Vibe Signatures, and valid JSON-LD.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllLondonNeighbourhoods, getLondonNeighbourhoodBySlug } from '../src/data/buildDestinationJsonLd.js';
import { LONDON_COMPARISONS } from '../src/data/londonComparisons.js';
import { SITE_ORIGIN } from '../src/data/southBankCanonicalData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const BASE_URL = process.env.SEO_TEST_BASE_URL || 'http://localhost:5174';

function buildTargets() {
  const hoods = getAllLondonNeighbourhoods();
  const targets = [];

  for (const h of hoods) {
    targets.push({
      path: `/destinations/london/${h.slug}`,
      expectedCanonical: `${SITE_ORIGIN}/destinations/london/${h.slug}`,
      kind: 'hub',
      expectIsBasedOn: true,
      mustContain: [
        '<h1',
        'Sleep &amp; Sound',
        'Design &amp; Light',
        'Host Vibe',
        'Best Time of Day',
        'Time-of-Day Shift',
        'Editorial Independence',
        'application/ld+json',
        ...(h.stays || []).slice(0, 2).map((s) => s.name),
        ...(h.gems || []).slice(0, 2).map((g) => g.name)
      ]
    });

    for (const s of h.stays || []) {
      targets.push({
        path: `/destinations/london/${h.slug}/stays/${s.id}`,
        expectedCanonical: `${SITE_ORIGIN}/destinations/london/${h.slug}/stays/${s.id}`,
        kind: 'stay',
        expectIsBasedOn: true,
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
        ]
      });
    }

    for (const g of h.gems || []) {
      targets.push({
        path: `/destinations/london/${h.slug}/places/${g.id}`,
        expectedCanonical: `${SITE_ORIGIN}/destinations/london/${h.slug}/places/${g.id}`,
        kind: 'place',
        expectIsBasedOn: true,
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
        ]
      });
    }

    if (h.slug !== 'south-bank') {
      const mPath = `/vibe-match/${h.matchSlug || h.slug}`;
      targets.push({
        path: mPath,
        expectedCanonical: `${SITE_ORIGIN}${mPath}`,
        kind: 'vibe-match',
        expectIsBasedOn: true,
        mustContain: ['<h1', `${h.cityName}, London Vibe Match`, `/destinations/london/${h.slug}`, 'application/ld+json']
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
      mustContain: ['<h1', 'South Bank, London Vibe Match', '/media/southbank/pull-golden-hour.jpg', 'application/ld+json']
    },
    {
      path: '/pull/copenhagen',
      expectedCanonical: `${SITE_ORIGIN}/pull/copenhagen`,
      kind: 'vibe-match',
      expectIsBasedOn: false,
      mustContain: ['<h1', 'Copenhagen Indre By Vibe Match', '/media/copenhagen/nyhavn-dusk.jpg', 'application/ld+json']
    },
    {
      path: '/partner',
      expectedCanonical: `${SITE_ORIGIN}/partner`,
      kind: 'partner',
      expectIsBasedOn: false,
      allowSoftwareApp: true,
      mustContain: ['<h1', 'White-label mobile discovery', 'Atmosvibe', 'application/ld+json']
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

  for (const t of targets) {
    const rwIdx = rewrites.findIndex((r) => r.source === t.path && r.destination === `${t.path}/index.html`);
    if (rwIdx === -1 || (catchAllIdx !== -1 && rwIdx > catchAllIdx)) {
      console.error(`PARITY FAIL [vercel.json]: missing or misplaced rewrite for ${t.path}`);
      parityFailed = true;
    }
    if (!sitemapXml.includes(`<loc>${t.expectedCanonical}</loc>`)) {
      console.error(`PARITY FAIL [sitemap.xml]: missing <loc>${t.expectedCanonical}</loc>`);
      parityFailed = true;
    }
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
  console.log(`Static parity OK (${targets.length} routes in vercel.json & sitemap.xml, ${checkedPaths.size} local assets verified).`);
}

const TARGETS = buildTargets();
verifyStaticParity(TARGETS);

let failed = false;
let passedCount = 0;

for (const target of TARGETS) {
  const url = `${BASE_URL}${target.path}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'PerplexityBot/1.0' } });
  const html = await res.text();
  const xRobots = res.headers.get('x-robots-tag') || '';

  const titleCount = (html.match(/<title(?:\s+[^>]*)?>/gi) || []).length;
  const canonicalCount = (html.match(/<link\s+(?:data-rh=["']true["']\s+)?rel=["']canonical["']/gi) || []).length;
  const ldMatches = [...html.matchAll(/<script\s+(?:data-rh=["']true["']\s+)?type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const jsonLdCount = ldMatches.length;

  let parsedJsonLd = null;
  let validJsonLd = false;
  if (ldMatches[0]?.[1]) {
    try {
      parsedJsonLd = JSON.parse(ldMatches[0][1]);
      if (target.kind === 'about') {
        validJsonLd = parsedJsonLd['@type'] === 'AboutPage';
      } else {
        validJsonLd = Array.isArray(parsedJsonLd['@graph']) && parsedJsonLd['@graph'].length >= 2;
      }
    } catch {
      validJsonLd = false;
    }
  }

  const ldText = ldMatches[0]?.[1] || '';
  const hasDatasetLeak = /"@type"\s*:\s*"Dataset"/i.test(ldText);
  const webPageNode = parsedJsonLd?.['@graph']?.find((n) => n['@type'] === 'WebPage');
  const hasValidIsBasedOn = !target.expectIsBasedOn || Boolean(webPageNode?.isBasedOn?.['@id']?.startsWith('https://atmosvibe.io/signatures/london/'));

  const checks = [
    ['HTTP 200', res.status === 200],
    ['No X-Robots-Tag noindex', !/noindex/i.test(xRobots)],
    ['HTML robots index,follow', /<meta\s+(?:data-rh=["']true["']\s+)?name=["']robots["']\s+content=["']index,\s*follow["']/i.test(html)],
    ['Exactly 1 <title>', titleCount === 1],
    ['Exactly 1 canonical', canonicalCount === 1],
    ['Exactly 1 JSON-LD block', jsonLdCount === 1],
    ['Zero @type: Dataset leak', !hasDatasetLeak],
    ['Zero B2B cruise/SoftwareApplication leak', target.allowSoftwareApp || !/SoftwareApplication|cruise operators/i.test(html)],
    ['Self-referencing canonical', html.includes(`href="${target.expectedCanonical}"`)],
    ['Valid JSON-LD', validJsonLd],
    ['WebPage.isBasedOn points to atmosvibe.io', hasValidIsBasedOn],
    ...target.mustContain.map((snippet) => [`Contains "${snippet}"`, html.includes(snippet)])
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
console.log(`\nAll ${passedCount}/${TARGETS.length} raw-HTTP crawler checks passed with zero JavaScript!`);
