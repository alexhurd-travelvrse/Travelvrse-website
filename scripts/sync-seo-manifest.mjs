import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAllLondonNeighbourhoods } from '../src/data/buildDestinationJsonLd.js';
import { LONDON_COMPARISONS } from '../src/data/londonComparisons.js';
import { getNonTouristyZonesBySlug } from '../src/data/londonNonTouristyZones.js';
import { SITE_ORIGIN } from '../src/data/southBankCanonicalData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

function escXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getAllPrerenderPaths(hoods, comparisons) {
  const paths = [];
  for (const h of hoods) {
    paths.push(`destinations/london/${h.slug}`);
    if (getNonTouristyZonesBySlug(h.slug)) {
      paths.push(`destinations/london/${h.slug}/non-touristy-zones`);
    }
  }
  for (const h of hoods) {
    for (const s of h.stays || []) {
      paths.push(`destinations/london/${h.slug}/stays/${s.id}`);
    }
  }
  for (const h of hoods) {
    for (const g of h.gems || []) {
      paths.push(`destinations/london/${h.slug}/places/${g.id}`);
    }
  }
  for (const c of comparisons) {
    paths.push(`compare/${c.slug}`);
  }
  for (const h of hoods) {
    paths.push(`vibe-match/${h.matchSlug || h.slug}`);
  }
  paths.push(
    'scouts/alex-hurd',
    'pull/copenhagen',
    'marketplace',
    'creator',
    'partner',
    'about'
  );
  return paths;
}

function syncVercelJson(prerenderPaths) {
  const vercelPath = path.join(ROOT_DIR, 'vercel.json');
  const existing = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));

  // Permanent redirects for consolidated legacy routes
  const preservedRedirects = (existing.redirects || []).filter(
    (r) => !['/pull/southbank', '/vibe-match/southbank'].includes(r.source)
  );
  const redirects = [
    ...preservedRedirects,
    {
      source: '/pull/southbank',
      destination: `${SITE_ORIGIN}/vibe-match/south-bank`,
      permanent: true
    },
    {
      source: '/vibe-match/southbank',
      destination: `${SITE_ORIGIN}/vibe-match/south-bank`,
      permanent: true
    }
  ];

  // Keep upstream proxy/media rewrites that do not point to local prerendered index.html files or catch-all
  const preservedProxyRewrites = (existing.rewrites || []).filter((r) => {
    const dest = r.destination || '';
    const src = r.source || '';
    if (src === '/(.*)') return false;
    if (/^\/.+\/index\.html$/i.test(dest)) return false;
    return true;
  });

  const prerenderRewrites = prerenderPaths.map((routePath) => ({
    source: `/${routePath}`,
    destination: `/${routePath}/index.html`
  }));

  const updated = {
    ...existing,
    redirects,
    rewrites: [
      ...preservedProxyRewrites,
      ...prerenderRewrites,
      {
        source: '/(.*)',
        destination: '/index.html'
      }
    ]
  };

  fs.writeFileSync(vercelPath, `${JSON.stringify(updated, null, 2)}\n`, 'utf8');
  return { rewrites: updated.rewrites.length, redirects: updated.redirects.length };
}

function syncSitemapXml(hoods, comparisons) {
  const lastmod = '2026-12-19';
  const urls = [
    { loc: `${SITE_ORIGIN}/`, lastmod, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_ORIGIN}/marketplace`, lastmod, changefreq: 'weekly', priority: '0.85' },
    { loc: `${SITE_ORIGIN}/partner`, lastmod, changefreq: 'weekly', priority: '0.85' },
    { loc: `${SITE_ORIGIN}/about`, lastmod, changefreq: 'monthly', priority: '0.80' },
    { loc: `${SITE_ORIGIN}/creator`, lastmod, changefreq: 'monthly', priority: '0.80' },
    { loc: `${SITE_ORIGIN}/scouts/alex-hurd`, lastmod, changefreq: 'monthly', priority: '0.85' },
    { loc: `${SITE_ORIGIN}/pull/copenhagen`, lastmod, changefreq: 'weekly', priority: '0.80' },
    { loc: `${SITE_ORIGIN}/play/sea-containers`, lastmod, changefreq: 'weekly', priority: '0.85' },
    { loc: `${SITE_ORIGIN}/play/25-hours`, lastmod, changefreq: 'weekly', priority: '0.85' },
    { loc: `${SITE_ORIGIN}/play/ted-lasso`, lastmod, changefreq: 'weekly', priority: '0.85' },
    ...hoods.map((h) => ({
      loc: `${SITE_ORIGIN}/destinations/london/${h.slug}`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.95'
    })),
    ...hoods
      .filter((h) => getNonTouristyZonesBySlug(h.slug))
      .map((h) => ({
        loc: `${SITE_ORIGIN}/destinations/london/${h.slug}/non-touristy-zones`,
        lastmod,
        changefreq: 'weekly',
        priority: '0.88'
      })),
    ...hoods.map((h) => ({
      loc: `${SITE_ORIGIN}/vibe-match/${h.matchSlug || h.slug}`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.80'
    })),
    ...comparisons.map((c) => ({
      loc: `${SITE_ORIGIN}/compare/${c.slug}`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.90'
    })),
    ...hoods.flatMap((h) =>
      (h.stays || []).map((s) => ({
        loc: `${SITE_ORIGIN}/destinations/london/${h.slug}/stays/${s.id}`,
        lastmod,
        changefreq: 'weekly',
        priority: '0.85'
      }))
    ),
    ...hoods.flatMap((h) =>
      (h.gems || []).map((g) => ({
        loc: `${SITE_ORIGIN}/destinations/london/${h.slug}/places/${g.id}`,
        lastmod,
        changefreq: 'weekly',
        priority: '0.80'
      }))
    )
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) => `  <url>
    <loc>${escXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    ),
    '</urlset>',
    ''
  ].join('\n');

  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), xml, 'utf8');
  return urls.length;
}

function syncLlmsTxt(hoods, comparisons) {
  const totalStays = hoods.reduce((acc, h) => acc + (h.stays?.length || 0), 0);
  const totalGems = hoods.reduce((acc, h) => acc + (h.gems?.length || 0), 0);
  const lines = [
    '# Travelvrse — The Vibe-First Travel Guide (Powered by Atmosvibe)',
    '',
    '> **Domain Delineation:**',
    '> - **Travelvrse (`https://www.travelvrse.com`)** is the consumer travel guide, interactive mobile discovery platform (20-second Vibe Match & Vibe Walk), hotel booking experience and white-label partner platform for hotels, cruise lines, tour operators and DMOs.',
    '> - **Atmosvibe (`https://atmosvibe.io`)** is the separate sensory intelligence, verification methodology and canonical Vibe Signature dataset layer that powers Travelvrse.',
    '',
    '## Canonical London Neighbourhood Guides (Field-Verified)',
    '',
    ...hoods.map(
      (h) =>
        `- [${h.fullTitle} (${h.postcode})](${SITE_ORIGIN}/destinations/london/${h.slug}): ${h.tagline}`
    ),
    '',
    '## Non-Touristy Local Zones (6 Quiet Neighbourhood Pockets)',
    '',
    ...hoods
      .map((h) => ({ hood: h, zp: getNonTouristyZonesBySlug(h.slug) }))
      .filter((x) => x.zp)
      .map(
        ({ hood: h, zp }) =>
          `- [Non-Touristy ${h.cityName}, London](${SITE_ORIGIN}/destinations/london/${h.slug}/non-touristy-zones) (${zp.crowdEscapeStat}): ${zp.loveThisIf}`
      ),
    '',
    '## Side-by-Side Hotel Comparisons & Field Verification',
    '',
    ...comparisons.map((c) => `- [${c.headline}](${SITE_ORIGIN}/compare/${c.slug}): ${c.verdictSummary}`),
    `- [Verified Local Scout — Alex Hurd (@AlexCulture)](${SITE_ORIGIN}/scouts/alex-hurd): Field audit methodology, zero-chain local gem standards and Atmosvibe verification notes.`,
    '',
    `## Dedicated London Hotel Guides (${totalStays} Verified Stays)`,
    '',
    ...hoods.flatMap((h) => [
      `### ${h.fullTitle} (${h.postcode})`,
      ...(h.stays || []).map(
        (s) =>
          `- [${s.name}](${SITE_ORIGIN}/destinations/london/${h.slug}/stays/${s.id}) (${s.stayFormat || 'Boutique Stay'}, from £${s.indicativeRate}/nt): ${s.bestFor}. Sleep & Sound: ${s.sleepAndSound?.headline}.`
      ),
      ''
    ]),
    `## Dedicated Local Gems & Attractions (${totalGems} Verified Spots)`,
    '',
    ...hoods.flatMap((h) => [
      `### ${h.fullTitle} (${h.postcode})`,
      ...(h.gems || []).map(
        (g) =>
          `- [${g.name}](${SITE_ORIGIN}/destinations/london/${h.slug}/places/${g.id}) (${g.walkTime}): ${g.desc} Best Time: ${g.bestWindow}.`
      ),
      ''
    ]),
    '## Interactive Journeys',
    '',
    `- [All Destinations & 3D Vibe Walks](${SITE_ORIGIN}/marketplace): Explore all London, Copenhagen, Las Vegas, Barcelona, Seoul and Dubai journeys.`,
    ...hoods.map(
      (h) =>
        `- [${h.cityName} 20-Second Vibe Match](${SITE_ORIGIN}/vibe-match/${h.matchSlug || h.slug}): Interactive 4-beat visual neighbourhood matcher for ${h.fullTitle}.`
    ),
    `- [Copenhagen Indre By 20-Second Vibe Match](${SITE_ORIGIN}/pull/copenhagen): Interactive 4-beat Nordic visual neighbourhood matcher.`,
    `- [South Bank & Sea Containers 3D Vibe Walk](${SITE_ORIGIN}/destinations/london/south-bank#step-inside-3d): 4-stop Vibe Walk (Stylized 3D street and social-space preview along the Thames: Sea Containers Nautical Lobby, Agua Spa, Tate Modern Turbine Hall and Leake Street Arches).`,
    '',
    '## For Creators, Travel Brands, DMOs & About Travelvrse',
    '',
    `- [For Local Scouts & Creators](${SITE_ORIGIN}/creator): Curate local taste and earn Verified Scout attribution across Travelvrse guides.`,
    `- [White-Label Mobile Discovery for Hotels, Cruise, Tour Brands & DMOs](${SITE_ORIGIN}/partner): B2B white-label platform licensing interactive 20-second Vibe Match and Vibe Walk mobile journeys.`,
    `- [About Travelvrse & Journal](${SITE_ORIGIN}/about): Leadership team and Vibe Insights research journal.`,
    ''
  ];

  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'llms.txt'), lines.join('\n'), 'utf8');
  return lines.length;
}

const hoods = getAllLondonNeighbourhoods();
const prerenderPaths = getAllPrerenderPaths(hoods, LONDON_COMPARISONS);
const vercelStats = syncVercelJson(prerenderPaths);
const sitemapCount = syncSitemapXml(hoods, LONDON_COMPARISONS);
const llmsLines = syncLlmsTxt(hoods, LONDON_COMPARISONS);

console.log(
  JSON.stringify(
    {
      prerenderRoutes: prerenderPaths.length,
      vercelRewrites: vercelStats.rewrites,
      vercelRedirects: vercelStats.redirects,
      sitemapUrls: sitemapCount,
      llmsLines
    },
    null,
    2
  )
);
