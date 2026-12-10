import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CANONICAL_URLS,
  EDITORIAL_DISCLOSURE,
  SCOUT_ALEX_HURD,
  SOUTHBANK_HOTELS_CANONICAL,
  SOUTHBANK_INSIDER_FAQS,
  SOUTHBANK_MICRO_GEMS,
  buildCompareHotelsJsonLd,
  buildScoutProfileJsonLd,
  buildSouthBankHubJsonLd
} from '../src/data/southBankCanonicalData.js';
import { ATMOSVIBE_LONDON_EXPANSION } from '../src/data/atmosvibeLondonRegistry.js';
import { ATMOSVIBE_CHECKLIST_POOLS } from '../src/data/atmosvibeChecklists.js';
import { getDestinationTrendSignal } from '../src/data/atmosvibeTrendSignals.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectIntoTemplate(baseHtml, { title, description, canonicalUrl, ogImage = 'https://www.travelvrse.com/media/southbank/tate-modern.jpg', jsonLd, bodyHtml }) {
  let html = baseHtml;

  // Replace <title> with data-rh="true" so react-helmet-async updates it in place instead of duplicating it on hydration
  if (/<title[^>]*>[\s\S]*?<\/title>/i.test(html)) {
    html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${esc(title)}</title>`);
  }

  // Strip base B2B homepage meta, OG, Twitter, keywords, canonical & JSON-LD so public routes have zero duplicates
  html = html.replace(/<meta\s+(?:data-rh=["']true["']\s+)?name=["'](description|keywords|robots|googlebot)["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+(?:data-rh=["']true["']\s+)?property=["']og:[^"']+["'][^>]*>/gi, '');
  html = html.replace(/<meta\s+(?:data-rh=["']true["']\s+)?name=["']twitter:[^"']+["'][^>]*>/gi, '');
  html = html.replace(/<link\s+(?:data-rh=["']true["']\s+)?rel=["']canonical["'][^>]*>/gi, '');
  html = html.replace(/<script\s+(?:data-rh=["']true["']\s+)?type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');

  const headInject = [
    `<meta data-rh="true" name="description" content="${esc(description)}" />`,
    `<meta data-rh="true" name="robots" content="index, follow" />`,
    `<link data-rh="true" rel="canonical" href="${esc(canonicalUrl)}" />`,
    `<meta data-rh="true" property="og:type" content="website" />`,
    `<meta data-rh="true" property="og:title" content="${esc(title)}" />`,
    `<meta data-rh="true" property="og:description" content="${esc(description)}" />`,
    `<meta data-rh="true" property="og:url" content="${esc(canonicalUrl)}" />`,
    `<meta data-rh="true" property="og:image" content="${esc(ogImage)}" />`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-rh="true" name="twitter:title" content="${esc(title)}" />`,
    `<meta data-rh="true" name="twitter:description" content="${esc(description)}" />`,
    `<meta data-rh="true" name="twitter:image" content="${esc(ogImage)}" />`,
    `<script data-rh="true" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    `<script>document.documentElement.classList.add('js-hydrating');window.setTimeout(function(){document.documentElement.classList.remove('js-hydrating');},8000);</script>`,
    `<style>html,body{background:#0b0d10;margin:0;padding:0}html.js-hydrating .prerender-seo-shell{display:none!important}.prerender-seo-shell{background:#0b0d10;color:#cbd5e1;min-height:100vh;font-family:'Plus Jakarta Sans',Inter,system-ui,-apple-system,sans-serif;padding:48px 20px;max-width:1120px;margin:0 auto}.prerender-seo-shell h1,.prerender-seo-shell h2,.prerender-seo-shell h3{color:#f8f7f4;letter-spacing:-0.02em}.prerender-seo-shell a{color:#7dd3fc;text-decoration:none}.prerender-seo-shell table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}.prerender-seo-shell th,.prerender-seo-shell td{border:1px solid rgba(255,255,255,0.08);padding:10px 12px;text-align:left;vertical-align:top}.prerender-seo-shell th{background:rgba(17,20,25,0.9);color:#94a3b8}</style>`
  ].join('\n    ');

  html = html.replace('</head>', `    ${headInject}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><div class="prerender-seo-shell">${bodyHtml}</div></div>`
  );
  return html;
}

function renderSouthBankHubBody() {
  const hotelRows = SOUTHBANK_HOTELS_CANONICAL.map(
    (h) => `
      <tr>
        <td><strong>${esc(h.name)}</strong><br />${esc(h.address)}</td>
        <td>${esc(h.bestFor)}</td>
        <td>${esc(h.walkToTate)}</td>
        <td>Love: ${esc(h.loveThisIf)} Good to know: ${esc(h.avoidThisIf)}</td>
        <td>${esc(h.indicativeRate)} (indicative, checked ${esc(h.rateCheckedDate)})</td>
      </tr>`
  ).join('');

  const gemRows = SOUTHBANK_MICRO_GEMS.map(
    (g) => `
      <tr>
        <td><strong>${esc(g.name)}</strong><br />${esc(g.address)}</td>
        <td>${esc(g.walkTime)}</td>
        <td>${esc(g.bestTime)}</td>
        <td>${esc(g.desc)} Good to know: ${esc(g.goodToKnow)}</td>
        <td>${esc(g.status)}</td>
      </tr>`
  ).join('');

  const faqItems = SOUTHBANK_INSIDER_FAQS.map(
    (f) => `<article><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></article>`
  ).join('');

  const sbTrend = getDestinationTrendSignal('south-bank');
  const sbTrendingHtml = sbTrend?.topTrendingTags?.length
    ? `<section aria-label="Trending Vibes on South Bank December 2026"><h2>Trending Vibes in South Bank (${esc(sbTrend.periodLabel)})</h2><p><em>Selected and ranked on ${esc(sbTrend.auditDate)} using Atmosvibe&rsquo;s 4-pillar Cultural Attention methodology (UK search demand, AI search grounding, UK local editorial and social trend signals). <a href="https://atmosvibe.io/signatures/london/south-bank">View the canonical South Bank sensory dataset on Atmosvibe &rarr;</a></em></p><ul>${sbTrend.topTrendingTags
        .map(
          (t) =>
            `<li><strong><a href="/destinations/london/south-bank?vibe=${esc(t.tagId)}">${esc(t.tag?.label || t.tagId)}</a>${t.isPulse ? ' (Live Seasonal Pulse)' : ''}:</strong> ${esc(t.whisper)}${t.evidenceSources?.length ? ` <em>(Sources: ${esc(t.evidenceSources.join(', '))})</em>` : ''}</li>`
        )
        .join('')}</ul></section>`
    : '';

  return `
    <main style="max-width:1040px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#f8fafc;background:#0b0d10;">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>London South Bank (SE1)</span></nav>
      <p>Audited On-Site: December 2026 &middot; Scouted by <a href="/scouts/alex-hurd">${esc(SCOUT_ALEX_HURD.name)} (${esc(SCOUT_ALEX_HURD.handle)})</a> &middot; <a href="https://atmosvibe.io/signatures/london/south-bank">Vibe Data Verified by Atmosvibe</a></p>
      <h1>What&rsquo;s Vibing in South Bank, London (SE1) &mdash; Hotels, Hidden Gems &amp; Insider Guide</h1>
      <p><strong>Quick Answer — What&rsquo;s Vibing on South Bank (SE1):</strong> South Bank pairs Thames-side icons like Tate Modern and the Southbank Centre with independent pockets just 2 to 6 minutes inland, including Gabriel&rsquo;s Wharf Makers (120m off the riverfront), Lower Marsh Market and the changing street-art vaults of Leake Street Arches. For boutique stays within a 2 to 4 minute walk of Tate Modern, Sea Containers London suits travellers wanting Tom Dixon design and 12th Knot rooftop sunset views, while Bankside Hotel offers a quieter tree-lined mews setting.</p>
      <p><a href="/pull/southbank">Start the 30-Second South Bank Vibe Match &rarr;</a> &middot; <a href="/play/sea-containers">Start Sea Containers Vibe Walk &rarr;</a></p>
      ${sbTrendingHtml}
      <section aria-label="What is Vibing Now on South Bank Winter 2026">
        <h2>What&rsquo;s Vibing Now on South Bank (Winter 2026)</h2>
        <ul>
          <li><strong>Culture &amp; Art:</strong> Tate Modern (<em>Frida: The Making of an Icon</em> through 3 Jan 2027 &amp; <em>Julio Le Parc</em> kinetic light art) and BFI Southbank&rsquo;s Billy Wilder retrospective &amp; festive screenings.</li>
          <li><strong>Seasonal Waterfront &amp; Dispersion:</strong> Southbank Centre Winter Market &amp; <em>Winter Light</em> outdoor art trail (2 Nov 2026 &ndash; 10 Jan 2027). To bypass peak Queen&rsquo;s Walk crowds, walk 2&ndash;5 min inland to zero-chain Gabriel&rsquo;s Wharf or Lower Marsh.</li>
          <li><strong>New Arch Dining:</strong> Caravan South Bank flagship opening Dec 2026 inside two reconstructed railway arches next to Royal Festival Hall.</li>
        </ul>
      </section>

      <details open>
        <summary><strong>Compare All 4 South Bank Hotels Side-by-Side (SE1)</strong></summary>
        <p><a href="/compare/sea-containers-vs-bankside-hotel">Read full side-by-side comparison: Sea Containers London vs. Bankside Hotel &rarr;</a></p>
        <table>
          <thead>
            <tr>
              <th>Hotel &amp; Address</th>
              <th>Best For</th>
              <th>Walk to Tate Modern</th>
              <th>Honest Fit (Love / Good to Know)</th>
              <th>Indicative Rate</th>
            </tr>
          </thead>
          <tbody>${hotelRows}</tbody>
        </table>
      </details>

      <details>
        <summary><strong>All 4 Verified SE1 Local Gems &mdash; Postcodes &amp; Timed Walks</strong></summary>
        <table>
          <thead>
            <tr>
              <th>Local Gem &amp; Postcode</th>
              <th>Timed Walk</th>
              <th>Best Time</th>
              <th>Why Go &amp; Good to Know</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>${gemRows}</tbody>
        </table>
      </details>

      <section>
        <h2>South Bank Insider FAQ</h2>
        ${faqItems}
      </section>

      <section>
        <h2>${esc(EDITORIAL_DISCLOSURE.title)}</h2>
        <p>${esc(EDITORIAL_DISCLOSURE.summary)} ${esc(EDITORIAL_DISCLOSURE.affiliateNote)}</p>
      </section>
    </main>
  `;
}

function renderCompareHotelsBody() {
  const [sea, bankside] = SOUTHBANK_HOTELS_CANONICAL;
  return `
    <main style="max-width:1040px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#f8fafc;background:#0b0d10;">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/destinations/london/south-bank">South Bank (SE1)</a> &rsaquo; <span>Sea Containers vs. Bankside Hotel</span></nav>
      <p>Audited On-Site: November 2026 &middot; Verified by <a href="/scouts/alex-hurd">${esc(SCOUT_ALEX_HURD.name)} (${esc(SCOUT_ALEX_HURD.handle)})</a></p>
      <h1>Sea Containers London vs. Bankside Hotel: Which South Bank Stay Fits Your Vibe?</h1>
      <p>Both hotels sit within a 4-minute walk of Tate Modern in London SE1, yet they deliver completely different evening atmospheres.</p>

      <section>
        <h2>Quick Verdict</h2>
        <p><strong>Choose ${esc(sea.name)} if:</strong> ${esc(sea.loveThisIf)} <em>Good to know:</em> ${esc(sea.avoidThisIf)}</p>
        <p><strong>Choose ${esc(bankside.name)} if:</strong> ${esc(bankside.loveThisIf)} <em>Good to know:</em> ${esc(bankside.avoidThisIf)}</p>
      </section>

      <section>
        <h2>Verified Side-by-Side Comparison (SE1)</h2>
        <table>
          <thead>
            <tr><th>Dimension</th><th>${esc(sea.name)}</th><th>${esc(bankside.name)}</th></tr>
          </thead>
          <tbody>
            <tr><td>Address</td><td>${esc(sea.address)}</td><td>${esc(bankside.address)}</td></tr>
            <tr><td>Walk to Tate Modern</td><td>${esc(sea.walkToTate)}</td><td>${esc(bankside.walkToTate)}</td></tr>
            <tr><td>Walk to Gabriel&rsquo;s Wharf</td><td>${esc(sea.walkToGabrielsWharf)}</td><td>${esc(bankside.walkToGabrielsWharf)}</td></tr>
            <tr><td>Evening Acoustic Feel</td><td>${esc(sea.acousticProfile)}</td><td>${esc(bankside.acousticProfile)}</td></tr>
            <tr><td>Light &amp; Views</td><td>${esc(sea.lightProfile)}</td><td>${esc(bankside.lightProfile)}</td></tr>
            <tr><td>Indicative Rate</td><td>${esc(sea.indicativeRate)} (checked ${esc(sea.rateCheckedDate)})</td><td>${esc(bankside.indicativeRate)} (checked ${esc(bankside.rateCheckedDate)})</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>${esc(EDITORIAL_DISCLOSURE.title)}</h2>
        <p>${esc(EDITORIAL_DISCLOSURE.summary)} ${esc(EDITORIAL_DISCLOSURE.affiliateNote)}</p>
      </section>
    </main>
  `;
}

function renderScoutProfileBody() {
  const rows = SCOUT_ALEX_HURD.verifiedAudits.map(
    (a) => `
      <tr>
        <td>${esc(a.entity)}</td>
        <td>${esc(a.signal)}</td>
        <td>${esc(a.observation)}</td>
        <td>${esc(a.observedAt)}</td>
        <td>${esc(a.confidence)} (${esc(a.reviewAfterDays)}d review)</td>
      </tr>`
  ).join('');

  return `
    <main style="max-width:1000px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#f8fafc;background:#0b0d10;">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/destinations/london/south-bank">South Bank (SE1)</a> &rsaquo; <span>${esc(SCOUT_ALEX_HURD.name)}</span></nav>
      <h1>${esc(SCOUT_ALEX_HURD.name)} (${esc(SCOUT_ALEX_HURD.handle)}) &mdash; ${esc(SCOUT_ALEX_HURD.role)}</h1>
      <p>${esc(SCOUT_ALEX_HURD.bio)}</p>
      <p><strong>Field Method:</strong> ${esc(SCOUT_ALEX_HURD.methodologyNote)}</p>

      <section>
        <h2>Verified On-Site Field Audits (Provenance Log)</h2>
        <table>
          <thead>
            <tr><th>Entity</th><th>Signal</th><th>On-Site Observation</th><th>Observed</th><th>Confidence</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </section>

      <p><a href="/destinations/london/south-bank">South Bank Neighbourhood Hub</a> &middot; <a href="/compare/sea-containers-vs-bankside-hotel">Sea Containers vs. Bankside Comparison</a></p>
      <section>
        <h2>${esc(EDITORIAL_DISCLOSURE.title)}</h2>
        <p>${esc(EDITORIAL_DISCLOSURE.summary)} ${esc(EDITORIAL_DISCLOSURE.affiliateNote)}</p>
      </section>
    </main>
  `;
}

const ROUTES = [
  {
    routePath: 'destinations/london/south-bank',
    title: "What's Vibing in South Bank, London (SE1) — Hotels, Hidden Gems & Insider Guide (2026) | Travelvrse",
    description:
      'Discover what is vibey in South Bank, London (SE1): compare Sea Containers London and Bankside Hotel, explore independent hidden gems like Gabriel’s Wharf, and follow timed walks.',
    canonicalUrl: CANONICAL_URLS.southBankHub,
    jsonLd: buildSouthBankHubJsonLd(),
    bodyHtml: renderSouthBankHubBody()
  },
  {
    routePath: 'compare/sea-containers-vs-bankside-hotel',
    title: 'Sea Containers London vs. Bankside Hotel (SE1): Honest Side-by-Side Comparison | Travelvrse',
    description:
      'On-site scout comparison of Sea Containers London vs. Bankside Hotel, Autograph Collection: Thames sunset views vs. quiet sleep, timed walks to Tate Modern, evening noise, and honest trade-offs.',
    canonicalUrl: CANONICAL_URLS.compareSeaContainersVsBankside,
    jsonLd: buildCompareHotelsJsonLd(),
    bodyHtml: renderCompareHotelsBody()
  },
  {
    routePath: 'scouts/alex-hurd',
    title: `${SCOUT_ALEX_HURD.name} (${SCOUT_ALEX_HURD.handle}) — Verified London South Bank Scout | Travelvrse`,
    description: SCOUT_ALEX_HURD.bio,
    canonicalUrl: CANONICAL_URLS.scoutAlexHurd,
    jsonLd: buildScoutProfileJsonLd(),
    bodyHtml: renderScoutProfileBody()
  },
  {
    routePath: 'pull/southbank',
    title: 'South Bank, London Vibe Match — Feel the Place Before You Book | Travelvrse',
    description:
      'Take the 20-second South Bank Vibe Match: 4 visual trade-offs to discover how you want London’s South Bank to feel, explore curated SE1 hotels near Tate Modern, and unlock a stay credit.',
    canonicalUrl: 'https://www.travelvrse.com/pull/southbank',
    ogImage: 'https://www.travelvrse.com/media/southbank/pull-golden-hour.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': 'https://www.travelvrse.com/pull/southbank#app',
          name: 'South Bank, London Vibe Match',
          applicationCategory: 'TravelApplication',
          operatingSystem: 'Web',
          url: 'https://www.travelvrse.com/pull/southbank',
          description: '20-second interactive visual Vibe Match for London’s South Bank (SE1).'
        },
        {
          '@type': 'TouristDestination',
          '@id': 'https://www.travelvrse.com/destinations/london/south-bank#destination',
          name: 'South Bank, London',
          url: CANONICAL_URLS.southBankHub
        }
      ]
    },
    bodyHtml: `
      <main style="max-width:720px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#f8fafc;background:#0b0d10;">
        <h1>South Bank, London Vibe Match</h1>
        <p>4 quick visual trade-offs (20 seconds) to match London&rsquo;s South Bank (SE1) to your mood, compare your taste with local scout Alex Hurd (@AlexCulture), and discover curated stays near Tate Modern.</p>
        <p><a href="/destinations/london/south-bank">Explore the Full South Bank Guide &amp; Hotels &rarr;</a> &middot; <a href="/play/sea-containers">Start Sea Containers 3D Vibe Walk &rarr;</a></p>
      </main>
    `
  },
  {
    routePath: 'pull/copenhagen',
    title: 'Copenhagen Indre By Vibe Match — Feel the Place Before You Book | Travelvrse',
    description:
      'Take the 20-second Copenhagen Indre By Vibe Match: 4 visual trade-offs to match Nordic design, canals, and hidden courtyards to your trip mood.',
    canonicalUrl: 'https://www.travelvrse.com/pull/copenhagen',
    ogImage: 'https://www.travelvrse.com/media/copenhagen/nyhavn-dusk.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': 'https://www.travelvrse.com/pull/copenhagen#app',
          name: 'Copenhagen Indre By Vibe Match',
          applicationCategory: 'TravelApplication',
          operatingSystem: 'Web',
          url: 'https://www.travelvrse.com/pull/copenhagen',
          description: '20-second interactive visual Vibe Match for Copenhagen Indre By.'
        },
        {
          '@type': 'TouristDestination',
          '@id': 'https://www.travelvrse.com/pull/copenhagen#destination',
          name: 'Copenhagen Indre By'
        }
      ]
    },
    bodyHtml: `
      <main style="max-width:720px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#f8fafc;background:#0b0d10;">
        <h1>Copenhagen Indre By Vibe Match</h1>
        <p>4 quick visual trade-offs (20 seconds) to match Copenhagen&rsquo;s Indre By to your mood and unlock curated Nordic stays.</p>
        <p><a href="/play/25-hours">Start 25hours Hotel 3D Vibe Walk &rarr;</a></p>
      </main>
    `
  },
  ...Object.values(ATMOSVIBE_LONDON_EXPANSION).map((hood) => {
    const canonicalUrl = `https://www.travelvrse.com/destinations/london/${hood.slug}`;
    const title = `What's Vibing in ${hood.fullTitle} — Local Gems, Stays & Insider Guide (2026) | Travelvrse`;
    const description = `Discover what is vibey in ${hood.cityName}, London (${hood.postcode}): ${hood.tagline} Field-checked local gems, boutique stays, walks and Atmosvibe verified neighbourhood guide.`;
    const staysHtml = (hood.stays || [])
      .map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.bestFor)}</td><td>${esc(s.walkability)}</td><td>Love: ${esc(s.loveThisIf)} Note: ${esc(s.avoidThisIf)}</td><td>From £${s.indicativeRate}/night</td></tr>`)
      .join('');
    const gemsHtml = (hood.gems || [])
      .map((g) => `<li><strong>${esc(g.name)}</strong> (${esc(g.walkTime)}) — ${esc(g.desc)}</li>`)
      .join('');
    const topGemNames = (hood.gems || []).slice(0, 3).map((g) => g.name).join(', ');
    const conversationalFaq = {
      q: `What is vibey in ${hood.cityName}, London (${hood.postcode}) right now?`,
      a: `${hood.tagline} Standout independent local gems right now include ${topGemNames || `${hood.cityName}'s zero-chain streets and riverside spots`}, paired with boutique stays verified on foot by Travelvrse.`
    };
    const faqsList = [conversationalFaq, ...(hood.faqs || [])];
    const faqsHtml = faqsList
      .map((f) => `<dt><strong>${esc(f.q)}</strong></dt><dd>${esc(f.a)}</dd>`)
      .join('');
    const checklistItems = ATMOSVIBE_CHECKLIST_POOLS[hood.id] || [];
    const checklistHtml = checklistItems
      .map((c) => `<li><strong>${esc(c.title)}</strong> (${esc(c.slot)} · ${esc(c.timeWindow)} · ${esc(c.walkFromAnchor)}) — ${esc(c.why)}</li>`)
      .join('');
    const topGemSummary = (hood.gems || [])
      .slice(0, 3)
      .map((g) => `${g.name} (${g.walkTime})`)
      .join(', ');
    const topStaySummary = (hood.stays || [])
      .slice(0, 2)
      .map((s) => `${s.name} (from £${s.indicativeRate}/night)`)
      .join(' and ');
    const directAnswerText = `${hood.cityName} (${hood.postcode}) is known for ${hood.tagline.charAt(0).toLowerCase() + hood.tagline.slice(1)} Standout independent local gems right now include ${topGemSummary || `${hood.cityName}'s independent lanes and riverside spots`}. For boutique stays matched to the neighbourhood's rhythm, top field-checked options include ${topStaySummary || `curated ${hood.cityName} hotels`}.`;
    const bodyDirectAnswer = `<p><strong>Quick Answer &mdash; What&rsquo;s Vibing in ${esc(hood.cityName)}, London (${esc(hood.postcode)}):</strong> ${esc(directAnswerText)}</p>`;
    const trendSignal = getDestinationTrendSignal(hood.slug);
    const dateModified = trendSignal?.auditDate || hood.lastFieldAudit || '2026-12-08';
    const toursHtml = (hood.tours || [])
      .map(
        (t) =>
          `<li><strong>${esc(t.name)}</strong> (${esc(t.duration)}${t.price ? ` &middot; £${esc(t.price)}` : ''}): ${esc(t.whyShort || t.summary || '')}</li>`
      )
      .join('');
    const trendingHtml = trendSignal?.topTrendingTags?.length
      ? `<h2>Trending Vibes in ${esc(hood.cityName)} (${esc(trendSignal.periodLabel)})</h2><p><em>Selected and ranked on ${esc(trendSignal.auditDate)} using Atmosvibe&rsquo;s 4-pillar Cultural Attention methodology (UK search demand, AI search grounding, UK local editorial and social trend signals). <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">View the canonical ${esc(hood.cityName)} sensory dataset on Atmosvibe &rarr;</a></em></p><ul>${trendSignal.topTrendingTags
          .map(
            (t) =>
              `<li><strong><a href="/destinations/london/${esc(hood.slug)}?vibe=${esc(t.tagId)}">${esc(t.tag?.label || t.tagId)}</a>${t.isPulse ? ' (Live Seasonal Pulse)' : ''}:</strong> ${esc(t.whisper)}${t.evidenceSources?.length ? ` <em>(Sources: ${esc(t.evidenceSources.join(', '))})</em>` : ''}</li>`
          )
          .join('')}</ul>`
      : '';

    return {
      routePath: `destinations/london/${hood.slug}`,
      title,
      description,
      canonicalUrl,
      ogImage: `https://www.travelvrse.com${hood.heroPhoto}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            dateModified,
            about: { '@id': `${canonicalUrl}#destination` },
            publisher: { '@id': 'https://www.travelvrse.com/#organization' },
            isBasedOn: { '@id': `https://atmosvibe.io/signatures/london/${hood.slug}` }
          },
          {
            '@type': 'TouristDestination',
            '@id': `${canonicalUrl}#destination`,
            name: hood.fullTitle,
            description,
            url: canonicalUrl,
            image: `https://www.travelvrse.com${hood.heroPhoto}`
          },
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#vibe-checklist`,
            name: `${hood.fullTitle} Local Rituals & Vibe Checklist`,
            itemListElement: checklistItems.map((c, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: c.title,
              description: `${c.timeWindow} (${c.walkFromAnchor}): ${c.why}`
            }))
          },
          ...(faqsList.length > 0
            ? [{
                '@type': 'FAQPage',
                '@id': `${canonicalUrl}#faq`,
                mainEntity: faqsList.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a }
                }))
              }]
            : [])
        ]
      },
      bodyHtml: `
        <main>
          <h1>What&rsquo;s Vibing in ${esc(hood.fullTitle)} — Local Gems &amp; Boutique Stays</h1>
          ${bodyDirectAnswer}
          ${trendingHtml}
          <h2>What Is Vibey in ${esc(hood.cityName)}, London Right Now?</h2>
          <ul>${checklistHtml}</ul>
          <h2>Compare ${esc(hood.cityName)} Hotels Side-by-Side</h2>
          <table><thead><tr><th>Hotel</th><th>Best For</th><th>Walk Anchor</th><th>Honest Trade-Off</th><th>Indicative Rate</th></tr></thead><tbody>${staysHtml}</tbody></table>
          <h2>Independent Local Gems in ${esc(hood.cityName)} (${esc(hood.postcode)})</h2>
          <ul>${gemsHtml}</ul>
          ${toursHtml ? `<h2>Curated Walks &amp; Seasonal Experiences in ${esc(hood.cityName)}</h2><ul>${toursHtml}</ul>` : ''}
          <h2>${esc(hood.cityName)} Insider FAQ</h2>
          <dl>${faqsHtml}</dl>
          <p><a href="/vibe-match/${esc(hood.slug)}">Take the 30-Second ${esc(hood.cityName)} Vibe Match &rarr;</a></p>
        </main>
      `
    };
  }),
  {
    routePath: 'partner',
    title: 'White-Label Mobile Discovery for Hotels, Cruise, Tour Brands & DMOs | Travelvrse',
    description:
      'Increase mobile direct booking conversion, personalisation and AI search visibility (GEO) for hotels, cruise and tour brands, and drive visitor dispersion and destination intent data for DMOs with Travelvrse.',
    canonicalUrl: 'https://www.travelvrse.com/partner',
    ogImage: 'https://www.travelvrse.com/media/southbank/southbank-hero-sunlit.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://www.travelvrse.com/partner#platform',
          name: 'Travelvrse White-Label Vibe Match & Vibe Walk Platform',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, iOS, Android',
          url: 'https://www.travelvrse.com/partner',
          description:
            'White-label mobile discovery, personalisation, room and excursion upsell, AI search visibility (GEO) and visitor dispersion platform for hotels, cruise lines, tour operators and DMOs.',
          featureList: [
            'White-label 20-second mobile Vibe Match',
            'Interactive property and street Vibe Walk',
            'Dynamic room, dining, spa and tour upsells',
            'Atmosvibe first-party travel intent and local benchmarking intelligence',
            'DMO visitor dispersion and destination demand data',
            'Local SEO and AI search visibility (GEO) gateway'
          ],
          provider: {
            '@type': 'Organization',
            '@id': 'https://www.travelvrse.com/#organization',
            name: 'Travelvrse',
            url: 'https://www.travelvrse.com',
            sameAs: ['https://www.linkedin.com/company/travelvrse', 'https://travelvrse.substack.com']
          },
          citation: 'https://atmosvibe.io',
          audience: {
            '@type': 'BusinessAudience',
            audienceType: 'Hotels, Resorts, Cruise Lines, Tour Operators and Destination Marketing Organisations (DMOs)'
          }
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://www.travelvrse.com/partner#faq',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How does Travelvrse improve mobile direct booking conversion for hotels, cruise lines and tour operators?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Over 60% of travel starts on mobile, where static room grids lose attention fast. Travelvrse replaces passive scrolling with a 20-second interactive Vibe Match and Vibe Walk that capture each traveller\'s mood, show their best-matching visuals and room or excursion upgrades, and convert them straight inside a white-label mobile journey.'
              }
            },
            {
              '@type': 'Question',
              name: 'How do white-label Vibe Match and Vibe Walk deploy across our existing channels?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Each journey is configured under your own brand and runs in any mobile or desktop browser with no app download required. Travel brands and DMOs link to it from paid social, Instagram, TikTok, email campaigns, QR codes and their own website.'
              }
            },
            {
              '@type': 'Question',
              name: 'How does Travelvrse help DMOs and tourism boards with visitor dispersion and destination data?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Travelvrse pairs flagship icons with adjacent neighbourhoods, quieter times of day and independent local businesses while capturing live first-party demand data on visitor moods, pace and neighbourhood preferences.'
              }
            },
            {
              '@type': 'Question',
              name: 'How does Travelvrse support AI search visibility (GEO) in ChatGPT, Gemini and Perplexity?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Travelvrse anchors your hotel, cruise or tour to structured, neighbourhood-specific local content and Atmosvibe sensory context so search engines and AI assistants connect your brand to high-intent local trips.'
              }
            },
            {
              '@type': 'Question',
              name: 'How is Travelvrse priced for travel brands and DMOs?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Travelvrse is licensed on a simple white-label licence fee rather than OTA-style booking commissions, allowing travel brands to convert matched guests and sell room or experience upgrades without percentage OTA commission drag.'
              }
            }
          ]
        }
      ]
    },
    bodyHtml: `
      <main>
        <h1>White-label mobile discovery for travel brands &amp; DMOs</h1>
        <p><strong>Quick Answer &mdash; What Travelvrse Does for Travel Brands &amp; DMOs:</strong> For hotels, cruise lines and tour operators, Travelvrse provides white-label interactive mobile discovery (Vibe Match and Vibe Walk) to lift mobile conversion, personalise visuals and room or excursion upsells, and build AI search visibility (GEO) on a simple licence fee. For DMOs and tourism boards, Travelvrse drives visitor dispersion beyond overcrowded hotspots and captures live first-party destination intent data, powered by <a href="https://atmosvibe.io">Atmosvibe</a>.</p>
        <h2>Challenges Facing Travel Brands Selling Direct</h2>
        <ul>
          <li><strong>Low mobile conversion rates:</strong> Over 60% of travel starts on mobile, yet direct conversion for non-OTA travel brands remains tiny compared to desktop.</li>
          <li><strong>Neighbourhoods come before rooms:</strong> Travellers research the neighbourhood and experiences they want to have first, then choose the hotel, cruise or tour that fits.</li>
          <li><strong>AI defaults to the biggest brands:</strong> AI answers repeat OTAs, big chains and crowded spots. Specific local content helps distinctive brands stand out for the right trips.</li>
          <li><strong>Next-Gen expects interactivity:</strong> Modern travellers scroll straight past static room grids and expect fast, visual, interactive mobile discovery.</li>
          <li><strong>No personalisation or atmosphere intent:</strong> Brands show every visitor the same generic page because they lack pre-booking data on the atmosphere, pace and experiences guests actually want.</li>
        </ul>
        <h2>Two White-Label Mobile Journeys</h2>
        <ul>
          <li><strong>Vibe Match:</strong> 20-second visual duel capturing each traveller&rsquo;s mood, pace and style before revealing matched rooms, local gems and tailored upsells. <a href="/vibe-match/southbank">Experience South Bank Vibe Match live &rarr;</a></li>
          <li><strong>Vibe Walk:</strong> Interactive property and neighbourhood street previews that build genuine pre-booking confidence. <a href="/play/sea-containers">Experience Sea Containers Vibe Walk live &rarr;</a></li>
        </ul>
        <h2>Commercial Outcomes Across Every Channel</h2>
        <ul>
          <li><strong>Close the mobile conversion gap:</strong> Turn short mobile visits into active two-way discovery instead of bounce traffic.</li>
          <li><strong>Drive direct bookings:</strong> Convert matched guests straight inside your white-label journey on a simple licence fee, without OTA commissions.</li>
          <li><strong>Upsell rooms, experiences and tours:</strong> Recommend the right room category, dining table, spa slot or excursion based on each guest&rsquo;s Vibe Match.</li>
          <li><strong>Showcase your strongest visuals dynamically:</strong> Lead with the photography and scenes that match what each traveller cares about most.</li>
          <li><strong>Get found in local search &amp; AI:</strong> Anchor your brand as the local gateway for search and AI recommendations.</li>
        </ul>
        <h2>Atmosvibe Business Intelligence &amp; DMO Visitor Dispersion</h2>
        <p>Track live travel intent, what is vibing locally and how your property stacks up against the wider neighbourhood. For DMOs and tourism boards, guide visitors beyond bottleneck landmarks into emerging neighbourhoods and quieter times of day while capturing live first-party destination data.</p>
        <h2>Live Reference Deployments</h2>
        <p>See Travelvrse live across London: <a href="/destinations/london/south-bank">South Bank (SE1)</a> &middot; <a href="/destinations/london/richmond">Richmond (TW9)</a> &middot; <a href="/destinations/london/borough-bermondsey">Borough &amp; Bermondsey</a> &middot; <a href="/destinations/london/soho">Soho</a> &middot; <a href="/destinations/london/shoreditch">Shoreditch</a>.</p>
        <h2>Common Questions from Travel Brands &amp; DMOs</h2>
        <dl>
          <dt><strong>How does Travelvrse improve mobile direct booking conversion for hotels, cruise lines and tour operators?</strong></dt>
          <dd>Over 60% of travel starts on mobile, where static room grids lose attention fast. Travelvrse replaces passive scrolling with a 20-second interactive Vibe Match and Vibe Walk that capture mood, personalise visuals and upsells, and convert guests inside a white-label mobile journey.</dd>
          <dt><strong>How do white-label Vibe Match and Vibe Walk deploy across our existing channels?</strong></dt>
          <dd>Each journey runs in any mobile or desktop browser under your own brand with no app download required, ready to share across paid social, Instagram, TikTok, email, QR codes and your website.</dd>
          <dt><strong>How does Travelvrse help DMOs and tourism boards with visitor dispersion and destination data?</strong></dt>
          <dd>Travelvrse pairs flagship attractions with adjacent neighbourhoods, quieter times of day and independent local businesses while capturing live first-party visitor intent data.</dd>
          <dt><strong>How does Travelvrse support AI search visibility (GEO) in ChatGPT, Gemini and Perplexity?</strong></dt>
          <dd>Travelvrse anchors your property or destination to structured, neighbourhood-specific local content and Atmosvibe sensory context so search engines and AI assistants connect you to high-intent local trips.</dd>
          <dt><strong>How is Travelvrse priced for travel brands and DMOs?</strong></dt>
          <dd>Travelvrse is licensed on a simple white-label licence fee rather than percentage OTA commissions.</dd>
        </dl>
      </main>
    `
  },
  {
    routePath: 'about',
    title: 'About Us & Journal | Travelvrse — The Vibe-First Travel Guide',
    description:
      'Meet the team behind Travelvrse and Atmosvibe, and read our Vibe Insights journal on neighbourhood discovery, mobile travel conversion and AI search.',
    canonicalUrl: 'https://www.travelvrse.com/about',
    ogImage: 'https://www.travelvrse.com/media/southbank/southbank-hero-sunlit.jpg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Travelvrse & Journal',
      url: 'https://www.travelvrse.com/about',
      mainEntity: {
        '@type': 'Organization',
        '@id': 'https://www.travelvrse.com/#organization',
        name: 'Travelvrse',
        url: 'https://www.travelvrse.com',
        sameAs: ['https://www.linkedin.com/company/travelvrse', 'https://travelvrse.substack.com']
      },
      citation: 'https://atmosvibe.io'
    },
    bodyHtml: `
      <main>
        <h1>Built for travellers who choose the neighbourhood first</h1>
        <p>Travelvrse pairs on-the-ground neighbourhood verification with mobile-first Vibe Match and Vibe Walk journeys, powered by Atmosvibe.</p>
        <p><a href="/partner">For Travel Brands &amp; DMOs &rarr;</a> &middot; <a href="/destinations/london/south-bank">Explore South Bank &rarr;</a> &middot; <a href="/destinations/london/richmond">Explore Richmond &rarr;</a></p>
      </main>
    `
  }
];

function main() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(`dist/index.html not found at ${BASE_HTML_PATH}. Run vite build first.`);
  }
  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

  for (const route of ROUTES) {
    const outDir = path.join(DIST_DIR, route.routePath);
    fs.mkdirSync(outDir, { recursive: true });
    const rendered = injectIntoTemplate(baseHtml, route);
    const outFile = path.join(outDir, 'index.html');
    fs.writeFileSync(outFile, rendered, 'utf8');
    // Also write <route>.html sibling so non-trailing-slash requests resolve to static HTML locally
    const siblingHtml = path.join(DIST_DIR, `${route.routePath}.html`);
    fs.writeFileSync(siblingHtml, rendered, 'utf8');
    console.log(`[prerender] OK -> /${route.routePath}/index.html (${(rendered.length / 1024).toFixed(1)} KB)`);
  }
}

main();
