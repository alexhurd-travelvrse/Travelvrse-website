import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Box, ChevronLeft, ChevronRight, HelpCircle, MapPin, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import VibeChecklistCard from '../components/VibeChecklistCard';
import MobileVibeConfirmDeck from '../components/MobileVibeConfirmDeck';
import {
  StoryboardConfirmationView,
  MoodboardConfirmationView,
  KeepSwapConfirmationView
} from '../components/prototypes/VibeConfirmPrototypes';
import { ATMOSVIBE_AXES, ATMOSVIBE_NEIGHBOURHOODS } from '../data/atmosvibeNeighbourhoods';
import { computeTripDates, getDefaultTripContext, loadPortableVibeProfile, savePortableTripContext } from '../services/vibeProfileStore';
import { fetchLiveLondonNuiteeFeeds } from '../services/nuiteeLiveFeedService';

export default function LondonNeighbourhoodPage() {
  const { slug } = useParams();
  const hood = ATMOSVIBE_NEIGHBOURHOODS[slug];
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
  }, [slug, hood]);

  // Fetch real NuitÃ©e hotel photos & live GBP rates for this neighbourhood's curated stays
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
  const pageTitle = `${hood.fullTitle}: Vibe-First Travel Guide, Stays & Local Gems (2026) | Travelvrse`;
  const pageDesc = `${hood.tagline} Verified Atmosvibe neighbourhood signature, boutique stays, walks and independent local gems in ${hood.postcode}.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristDestination',
        '@id': `${canonicalUrl}#destination`,
        name: hood.fullTitle,
        description: pageDesc,
        url: canonicalUrl,
        image: `https://www.travelvrse.com${hood.heroPhoto}`,
        isBasedOn: {
          '@type': 'Dataset',
          name: `Atmosvibe Verified Vibe Signature â€” ${hood.fullTitle}`,
          url: `https://atmosvibe.io/signatures/london/${hood.slug}`
        }
      },
      ...hood.stays.map((s) => ({
        '@type': 'Hotel',
        name: s.name,
        description: s.loveThisIf,
        priceRange: `From Â£${s.indicativeRate}/night`,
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

      <div style={{ background: '#0b0d10', color: '#f8f7f4', minHeight: '100vh', padding: isMobileViewport ? '0 0 80px 0' : '24px 16px 80px 16px', fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
        {isMobileViewport ? (
          <MobileVibeConfirmDeck
            slug={hood.slug}
            cityKey={hood.id}
            cityName={hood.cityName}
            postcode={hood.postcode}
            matchSlug={hood.slug}
            picks={picks}
            gems={hood.gems || []}
            stays={hood.stays || []}
            tours={hood.tours || []}
            faqs={hood.faqs || []}
            heroPhoto={hood.heroPhoto}
            liveHotelsById={liveHotelsById}
            tripContext={tripContext}
            loadingRates={loadingRates}
            onUpdateTrip={updateTrip}
          />
        ) : hood.slug === 'richmond' ? (
          <StoryboardConfirmationView
            hood={hood}
            savedProfile={savedProfile}
            personalStory={personalStory}
            liveHotelsById={liveHotelsById}
            tripContext={tripContext}
            loadingRates={loadingRates}
            onUpdateTrip={updateTrip}
          />
        ) : hood.slug === 'soho' ? (
          <MoodboardConfirmationView
            hood={hood}
            savedProfile={savedProfile}
            personalStory={personalStory}
            liveHotelsById={liveHotelsById}
            tripContext={tripContext}
            loadingRates={loadingRates}
            onUpdateTrip={updateTrip}
          />
        ) : hood.slug === 'shoreditch' ? (
          <KeepSwapConfirmationView
            hood={hood}
            savedProfile={savedProfile}
            personalStory={personalStory}
            liveHotelsById={liveHotelsById}
            tripContext={tripContext}
            loadingRates={loadingRates}
            onUpdateTrip={updateTrip}
          />
        ) : (
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          {/* BREADCRUMB + CLEAN SINGLE-LINE TITLE */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '11.5px', color: 'rgba(248, 247, 244, 0.54)' }}>
              <Link to="/" style={{ color: 'rgba(248, 247, 244, 0.84)', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
              <span>/</span>
              <span>London ({hood.postcode})</span>
              <span>Â·</span>
              <span style={{ color: 'rgba(248, 247, 244, 0.65)', fontWeight: 500 }}>Field checked {hood.lastFieldAudit}</span>
            </div>
            <h1 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(28px, 3.6vw, 38px)',
              fontWeight: 500,
              margin: 0,
              letterSpacing: '-0.02em',
              color: '#f8f7f4'
            }}>
              {hood.fullTitle}
            </h1>
          </div>

          {/* MAIN UNIFIED GUIDE CONTAINER (MATCHES SOUTH BANK WIDGET FRAME) */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.96) 0%, rgba(10, 15, 29, 0.98) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '24px',
            padding: 'clamp(16px, 2.5vw, 24px)',
            marginBottom: '26px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            {/* 1. YOUR STORY (IF MATCHED) OR 1-TAP VIBE MATCH LAUNCHER */}
            {hasMatched ? (
              <div style={{
                background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.96) 0%, rgba(10, 26, 46, 0.96) 100%)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '20px',
                padding: '20px 22px',
                marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.9px', textTransform: 'uppercase', color: '#7dd3fc' }}>
                      Your {hood.cityName} Story
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.25)' }}>Â·</span>
                    <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#cbd5e1' }}>
                      {savedProfile.alignmentPct || 86}% with {hood.creator.handle}
                    </span>
                  </div>

                  <Link
                    to={`/vibe-match/${hood.slug}?autostart=1`}
                    style={{
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                      color: '#e2e8f0',
                      borderRadius: '9px',
                      padding: '6px 11px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <RefreshCw size={12} />
                    <span>Replay Match</span>
                  </Link>
                </div>

                <p style={{ margin: '0 0 12px 0', fontSize: '17px', fontWeight: 700, lineHeight: 1.5, color: '#ffffff', maxWidth: '820px' }}>
                  {personalStory}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {pickLabels.map((lbl, idx) => (
                    <span key={idx} style={{ fontSize: '10.5px', fontWeight: 700, color: '#cbd5e1', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', padding: '3px 9px', borderRadius: '999px' }}>
                      {lbl}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                to={`/vibe-match/${hood.slug}?autostart=1`}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  borderRadius: '18px',
                  padding: '20px 24px',
                  marginBottom: '20px',
                  textDecoration: 'none',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  backgroundImage: `linear-gradient(95deg, rgba(5,11,20,0.92) 0%, rgba(15,23,42,0.82) 60%, rgba(5,11,20,0.45) 100%), url(${hood.heroPhoto})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div style={{ maxWidth: '620px' }}>
                  <span style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#7dd3fc' }}>
                    20-Second Vibe Match Â· 4 Taps
                  </span>
                  <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", margin: '6px 0 6px 0', fontSize: '24px', fontWeight: 500, color: '#f8f7f4' }}>
                    Match {hood.cityName} to your mood
                  </h2>
                  <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(248, 247, 244, 0.72)', lineHeight: 1.5 }}>
                    {hood.tagline}
                  </p>
                </div>
                <span style={{
                  background: '#ffffff',
                  color: '#0b0d10',
                  padding: '12px 20px',
                  borderRadius: '999px',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}>
                  <Sparkles size={15} />
                  <span>Start Vibe Match</span>
                  <ArrowRight size={15} />
                </span>
              </Link>
            )}

            {/* 2. YOUR THREE HAND-PICKED DISCOVERIES (STAY USES REAL LIVE NUITÃ‰E HOTEL PHOTO!) */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ marginBottom: '14px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(248, 247, 244, 0.54)' }}>
                  {hasMatched ? 'Your Three Hand-Picked Discoveries' : `Curated ${hood.cityName} Highlights`}
                </span>
                <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", margin: '4px 0 0 0', fontSize: '25px', fontWeight: 500, color: '#f8f7f4' }}>
                  {hasMatched ? 'Recommended for your vibe â€” and why' : 'Stay, walk and discover like a local'}
                </h2>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                {/* #1 STAY (REAL NUITÃ‰E PHOTO & LIVE RATE) */}
                {topStay && topStayVis && (
                  <article style={{ background: '#111419', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{
                        height: '195px',
                        backgroundImage: `linear-gradient(180deg, rgba(11,13,16,0.25) 0%, rgba(11,13,16,0.05) 45%, rgba(17,20,25,0.95) 100%), url(${topStayVis.activePhoto.url})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', background: '#ffffff', color: '#0b0d10', padding: '4px 10px', borderRadius: '999px' }}>#1 HOTEL MATCH</span>
                          <span style={{ fontSize: '11px', fontWeight: 600, background: 'rgba(11,13,16,0.78)', border: '1px solid rgba(255,255,255,0.18)', color: '#f8f7f4', padding: '4px 10px', borderRadius: '999px' }}>{topStay.vibeMatchBase}% Match</span>
                        </div>
                        <div>
                          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '20px', fontWeight: 500, color: '#f8f7f4' }}>{topStay.name}</div>
                          <div style={{ fontSize: '11.5px', color: 'rgba(248, 247, 244, 0.72)', marginTop: '3px' }}>{topStay.walkability}</div>
                        </div>
                      </div>
                      <div style={{ padding: '14px' }}>
                        <div style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.09)', borderRadius: '11px', padding: '10px 12px', marginBottom: '10px' }}>
                          <div style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(248, 247, 244, 0.54)', marginBottom: '3px' }}>Why we picked this</div>
                          <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.84)', lineHeight: 1.48 }}>{topStay.loveThisIf}</p>
                        </div>
                        <div style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.6)' }}>
                          {topStayVis.isLiveRate ? 'Live nightly rate from ' : 'Indicative nightly rate from '}
                          <strong style={{ color: '#f8f7f4', fontSize: '14px' }}>Â£{topStayVis.nightlyRate}/nt</strong>
                        </div>
                      </div>
                    </div>
                    <div style={{ padding: '0 14px 14px 14px', display: 'flex', gap: '8px' }}>
                      {topStay.vibeWalk?.enabled && (
                        <a href={topStay.vibeWalk.url} style={{ flex: 1, background: '#ffffff', color: '#0b0d10', padding: '10px', borderRadius: '999px', fontSize: '12px', fontWeight: 600, textDecoration: 'none', textAlign: 'center' }}>
                          Vibe Walk
                        </a>
                      )}
                      <button type="button" onClick={() => jumpToTab('hotels')} style={{ flex: 1, background: topStay.vibeWalk?.enabled ? 'rgba(255,255,255,0.06)' : '#ffffff', border: topStay.vibeWalk?.enabled ? '1px solid rgba(255,255,255,0.2)' : 'none', color: topStay.vibeWalk?.enabled ? '#f8f7f4' : '#0b0d10', padding: '10px', borderRadius: '999px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                        Check Live Rates
                      </button>
                    </div>
                  </article>
                )}

                {/* #1 TOUR */}
                {topTour && (
                  <article style={{ background: '#0b1324', border: '1px solid rgba(255, 255, 255, 0.13)', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{
                        height: '195px',
                        backgroundImage: `linear-gradient(180deg, rgba(5,11,20,0.28) 0%, rgba(5,11,20,0.05) 45%, rgba(11,19,36,0.95) 100%), url(${topTour.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', fontWeight: 900, background: 'rgba(167, 139, 250, 0.9)', color: '#0b1020', padding: '4px 9px', borderRadius: '999px' }}>#1 LOCAL TOUR</span>
                          <span style={{ fontSize: '11px', fontWeight: 800, background: 'rgba(5,11,20,0.8)', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', padding: '4px 9px', borderRadius: '999px' }}>Â£{topTour.price} Â· {topTour.duration.split('â€¢')[0].trim()}</span>
                        </div>
                        <div>
                          <div style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff' }}>{topTour.name}</div>
                          <div style={{ fontSize: '11.5px', color: '#cbd5e1', marginTop: '3px' }}>{topTour.category}</div>
                        </div>
                      </div>
                      <div style={{ padding: '14px' }}>
                        <div style={{ background: 'rgba(167, 139, 250, 0.08)', border: '1px solid rgba(167, 139, 250, 0.22)', borderRadius: '11px', padding: '10px 11px' }}>
                          <div style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.7px', color: '#c4b5fd', marginBottom: '3px' }}>Why we picked this</div>
                          <p style={{ margin: 0, fontSize: '12px', color: '#e2e8f0', lineHeight: 1.45 }}>{topTour.whyShort}</p>
                        </div>
                      </div>
                    </div>
                    <div style={{ padding: '0 14px 14px 14px' }}>
                      <button type="button" onClick={() => jumpToTab('tours')} style={{ width: '100%', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', padding: '10px', borderRadius: '10px', fontSize: '12px', fontWeight: 800, cursor: 'pointer' }}>
                        Explore Tours ({hood.tours.length}) â†’
                      </button>
                    </div>
                  </article>
                )}

                {/* #1 LOCAL GEM */}
                {topGem && (
                  <article style={{ background: '#0b1324', border: '1px solid rgba(255, 255, 255, 0.13)', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{
                        height: '195px',
                        backgroundImage: `linear-gradient(180deg, rgba(5,11,20,0.28) 0%, rgba(5,11,20,0.05) 45%, rgba(11,19,36,0.95) 100%), url(${topGem.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        padding: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', fontWeight: 900, background: 'rgba(52, 211, 153, 0.9)', color: '#04101d', padding: '4px 9px', borderRadius: '999px' }}>#1 LOCAL GEM</span>
                          <span style={{ fontSize: '11px', fontWeight: 800, background: 'rgba(5,11,20,0.8)', border: '1px solid rgba(52,211,153,0.4)', color: '#6ee7b7', padding: '4px 9px', borderRadius: '999px' }}>{topGem.badge}</span>
                        </div>
                        <div>
                          <div style={{ fontSize: '18px', fontWeight: 900, color: '#ffffff' }}>{topGem.name}</div>
                          <div style={{ fontSize: '11.5px', color: '#cbd5e1', marginTop: '3px' }}>{topGem.walkTime}</div>
                        </div>
                      </div>
                      <div style={{ padding: '14px' }}>
                        <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(52, 211, 153, 0.22)', borderRadius: '11px', padding: '10px 11px' }}>
                          <div style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.7px', color: '#6ee7b7', marginBottom: '3px' }}>Why we picked this</div>
                          <p style={{ margin: 0, fontSize: '12px', color: '#e2e8f0', lineHeight: 1.45 }}>{topGem.desc}</p>
                        </div>
                      </div>
                    </div>
                    <div style={{ padding: '0 14px 14px 14px' }}>
                      <button type="button" onClick={() => jumpToTab('gems')} style={{ width: '100%', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: '#ffffff', padding: '10px', borderRadius: '10px', fontSize: '12px', fontWeight: 800, cursor: 'pointer' }}>
                        See All {hood.gems.length} Local Gems â†’
                      </button>
                    </div>
                  </article>
                )}
              </div>
            </div>

            {/* 3. AUTOMATIC VIBE WALK STRIP (WHEN ENABLED) */}
            {activeVibeWalkStay && (
              <div style={{
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.14), rgba(14, 165, 233, 0.14))',
                border: '1px solid rgba(167, 139, 250, 0.35)',
                borderRadius: '16px',
                padding: '14px 18px',
                marginBottom: '14px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
              }}>
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 900, color: '#ffffff' }}>Want to see where youâ€™ll be staying?</div>
                  <div style={{ fontSize: '12.5px', color: '#cbd5e1' }}>Take a Vibe Walk through {activeVibeWalkStay.name} and {hood.cityName} before you book.</div>
                </div>
                <a href={activeVibeWalkStay.vibeWalk.url} style={{ background: '#ffffff', color: '#0b0d10', padding: '10px 18px', borderRadius: '999px', fontSize: '12.5px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Box size={15} /> <span>Explore Your Vibe Walk</span>
                </a>
              </div>
            )}

            {/* 4. CLEAN SIGNPOSTING BAR */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              background: 'rgba(15, 23, 42, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '14px',
              padding: '10px 14px',
              marginBottom: '22px'
            }}>
              <span style={{ fontSize: '12px', fontWeight: 800, color: '#94a3b8' }}>Explore all options:</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {[
                  { id: 'hotels', label: `All ${hood.stays.length} Hotels` },
                  { id: 'tours', label: `All ${hood.tours.length} Tours` },
                  { id: 'gems', label: `All ${hood.gems.length} Local Gems` },
                  { id: 'signature', label: 'Atmosvibe Signature' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => jumpToTab(opt.id)}
                    style={{
                      background: discoveryTab === opt.id ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.05)',
                      border: discoveryTab === opt.id ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(255, 255, 255, 0.12)',
                      color: discoveryTab === opt.id ? '#7dd3fc' : '#e2e8f0',
                      borderRadius: '999px',
                      padding: '6px 12px',
                      fontSize: '11.5px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {opt.label} â†“
                  </button>
                ))}
              </div>
            </div>

            {/* 5. UNIFIED DISCOVERY TABS (IDENTICAL TO SOUTH BANK) */}
            <div id="curated-discovery" style={{ scrollMarginTop: '90px' }}>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                paddingBottom: '14px',
                marginBottom: '18px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <div style={{ display: 'flex', flexWrap: 'nowrap', overflowX: 'auto', gap: '8px' }}>
                  {[
                    { id: 'hotels', label: `Hotels (${hood.stays.length})` },
                    { id: 'tours', label: `Tours (${hood.tours.length})` },
                    { id: 'gems', label: `Local Gems (${hood.gems.length})` },
                    { id: 'signature', label: 'Vibe Signature' }
                  ].map((tab) => {
                    const isActive = discoveryTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setDiscoveryTab(tab.id)}
                        style={{
                          padding: '10px 16px',
                          minHeight: '42px',
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                          borderRadius: '12px',
                          background: isActive ? 'linear-gradient(135deg, rgba(14, 165, 233, 0.25), rgba(99, 102, 241, 0.25))' : 'rgba(255, 255, 255, 0.03)',
                          border: isActive ? '1px solid rgba(56, 189, 248, 0.55)' : '1px solid rgba(255, 255, 255, 0.08)',
                          color: isActive ? '#ffffff' : '#94a3b8',
                          fontSize: '13.5px',
                          fontWeight: 800,
                          cursor: 'pointer'
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(52, 211, 153, 0.35)',
                  color: '#34d399',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: 700
                }}>
                  <Sparkles size={13} />
                  <span>{loadingRates ? 'Checking Live NuitÃ©e Ratesâ€¦' : 'Live NuitÃ©e Photos & Rates'}</span>
                </div>
              </div>

              {/* TAB 1: LIVE NUITÃ‰E TRIP BAR + EDITORIAL PHOTO-GALLERY HOTEL CARDS (IDENTICAL TO SOUTH BANK) */}
              {discoveryTab === 'hotels' && (
                <div>
                  {/* Live Trip Bar (Check-in Â· Nights Â· Guests) */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    background: 'rgba(15, 23, 42, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.09)',
                    borderRadius: '14px',
                    padding: '10px 16px',
                    marginBottom: '18px'
                  }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#94a3b8', fontWeight: 700 }}>
                        <span>Check-in</span>
                        <input
                          type="date"
                          value={tripContext.checkin}
                          onChange={(e) => e.target.value && updateTrip({ checkin: e.target.value })}
                          style={{ background: 'rgba(0, 0, 0, 0.4)', border: '1px solid rgba(56, 189, 248, 0.35)', borderRadius: '8px', padding: '4px 8px', color: '#ffffff', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
                        />
                      </label>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#94a3b8', fontWeight: 700 }}>
                        <span>Nights</span>
                        <select
                          value={tripContext.nights}
                          onChange={(e) => updateTrip({ nights: Number(e.target.value) })}
                          style={{ background: 'rgba(0, 0, 0, 0.45)', border: '1px solid rgba(255, 255, 255, 0.14)', borderRadius: '8px', padding: '5px 8px', color: '#ffffff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n} style={{ background: '#0f172a' }}>{n} {n === 1 ? 'night' : 'nights'}</option>
                          ))}
                        </select>
                      </label>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#94a3b8', fontWeight: 700 }}>
                        <span>Guests</span>
                        <select
                          value={tripContext.guests || 2}
                          onChange={(e) => updateTrip({ guests: Number(e.target.value) })}
                          style={{ background: 'rgba(0, 0, 0, 0.45)', border: '1px solid rgba(255, 255, 255, 0.14)', borderRadius: '8px', padding: '5px 8px', color: '#ffffff', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                        >
                          {[1, 2, 3, 4].map((g) => (
                            <option key={g} value={g} style={{ background: '#0f172a' }}>{g} {g === 1 ? 'adult' : 'adults'}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <span style={{ fontSize: '11.5px', color: '#7dd3fc', fontWeight: 700 }}>
                      {tripContext.checkin} â†’ {tripContext.checkout}
                    </span>
                  </div>

                  {/* Hotel Cards with Real NuitÃ©e Multi-Photo Gallery */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    {hood.stays.map((stay) => {
                      const vis = getStayVisuals(stay);
                      const hasMulti = vis.photos.length > 1;
                      return (
                        <div
                          key={stay.id}
                          style={{
                            background: 'rgba(15, 23, 42, 0.72)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '18px',
                            overflow: 'hidden',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))'
                          }}
                        >
                          {/* Left Real NuitÃ©e Photo Gallery */}
                          <div style={{ position: 'relative', minHeight: '235px', background: '#111419' }}>
                            <img
                              src={vis.activePhoto.url}
                              alt={`${stay.name} â€” ${vis.activePhoto.caption}`}
                              style={{ width: '100%', height: '100%', minHeight: '235px', maxHeight: '290px', objectFit: 'cover', display: 'block' }}
                            />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.3) 0%, rgba(11,13,16,0) 45%, rgba(11,13,16,0.72) 100%)', pointerEvents: 'none' }} />
                            <span style={{ position: 'absolute', top: '12px', left: '12px', fontSize: '11px', fontWeight: 600, background: 'rgba(11,13,16,0.78)', border: '1px solid rgba(255,255,255,0.18)', color: '#f8f7f4', padding: '4px 10px', borderRadius: '999px' }}>
                              {stay.vibeMatchBase}% Vibe Match
                            </span>
                            {hasMulti && (
                              <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <button
                                  type="button"
                                  aria-label="Previous hotel photo"
                                  onClick={() => setPhotoIdxByStay((prev) => ({ ...prev, [stay.id]: (vis.activeIdx - 1 + vis.photos.length) % vis.photos.length }))}
                                  style={{ width: '28px', height: '28px', minHeight: 0, minWidth: 0, padding: 0, borderRadius: '50%', background: 'rgba(11,13,16,0.78)', border: '1px solid rgba(255,255,255,0.22)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                                >
                                  <ChevronLeft size={14} />
                                </button>
                                <span style={{ fontSize: '10.5px', fontWeight: 600, color: '#ffffff', background: 'rgba(11,13,16,0.78)', padding: '3px 8px', borderRadius: '999px' }}>
                                  {vis.activeIdx + 1}/{vis.photos.length}
                                </span>
                                <button
                                  type="button"
                                  aria-label="Next hotel photo"
                                  onClick={() => setPhotoIdxByStay((prev) => ({ ...prev, [stay.id]: (vis.activeIdx + 1) % vis.photos.length }))}
                                  style={{ width: '28px', height: '28px', minHeight: 0, minWidth: 0, padding: 0, borderRadius: '50%', background: 'rgba(11,13,16,0.78)', border: '1px solid rgba(255,255,255,0.22)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                                >
                                  <ChevronRight size={14} />
                                </button>
                              </div>
                            )}
                            <span style={{ position: 'absolute', bottom: '12px', left: '12px', fontSize: '11px', fontWeight: 500, color: 'rgba(248, 247, 244, 0.9)', background: 'rgba(11,13,16,0.76)', padding: '4px 10px', borderRadius: '999px' }}>
                              {stay.bestFor}
                            </span>
                          </div>

                          {/* Right Hotel Info & Live Rate Panel */}
                          <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px', marginBottom: '4px' }}>
                                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", margin: 0, fontSize: '21px', fontWeight: 500, color: '#f8f7f4' }}>{stay.name}</h3>
                                <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#f8f7f4' }}>Â£{vis.nightlyRate}/nt</div>
                                  <div style={{ fontSize: '10px', fontWeight: 500, color: 'rgba(248, 247, 244, 0.54)' }}>
                                    {vis.isLiveRate ? 'Live NuitÃ©e Rate' : 'Indicative Rate'}
                                  </div>
                                </div>
                              </div>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'rgba(248, 247, 244, 0.65)', fontWeight: 500, marginBottom: '10px' }}>
                                <MapPin size={12} /> {stay.walkability}
                              </div>
                              <p style={{ margin: '0 0 8px 0', fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.84)', lineHeight: 1.55 }}>
                                <strong style={{ color: '#f8f7f4' }}>Love this if:</strong> {stay.loveThisIf}
                              </p>
                              <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.6)', lineHeight: 1.55 }}>
                                <strong style={{ color: 'rgba(248, 247, 244, 0.82)' }}>Good to know:</strong> {stay.avoidThisIf}
                              </p>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {stay.vibeWalk?.enabled && (
                                  <a href={stay.vibeWalk.url} style={{ background: '#ffffff', color: '#0b0d10', padding: '9px 16px', borderRadius: '999px', fontSize: '12px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                    <Box size={14} /> <span>Start Vibe Walk</span>
                                  </a>
                                )}
                                <a href="#hotel-compare-table" style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.18)', color: '#f8f7f4', padding: '9px 15px', borderRadius: '999px', fontSize: '12px', fontWeight: 500, textDecoration: 'none' }}>
                                  Compare Stays Side-by-Side â†“
                                </a>
                              </div>
                              {vis.roomName && (
                                <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600 }}>
                                  {vis.roomName}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: TOURS */}
              {discoveryTab === 'tours' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '16px' }}>
                  {hood.tours.map((tour) => (
                    <div key={tour.id} style={{ background: 'rgba(15, 23, 42, 0.72)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '18px', overflow: 'hidden' }}>
                      <div style={{ height: '165px', backgroundImage: `url(${tour.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                      <div style={{ padding: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', fontWeight: 800, color: '#c4b5fd', marginBottom: '6px' }}>
                          <span>{tour.category}</span>
                          <span>Â£{tour.price} Â· {tour.duration}</span>
                        </div>
                        <h3 style={{ margin: '0 0 8px 0', fontSize: '17px', fontWeight: 900, color: '#ffffff' }}>{tour.name}</h3>
                        <p style={{ margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.5 }}>{tour.whyShort}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 3: LOCAL GEMS */}
              {discoveryTab === 'gems' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '16px' }}>
                  {hood.gems.map((gem) => (
                    <div key={gem.id} style={{ background: 'rgba(15, 23, 42, 0.72)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '18px', overflow: 'hidden' }}>
                      <div style={{ height: '155px', backgroundImage: `url(${gem.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                      <div style={{ padding: '16px' }}>
                        <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#34d399', textTransform: 'uppercase', marginBottom: '5px' }}>{gem.badge} Â· {gem.walkTime}</div>
                        <h3 style={{ margin: '0 0 6px 0', fontSize: '16.5px', fontWeight: 900, color: '#ffffff' }}>{gem.name}</h3>
                        <p style={{ margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.5 }}>{gem.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 4: ATMOSVIBE VERIFIED SIGNATURE */}
              {discoveryTab === 'signature' && (
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#34d399' }}>
                      <ShieldCheck size={14} />{' '}
                      <a href="https://atmosvibe.io" target="_blank" rel="noopener noreferrer" style={{ color: '#34d399', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Atmosvibe</a>{' '}
                      Verified Neighbourhood Signature Â· {hood.postcode}
                    </span>
                    <span style={{ fontSize: '11.5px', color: '#94a3b8' }}>Field audited {hood.lastFieldAudit}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
                    {ATMOSVIBE_AXES.map((axis) => {
                      const val = hood.supplySignature?.[axis.key] ?? 70;
                      return (
                        <div key={axis.key} style={{ background: 'rgba(2, 6, 23, 0.55)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 800, marginBottom: '6px' }}>
                            <span style={{ color: '#cbd5e1' }}>{axis.label}</span>
                            <span style={{ color: '#7dd3fc' }}>{val}</span>
                          </div>
                          <div style={{ height: '5px', borderRadius: '999px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                            <div style={{ width: `${val}%`, height: '100%', background: 'linear-gradient(90deg, #38bdf8, #34d399)', borderRadius: '999px' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 6. INTERACTIVE NON-BOOKABLE VIBE CHECKLIST */}
          <VibeChecklistCard
            neighbourhoodId={hood.id}
            neighbourhoodName={hood.cityName}
            pickIds={picks.map((p) => hood.storyBeats?.[p.stepId]?.[p.side]?.id).filter(Boolean)}
          />

          {/* 7. GEO SECTION 1: COLLAPSIBLE SIDE-BY-SIDE HOTEL COMPARISON TABLE (100% IN DOM) */}
          <details id="hotel-compare-table" style={{ scrollMarginTop: '96px', background: 'rgba(15, 23, 42, 0.72)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '18px', padding: '18px 20px', marginBottom: '16px' }}>
            <summary style={{ cursor: 'pointer', listStyle: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '16px', fontWeight: 800, color: '#ffffff' }}>
              <span>Compare All {hood.stays.length} {hood.cityName} Hotels Side-by-Side</span>
              <span style={{ color: '#7dd3fc', fontSize: '13px' }}>Expand table â–¾</span>
            </summary>
            <div style={{ overflowX: 'auto', marginTop: '14px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#7dd3fc' }}>
                    <th style={{ padding: '10px 8px' }}>Hotel</th>
                    <th style={{ padding: '10px 8px' }}>Best For</th>
                    <th style={{ padding: '10px 8px' }}>Walk Anchor</th>
                    <th style={{ padding: '10px 8px' }}>Honest Trade-Off</th>
                    <th style={{ padding: '10px 8px' }}>Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {hood.stays.map((s) => {
                    const vis = getStayVisuals(s);
                    return (
                      <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                        <td style={{ padding: '10px 8px', fontWeight: 800, color: '#ffffff' }}>{s.name}</td>
                        <td style={{ padding: '10px 8px', color: '#cbd5e1' }}>{s.bestFor}</td>
                        <td style={{ padding: '10px 8px', color: '#cbd5e1' }}>{s.walkability}</td>
                        <td style={{ padding: '10px 8px', color: '#cbd5e1' }}><strong>Love:</strong> {s.loveThisIf} <strong>Note:</strong> {s.avoidThisIf}</td>
                        <td style={{ padding: '10px 8px', fontWeight: 800, color: '#34d399', whiteSpace: 'nowrap' }}>From Â£{vis.nightlyRate}/nt</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </details>

          {/* 8. GEO SECTION 2: 5-QUESTION INSIDER FAQ */}
          {hood.faqs?.length > 0 && (
            <section aria-labelledby="hood-faq-heading" style={{ background: 'rgba(15, 23, 42, 0.55)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '18px', padding: '18px 20px', marginBottom: '16px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 800, color: '#7dd3fc', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '10px' }}>
                <HelpCircle size={13} /> {hood.cityName} Insider FAQ ({hood.faqs.length})
              </div>
              <h2 id="hood-faq-heading" style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 12px 0', color: '#ffffff' }}>
                Common questions about staying in {hood.fullTitle}
              </h2>
              <div style={{ display: 'grid', gap: '8px' }}>
                {hood.faqs.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={idx} style={{ background: 'rgba(2, 6, 23, 0.55)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px 14px' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#ffffff', textAlign: 'left', fontSize: '13.5px', fontWeight: 800, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 0 }}
                      >
                        <span>{item.q}</span>
                        <span style={{ color: '#7dd3fc' }}>{isOpen ? 'âˆ’' : '+'}</span>
                      </button>
                      {isOpen && (
                        <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#cbd5e1', lineHeight: 1.55 }}>{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 9. GEO SECTION 3: E-E-A-T VERIFICATION & POSTCODE ANCHORS */}
          <section style={{ background: 'rgba(15, 23, 42, 0.45)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '16px 20px', fontSize: '12px', color: '#94a3b8', lineHeight: 1.55 }}>
            <strong style={{ color: '#e2e8f0' }}>Field Verification &amp; Editorial Independence ({hood.postcode}):</strong>{' '}
            Curated by Travelvrse using the{' '}
            <a href="https://atmosvibe.io" target="_blank" rel="noopener noreferrer" style={{ color: '#7dd3fc', textDecoration: 'underline' }}>Atmosvibe</a>{' '}
            canonical neighbourhood registry (last audited {hood.lastFieldAudit}). Walk times, quiet windows and honest â€œLove this if / Good to knowâ€ trade-offs are editorially independent of booking commissions.{' '}
            <Link to="/partner" style={{ color: '#cbd5e1', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
              Represent a property here? Claim your Verified Vibe Signature â†’
            </Link>
          </section>
        </div>
        )}
      </div>
      <Footer />
    </Layout>
  );
}
