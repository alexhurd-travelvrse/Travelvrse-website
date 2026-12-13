/**
 * Unified Pure-ESM Lookup & Schema.org JSON-LD Builders (Travelvrse)
 * Shared 1:1 between React pages (react-helmet-async) and build-time static prerendering (scripts/prerender.mjs).
 *
 * Strictly enforces docs/SEO_GEO_DOMAIN_DELINEATION.md:
 *  - ZERO @type: "Dataset" emitted on travelvrse.com
 *  - ZERO sameAs between Travelvrse and Atmosvibe Organization nodes
 *  - isBasedOn placed strictly on WebPage / Article (CreativeWork), never on TouristDestination or Hotel
 */

import { ATMOSVIBE_NEIGHBOURHOODS } from './atmosvibeNeighbourhoods.js';
import { ATMOSVIBE_CHECKLIST_POOLS } from './atmosvibeChecklists.js';
import { getDestinationTrendSignal } from './atmosvibeTrendSignals.js';
import { SCOUT_ALEX_HURD, SITE_ORIGIN, ATMOSVIBE_ORIGIN } from './southBankCanonicalData.js';

export const LONDON_HUB_SLUGS = [
  'south-bank',
  'richmond',
  'fulham-putney',
  'borough-bermondsey',
  'soho',
  'shoreditch'
];

export function getAllLondonNeighbourhoods() {
  return LONDON_HUB_SLUGS
    .map((slug) => getLondonNeighbourhoodBySlug(slug))
    .filter(Boolean);
}

export function getLondonNeighbourhoodBySlug(slug) {
  if (!slug) return null;
  const clean = String(slug).toLowerCase().trim();
  if (clean === 'south-bank' || clean === 'southbank') {
    return ATMOSVIBE_NEIGHBOURHOODS.southbank;
  }
  if (ATMOSVIBE_NEIGHBOURHOODS[clean] && ATMOSVIBE_NEIGHBOURHOODS[clean].citySlug === 'london') {
    return ATMOSVIBE_NEIGHBOURHOODS[clean];
  }
  return (
    Object.values(ATMOSVIBE_NEIGHBOURHOODS).find(
      (h) => h?.citySlug === 'london' && (h.slug === clean || h.neighbourhoodSlug === clean || h.id === clean)
    ) || null
  );
}

export function getStayBySlug(hoodSlug, stayId) {
  const hood = getLondonNeighbourhoodBySlug(hoodSlug);
  if (!hood) return { hood: null, stay: null };
  const stay = (hood.stays || []).find((s) => s.id === stayId) || null;
  return { hood, stay };
}

export function getPlaceBySlug(hoodSlug, gemId) {
  const hood = getLondonNeighbourhoodBySlug(hoodSlug);
  if (!hood) return { hood: null, gem: null };
  const gem = (hood.gems || []).find((g) => g.id === gemId) || null;
  return { hood, gem };
}

export function buildNeighbourhoodFaqsList(hood) {
  if (!hood) return [];
  const topGemNames = (hood.gems || []).slice(0, 3).map((g) => g.name).join(', ');
  const conversationalFaq = {
    q: `What is vibey in ${hood.cityName}, London (${hood.postcode}) right now?`,
    a: `${hood.tagline} Standout independent local gems right now include ${topGemNames || `${hood.cityName}'s zero-chain streets and local spots`}, paired with boutique stays verified on foot by Travelvrse.`
  };
  const quizFaqs = (hood.localVibeQuiz || []).map((q) => ({
    q: q.question,
    a: q.insiderReveal
  }));
  return [conversationalFaq, ...(hood.faqs || []), ...quizFaqs];
}

export function buildNeighbourhoodJsonLd(hood, { trendSignal = null, checklistItems = null } = {}) {
  if (!hood) return null;
  const canonicalUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const trend = trendSignal || getDestinationTrendSignal(hood.slug);
  const checklist = checklistItems || ATMOSVIBE_CHECKLIST_POOLS[hood.id] || [];
  const faqsList = buildNeighbourhoodFaqsList(hood);
  const title = `What's Vibing in ${hood.fullTitle} — Local Gems, Stays & Insider Guide (2026) | Travelvrse`;
  const description = `Discover what is vibey in ${hood.cityName}, London (${hood.postcode}): ${hood.tagline} Field-checked local gems, boutique stays, walks and Atmosvibe verified neighbourhood guide.`;
  const dateModified = trend?.auditDate || hood.lastFieldAudit || '2026-12-10';

  const stayNodes = (hood.stays || []).map((s) => {
    const stayUrl = `${canonicalUrl}/stays/${s.id}`;
    const props = [
      s.sleepAndSound && { '@type': 'PropertyValue', name: 'Sleep & Sound', value: s.sleepAndSound.headline },
      s.designAndLight && { '@type': 'PropertyValue', name: 'Design & Light', value: s.designAndLight.headline },
      s.hostVibe && { '@type': 'PropertyValue', name: 'Host Vibe', value: `${s.hostVibe.archetype} — ${s.hostVibe.warmthVerdict}` },
      s.bestWindow && { '@type': 'PropertyValue', name: 'Best Time of Day', value: s.bestWindow },
      s.timeOfDayShift && { '@type': 'PropertyValue', name: 'Time-of-Day Shift', value: `${s.timeOfDayShift.morning} | ${s.timeOfDayShift.afterDark}` }
    ].filter(Boolean);

    return {
      '@type': 'Hotel',
      '@id': `${stayUrl}#hotel`,
      name: s.name,
      description: `${s.bestFor}. ${s.loveThisIf}`,
      url: stayUrl,
      ...(s.officialUrl ? { sameAs: [s.officialUrl] } : {}),
      priceRange: `From £${s.indicativeRate}/night`,
      image: `${SITE_ORIGIN}${s.image}`,
      containedInPlace: { '@id': `${canonicalUrl}#destination` },
      ...(s.address
        ? {
            address: {
              '@type': 'PostalAddress',
              streetAddress: s.address,
              addressLocality: 'London',
              postalCode: s.postcode || hood.postcode,
              addressCountry: 'GB'
            }
          }
        : {}),
      ...(props.length > 0 ? { additionalProperty: props } : {})
    };
  });

  const gemNodes = (hood.gems || []).map((g) => {
    const placeUrl = `${canonicalUrl}/places/${g.id}`;
    const props = [
      g.soundAndAtmosphere && { '@type': 'PropertyValue', name: 'Sound & Atmosphere', value: g.soundAndAtmosphere.headline },
      g.designAndSetting && { '@type': 'PropertyValue', name: 'Design & Setting', value: g.designAndSetting.headline },
      g.hostVibe && { '@type': 'PropertyValue', name: 'Host Vibe', value: `${g.hostVibe.welcomeStyle} — ${g.hostVibe.warmthVerdict}` },
      g.bestWindow && { '@type': 'PropertyValue', name: 'Best Time of Day', value: g.bestWindow }
    ].filter(Boolean);

    return {
      '@type': g.schemaType || 'TouristAttraction',
      '@id': `${placeUrl}#place`,
      name: g.name,
      description: g.desc,
      url: placeUrl,
      image: `${SITE_ORIGIN}${g.image}`,
      containedInPlace: { '@id': `${canonicalUrl}#destination` },
      ...(g.address
        ? {
            address: {
              '@type': 'PostalAddress',
              streetAddress: g.address,
              addressLocality: 'London',
              postalCode: g.postcode || hood.postcode,
              addressCountry: 'GB'
            }
          }
        : {}),
      ...(props.length > 0 ? { additionalProperty: props } : {})
    };
  });

  const tourNodes = (hood.tours || []).map((t) => ({
    '@type': 'TouristTrip',
    '@id': `${canonicalUrl}#tour-${t.id}`,
    name: t.name,
    description: t.whyShort,
    touristType: t.category,
    ...(t.price
      ? {
          offers: {
            '@type': 'Offer',
            price: String(t.price),
            priceCurrency: 'GBP'
          }
        }
      : {})
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: canonicalUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        dateModified,
        about: { '@id': `${canonicalUrl}#destination` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'TouristDestination',
        '@id': `${canonicalUrl}#destination`,
        name: hood.fullTitle,
        description,
        url: canonicalUrl,
        image: `${SITE_ORIGIN}${hood.heroPhoto}`,
        ...(hood.geo
          ? {
              geo: {
                '@type': 'GeoCoordinates',
                latitude: hood.geo.latitude,
                longitude: hood.geo.longitude
              }
            }
          : {}),
        containedInPlace: {
          '@type': 'City',
          name: 'London',
          sameAs: 'https://www.wikidata.org/wiki/Q84'
        }
      },
      ...stayNodes,
      ...gemNodes,
      ...tourNodes,
      {
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#vibe-checklist`,
        name: `${hood.fullTitle} Local Rituals & Vibe Checklist`,
        itemListElement: checklist.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: c.title,
          description: `${c.timeWindow} (${c.walkFromAnchor}): ${c.why}`
        }))
      },
      ...(faqsList.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: faqsList.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}

export function buildStayJsonLd(hood, stay) {
  if (!hood || !stay) return null;
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const stayUrl = `${hubUrl}/stays/${stay.id}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const trend = getDestinationTrendSignal(hood.slug);
  const dateModified = trend?.auditDate || hood.lastFieldAudit || '2026-12-10';

  const additionalProps = [
    stay.sleepAndSound && {
      '@type': 'PropertyValue',
      name: 'Sleep & Sound',
      value: `${stay.sleepAndSound.headline}. ${stay.sleepAndSound.bedroomQuiet}`
    },
    stay.designAndLight && {
      '@type': 'PropertyValue',
      name: 'Design & Light',
      value: `${stay.designAndLight.headline}. ${stay.designAndLight.materials}`
    },
    stay.timeOfDayShift && {
      '@type': 'PropertyValue',
      name: 'Time-of-Day Shift',
      value: `${stay.timeOfDayShift.morning} | ${stay.timeOfDayShift.goldenHour} | ${stay.timeOfDayShift.afterDark}`
    },
    stay.hostVibe && {
      '@type': 'PropertyValue',
      name: 'Host Vibe',
      value: `${stay.hostVibe.archetype} — ${stay.hostVibe.warmthVerdict}`
    },
    stay.bestWindow && {
      '@type': 'PropertyValue',
      name: 'Best Time of Day',
      value: stay.bestWindow
    },
    stay.sixtyMetrePairing && {
      '@type': 'PropertyValue',
      name: '60-Metre Local Pairing',
      value: stay.sixtyMetrePairing
    }
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${stayUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: stay.name, item: stayUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${stayUrl}#webpage`,
        url: stayUrl,
        name: `${stay.name} Vibe Signature — Sleep & Sound, Design & Rates | Travelvrse`,
        description: `${stay.bestFor} in ${hood.fullTitle}. ${stay.loveThisIf}`,
        dateModified,
        about: { '@id': `${stayUrl}#hotel` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'Hotel',
        '@id': `${stayUrl}#hotel`,
        name: stay.name,
        description: `${stay.bestFor}. ${stay.loveThisIf} Honest trade-off: ${stay.avoidThisIf}`,
        url: stayUrl,
        ...(stay.officialUrl ? { sameAs: [stay.officialUrl] } : {}),
        image: `${SITE_ORIGIN}${stay.image}`,
        priceRange: `From £${stay.indicativeRate}/night`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: stay.address || hood.cityName,
          addressLocality: 'London',
          postalCode: stay.postcode || hood.postcode,
          addressCountry: 'GB'
        },
        containedInPlace: {
          '@type': 'TouristDestination',
          '@id': `${hubUrl}#destination`,
          name: hood.fullTitle
        },
        amenityFeature: (stay.onsiteVenues || []).map((v) => ({
          '@type': 'LocationFeatureSpecification',
          name: v.name,
          value: true
        })),
        additionalProperty: additionalProps
      },
      ...(stay.faqs?.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${stayUrl}#faq`,
              mainEntity: stay.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}

export function buildPlaceJsonLd(hood, gem) {
  if (!hood || !gem) return null;
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const placeUrl = `${hubUrl}/places/${gem.id}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  const trend = getDestinationTrendSignal(hood.slug);
  const dateModified = trend?.auditDate || hood.lastFieldAudit || '2026-12-10';

  const additionalProps = [
    gem.soundAndAtmosphere && {
      '@type': 'PropertyValue',
      name: 'Sound & Atmosphere',
      value: `${gem.soundAndAtmosphere.headline}. ${gem.soundAndAtmosphere.conversationEase}`
    },
    gem.designAndSetting && {
      '@type': 'PropertyValue',
      name: 'Design & Setting',
      value: `${gem.designAndSetting.headline}. ${gem.designAndSetting.character}`
    },
    gem.timeOfDayShift && {
      '@type': 'PropertyValue',
      name: 'Time-of-Day Shift',
      value: `${gem.timeOfDayShift.morning} | ${gem.timeOfDayShift.midday} | ${gem.timeOfDayShift.evening}`
    },
    gem.hostVibe && {
      '@type': 'PropertyValue',
      name: 'Host Vibe',
      value: `${gem.hostVibe.welcomeStyle} — ${gem.hostVibe.warmthVerdict}`
    },
    gem.bestWindow && {
      '@type': 'PropertyValue',
      name: 'Best Time of Day',
      value: gem.bestWindow
    },
    gem.insiderTip && {
      '@type': 'PropertyValue',
      name: 'Local Insider Tip',
      value: gem.insiderTip
    }
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${placeUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: gem.name, item: placeUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${placeUrl}#webpage`,
        url: placeUrl,
        name: `${gem.name} Vibe Signature — ${hood.cityName} Insider Guide | Travelvrse`,
        description: `${gem.desc} Best window: ${gem.bestWindow}.`,
        dateModified,
        about: { '@id': `${placeUrl}#place` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': gem.schemaType || 'TouristAttraction',
        '@id': `${placeUrl}#place`,
        name: gem.name,
        description: `${gem.desc} Best window: ${gem.bestWindow}. Insider tip: ${gem.insiderTip}`,
        url: placeUrl,
        image: `${SITE_ORIGIN}${gem.image}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: gem.address || hood.cityName,
          addressLocality: 'London',
          postalCode: gem.postcode || hood.postcode,
          addressCountry: 'GB'
        },
        containedInPlace: {
          '@type': 'TouristDestination',
          '@id': `${hubUrl}#destination`,
          name: hood.fullTitle
        },
        additionalProperty: additionalProps
      },
      ...(gem.faqs?.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${placeUrl}#faq`,
              mainEntity: gem.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }
          ]
        : [])
    ]
  };
}

export function buildComparisonJsonLd(comparison, hood, stayA, stayB) {
  if (!comparison || !hood || !stayA || !stayB) return null;
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const compareUrl = `${SITE_ORIGIN}/compare/${comparison.slug}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${compareUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: hood.fullTitle, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: `${stayA.name} vs ${stayB.name}`, item: compareUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${compareUrl}#webpage`,
        url: compareUrl,
        name: comparison.metaTitle,
        description: comparison.metaDescription,
        about: { '@id': `${compareUrl}#article` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'Article',
        '@id': `${compareUrl}#article`,
        headline: comparison.headline,
        description: comparison.metaDescription,
        url: compareUrl,
        datePublished: '2026-11-18',
        dateModified: '2026-12-10',
        author: { '@id': SCOUT_ALEX_HURD.id },
        publisher: { '@type': 'Organization', name: 'Travelvrse', url: SITE_ORIGIN },
        isBasedOn: { '@id': sigUrl },
        about: [
          { '@type': 'Hotel', '@id': `${hubUrl}/stays/${stayA.id}#hotel`, name: stayA.name, url: `${hubUrl}/stays/${stayA.id}` },
          { '@type': 'Hotel', '@id': `${hubUrl}/stays/${stayB.id}#hotel`, name: stayB.name, url: `${hubUrl}/stays/${stayB.id}` }
        ]
      },
      {
        '@type': 'Person',
        '@id': SCOUT_ALEX_HURD.id,
        name: SCOUT_ALEX_HURD.name,
        url: SCOUT_ALEX_HURD.url,
        jobTitle: SCOUT_ALEX_HURD.role
      }
    ]
  };
}

export function buildVibeMatchJsonLd(hood, matchUrl) {
  const hubUrl = `${SITE_ORIGIN}/destinations/london/${hood.slug}`;
  const sigUrl = `${ATMOSVIBE_ORIGIN}/signatures/london/${hood.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${matchUrl}#webpage`,
        url: matchUrl,
        name: `${hood.fullTitle} Vibe Match — Feel the Place Before You Book | Travelvrse`,
        about: { '@id': `${matchUrl}#app` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isBasedOn: { '@id': sigUrl }
      },
      {
        '@type': 'WebApplication',
        '@id': `${matchUrl}#app`,
        name: `${hood.cityName}, London Vibe Match`,
        applicationCategory: 'TravelApplication',
        operatingSystem: 'Web',
        url: matchUrl,
        description: `20-second interactive visual Vibe Match for ${hood.fullTitle}.`
      },
      {
        '@type': 'TouristDestination',
        '@id': `${hubUrl}#destination`,
        name: hood.fullTitle,
        url: hubUrl
      }
    ]
  };
}
