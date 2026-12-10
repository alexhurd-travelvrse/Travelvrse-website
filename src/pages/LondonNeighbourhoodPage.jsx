import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Box, ChevronLeft, ChevronRight, HelpCircle, MapPin, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import VibeChecklistCard from '../components/VibeChecklistCard';
import VibeConfirmationBoard from '../components/VibeConfirmationBoard';
import InlineVibeMatchTeaser from '../components/InlineVibeMatchTeaser';
import { ATMOSVIBE_AXES, ATMOSVIBE_NEIGHBOURHOODS } from '../data/atmosvibeNeighbourhoods';
import { getDestinationTrendSignal } from '../data/atmosvibeTrendSignals';
import { computeTripDates, getDefaultTripContext, loadPortableVibeProfile, savePortableTripContext } from '../services/vibeProfileStore';
import { fetchLiveLondonNuiteeFeeds } from '../services/nuiteeLiveFeedService';

export default function LondonNeighbourhoodPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const hood = useMemo(() => {
    if (ATMOSVIBE_NEIGHBOURHOODS[slug]) return ATMOSVIBE_NEIGHBOURHOODS[slug];
    return Object.values(ATMOSVIBE_NEIGHBOURHOODS).find(
      (h) => h.slug === slug || h.neighbourhoodSlug === slug
    );
  }, [slug]);
  const trendSignal = useMemo(() => (hood ? getDestinationTrendSignal(hood.slug) : null), [hood]);
  const [activeTrendTag, setActiveTrendTag] = useState(null);
  const [savedProfile, setSavedProfile] = useState(null);
  const [discoveryTab, setDiscoveryTab] = useState('hotels');
  const [openFaqIdx, setOpenFaqIdx] = useState(-1);
  const [tripContext, setTripContext] = useState(() => getDefaultTripContext());
  const [liveHotelsById, setLiveHotelsById] = useState({});
  const [loadingRates, setLoadingRates] = useState(false);
  const [photoIdxByStay, setPhotoIdxByStay] = useState({});
  const [isMobileViewport, setIsMobileViewport] = useState(() => (typeof window !== 'undefined' ? window.innerWidth <= 768 : false));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsMobileViewport(window.innerWidth <= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setDiscoveryTab('hotels');
    setOpenFaqIdx(-1);
    setPhotoIdxByStay({});
    if (!hood) return;
    const loaded = loadPortableVibeProfile(hood.id);
    if (loaded && loaded.city === hood.id && Array.isArray(loaded.picks) && loaded.picks.length > 0) {
      setSavedProfile(loaded);
    } else {
      setSavedProfile(null);
    }
    const urlVibe = searchParams.get('vibe');
    if (urlVibe && trendSignal?.topTrendingTags?.some((t) => t.tagId === urlVibe)) {
      setActiveTrendTag(urlVibe);
    } else {
      setActiveTrendTag(null);
    }
  }, [slug, hood, trendSignal]);

  const handleSelectTrendTag = (tagId) => {
    setActiveTrendTag(tagId);
    const next = new URLSearchParams(searchParams);
    if (tagId) {
      next.set('vibe', tagId);
    } else {
      next.delete('vibe');
    }
    setSearchParams(next, { replace: true });
  };

  const handleInlineMatchComplete = ({ savedProfile: nextProfile, matchedTrendTag }) => {
    if (nextProfile) setSavedProfile(nextProfile);
    if (matchedTrendTag) {
      handleSelectTrendTag(matchedTrendTag);
    }
    setTimeout(() => {
      const el = document.getElementById('vcb-board-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  // Fetch real Nuitée hotel photos & live GBP rates for this neighbourhood's curated stays
  useEffect(() => {
    if (!hood?.stays?.length) return;
    let cancelled = false;
    setLoadingRates(true);
    fetchLiveLondonNuiteeFeeds(hood.stays, {
      checkin: tripContext.checkin,
      checkout: tripContext.checkout,
      adults: tripContext.guests || 2
    })
      .then((res) => {
        if (!cancelled && res?.hotelsById) {
          setLiveHotelsById(res.hotelsById);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingRates(false);
      });
    return () => { cancelled = true; };
  }, [hood, tripContext.checkin, tripContext.checkout, tripContext.guests]);

  const updateTrip = (patch) => {
    const nextNights = patch.nights ?? tripContext.nights;
    const nextCheckin = patch.checkin ?? tripContext.checkin;
    const { checkin, checkout, nights } = computeTripDates('custom', nextNights, nextCheckin);
    const updated = {
      ...tripContext,
      ...patch,
      checkin,
      checkout,
      nights
    };
    setTripContext(updated);
    savePortableTripContext(updated);
  };

  if (!hood || !hood.stays) {
    return (
      <Layout>
        <div style={{ minHeight: '70vh', background: '#050b14', color: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 900, marginBottom: '12px' }}>Neighbourhood Not Found</h1>
          <p style={{ color: '#94a3b8', marginBottom: '20px' }}>Explore our live London Vibe-First Travel Guides.</p>
          <Link to="/" style={{ background: 'linear-gradient(135deg, #38bdf8, #10b981)', color: '#04101d', padding: '12px 20px', borderRadius: '999px', fontWeight: 900, textDecoration: 'none' }}>
            Back to Travelvrse Home
          </Link>
        </div>
        <Footer />
      </Layout>
    );
  }

  const picks = savedProfile?.picks || [];
  const hasMatched = picks.length >= 4;
  const pickLabels = picks.map((p) => p.label);

  const pick0Side = picks[0]?.side || 'left';
  const pick2Side = picks[2]?.side || 'left';
  const pick3Side = picks[3]?.side || 'left';

  const topStay = (pick3Side === 'right' && hood.stays[1]) ? hood.stays[1] : hood.stays[0];
  const topTour = (pick0Side === 'right' && hood.tours[1]) ? hood.tours[1] : hood.tours[0];
  const topGem = (pick2Side === 'right' && hood.gems[1]) ? hood.gems[1] : hood.gems[0];
  const activeVibeWalkStay = hood.stays.find((s) => s.vibeWalk?.enabled);

  const getStayVisuals = (stay) => {
    const live = liveHotelsById[stay.id];
    const photos = live?.photos?.length ? live.photos : [{ url: stay.image, caption: stay.name }];
    const idx = (photoIdxByStay[stay.id] || 0) % photos.length;
    return {
      photos,
      activePhoto: photos[idx] || photos[0],
      activeIdx: idx,
      nightlyRate: live?.liveRate || stay.indicativeRate,
      isLiveRate: Boolean(live?.isLiveRate),
      roomName: live?.roomName || stay.bestFor,
      address: live?.address || null
    };
  };

  const topStayVis = topStay ? getStayVisuals(topStay) : null;

  const personalStory = hasMatched
    ? `Your ${hood.cityName} starts with ${pickLabels[0].toLowerCase()}, leans into ${pickLabels[1].toLowerCase()}, wanders through ${pickLabels[2].toLowerCase()} and finishes with ${pickLabels[3].toLowerCase()}. Every stay, walk and independent spot below is matched to that rhythm.`
    : `${hood.tagline} Take the 20-second Vibe Match to tailor this guide to your exact mood.`;

  const jumpToTab = (tabId) => {
    setDiscoveryTab(tabId);
    setTimeout(() => {
      const el = document.getElementById('curated-discovery');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const canonicalUrl = `https://www.travelvrse.com/destinations/london/${hood.slug}`;
  const pageTitle = `What's Vibing in ${hood.fullTitle} — Local Gems, Stays & Insider Guide (2026) | Travelvrse`;
  const pageDesc = `Discover what is vibey in ${hood.cityName}, London (${hood.postcode}): ${hood.tagline} Field-checked local gems, boutique stays and walks.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description: pageDesc,
        dateModified: trendSignal?.auditDate || hood.lastFieldAudit || '2026-12-08',
        about: { '@id': `${canonicalUrl}#destination` },
        publisher: { '@id': 'https://www.travelvrse.com/#organization' },
        isBasedOn: { '@id': `https://atmosvibe.io/signatures/london/${hood.slug}` }
      },
      {
        '@type': 'TouristDestination',
        '@id': `${canonicalUrl}#destination`,
        name: hood.fullTitle,
        description: pageDesc,
        url: canonicalUrl,
        image: `https://www.travelvrse.com${hood.heroPhoto}`
      },
      ...hood.stays.map((s) => ({
        '@type': 'Hotel',
        name: s.name,
        description: s.loveThisIf,
        priceRange: `From £${s.indicativeRate}/night`,
        containedInPlace: { '@id': `${canonicalUrl}#destination` }
      })),
      ...(hood.faqs?.length
        ? [{
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            mainEntity: hood.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          }]
        : [])
    ]
  };

  return (
    <Layout>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content={`https://www.travelvrse.com${hood.heroPhoto}`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div style={{ background: '#0b0d10', color: '#f8f7f4', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
        <VibeConfirmationBoard
          slug={hood.slug}
          cityKey={hood.id}
          cityName={hood.cityName}
          postcode={hood.postcode}
          matchSlug={hood.matchSlug || hood.slug}
          layoutMode={hood.slug === 'richmond' ? 'destination' : 'classic'}
          picks={picks}
          gems={hood.gems || []}
          stays={hood.stays || []}
          tours={hood.tours || []}
          heroPhoto={hood.heroPhoto}
          liveHotelsById={liveHotelsById}
          tripContext={tripContext}
          loadingRates={loadingRates}
          onUpdateTrip={updateTrip}
          trendSignal={trendSignal}
          activeTrendTag={activeTrendTag}
          onSelectTrendTag={handleSelectTrendTag}
          beforeGridSlot={
            trendSignal ? (
              <InlineVibeMatchTeaser
                hood={hood}
                trendSignal={trendSignal}
                savedProfile={savedProfile}
                tripContext={tripContext}
                onMatchComplete={handleInlineMatchComplete}
              />
            ) : null
          }
        />

        {/* BELOW-THE-FOLD SEO & GEO AUTHORITY SECTIONS (100% IN DOM FOR SEARCH & AI CRAWLERS) */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px 104px 20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* 1. NON-BOOKABLE NEIGHBOURHOOD VIBE CHECKLIST (SEO/GEO ITEMLIST) */}
          <VibeChecklistCard neighbourhoodId={hood.id} neighbourhoodName={hood.cityName} />

          {/* 2. LAYERED NATIVE <details> LOCAL GEMS DIRECTORY (100% IN DOM FOR SEO/GEO) */}
          {hood.gems?.length > 0 && (
            <details
              id="local-gems-directory"
              style={{
                background: '#111419',
                border: '1px solid rgba(255, 255, 255, 0.09)',
                borderRadius: '18px',
                padding: '18px 22px'
              }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  listStyle: 'none',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#6ee7b7', fontWeight: 600, marginBottom: '3px' }}>
                    Field-Checked Local Gems · Tap to Expand
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, margin: 0, color: '#f8f7f4' }}>
                    All {hood.gems.length} Independent {hood.cityName} Local Gems
                  </h2>
                </div>
                <span style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.64)', fontWeight: 600 }}>
                  {hood.gems.length} local spots ▾
                </span>
              </summary>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginTop: '16px' }}>
                {hood.gems.map((gem) => (
                  <div
                    key={gem.id || gem.name}
                    style={{
                      background: 'rgba(255, 255, 255, 0.025)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '14px',
                      padding: '14px 16px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '4px' }}>
                      <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '17px', fontWeight: 500, margin: 0, color: '#f8f7f4' }}>
                        {gem.name}
                      </h3>
                      {(gem.walkTime || gem.category) && (
                        <span style={{ fontSize: '11px', color: '#6ee7b7', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          {gem.walkTime || gem.category}
                        </span>
                      )}
                    </div>
                    <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.72)', lineHeight: 1.55 }}>
                      {gem.why || gem.tagline || gem.description}
                    </p>
                  </div>
                ))}
              </div>
            </details>
          )}

          {/* 3. LAYERED NATIVE <details> HOTEL COMPARISON TABLE */}
          {hood.stays?.length > 0 && (
            <details
              id="hotel-compare-table"
              style={{
                background: '#111419',
                border: '1px solid rgba(255, 255, 255, 0.09)',
                borderRadius: '18px',
                padding: '18px 22px'
              }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  listStyle: 'none',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#e6c587', fontWeight: 600, marginBottom: '3px' }}>
                    Quick Comparison · Tap to Expand
                  </div>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, margin: 0, color: '#f8f7f4' }}>
                    Compare {hood.cityName} Stays Side-by-Side
                  </h2>
                </div>
                <span style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.64)', fontWeight: 600 }}>
                  {hood.stays.length} verified stays ▾
                </span>
              </summary>

              <div style={{ overflowX: 'auto', marginTop: '16px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.12)', color: 'rgba(248, 247, 244, 0.56)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      <th style={{ padding: '10px 12px 10px 0' }}>Stay</th>
                      <th style={{ padding: '10px 12px' }}>Vibe Match</th>
                      <th style={{ padding: '10px 12px' }}>Best For</th>
                      <th style={{ padding: '10px 12px' }}>Walkability</th>
                      <th style={{ padding: '10px 0 10px 12px', textAlign: 'right' }}>From</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hood.stays.map((stay) => {
                      const live = liveHotelsById[stay.id] || {};
                      const rate = live.liveRate || live.retailRate || stay.fallbackRetail || stay.nightlyRate || 245;
                      return (
                        <tr key={stay.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', color: 'rgba(248, 247, 244, 0.84)' }}>
                          <td style={{ padding: '12px 12px 12px 0', fontWeight: 600, color: '#f8f7f4' }}>{stay.name}</td>
                          <td style={{ padding: '12px', color: '#6ee7b7', fontWeight: 600 }}>{stay.vibeMatchBase}%</td>
                          <td style={{ padding: '12px' }}>{stay.bestFor || stay.loveThisIf}</td>
                          <td style={{ padding: '12px', color: 'rgba(248, 247, 244, 0.64)' }}>{stay.walkability}</td>
                          <td style={{ padding: '12px 0 12px 12px', textAlign: 'right', fontWeight: 700, color: '#f8f7f4', whiteSpace: 'nowrap' }}>£{rate}/nt</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </details>
          )}

          {/* 3. NEIGHBOURHOOD FAQ (MATCHES FAQPAGE JSON-LD SCHEMA) */}
          {hood.faqs?.length > 0 && (
            <section
              style={{
                background: '#111419',
                border: '1px solid rgba(255, 255, 255, 0.09)',
                borderRadius: '18px',
                padding: '20px 22px'
              }}
            >
              <div style={{ fontSize: '10.5px', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'rgba(248, 247, 244, 0.52)', fontWeight: 600, marginBottom: '4px' }}>
                {hood.cityName} ({hood.postcode}) · Insider FAQ
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, margin: '0 0 14px 0', color: '#f8f7f4' }}>
                Frequently asked questions about {hood.cityName}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {hood.faqs.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.025)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '12px 14px' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        style={{ width: '100%', minHeight: 0, background: 'transparent', border: 'none', color: '#f8f7f4', textAlign: 'left', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: 0 }}
                      >
                        <span>{item.q}</span>
                        <span style={{ color: '#e6c587', flexShrink: 0 }}>{isOpen ? '−' : '+'}</span>
                      </button>
                      {isOpen && (
                        <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: 'rgba(248, 247, 244, 0.72)', lineHeight: 1.6 }}>{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. E-E-A-T FIELD VERIFICATION & POSTCODE ANCHORS */}
          <section style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '16px 20px', fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.62)', lineHeight: 1.6 }}>
            <strong style={{ color: '#f8f7f4', fontWeight: 600 }}>Field Verification &amp; Editorial Independence ({hood.postcode}):</strong>{' '}
            Curated by Travelvrse using the{' '}
            <a href="https://atmosvibe.io" target="_blank" rel="noopener noreferrer" style={{ color: '#e6c587', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Atmosvibe</a>{' '}
            canonical neighbourhood registry (last audited {hood.lastFieldAudit}). Walk times, quiet windows and honest “Love this if / Good to know” trade-offs are editorially independent of booking commissions.{' '}
            <Link to="/partner" style={{ color: '#f8f7f4', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
              Represent a property here? Partner with Travelvrse →
            </Link>
          </section>
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
