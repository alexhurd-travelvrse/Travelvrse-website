import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Box, ChevronLeft, ChevronRight, HelpCircle, MapPin, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import VibeChecklistCard from '../components/VibeChecklistCard';
import VibeConfirmationBoard from '../components/VibeConfirmationBoard';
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
          name: `Atmosvibe Verified Vibe Signature — ${hood.fullTitle}`,
          url: `https://atmosvibe.io/signatures/london/${hood.slug}`
        }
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
          matchSlug={hood.slug}
          picks={picks}
          gems={hood.gems || []}
          stays={hood.stays || []}
          tours={hood.tours || []}
          heroPhoto={hood.heroPhoto}
          liveHotelsById={liveHotelsById}
          tripContext={tripContext}
          loadingRates={loadingRates}
          onUpdateTrip={updateTrip}
        />
      </div>
      <Footer />
    </Layout>
  );
}
