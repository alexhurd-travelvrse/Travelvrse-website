import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  EDITORIAL_DISCLOSURE,
  SCOUT_ALEX_HURD,
  SITE_ORIGIN,
  SOUTHBANK_HOTELS_CANONICAL,
  buildScoutProfileJsonLd
} from '../src/data/southBankCanonicalData.js';
import { ATMOSVIBE_AXES } from '../src/data/atmosvibeNeighbourhoods.js';
import { ATMOSVIBE_CHECKLIST_POOLS } from '../src/data/atmosvibeChecklists.js';
import { getDestinationTrendSignal } from '../src/data/atmosvibeTrendSignals.js';
import { LONDON_COMPARISONS, getComparisonForNeighbourhood } from '../src/data/londonComparisons.js';
import { getNonTouristyZonesBySlug } from '../src/data/londonNonTouristyZones.js';
import { buildNeighbourhoodDiningAndBars } from '../src/data/londonExperiencesBookingRegistry.js';
import { getScout3DForHub, getScout3DForPlace, getScout3DForStay } from '../src/data/southBankScoutPins.js';
import {
  ATMOSVIBE_SCHEMA_VERSION,
  TRAVELVRSE_ORG_NODE,
  buildComparisonFaqsList,
  buildComparisonJsonLd,
  buildComparisonMeta,
  buildHubH1,
  buildHubMeta,
  buildNeighbourhoodFaqsList,
  buildNeighbourhoodJsonLd,
  buildNonTouristyZonesFaqsList,
  buildNonTouristyZonesJsonLd,
  buildNonTouristyZonesMeta,
  buildPlaceFaqsList,
  buildPlaceJsonLd,
  buildPlaceLoveThisIf,
  buildPlaceMeta,
  buildStayFaqsList,
  buildStayJsonLd,
  buildStayMeta,
  buildVibeMatchH1,
  buildVibeMatchJsonLd,
  buildVibeMatchMeta,
  getAllLondonNeighbourhoods,
  getLondonNeighbourhoodBySlug,
  toAbsoluteImageUrl,
  truncateMeta
} from '../src/data/buildDestinationJsonLd.js';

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

function withOrgNode(doc) {
  if (!doc || !Array.isArray(doc['@graph'])) return doc;
  const hasOrg = doc['@graph'].some((n) => n['@id'] === TRAVELVRSE_ORG_NODE['@id']);
  return hasOrg ? doc : { ...doc, '@graph': [TRAVELVRSE_ORG_NODE, ...doc['@graph']] };
}

const PRERENDER_SHELL_HEAD_ASSETS = [
  `<script>document.documentElement.classList.add('js-hydrating');window.setTimeout(function(){document.documentElement.classList.remove('js-hydrating');},8000);</script>`,
  `<style>html,body{background:#0b0d10;margin:0;padding:0}html.js-hydrating .prerender-seo-shell{display:none!important}.prerender-seo-shell{background:#0b0d10;color:#cbd5e1;min-height:100vh;font-family:'Plus Jakarta Sans',Inter,system-ui,-apple-system,sans-serif;padding:48px 20px;max-width:1120px;margin:0 auto}.prerender-seo-shell h1,.prerender-seo-shell h2,.prerender-seo-shell h3{color:#f8f7f4;letter-spacing:-0.02em}.prerender-seo-shell a{color:#7dd3fc;text-decoration:none}.prerender-seo-shell table{width:100%;border-collapse:collapse;margin:16px 0;font-size:13px}.prerender-seo-shell th,.prerender-seo-shell td{border:1px solid rgba(255,255,255,0.08);padding:10px 12px;text-align:left;vertical-align:top}.prerender-seo-shell th{background:rgba(17,20,25,0.9);color:#94a3b8}</style>`
].join('\n    ');

function injectHomeShell(baseHtml, bodyHtml) {
  let html = baseHtml.replace('</head>', `    ${PRERENDER_SHELL_HEAD_ASSETS}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><div class="prerender-seo-shell">${bodyHtml}</div></div>`
  );
  return html;
}

function renderHomeBody() {
  const londonHoods = getAllLondonNeighbourhoods();
  return `
    <main>
      <p><strong>Travelvrse</strong> &middot; The Vibe-First Travel Guide, powered by <a href="https://atmosvibe.io">Atmosvibe</a></p>
      <h1>Feel the neighbourhood before you book &mdash; The Vibe-First Travel Guide</h1>
      <p>The Vibe-First Travel Guide, powered by Atmosvibe. Match London neighbourhoods to your mood in 20 seconds, compare field-checked boutique hotels and explore interactive Vibe Walks before you book.</p>
      <section aria-label="London Neighbourhood Hotel Guides and Vibe Matches">
        <h2>London Neighbourhood Hotel Guides &amp; 20-Second Vibe Matches</h2>
        <ul>
          ${londonHoods
            .map(
              (h) =>
                `<li><strong><a href="/destinations/london/${esc(h.slug)}">${esc(h.fullTitle)} Hotels &amp; Guide</a></strong> (${esc(h.postcode)}): ${esc(h.tagline)} &middot; <a href="/vibe-match/${esc(h.matchSlug || h.slug)}">20s Vibe Match</a> &middot; <a href="/destinations/london/${esc(h.slug)}/non-touristy-zones">Non-Touristy Zones</a></li>`
            )
            .join('\n          ')}
        </ul>
      </section>
      <section aria-label="Head-to-Head London Hotel Comparisons">
        <h2>Head-to-Head London Hotel Comparisons</h2>
        <ul>
          ${LONDON_COMPARISONS.map((c) => `<li><a href="/compare/${esc(c.slug)}">${esc(c.headline)}</a></li>`).join('\n          ')}
        </ul>
      </section>
      <section aria-label="Explore Travelvrse">
        <h2>Vibe Walks, Scouts &amp; B2B Platform</h2>
        <ul>
          <li><a href="/destinations/london/south-bank#step-inside-3d">South Bank 3D Vibe Walk (4 Public &amp; Street Stops)</a></li>
          <li><a href="/play/ted-lasso">Richmond Neighbourhood Vibe Walk</a></li>
          <li><a href="/play/25-hours">Copenhagen Indre By Vibe Walk</a></li>
          <li><a href="/marketplace">All Destinations &amp; Vibe Walks Marketplace</a></li>
          <li><a href="/scouts/alex-hurd">Verified Local Scout: Alex Hurd (@AlexCulture)</a></li>
          <li><a href="/creator">For Local Scouts &amp; Creators</a></li>
          <li><a href="/partner">For Hotels, Travel Brands &amp; DMOs</a></li>
          <li><a href="/about">About Travelvrse &amp; Vibe Insights</a></li>
        </ul>
      </section>
    </main>
  `;
}

function injectIntoTemplate(
  baseHtml,
  {
    title,
    description,
    canonicalUrl,
    ogType = 'website',
    ogImage = `${SITE_ORIGIN}/media/southbank/tate-modern.jpg`,
    jsonLd,
    bodyHtml
  }
) {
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
    `<meta data-rh="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link data-rh="true" rel="canonical" href="${esc(canonicalUrl)}" />`,
    `<meta data-rh="true" property="og:type" content="${esc(ogType)}" />`,
    `<meta data-rh="true" property="og:site_name" content="Travelvrse" />`,
    `<meta data-rh="true" property="og:title" content="${esc(title)}" />`,
    `<meta data-rh="true" property="og:description" content="${esc(description)}" />`,
    `<meta data-rh="true" property="og:url" content="${esc(canonicalUrl)}" />`,
    `<meta data-rh="true" property="og:image" content="${esc(ogImage)}" />`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-rh="true" name="twitter:title" content="${esc(title)}" />`,
    `<meta data-rh="true" name="twitter:description" content="${esc(description)}" />`,
    `<meta data-rh="true" name="twitter:image" content="${esc(ogImage)}" />`,
    `<script data-rh="true" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    PRERENDER_SHELL_HEAD_ASSETS
  ].join('\n    ');

  html = html.replace('</head>', `    ${headInject}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><div class="prerender-seo-shell">${bodyHtml}</div></div>`
  );
  return html;
}

function renderStoryBeatsHtml(hood) {
  const beats = Object.values(hood.storyBeats || {});
  if (!beats.length) return '';
  return `<section aria-label="${esc(hood.cityName)} 4-Beat Sensory Trade-Offs">
    <h2>4-Beat ${esc(hood.cityName)} Vibe Match Trade-Offs</h2>
    <ul>${beats
      .map(
        (b) =>
          `<li><strong>${esc(b.beatLabel)} &mdash; ${esc(b.storyWhisper)}</strong> Left: ${esc(b.left?.label)} (${esc(b.left?.subLabel)}) &mdash; ${esc(b.left?.whisper)} | Right: ${esc(b.right?.label)} (${esc(b.right?.subLabel)}) &mdash; ${esc(b.right?.whisper)}</li>`
      )
      .join('')}</ul>
  </section>`;
}

function renderVerificationPanelHtml({ hood, address, postcode, auditDate, refreshDate = '2026-12-13' }) {
  const resolvedAddress = address || `${hood.cityName}, London`;
  const resolvedPostcode = postcode || hood.postcode;
  const resolvedAudit = auditDate || hood.lastFieldAudit || '2026-12-10';
  return `<section aria-label="Editorial Independence and Field Verification">
    <h2>Editorial Independence &amp; Field Verification (${esc(resolvedPostcode)})</h2>
    <ul>
      <li><strong>Status &amp; Methodology:</strong> Verified Active &middot; ${esc(ATMOSVIBE_SCHEMA_VERSION)}</li>
      <li><strong>Verified by:</strong> <a href="/scouts/alex-hurd">${esc(SCOUT_ALEX_HURD.name)} (${esc(SCOUT_ALEX_HURD.handle)})</a></li>
      <li><strong>Field Audit &amp; Data Refresh:</strong> Audited ${esc(resolvedAudit)} &middot; Refreshed ${esc(refreshDate)}</li>
      <li><strong>Verified Location:</strong> ${esc(resolvedAddress)}, ${esc(resolvedPostcode)}</li>
      <li><strong>Sensory Source:</strong> <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">Atmosvibe ${esc(hood.cityName)} Dataset</a></li>
    </ul>
    <p>${esc(EDITORIAL_DISCLOSURE.summary)} ${esc(EDITORIAL_DISCLOSURE.affiliateNote)} <a href="/partner">Represent a property here? Partner with Travelvrse &rarr;</a></p>
  </section>`;
}

function renderLondonHubBody(hood) {
  const hubPath = `/destinations/london/${hood.slug}`;
  const isSouthBank = hood.slug === 'south-bank';
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const trendSignal = getDestinationTrendSignal(hood.slug);
  const comparison = getComparisonForNeighbourhood(hood.slug);
  const checklistItems = ATMOSVIBE_CHECKLIST_POOLS[hood.id] || [];
  const faqsList = buildNeighbourhoodFaqsList(hood);
  const sig = hood.destinationVibeSignature;
  const zoneProfile = getNonTouristyZonesBySlug(hood.slug);

  const trendingHtml = trendSignal?.topTrendingTags?.length
    ? `<section aria-label="Trending Vibes in ${esc(hood.cityName)}">
        <h2>Trending Vibes in ${esc(hood.cityName)} (${esc(trendSignal.periodLabel)})</h2>
        <p><em>Selected and ranked on ${esc(trendSignal.auditDate)} using Atmosvibe&rsquo;s 4-pillar Cultural Attention methodology. <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">View the canonical ${esc(hood.cityName)} sensory dataset on Atmosvibe &rarr;</a></em></p>
        <ul>${trendSignal.topTrendingTags
          .map(
            (t) =>
              `<li><strong>${esc(t.tag?.label || t.tagId)}${t.isPulse ? ' (Live Seasonal Pulse)' : ''}:</strong> ${esc(t.whisper)}${t.evidenceSources?.length ? ` <em>(Sources: ${esc(t.evidenceSources.join(', '))})</em>` : ''}</li>`
          )
          .join('')}</ul>
      </section>`
    : '';

  const seasonalSouthBankHtml = isSouthBank
    ? `<section aria-label="What is Vibing Now on South Bank Winter 2026">
        <h2>What&rsquo;s Vibing Now on South Bank (Winter 2026)</h2>
        <ul>
          <li><strong>Culture &amp; Art:</strong> Tate Modern (<em>Frida: The Making of an Icon</em> through 3 Jan 2027 &amp; <em>Julio Le Parc</em> kinetic light art) and BFI Southbank&rsquo;s Billy Wilder retrospective &amp; festive screenings.</li>
          <li><strong>Seasonal Waterfront &amp; Quiet Detours:</strong> Southbank Centre Winter Market &amp; <em>Winter Light</em> outdoor art trail (2 Nov 2026 &ndash; 10 Jan 2027). To bypass peak Queen&rsquo;s Walk crowds, walk 2&ndash;5 min inland to zero-chain Gabriel&rsquo;s Wharf or Lower Marsh.</li>
          <li><strong>New Arch Dining:</strong> Caravan South Bank flagship opening Dec 2026 inside two reconstructed railway arches next to Royal Festival Hall.</li>
        </ul>
      </section>`
    : '';

  const destinationSigHtml = sig
    ? `<section aria-label="${esc(hood.cityName)} Destination Feel">
        <h2>How ${esc(hood.cityName)} Actually Feels</h2>
        <ul>
          <li><strong>Sleep &amp; Sound:</strong> ${esc(sig.sleepAndSound?.headline)} &mdash; ${esc(sig.sleepAndSound?.summary)}</li>
          <li><strong>Design &amp; Light:</strong> ${esc(sig.designAndLight?.headline)} &mdash; ${esc(sig.designAndLight?.summary)}</li>
          <li><strong>Host Vibe:</strong> ${esc(sig.hostVibe?.headline)} &mdash; ${esc(sig.hostVibe?.summary)}</li>
          <li><strong>Best Time of Day:</strong> ${esc(sig.bestTimeOfDay)}</li>
          <li><strong>Time-of-Day Shift:</strong> Morning: ${esc(sig.timeOfDayShift?.morning)} | Golden Hour: ${esc(sig.timeOfDayShift?.goldenHour)} | After Dark: ${esc(sig.timeOfDayShift?.afterDark)}</li>
        </ul>
        ${hood.supplySignature ? `<p><strong>Atmosvibe Sensory Scores:</strong> ${ATMOSVIBE_AXES.map((a) => `${esc(a.label)} ${hood.supplySignature[a.key] ?? 50}/100`).join(' &middot; ')}</p>` : ''}
        ${zoneProfile?.zones?.length ? `<p><strong>Non-Touristy Zones:</strong> ${zoneProfile.zones.map((z) => `<a href="${hubPath}/places/${esc(z.placeSlug)}">${esc(z.name)}</a> (${esc(z.walkFromPeak)})`).join(' &middot; ')} &middot; <a href="${hubPath}/non-touristy-zones">Full ${esc(hood.cityName)} Non-Touristy Zones Guide &rarr;</a></p>` : ''}
      </section>`
    : '';

  // Hub owns comparison summary table; Stay spokes own full 5-pillar property breakdown & venues
  const stayRows = (hood.stays || [])
    .map(
      (s) => `
      <tr>
        <td><strong><a href="${hubPath}/stays/${esc(s.id)}">${esc(s.name)}</a></strong><br />${esc(s.address || hood.cityName)}, ${esc(s.postcode || hood.postcode)}</td>
        <td>${s.vibeMatchBase}%</td>
        <td>${esc(s.bestFor)}</td>
        <td>${esc(s.walkability)}</td>
        <td>Indicative from &pound;${s.indicativeRate}/nt &middot; <a href="${hubPath}/stays/${esc(s.id)}">Read Full Hotel Guide &rarr;</a></td>
      </tr>`
    )
    .join('');

  // Hub owns curated discovery cards; Place spokes own full 5-pillar sensory evaluations
  const gemCardsHtml = (hood.gems || [])
    .map(
      (g) => `
      <article>
        <h3><a href="${hubPath}/places/${esc(g.id)}">${esc(g.name)}</a> (${esc(g.walkTime)} &middot; ${esc(g.postcode || hood.postcode)})</h3>
        <p>${esc(g.desc)}</p>
        ${g.bestWindow ? `<p><strong>Best window:</strong> ${esc(g.bestWindow)} &middot; <a href="${hubPath}/places/${esc(g.id)}">Read full ${esc(g.name)} guide &rarr;</a></p>` : ''}
      </article>`
    )
    .join('');

  const toursHtml = (hood.tours || [])
    .map(
      (t) =>
        `<article>
          <h3>${esc(t.name)} (${esc(t.category)} &middot; ${esc(t.duration)}${t.price ? ` &middot; &pound;${esc(t.price)}` : ''})</h3>
          <p>${esc(t.whyShort)}</p>
          <ul>
            ${t.soundAndAtmosphere ? `<li><strong>Sound &amp; Atmosphere:</strong> ${esc(t.soundAndAtmosphere.headline)} &mdash; ${esc(t.soundAndAtmosphere.conversationEase)}</li>` : ''}
            ${t.designAndSetting ? `<li><strong>Design &amp; Setting:</strong> ${esc(t.designAndSetting.headline)} &mdash; ${esc(t.designAndSetting.character)}</li>` : ''}
            ${t.timeOfDayShift ? `<li><strong>Time-of-Day Shift:</strong> Morning: ${esc(t.timeOfDayShift.morning)} | Midday: ${esc(t.timeOfDayShift.midday)} | Evening: ${esc(t.timeOfDayShift.evening)}</li>` : ''}
            ${t.hostVibe ? `<li><strong>Host Vibe:</strong> ${esc(t.hostVibe.warmthVerdict)} (${esc(t.hostVibe.welcomeStyle)})</li>` : ''}
            ${t.bestWindow ? `<li><strong>Best Window:</strong> ${esc(t.bestWindow)}</li>` : ''}
            ${t.whoYoullMeet ? `<li><strong>Who You&rsquo;ll Meet:</strong> ${esc(t.whoYoullMeet)}</li>` : ''}
            ${t.insiderTip ? `<li><strong>Insider Tip:</strong> ${esc(t.insiderTip)}</li>` : ''}
            ${t.skipThisIf ? `<li><strong>Skip If:</strong> ${esc(t.skipThisIf)}</li>` : ''}
          </ul>
        </article>`
    )
    .join('');

  const tribesHtml = (hood.whoYoullMeetTribes || [])
    .map((tr) => `<li><strong>${esc(tr.name)}</strong> (${esc(tr.pct)}): ${esc(tr.summary)}</li>`)
    .join('');

  const quizHtml = (hood.localVibeQuiz || [])
    .map((q) => `<article><h3>${esc(q.question)}</h3><p>${esc(q.insiderReveal)}</p></article>`)
    .join('');

  const checklistHtml = checklistItems
    .map((c) => `<li><strong>${esc(c.title)}</strong> (${esc(c.slot)} &middot; ${esc(c.timeWindow)} &middot; ${esc(c.walkFromAnchor)}) &mdash; ${esc(c.why)}</li>`)
    .join('');

  const faqItems = faqsList
    .map((f) => `<article><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></article>`)
    .join('');

  return `
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>${esc(hood.fullTitle)} (${esc(hood.postcode)})</span></nav>
      <p>Audited On-Site: ${esc(hood.lastFieldAudit || '2026-12-10')} &middot; Scouted by <a href="/scouts/alex-hurd">${esc(SCOUT_ALEX_HURD.name)} (${esc(SCOUT_ALEX_HURD.handle)})</a> &middot; <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">Vibe Data Verified by Atmosvibe</a></p>
      <h1>${esc(buildHubH1(hood))}</h1>
      ${hood.loveThisIf ? `<p><strong>Love this if:</strong> ${esc(hood.loveThisIf)}</p>` : ''}
      ${hood.skipThisIf ? `<p><strong>Skip if:</strong> ${esc(hood.skipThisIf)}</p>` : ''}
      <p><a href="${matchPath}">Start the 20-Second ${esc(hood.cityName)} Vibe Match &rarr;</a>${isSouthBank ? ' &middot; <a href="/destinations/london/south-bank#step-inside-3d">Step Inside South Bank 3D Vibe Walk (4 Public &amp; Street Stops) &rarr;</a>' : ''}</p>
      ${trendingHtml}
      ${seasonalSouthBankHtml}
      ${destinationSigHtml}
      ${renderStoryBeatsHtml(hood)}
      ${checklistHtml ? `<section><h2>${esc(hood.cityName)} Local Rituals &amp; Vibe Checklist</h2><ul>${checklistHtml}</ul></section>` : ''}
      ${renderScoutFieldNotesHtml(getScout3DForHub(hood.slug))}
      <section>
        <h2>Compare All ${hood.stays.length} ${esc(hood.slug === 'south-bank' ? 'South Bank (Southbank)' : hood.cityName)} Hotels Side-by-Side (${esc(hood.postcode)})</h2>
        ${comparison ? `<p><a href="/compare/${esc(comparison.slug)}">Read full side-by-side comparison: ${esc(comparison.headline)} &rarr;</a></p>` : ''}
        <table>
          <thead>
            <tr><th>Hotel &amp; Address</th><th>Vibe Match</th><th>Best For</th><th>Walkability</th><th>Rates &amp; Hotel Guide</th></tr>
          </thead>
          <tbody>${stayRows}</tbody>
        </table>
      </section>
      <section>
        <h2>All ${hood.gems.length} Independent ${esc(hood.cityName)} Local Gems (${esc(hood.postcode)})</h2>
        ${gemCardsHtml}
      </section>
      ${toursHtml ? `<section><h2>Curated Walks &amp; Tours in ${esc(hood.cityName)}</h2>${toursHtml}</section>` : ''}
      ${tribesHtml ? `<section><h2>Who You&rsquo;ll Meet in ${esc(hood.cityName)}</h2><ul>${tribesHtml}</ul></section>` : ''}
      ${quizHtml ? `<section><h2>${esc(hood.cityName)} Local Insider Answers &amp; Field Notes</h2>${quizHtml}</section>` : ''}
      <section>
        <h2>Frequently Asked Questions About ${esc(hood.cityName)} (${esc(hood.postcode)})</h2>
        ${faqItems}
      </section>
      ${renderVerificationPanelHtml({ hood, address: `${hood.cityName}, London`, postcode: hood.postcode })}
    </main>
  `;
}

function renderScoutFieldNotesHtml(scout3D) {
  if (!scout3D || !scout3D.scenes?.length) return '';
  const scenesHtml = scout3D.scenes
    .map(
      (scene) => `
      <article>
        <h3>${esc(scene.venueName)} &mdash; ${esc(scene.name)} (${esc(scene.editionLabel || 'Vibe Walk &middot; Stylized 3D')})</h3>
        <ul>${(scene.pins || [])
          .map(
            (p) =>
              `<li><strong>[${esc(p.spotLabel || p.badge || p.category)}] ${esc(p.title)}</strong>: ${esc(p.summary)}${p.linkedPlaceHref ? ` <a href="${esc(p.linkedPlaceHref)}">${esc(p.linkedPlaceLabel || 'Explore paired local spot')}</a>` : ''}</li>`
          )
          .join('')}</ul>
      </article>`
    )
    .join('');

  return `
      <section aria-label="Field-Checked Scout Notes & Step Inside 3D">
        <h2>${esc(scout3D.heading)}</h2>
        <p>${esc(scout3D.subheading)}</p>
        ${scenesHtml}
      </section>`;
}

function renderLondonStayBody(hood, stay) {
  const hubPath = `/destinations/london/${hood.slug}`;
  const comparison = getComparisonForNeighbourhood(hood.slug);
  const otherStays = (hood.stays || []).filter((s) => s.id !== stay.id);
  const stayFaqs = buildStayFaqsList(hood, stay);
  const stayScout3DHtml = renderScoutFieldNotesHtml(getScout3DForStay(hood.slug, stay.id));

  return `
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="${hubPath}">${esc(hood.fullTitle)}</a> &rsaquo; <span>${esc(stay.name)}</span></nav>
      <p>${esc(stay.stayFormat || 'Boutique Stay')} &middot; ${esc(stay.postcode || hood.postcode)} &middot; ${stay.vibeMatchBase}% Vibe Match &middot; Verified by <a href="/scouts/alex-hurd">${esc(SCOUT_ALEX_HURD.name)}</a> &middot; <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">Atmosvibe Dataset</a></p>
      <h1>${esc(stay.name)} &mdash; ${esc(hood.cityName)} Stay Guide</h1>
      <p>${esc(stay.bestFor)} &middot; ${esc(stay.walkability)}</p>
      ${stay.loveThisIf ? `<p><strong>Love this if:</strong> ${esc(stay.loveThisIf)}</p>` : ''}
      ${stay.avoidThisIf ? `<p><strong>Skip if:</strong> ${esc(stay.avoidThisIf)}</p>` : ''}
      <p>${esc(stay.address || hood.cityName)}, ${esc(stay.postcode || hood.postcode)}${stay.officialUrl ? ` &middot; <a href="${esc(stay.officialUrl)}" target="_blank" rel="noopener noreferrer">Official Property Website</a>` : ''} &middot; <a href="${hubPath}">Back to ${esc(hood.cityName)} Hub &rarr;</a></p>
      ${stayScout3DHtml}

      <section>
        <h2>How ${esc(stay.name)} Actually Feels</h2>
        ${stay.sensoryScores ? `<p><strong>Atmosvibe Sensory Scores:</strong> Sleep &amp; Acoustic Calm ${stay.sensoryScores.acousticCalm}/100 &middot; Local Character ${stay.sensoryScores.localCharacter}/100 &middot; Design Edge ${stay.sensoryScores.designEdge}/100</p>` : ''}
        <ul>
          ${stay.sleepAndSound ? `<li><strong>Sleep &amp; Sound:</strong> ${esc(stay.sleepAndSound.headline)}. ${esc(stay.sleepAndSound.bedroomQuiet)} ${esc(stay.sleepAndSound.socialNoise || '')} ${stay.sleepAndSound.roomTip ? `Room tip: ${esc(stay.sleepAndSound.roomTip)}` : ''}</li>` : ''}
          ${stay.designAndLight ? `<li><strong>Design &amp; Light:</strong> ${esc(stay.designAndLight.headline)}. Materials: ${esc(stay.designAndLight.materials)}. Light mood: ${esc(stay.designAndLight.lightingMood)}</li>` : ''}
          ${stay.timeOfDayShift ? `<li><strong>Time-of-Day Shift:</strong> Morning: ${esc(stay.timeOfDayShift.morning)} | Golden Hour: ${esc(stay.timeOfDayShift.goldenHour)} | After Dark: ${esc(stay.timeOfDayShift.afterDark)}</li>` : ''}
          ${stay.hostVibe ? `<li><strong>Host Vibe:</strong> ${esc(stay.hostVibe.warmthVerdict)} &mdash; ${esc(stay.hostVibe.archetype)}. ${esc(stay.hostVibe.servicePacing)} Tip: ${esc(stay.hostVibe.arrivalTip)}</li>` : ''}
          ${stay.bestWindow ? `<li><strong>Best Time of Day:</strong> ${esc(stay.bestWindow)}</li>` : ''}
        </ul>
        ${stay.whoYoullMeet ? `<p><strong>Who You&rsquo;ll Meet:</strong> ${esc(stay.whoYoullMeet)}</p>` : ''}
        ${stay.sixtyMetrePairing ? `<p><strong>60-Metre Local Pairing:</strong> ${esc(stay.sixtyMetrePairing)}</p>` : ''}
      </section>

      ${stay.onsiteVenues?.length ? `<section><h2>On-Site Spaces &amp; Dining</h2><ul>${stay.onsiteVenues.map((v) => `<li><strong>${esc(v.name)}</strong> (${esc(v.tag)} &middot; ${esc(v.bestWindow)}): ${esc(v.note)}</li>`).join('')}</ul></section>` : ''}

      <section>
        <h2>Walkable Independent Local Gems Around ${esc(stay.name)}</h2>
        <ul>${(hood.gems || []).map((g) => `<li><a href="${hubPath}/places/${esc(g.id)}"><strong>${esc(g.name)}</strong></a> (${esc(g.walkTime)}): ${esc(g.desc)}</li>`).join('')}</ul>
      </section>

      ${comparison ? `<p><a href="/compare/${esc(comparison.slug)}">${esc(comparison.headline)} &rarr;</a></p>` : ''}
      ${otherStays.length ? `<section><h2>Other Verified Stays in ${esc(hood.cityName)}</h2><ul>${otherStays.map((o) => `<li><a href="${hubPath}/stays/${esc(o.id)}">${esc(o.name)}</a> (from &pound;${o.indicativeRate}/nt) &mdash; ${esc(o.bestFor)}</li>`).join('')}</ul></section>` : ''}

      ${stayFaqs.length ? `<section><h2>Frequently Asked Questions About ${esc(stay.name)}</h2>${stayFaqs.map((f) => `<article><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></article>`).join('')}</section>` : ''}

      ${renderVerificationPanelHtml({ hood, address: stay.address || hood.cityName, postcode: stay.postcode || hood.postcode })}
    </main>
  `;
}

function renderLondonPlaceBody(hood, gem) {
  const hubPath = `/destinations/london/${hood.slug}`;
  const siblingGems = (hood.gems || []).filter((g) => g.id !== gem.id);
  const placeFaqs = buildPlaceFaqsList(hood, gem);
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const placeScout3DHtml = renderScoutFieldNotesHtml(getScout3DForPlace(hood.slug, gem.id));
  const nearbyBars = buildNeighbourhoodDiningAndBars({
    slug: hood.slug,
    stays: hood.stays || [],
    gems: hood.gems || [],
    heroPhoto: hood.heroPhoto
  })
    .filter((v) => v.id !== gem.id)
    .slice(0, 6);

  return `
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="${hubPath}">${esc(hood.fullTitle)}</a> &rsaquo; <span>${esc(gem.name)}</span></nav>
      <p>${esc(gem.badge || hood.cityName)} &middot; ${esc(gem.walkTime)} &middot; ${esc(gem.address || hood.cityName)}, ${esc(gem.postcode || hood.postcode)} &middot; <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">Atmosvibe Dataset</a></p>
      <h1>${esc(gem.name)} &mdash; ${esc(hood.cityName)} Local Guide</h1>
      <p>${esc(gem.desc)}</p>
      ${buildPlaceLoveThisIf(gem) ? `<p><strong>Love this if:</strong> ${esc(buildPlaceLoveThisIf(gem))}</p>` : ''}
      ${gem.skipThisIf ? `<p><strong>Skip if:</strong> ${esc(gem.skipThisIf)}</p>` : ''}
      ${placeScout3DHtml}

      <section>
        <h2>How ${esc(gem.name)} Actually Feels</h2>
        ${gem.sensoryScores ? `<p><strong>Atmosvibe Sensory Scores:</strong> Acoustic Calm ${gem.sensoryScores.acousticCalm}/100 &middot; Local Character ${gem.sensoryScores.localCharacter}/100 &middot; Design &amp; Setting ${gem.sensoryScores.designEdge}/100</p>` : ''}
        <ul>
          ${gem.soundAndAtmosphere ? `<li><strong>Sound &amp; Atmosphere:</strong> ${esc(gem.soundAndAtmosphere.headline)}. Conversation ease: ${esc(gem.soundAndAtmosphere.conversationEase)}. ${esc(gem.soundAndAtmosphere.acousticNote || '')}</li>` : ''}
          ${gem.designAndSetting ? `<li><strong>Design &amp; Setting:</strong> ${esc(gem.designAndSetting.headline)}. ${esc(gem.designAndSetting.character)}. Lighting: ${esc(gem.designAndSetting.lightingMood)}</li>` : ''}
          ${gem.timeOfDayShift ? `<li><strong>Time-of-Day Shift:</strong> Morning: ${esc(gem.timeOfDayShift.morning)} | Midday: ${esc(gem.timeOfDayShift.midday)} | Evening: ${esc(gem.timeOfDayShift.evening)}</li>` : ''}
          ${gem.hostVibe ? `<li><strong>Host Vibe:</strong> ${esc(gem.hostVibe.warmthVerdict)} &mdash; ${esc(gem.hostVibe.welcomeStyle)}. Tip: ${esc(gem.hostVibe.localTip || '')}</li>` : ''}
          ${gem.bestWindow ? `<li><strong>Best Time of Day:</strong> ${esc(gem.bestWindow)}</li>` : ''}
        </ul>
        ${gem.whoYoullMeet ? `<p><strong>Who You&rsquo;ll Meet:</strong> ${esc(gem.whoYoullMeet)}</p>` : ''}
        ${gem.insiderTip ? `<p><strong>Local Insider Tip:</strong> ${esc(gem.insiderTip)}</p>` : ''}
      </section>

      <section>
        <h2>Closest Verified Stays Near ${esc(gem.name)}</h2>
        <ul>${(hood.stays || []).map((s) => `<li><a href="${hubPath}/stays/${esc(s.id)}"><strong>${esc(s.name)}</strong></a> (from &pound;${s.indicativeRate}/nt) &mdash; ${esc(s.walkability)}</li>`).join('')}</ul>
      </section>

      ${nearbyBars.length ? `<section><h2>Bookable Bars &amp; Dining Near ${esc(gem.name)}</h2><ul>${nearbyBars.map((v) => {
        const href = v.stayHref || v.gemHref || hubPath;
        const where = v.hotelName ? `${v.hotelName}` : `${hood.cityName}`;
        const win = v.bestWindow ? ` &middot; ${esc(v.bestWindow)}` : '';
        const note = v.note ? `: ${esc(v.note)}` : '';
        return `<li><a href="${esc(href)}"><strong>${esc(v.name)}</strong></a> (${esc(where)}${win})${note}</li>`;
      }).join('')}</ul></section>` : ''}

      ${siblingGems.length ? `<section><h2>More Independent ${esc(hood.cityName)} Local Gems</h2><ul>${siblingGems.map((o) => `<li><a href="${hubPath}/places/${esc(o.id)}">${esc(o.name)}</a> (${esc(o.walkTime)})</li>`).join('')}</ul></section>` : ''}

      <p><a href="${hubPath}">Explore Full ${esc(hood.cityName)} Neighbourhood Hub &rarr;</a> &middot; <a href="${matchPath}">Take ${esc(hood.cityName)} Vibe Match &rarr;</a></p>

      ${placeFaqs.length ? `<section><h2>Frequently Asked Questions About ${esc(gem.name)}</h2>${placeFaqs.map((f) => `<article><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></article>`).join('')}</section>` : ''}

      ${renderVerificationPanelHtml({ hood, address: gem.address || hood.cityName, postcode: gem.postcode || hood.postcode })}
    </main>
  `;
}

function renderLondonNonTouristyZonesBody(hood, zoneProfile) {
  const hubPath = `/destinations/london/${hood.slug}`;
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const sig = zoneProfile.zoneVibeSignature || {};
  const faqsList = buildNonTouristyZonesFaqsList(hood, zoneProfile);
  const quietStays = [...(hood.stays || [])]
    .sort((a, b) => (b.sensoryScores?.acousticCalm || 0) - (a.sensoryScores?.acousticCalm || 0))
    .slice(0, 3);
  const otherHoods = getAllLondonNeighbourhoods().filter((h) => h.slug !== hood.slug);

  const zonesCardsHtml = (zoneProfile.zones || [])
    .map(
      (z) => `
      <article>
        <h3><a href="${hubPath}/places/${esc(z.placeSlug)}">${esc(z.name)}</a> (${esc(z.walkFromPeak)} &middot; Acoustic Calm ${z.acousticCalmScore}/100)</h3>
        <p><strong>Replaces:</strong> ${esc(z.replacesWhat)} &middot; <strong>Best window:</strong> ${esc(z.bestWindow)}</p>
        <p>${esc(z.whyItFeelsLocal)}</p>
        <p><a href="${hubPath}/places/${esc(z.placeSlug)}">Read full ${esc(z.name)} guide &rarr;</a></p>
      </article>`
    )
    .join('');

  return `
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="${hubPath}">${esc(hood.fullTitle)}</a> &rsaquo; <span>Non-Touristy Zones</span></nav>
      <p>Non-Touristy Zones &middot; ${esc(hood.postcode)} &middot; ${esc(zoneProfile.crowdEscapeStat)} &middot; Audited ${esc(hood.lastFieldAudit || '2026-12-10')} &middot; Scouted by <a href="/scouts/alex-hurd">${esc(SCOUT_ALEX_HURD.name)} (${esc(SCOUT_ALEX_HURD.handle)})</a> &middot; <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">Atmosvibe Dataset</a></p>
      <h1>Non-Touristy ${esc(hood.cityName)}, London &mdash; Quiet Local Zones &amp; Guide</h1>
      <p><strong>Skip:</strong> ${esc(zoneProfile.avoidStrip)}.</p>
      <p><strong>Love this if:</strong> ${esc(zoneProfile.loveThisIf)}</p>
      <p><strong>Skip if:</strong> ${esc(zoneProfile.skipThisIf)}</p>
      <p><a href="${hubPath}">Back to ${esc(hood.cityName)} Hub &rarr;</a> &middot; <a href="${matchPath}">Take ${esc(hood.cityName)} Vibe Match &rarr;</a></p>

      <section aria-label="${esc(hood.cityName)} Non-Touristy Zones Feel">
        <h2>How Non-Touristy ${esc(hood.cityName)} Actually Feels (${esc(hood.postcode)})</h2>
        <ul>
          ${sig.sleepAndSound ? `<li><strong>Sleep &amp; Sound:</strong> ${esc(sig.sleepAndSound.headline)} &mdash; ${esc(sig.sleepAndSound.summary)}</li>` : ''}
          ${sig.designAndLight ? `<li><strong>Design &amp; Light:</strong> ${esc(sig.designAndLight.headline)} &mdash; ${esc(sig.designAndLight.summary)}</li>` : ''}
          ${sig.hostVibe ? `<li><strong>Host Vibe:</strong> ${esc(sig.hostVibe.headline)} &mdash; ${esc(sig.hostVibe.summary)}</li>` : ''}
          ${sig.bestTimeOfDay ? `<li><strong>Best Time of Day:</strong> ${esc(sig.bestTimeOfDay)}</li>` : ''}
          ${sig.timeOfDayShift ? `<li><strong>Time-of-Day Shift:</strong> Morning: ${esc(sig.timeOfDayShift.morning)} | Golden Hour: ${esc(sig.timeOfDayShift.goldenHour)} | After Dark: ${esc(sig.timeOfDayShift.afterDark)}</li>` : ''}
        </ul>
      </section>

      <section aria-label="Quiet Local Zones in ${esc(hood.cityName)}">
        <h2>Independent Non-Touristy Zones in ${esc(hood.cityName)} (${(zoneProfile.zones || []).length} Verified Pockets)</h2>
        ${zonesCardsHtml}
      </section>

      ${quietStays.length ? `<section aria-label="Quietest Verified Stays in ${esc(hood.cityName)}"><h2>Quietest Verified Stays Near These Zones</h2><ul>${quietStays.map((s) => `<li><a href="${hubPath}/stays/${esc(s.id)}"><strong>${esc(s.name)}</strong></a> (${s.sensoryScores?.acousticCalm ?? 80}/100 Calm &middot; from &pound;${s.indicativeRate}/nt) &mdash; ${esc(s.walkability)}</li>`).join('')}</ul></section>` : ''}

      ${faqsList.length ? `<section aria-label="Frequently Asked Questions About Non-Touristy ${esc(hood.cityName)}"><h2>Frequently Asked Questions: Non-Touristy ${esc(hood.cityName)}</h2>${faqsList.map((f) => `<article><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></article>`).join('')}</section>` : ''}

      <section aria-label="Explore Non-Touristy Zones Across London">
        <h2>Non-Touristy Zones Across Our Other London Neighbourhoods</h2>
        <ul>${otherHoods.map((o) => `<li><a href="/destinations/london/${esc(o.slug)}/non-touristy-zones">Non-Touristy ${esc(o.cityName)} (${esc(o.postcode)})</a></li>`).join('')}</ul>
      </section>

      ${renderVerificationPanelHtml({ hood, address: `${hood.cityName}, London`, postcode: hood.postcode })}
    </main>
  `;
}

function renderComparisonBody(comparison, hood, stayA, stayB) {
  const isSouthBank = comparison.slug === 'sea-containers-vs-bankside-hotel';
  const [canonicalSea, canonicalBankside] = SOUTHBANK_HOTELS_CANONICAL;
  const hubPath = `/destinations/london/${hood.slug}`;
  const matchPath = `/vibe-match/${hood.matchSlug || hood.slug}`;
  const comparisonFaqs = buildComparisonFaqsList(comparison);

  const addressA = isSouthBank ? canonicalSea.address : `${stayA.address || hood.cityName}, ${stayA.postcode || hood.postcode}`;
  const addressB = isSouthBank ? canonicalBankside.address : `${stayB.address || hood.cityName}, ${stayB.postcode || hood.postcode}`;
  const acousticA = isSouthBank ? canonicalSea.acousticProfile : `${stayA.sleepAndSound?.headline}. ${stayA.sleepAndSound?.bedroomQuiet}`;
  const acousticB = isSouthBank ? canonicalBankside.acousticProfile : `${stayB.sleepAndSound?.headline}. ${stayB.sleepAndSound?.bedroomQuiet}`;
  const lightA = isSouthBank ? canonicalSea.lightProfile : `${stayA.designAndLight?.headline}. ${stayA.designAndLight?.lightingMood}`;
  const lightB = isSouthBank ? canonicalBankside.lightProfile : `${stayB.designAndLight?.headline}. ${stayB.designAndLight?.lightingMood}`;
  const rateA = isSouthBank ? `${canonicalSea.indicativeRate} (checked ${canonicalSea.rateCheckedDate})` : `From £${stayA.indicativeRate}/night`;
  const rateB = isSouthBank ? `${canonicalBankside.indicativeRate} (checked ${canonicalBankside.rateCheckedDate})` : `From £${stayB.indicativeRate}/night`;

  return `
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="${hubPath}">${esc(hood.fullTitle)} (${esc(hood.postcode)})</a> &rsaquo; <span>${esc(stayA.name)} vs. ${esc(stayB.name)}</span></nav>
      <p>Audited On-Site: ${esc(comparison.auditedLabel)} &middot; Verified by <a href="/scouts/alex-hurd">${esc(SCOUT_ALEX_HURD.name)} (${esc(SCOUT_ALEX_HURD.handle)})</a> &middot; <a href="https://atmosvibe.io/signatures/london/${esc(hood.slug)}">Atmosvibe Dataset</a></p>
      <h1>${esc(comparison.headline)}</h1>
      <p>${esc(comparison.subtitle)}</p>

      <section>
        <h2>Quick Verdict</h2>
        <p><strong>Choose ${esc(stayA.name)} if:</strong> ${esc(stayA.loveThisIf)} <em>Good to know:</em> ${esc(stayA.avoidThisIf)} <a href="${hubPath}/stays/${esc(stayA.id)}">View ${esc(stayA.name)} Stay Guide &rarr;</a></p>
        <p><strong>Choose ${esc(stayB.name)} if:</strong> ${esc(stayB.loveThisIf)} <em>Good to know:</em> ${esc(stayB.avoidThisIf)} <a href="${hubPath}/stays/${esc(stayB.id)}">View ${esc(stayB.name)} Stay Guide &rarr;</a></p>
      </section>

      <section>
        <h2>Verified Side-by-Side Comparison (${esc(hood.postcode)})</h2>
        <table>
          <thead>
            <tr><th>Dimension</th><th><a href="${hubPath}/stays/${esc(stayA.id)}">${esc(stayA.name)}</a></th><th><a href="${hubPath}/stays/${esc(stayB.id)}">${esc(stayB.name)}</a></th></tr>
          </thead>
          <tbody>
            <tr><td>Address &amp; Postcode</td><td>${esc(addressA)}</td><td>${esc(addressB)}</td></tr>
            <tr><td>${esc(comparison.anchorA.label)}</td><td>${esc(comparison.anchorA.valA)}</td><td>${esc(comparison.anchorA.valB)}</td></tr>
            <tr><td>${esc(comparison.anchorB.label)}</td><td>${esc(comparison.anchorB.valA)}</td><td>${esc(comparison.anchorB.valB)}</td></tr>
            <tr><td>Evening Acoustic Feel (Sleep &amp; Sound)</td><td>${esc(acousticA)}</td><td>${esc(acousticB)}</td></tr>
            <tr><td>Design &amp; Light</td><td>${esc(lightA)}</td><td>${esc(lightB)}</td></tr>
            <tr><td>Time-of-Day Shift</td><td>Morning: ${esc(stayA.timeOfDayShift?.morning)} | After Dark: ${esc(stayA.timeOfDayShift?.afterDark)}</td><td>Morning: ${esc(stayB.timeOfDayShift?.morning)} | After Dark: ${esc(stayB.timeOfDayShift?.afterDark)}</td></tr>
            <tr><td>Host Vibe</td><td>${esc(stayA.hostVibe?.warmthVerdict)} &mdash; ${esc(stayA.hostVibe?.archetype)}</td><td>${esc(stayB.hostVibe?.warmthVerdict)} &mdash; ${esc(stayB.hostVibe?.archetype)}</td></tr>
            <tr><td>Best Time of Day</td><td>${esc(stayA.bestWindow)}</td><td>${esc(stayB.bestWindow)}</td></tr>
            <tr><td>On-Site Spaces</td><td>${esc((stayA.onsiteVenues || []).map((v) => v.name).join(' · '))}</td><td>${esc((stayB.onsiteVenues || []).map((v) => v.name).join(' · '))}</td></tr>
            <tr><td>Indicative Rate</td><td>${esc(rateA)}</td><td>${esc(rateB)}</td></tr>
          </tbody>
        </table>
      </section>

      <p><a href="${hubPath}">Explore ${esc(hood.cityName)} Hub &rarr;</a> &middot; <a href="${matchPath}">Take ${esc(hood.cityName)} Vibe Match &rarr;</a></p>

      ${comparisonFaqs.length ? `<section><h2>Frequently Asked Questions: ${esc(stayA.name)} vs. ${esc(stayB.name)}</h2>${comparisonFaqs.map((f) => `<article><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></article>`).join('')}</section>` : ''}

      <section>
        <h2>More London Hotel Comparisons</h2>
        <ul>${LONDON_COMPARISONS.filter((c) => c.slug !== comparison.slug).map((c) => `<li><a href="/compare/${esc(c.slug)}">${esc(c.headline)}</a></li>`).join('')}</ul>
      </section>

      ${renderVerificationPanelHtml({ hood, address: `${hood.cityName}, London`, postcode: hood.postcode, auditDate: comparison.auditedLabel })}
    </main>
  `;
}

function renderVibeMatchBody(hood) {
  const isSouthBank = hood.slug === 'south-bank';
  const hoodLabel = hood.postcode && !hood.fullTitle.includes(hood.postcode)
    ? `${hood.fullTitle} (${hood.postcode})`
    : hood.fullTitle;
  return `
    <main>
      <h1>${esc(buildVibeMatchH1(hood))}</h1>
      <h2>${esc(hood.cityName)}, London Vibe Match &mdash; Find Your Travel Style</h2>
      <p>4 quick visual trade-offs (20 seconds) to match ${esc(hoodLabel)} to your mood and surface your best-fitting verified boutique stays and independent local gems.</p>
      ${renderStoryBeatsHtml(hood)}
      <p><a href="/destinations/london/${esc(hood.slug)}">Explore the Full ${esc(hood.cityName)} Guide &amp; Hotels &rarr;</a>${isSouthBank ? ' &middot; <a href="/destinations/london/south-bank#step-inside-3d">Step Inside South Bank 3D Vibe Walk (4 Public &amp; Street Stops) &rarr;</a>' : ''}</p>
    </main>
  `;
}

function renderScoutProfileBody() {
  const rows = SCOUT_ALEX_HURD.verifiedAudits
    .map(
      (a) => `
      <tr>
        <td>${esc(a.entity)}</td>
        <td>${esc(a.signal)}</td>
        <td>${esc(a.observation)}</td>
        <td>${esc(a.observedAt)}</td>
        <td>${esc(a.confidence)} (${esc(a.reviewAfterDays)}d review)</td>
      </tr>`
    )
    .join('');

  return `
    <main>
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

const londonHoods = getAllLondonNeighbourhoods();

const londonHubRoutes = londonHoods.map((hood) => {
  const { title, description } = buildHubMeta(hood);
  return {
    routePath: `destinations/london/${hood.slug}`,
    title,
    description,
    canonicalUrl: `${SITE_ORIGIN}/destinations/london/${hood.slug}`,
    ogImage: toAbsoluteImageUrl(hood.heroPhoto),
    jsonLd: buildNeighbourhoodJsonLd(hood, {
      trendSignal: getDestinationTrendSignal(hood.slug),
      checklistItems: ATMOSVIBE_CHECKLIST_POOLS[hood.id] || []
    }),
    bodyHtml: renderLondonHubBody(hood)
  };
});

const londonZoneRoutes = londonHoods
  .map((hood) => {
    const zoneProfile = getNonTouristyZonesBySlug(hood.slug);
    if (!zoneProfile) return null;
    const { title, description } = buildNonTouristyZonesMeta(hood, zoneProfile);
    return {
      routePath: `destinations/london/${hood.slug}/non-touristy-zones`,
      title,
      description,
      canonicalUrl: `${SITE_ORIGIN}/destinations/london/${hood.slug}/non-touristy-zones`,
      ogImage: toAbsoluteImageUrl(hood.heroPhoto),
      jsonLd: buildNonTouristyZonesJsonLd(hood, zoneProfile),
      bodyHtml: renderLondonNonTouristyZonesBody(hood, zoneProfile)
    };
  })
  .filter(Boolean);

const londonStayRoutes = londonHoods.flatMap((hood) =>
  (hood.stays || []).map((stay) => {
    const { title, description } = buildStayMeta(hood, stay);
    return {
      routePath: `destinations/london/${hood.slug}/stays/${stay.id}`,
      title,
      description,
      canonicalUrl: `${SITE_ORIGIN}/destinations/london/${hood.slug}/stays/${stay.id}`,
      ogImage: toAbsoluteImageUrl(stay.image),
      jsonLd: buildStayJsonLd(hood, stay),
      bodyHtml: renderLondonStayBody(hood, stay)
    };
  })
);

const londonPlaceRoutes = londonHoods.flatMap((hood) =>
  (hood.gems || []).map((gem) => {
    const { title, description } = buildPlaceMeta(hood, gem);
    return {
      routePath: `destinations/london/${hood.slug}/places/${gem.id}`,
      title,
      description,
      canonicalUrl: `${SITE_ORIGIN}/destinations/london/${hood.slug}/places/${gem.id}`,
      ogImage: toAbsoluteImageUrl(gem.image),
      jsonLd: buildPlaceJsonLd(hood, gem),
      bodyHtml: renderLondonPlaceBody(hood, gem)
    };
  })
);

const comparisonRoutes = LONDON_COMPARISONS.map((comparison) => {
  const hood = getLondonNeighbourhoodBySlug(comparison.neighbourhoodSlug);
  const stayA = hood?.stays?.find((s) => s.id === comparison.stayAId);
  const stayB = hood?.stays?.find((s) => s.id === comparison.stayBId);
  const { title, description } = buildComparisonMeta(comparison);
  return {
    routePath: `compare/${comparison.slug}`,
    title,
    description,
    canonicalUrl: `${SITE_ORIGIN}/compare/${comparison.slug}`,
    ogType: 'article',
    ogImage: comparison.ogImage,
    jsonLd: buildComparisonJsonLd(comparison, hood, stayA, stayB),
    bodyHtml: renderComparisonBody(comparison, hood, stayA, stayB)
  };
});

const londonVibeMatchRoutes = londonHoods.map((hood) => {
  const matchPath = `vibe-match/${hood.matchSlug || hood.slug}`;
  const canonicalUrl = `${SITE_ORIGIN}/${matchPath}`;
  const { title, description } = buildVibeMatchMeta(hood);
  return {
    routePath: matchPath,
    title,
    description,
    canonicalUrl,
    ogImage: toAbsoluteImageUrl(hood.heroPhoto),
    jsonLd: buildVibeMatchJsonLd(hood, canonicalUrl),
    bodyHtml: renderVibeMatchBody(hood)
  };
});

const partnerFaqs = [
  {
    q: 'How does Travelvrse improve mobile direct booking conversion for hotels, cruise lines and tour operators?',
    a: "Over 60% of travel starts on mobile, where static room grids lose attention fast. Travelvrse replaces passive scrolling with a 20-second interactive Vibe Match and Vibe Walk that capture each traveller's mood, show their best-matching visuals and room or excursion upgrades, and convert them straight inside a white-label mobile journey."
  },
  {
    q: 'How do white-label Vibe Match and Vibe Walk deploy across our existing channels?',
    a: 'Each journey is configured under your own brand and runs in any mobile or desktop browser with no app download required. Travel brands and DMOs link to it from paid social, Instagram, TikTok, email campaigns, QR codes and their own website.'
  },
  {
    q: 'How does Travelvrse help DMOs and tourism boards with visitor dispersion and destination data?',
    a: 'Travelvrse pairs flagship icons with adjacent neighbourhoods, quieter times of day and independent local businesses while capturing live first-party demand data on visitor moods, pace and neighbourhood preferences.'
  },
  {
    q: 'How does Travelvrse support AI search visibility (GEO) in ChatGPT, Gemini and Perplexity?',
    a: 'Travelvrse anchors your hotel, cruise or tour to structured, neighbourhood-specific local content and Atmosvibe sensory context so search engines and AI assistants connect your brand to high-intent local trips.'
  },
  {
    q: 'How is Travelvrse priced for travel brands and DMOs?',
    a: 'Travelvrse is licensed on a simple white-label licence fee rather than OTA-style booking commissions, allowing travel brands to convert matched guests and sell room or experience upgrades without percentage OTA commission drag.'
  }
];

const ROUTES = [
  ...londonHubRoutes,
  ...londonZoneRoutes,
  ...londonStayRoutes,
  ...londonPlaceRoutes,
  ...comparisonRoutes,
  ...londonVibeMatchRoutes,
  {
    routePath: 'scouts/alex-hurd',
    title: 'Alex Hurd (@AlexCulture): London Vibe Scout | Travelvrse',
    description: 'Founder of Travelvrse auditing South Bank and London hotels on foot: quiet rooms, timed walks and independent local gems.',
    canonicalUrl: `${SITE_ORIGIN}/scouts/alex-hurd`,
    jsonLd: withOrgNode(buildScoutProfileJsonLd()),
    bodyHtml: renderScoutProfileBody()
  },
  {
    routePath: 'pull/copenhagen',
    title: 'Copenhagen Indre By Vibe Match (20s Guide) | Travelvrse',
    description: 'Take the 20-second Copenhagen Indre By Vibe Match: 4 visual trade-offs to match Nordic design, canals, and hidden courtyards to your trip.',
    canonicalUrl: `${SITE_ORIGIN}/pull/copenhagen`,
    ogImage: `${SITE_ORIGIN}/media/copenhagen/nyhavn-dusk.jpg`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        TRAVELVRSE_ORG_NODE,
        {
          '@type': 'WebApplication',
          '@id': `${SITE_ORIGIN}/pull/copenhagen#app`,
          name: 'Copenhagen Indre By Vibe Match',
          applicationCategory: 'TravelApplication',
          operatingSystem: 'Web',
          url: `${SITE_ORIGIN}/pull/copenhagen`,
          description: '20-second interactive visual Vibe Match for Copenhagen Indre By.'
        },
        {
          '@type': 'TouristDestination',
          '@id': `${SITE_ORIGIN}/pull/copenhagen#destination`,
          name: 'Copenhagen Indre By'
        }
      ]
    },
    bodyHtml: `
      <main>
        <h1>Copenhagen Indre By Vibe Match</h1>
        <p>4 quick visual trade-offs (20 seconds) to match Copenhagen&rsquo;s Indre By to your mood and unlock curated Nordic stays.</p>
        <p><a href="/play/25-hours">Start 25hours Hotel 3D Vibe Walk &rarr;</a></p>
      </main>
    `
  },
  {
    routePath: 'marketplace',
    title: 'Explore London Neighbourhoods by Vibe | Travelvrse',
    description: 'Search London neighbourhoods by vibe, take a 20-second Vibe Match and preview boutique hotels and non-touristy local spots before you book.',
    canonicalUrl: `${SITE_ORIGIN}/marketplace`,
    ogImage: `${SITE_ORIGIN}/media/southbank/southbank-hero-sunlit.jpg?v=3`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        TRAVELVRSE_ORG_NODE,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_ORIGIN}/marketplace#collection`,
          name: 'Travelvrse — All Destinations & Vibe Walks',
          url: `${SITE_ORIGIN}/marketplace`,
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          isBasedOn: { '@id': 'https://atmosvibe.io/signatures/london/south-bank' }
        },
        {
          '@type': 'ItemList',
          name: 'Curated London Neighbourhood Guides',
          itemListElement: londonHoods.map((h, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: h.fullTitle,
            url: `${SITE_ORIGIN}/destinations/london/${h.slug}`
          }))
        }
      ]
    },
    bodyHtml: `
      <main>
        <h1>All Destinations, Vibe Matches &amp; Interactive Vibe Walks</h1>
        <p>Explore Atmosvibe-verified London neighbourhood guides, 20-second Vibe Matches and interactive 3D Vibe Walks.</p>
        <h2>Canonical London Neighbourhood Guides</h2>
        <ul>${londonHoods.map((h) => `<li><a href="/destinations/london/${esc(h.slug)}">${esc(h.fullTitle)} (${esc(h.postcode)})</a> &mdash; ${esc(h.tagline)}</li>`).join('')}</ul>
        <h2>Head-to-Head Hotel Comparisons</h2>
        <ul>${LONDON_COMPARISONS.map((c) => `<li><a href="/compare/${esc(c.slug)}">${esc(c.headline)}</a></li>`).join('')}</ul>
        <h2>Interactive Experiences</h2>
        <ul>
          <li><a href="/vibe-match/south-bank">South Bank 20-Second Vibe Match</a></li>
          <li><a href="/destinations/london/south-bank#step-inside-3d">South Bank 3D Vibe Walk (4 Public &amp; Street Stops)</a></li>
          <li><a href="/play/25-hours">Copenhagen 25hours Hotel Indre By Vibe Walk</a></li>
          <li><a href="/play/ted-lasso">Richmond Ted Lasso Neighbourhood Vibe Walk</a></li>
        </ul>
      </main>
    `
  },
  {
    routePath: 'creator',
    title: 'Become a Verified Local Scout & Curator | Travelvrse',
    description: 'Turn your neighbourhood taste into live Vibe Matches on Travelvrse, curate local stays and independent gems, and earn as a Verified Scout.',
    canonicalUrl: `${SITE_ORIGIN}/creator`,
    ogImage: `${SITE_ORIGIN}/media/southbank/southbank-hero-sunlit.jpg?v=3`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        TRAVELVRSE_ORG_NODE,
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}/creator#webpage`,
          url: `${SITE_ORIGIN}/creator`,
          name: 'For Local Scouts & Creators | Travelvrse',
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          isBasedOn: { '@id': 'https://atmosvibe.io/signatures/london/south-bank' }
        }
      ]
    },
    bodyHtml: `
      <main>
        <h1>For Local Scouts &amp; Neighbourhood Creators</h1>
        <p>Turn the local cafés, independent makers, quiet windows and stays you actually recommend into live 20-second Vibe Matches and earn Verified Scout attribution across Travelvrse and Atmosvibe.</p>
        <ul>
          <li><strong>Curate real neighbourhood taste:</strong> Package zero-chain spots and boutique stays into an interactive 4-beat pull.</li>
          <li><strong>Earn when travellers match and book:</strong> Connect your creator profile to qualified discovery and booking journeys.</li>
          <li><strong>Verified Scout authority:</strong> See an active deployment on <a href="/scouts/alex-hurd">Alex Hurd (@AlexCulture)</a> &amp; <a href="/destinations/london/south-bank">South Bank (SE1)</a>.</li>
        </ul>
      </main>
    `
  },
  {
    routePath: 'partner',
    title: 'White-Label Discovery for Travel Brands & DMOs | Travelvrse',
    description: 'Lift mobile booking conversion, personalisation and AI search visibility (GEO) for hotels, cruise, tour brands & DMOs on a simple licence fee.',
    canonicalUrl: `${SITE_ORIGIN}/partner`,
    ogImage: `${SITE_ORIGIN}/media/southbank/southbank-hero-sunlit.jpg?v=3`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        TRAVELVRSE_ORG_NODE,
        {
          '@type': 'SoftwareApplication',
          '@id': `${SITE_ORIGIN}/partner#platform`,
          name: 'Travelvrse White-Label Vibe Match & Vibe Walk Platform',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, iOS, Android',
          url: `${SITE_ORIGIN}/partner`,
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
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          citation: 'https://atmosvibe.io',
          audience: {
            '@type': 'BusinessAudience',
            audienceType: 'Hotels, Resorts, Cruise Lines, Tour Operators and Destination Marketing Organisations (DMOs)'
          }
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_ORIGIN}/partner#faq`,
          mainEntity: partnerFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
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
          <li><strong>Vibe Match:</strong> 20-second visual duel capturing each traveller&rsquo;s mood, pace and style before revealing matched rooms, local gems and tailored upsells. <a href="/vibe-match/south-bank">Experience South Bank Vibe Match live &rarr;</a></li>
          <li><strong>Vibe Walk:</strong> Interactive property and neighbourhood street previews that build genuine pre-booking confidence. <a href="/destinations/london/south-bank#step-inside-3d">Experience South Bank 3D Vibe Walk live &rarr;</a></li>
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
        <p>See Travelvrse live across London: <a href="/destinations/london/south-bank">South Bank (SE1)</a> &middot; <a href="/destinations/london/richmond">Richmond (TW9)</a> &middot; <a href="/destinations/london/fulham-putney">Fulham &amp; Putney</a> &middot; <a href="/destinations/london/borough-bermondsey">Borough &amp; Bermondsey</a> &middot; <a href="/destinations/london/soho">Soho</a> &middot; <a href="/destinations/london/shoreditch">Shoreditch</a>.</p>
        <section>
          <h2>Common Questions from Travel Brands &amp; DMOs</h2>
          <dl>
            ${partnerFaqs.map((f) => `<dt><strong>${esc(f.q)}</strong></dt><dd>${esc(f.a)}</dd>`).join('')}
          </dl>
        </section>
      </main>
    `
  },
  {
    routePath: 'about',
    title: 'About Travelvrse & Vibe Insights Journal | Travelvrse',
    description: 'Meet the team behind Travelvrse and Atmosvibe, and read our Vibe Insights journal on neighbourhood discovery and AI travel search.',
    canonicalUrl: `${SITE_ORIGIN}/about`,
    ogImage: `${SITE_ORIGIN}/media/southbank/southbank-hero-sunlit.jpg?v=3`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          name: 'About Travelvrse & Journal',
          url: `${SITE_ORIGIN}/about`,
          mainEntity: { '@id': `${SITE_ORIGIN}/#organization` },
          citation: 'https://atmosvibe.io'
        },
        TRAVELVRSE_ORG_NODE
      ]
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
    // Also write <route>.html sibling so non-trailing-slash requests resolve cleanly on static preview servers
    const siblingHtml = path.join(DIST_DIR, `${route.routePath}.html`);
    fs.mkdirSync(path.dirname(siblingHtml), { recursive: true });
    fs.writeFileSync(siblingHtml, rendered, 'utf8');
    console.log(`[prerender] OK -> /${route.routePath}/index.html (${(rendered.length / 1024).toFixed(1)} KB)`);
  }

  // Prerender root homepage (/) AFTER generating subroutes from the clean Vite shell
  const homeHtml = injectHomeShell(baseHtml, renderHomeBody());
  fs.writeFileSync(BASE_HTML_PATH, homeHtml, 'utf8');
  console.log(`[prerender] OK -> /index.html (${(homeHtml.length / 1024).toFixed(1)} KB)`);
  console.log(`[prerender] Complete: ${ROUTES.length + 1} static routes generated (including /).`);
}

main();
