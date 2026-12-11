import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Search,
  Sparkles,
  Newspaper,
  Flame,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  Globe,
  ShieldCheck,
  ArrowLeft,
  Layers,
  ExternalLink,
  TrendingUp
} from 'lucide-react';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import PartnerCommercialIntentPanel from '../components/PartnerCommercialIntentPanel';
import { ATMOSVIBE_CAS_SNAPSHOTS } from '../data/atmosvibeCasSnapshots';
import { ALL_VIBE_TAGS, VIBE_TAG_BY_ID } from '../data/atmosvibeTrendTaxonomy';

const NEIGHBOURHOOD_ORDER = [
  { slug: 'richmond', shortLabel: 'Richmond', postcode: 'TW9' },
  { slug: 'south-bank', shortLabel: 'South Bank', postcode: 'SE1' },
  { slug: 'fulham-putney', shortLabel: 'Fulham & Putney', postcode: 'SW6 / SW15' },
  { slug: 'borough-bermondsey', shortLabel: 'Borough & Bermondsey', postcode: 'SE1' },
  { slug: 'soho', shortLabel: 'Soho', postcode: 'W1F' },
  { slug: 'shoreditch', shortLabel: 'Shoreditch', postcode: 'E1 / E2' }
];

const SOURCE_META = [
  {
    key: 'search',
    label: 'Google UK Search',
    short: 'Search',
    weight: '30%',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.35)',
    icon: Search,
    description: 'Explicit UK search autocomplete & rising queries'
  },
  {
    key: 'gemini',
    label: 'Gemini AI (GEO)',
    short: 'Gemini AI',
    weight: '30%',
    color: '#a78bfa',
    bg: 'rgba(167, 139, 250, 0.14)',
    border: 'rgba(167, 139, 250, 0.35)',
    icon: Sparkles,
    description: '5-prompt grounded LLM recommendation benchmark'
  },
  {
    key: 'editorial',
    label: 'UK Editorial RSS',
    short: 'Editorial',
    weight: '20%',
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.14)',
    border: 'rgba(251, 191, 36, 0.35)',
    icon: Newspaper,
    description: 'Time Out, Eater, Infatuation, Londonist & IanVisits'
  },
  {
    key: 'social',
    label: 'Social Pulse',
    short: 'Social',
    weight: '20%',
    color: '#fb7185',
    bg: 'rgba(251, 113, 133, 0.14)',
    border: 'rgba(251, 113, 133, 0.35)',
    icon: Flame,
    description: 'TikTok, Instagram Reels & YouTube creator scan'
  }
];

const CATEGORY_LABELS = {
  atmosphere_rhythm: 'Atmosphere & Rhythm',
  makers_retail: 'Makers & Retail',
  after_dark_social: 'After-Dark & Social',
  stay_sanctuary: 'Stay & Sanctuary',
  food_drink: 'Food & Drink',
  culture_art: 'Culture & Art',
  nature_water: 'Nature & Water',
  wellness_reset: 'Wellness & Restore',
  wellness_restore: 'Wellness & Restore'
};

const EVIDENCE_SOURCE_BADGE = {
  google_suggest_uk: { label: 'Google UK', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)' },
  gemini_grounded: { label: 'Gemini AI', color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.12)' },
  editorial_rss: { label: 'UK Editorial', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.12)' },
  social_pulse: { label: 'Social Pulse', color: '#fb7185', bg: 'rgba(251, 113, 133, 0.12)' }
};

function getPatternStyle(patternId) {
  switch (patternId) {
    case 'consensus':
      return { color: '#34d399', bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.35)' };
    case 'search_ai_gap':
      return { color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)', border: 'rgba(56, 189, 248, 0.35)' };
    case 'social_hype':
      return { color: '#fb7185', bg: 'rgba(251, 113, 133, 0.14)', border: 'rgba(251, 113, 133, 0.35)' };
    case 'ai_editorial_led':
      return { color: '#c4b5fd', bg: 'rgba(167, 139, 250, 0.14)', border: 'rgba(167, 139, 250, 0.35)' };
    case 'editorial_led':
      return { color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.14)', border: 'rgba(251, 191, 36, 0.35)' };
    default:
      return { color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.12)', border: 'rgba(148, 163, 184, 0.25)' };
  }
}

function heatCellStyle(score) {
  if (score >= 85) return { bg: 'rgba(16, 185, 129, 0.28)', color: '#ecfdf5', border: 'rgba(16, 185, 129, 0.5)' };
  if (score >= 65) return { bg: 'rgba(56, 189, 248, 0.22)', color: '#e0f2fe', border: 'rgba(56, 189, 248, 0.4)' };
  if (score >= 40) return { bg: 'rgba(251, 191, 36, 0.18)', color: '#fef3c7', border: 'rgba(251, 191, 36, 0.35)' };
  if (score > 0) return { bg: 'rgba(148, 163, 184, 0.12)', color: '#cbd5e1', border: 'rgba(148, 163, 184, 0.2)' };
  return { bg: 'rgba(15, 23, 42, 0.45)', color: '#475569', border: 'rgba(51, 65, 85, 0.35)' };
}

const PartnerTrendsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'intent' ? 'intent' : 'trends';
  const [activeTab, setActiveTab] = useState(initialTab); // 'trends' | 'intent'
  const [viewMode, setViewMode] = useState('single'); // 'single' | 'matrix'
  const [selectedSlug, setSelectedSlug] = useState(searchParams.get('hood') || 'richmond');

  const switchMainTab = (tab) => {
    setActiveTab(tab);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('tab', tab);
      return next;
    }, { replace: true });
  };
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'core' | 'pulse' | 'top5'
  const [sortBy, setSortBy] = useState('casScore'); // 'casScore' | 'search' | 'gemini' | 'editorial' | 'social'
  const [matrixMetric, setMatrixMetric] = useState('casScore'); // 'casScore' | 'search' | 'gemini' | 'editorial' | 'social'
  const [expandedTagId, setExpandedTagId] = useState(null);
  const [expandedFormatId, setExpandedFormatId] = useState(null);

  const snapshot = ATMOSVIBE_CAS_SNAPSHOTS[selectedSlug] || ATMOSVIBE_CAS_SNAPSHOTS.richmond;
  const accom = snapshot?.accommodationAudit || null;

  const topBySource = useMemo(() => {
    const tags = snapshot?.rankedTags || [];
    const result = {};
    SOURCE_META.forEach((src) => {
      const sorted = [...tags].sort((a, b) => (b.breakdown?.[src.key] || 0) - (a.breakdown?.[src.key] || 0));
      result[src.key] = sorted[0] || null;
    });
    return result;
  }, [snapshot]);

  const displayedTags = useMemo(() => {
    const raw = snapshot?.rankedTags || [];
    let list = raw;
    if (typeFilter === 'core') list = raw.filter((t) => t.type === 'core');
    else if (typeFilter === 'pulse') list = raw.filter((t) => t.type === 'pulse');
    else if (typeFilter === 'top5') list = raw.slice(0, 5);

    return [...list].sort((a, b) => {
      if (sortBy === 'casScore') return (b.casScore || 0) - (a.casScore || 0);
      const diff = (b.breakdown?.[sortBy] || 0) - (a.breakdown?.[sortBy] || 0);
      return diff !== 0 ? diff : (b.casScore || 0) - (a.casScore || 0);
    });
  }, [snapshot, typeFilter, sortBy]);

  const matrixRows = useMemo(() => {
    return ALL_VIBE_TAGS.filter((tag) => {
      if (typeFilter === 'core') return tag.type === 'core';
      if (typeFilter === 'pulse') return tag.type === 'pulse';
      return true;
    }).map((tag) => {
      const scoresByHood = {};
      let sum = 0;
      NEIGHBOURHOOD_ORDER.forEach(({ slug }) => {
        const snap = ATMOSVIBE_CAS_SNAPSHOTS[slug];
        const found = snap?.rankedTags?.find((t) => t.tagId === tag.id);
        const val = matrixMetric === 'casScore'
          ? (found?.casScore || 0)
          : (found?.breakdown?.[matrixMetric] || 0);
        scoresByHood[slug] = val;
        sum += val;
      });
      return {
        tag,
        scoresByHood,
        avg: Math.round(sum / NEIGHBOURHOOD_ORDER.length)
      };
    }).sort((a, b) => b.avg - a.avg);
  }, [typeFilter, matrixMetric]);

  const maxCitationCount = useMemo(() => {
    const counts = (snapshot?.topCitations || []).map((c) => c.count || 0);
    return Math.max(1, ...counts);
  }, [snapshot]);

  return (
    <Layout>
      <Helmet>
        <title>Vibe Trends & Pulse Intelligence | Atmosvibe × Travelvrse</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
      </Helmet>

      <div style={{ minHeight: '100vh', background: '#070b14', color: '#f8fafc', paddingTop: '92px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 20px' }}>

          {/* Top Navigation & Provenance Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '20px' }}>
            <Link
              to="/partner"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#94a3b8',
                fontSize: '13px',
                textDecoration: 'none'
              }}
            >
              <ArrowLeft size={14} /> Back to Partner Overview
            </Link>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '999px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#6ee7b7', fontWeight: 600 }}>
                <ShieldCheck size={13} /> Audited {snapshot?.auditDate || '2026-12-10'} · Taxonomy v{snapshot?.taxonomyVersion || '1.0.0'}
              </span>
              <span style={{ padding: '4px 10px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.1)', border: '1px solid rgba(148, 163, 184, 0.2)', color: '#cbd5e1' }}>
                Zero Spotify Analytics · Zero Reddit
              </span>
            </div>
          </div>

          {/* Page Header */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 700, marginBottom: '8px' }}>
              Atmosvibe Cultural Attention Score (CAS) · External Demand Layer
            </div>
            <h1 style={{ fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 700, lineHeight: 1.15, margin: '0 0 10px 0', color: '#f8fafc', fontFamily: 'var(--font-display, Georgia, serif)' }}>
              Vibe Trends & Pulse by Contributing Source
            </h1>
            <p style={{ fontSize: '15px', color: '#94a3b8', maxWidth: '780px', lineHeight: 1.6, margin: 0 }}>
              What travellers are actively searching for, asking AI about and promoting across London neighbourhoods — broken down across four independent external pillars so partners and DMOs can see exactly where attention originates.
            </p>
          </div>

          {/* Top-Level Flywheel Tab Switcher */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }}>
            <button
              onClick={() => switchMainTab('trends')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '12px',
                border: activeTab === 'trends' ? '1px solid rgba(245, 158, 11, 0.7)' : '1px solid rgba(148, 163, 184, 0.2)',
                background: activeTab === 'trends' ? 'rgba(245, 158, 11, 0.16)' : 'rgba(15, 23, 42, 0.65)',
                color: activeTab === 'trends' ? '#fde68a' : '#cbd5e1',
                fontSize: '13.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              <Sparkles size={15} /> 1. External Trends &amp; Pulse (CAS)
            </button>
            <button
              onClick={() => switchMainTab('intent')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '12px',
                border: activeTab === 'intent' ? '1px solid rgba(16, 185, 129, 0.7)' : '1px solid rgba(148, 163, 184, 0.2)',
                background: activeTab === 'intent' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(15, 23, 42, 0.65)',
                color: activeTab === 'intent' ? '#6ee7b7' : '#cbd5e1',
                fontSize: '13.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              <TrendingUp size={15} /> 2. Commercial Intent (CVIS / CIS)
            </button>
          </div>

          {/* Neighbourhood Switcher + Compare All 6 Toggle */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {NEIGHBOURHOOD_ORDER.map((hood) => {
                const active = viewMode === 'single' && selectedSlug === hood.slug;
                return (
                  <button
                    key={hood.slug}
                    onClick={() => {
                      setViewMode('single');
                      setSelectedSlug(hood.slug);
                      setExpandedTagId(null);
                      setExpandedFormatId(null);
                    }}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '10px',
                      border: active ? '1px solid rgba(245, 158, 11, 0.65)' : '1px solid rgba(148, 163, 184, 0.16)',
                      background: active ? 'rgba(245, 158, 11, 0.16)' : 'rgba(15, 23, 42, 0.5)',
                      color: active ? '#fde68a' : '#cbd5e1',
                      fontSize: '13px',
                      fontWeight: active ? 700 : 500,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {hood.shortLabel}
                    <span style={{ marginLeft: '6px', fontSize: '11px', opacity: 0.65 }}>{hood.postcode}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setViewMode(viewMode === 'matrix' ? 'single' : 'matrix')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '10px',
                border: viewMode === 'matrix' ? '1px solid rgba(56, 189, 248, 0.65)' : '1px solid rgba(148, 163, 184, 0.22)',
                background: viewMode === 'matrix' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(30, 41, 59, 0.6)',
                color: viewMode === 'matrix' ? '#bae6fd' : '#e2e8f0',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <Layers size={14} />
              {viewMode === 'matrix' ? 'Viewing All 6 London Matrix' : 'Compare All 6 Neighbourhoods'}
            </button>
          </div>

          {activeTab === 'intent' ? (
            <PartnerCommercialIntentPanel
              selectedSlug={selectedSlug}
              destinationName={snapshot?.destination?.name || selectedSlug}
            />
          ) : viewMode === 'single' ? (
            <>
              {/* 4-Pillar Source Summary Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '14px',
                marginBottom: '26px'
              }}>
                {SOURCE_META.map((src) => {
                  const Icon = src.icon;
                  const topTag = topBySource[src.key];
                  const topScore = topTag?.breakdown?.[src.key] ?? 0;
                  let volumeLine = src.description;
                  if (src.key === 'search' && snapshot?.layersStatus?.googleSuggestUkCount) {
                    volumeLine = `${snapshot.layersStatus.googleSuggestUkCount} live UK autocomplete queries`;
                  } else if (src.key === 'editorial' && snapshot?.layersStatus?.editorialRssMatches) {
                    volumeLine = `${snapshot.layersStatus.editorialRssMatches} UK editorial RSS matches`;
                  } else if (src.key === 'gemini') {
                    volumeLine = `5 grounded prompts · ${(snapshot?.topCitations || []).length} cited domains`;
                  } else if (src.key === 'social') {
                    volumeLine = 'TikTok, IG Reels & YouTube grounded scan';
                  }

                  const isSortedByThis = sortBy === src.key;
                  return (
                    <button
                      key={src.key}
                      onClick={() => setSortBy(isSortedByThis ? 'casScore' : src.key)}
                      style={{
                        textAlign: 'left',
                        padding: '16px',
                        borderRadius: '14px',
                        background: isSortedByThis ? src.bg : 'rgba(15, 23, 42, 0.68)',
                        border: `1px solid ${isSortedByThis ? src.border : 'rgba(148, 163, 184, 0.14)'}`,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 700, color: src.color }}>
                          <Icon size={15} /> {src.label}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 7px', borderRadius: '6px', background: 'rgba(15, 23, 42, 0.7)', color: '#cbd5e1' }}>
                          Weight {src.weight}
                        </span>
                      </div>

                      <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '10px' }}>
                        {volumeLine}
                      </div>

                      {topTag && (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid rgba(148, 163, 184, 0.12)' }}>
                          <span style={{ fontSize: '12px', color: '#e2e8f0', fontWeight: 600 }}>
                            #1 {topTag.label}
                          </span>
                          <span style={{ fontSize: '13px', fontWeight: 700, color: src.color }}>
                            {topScore}/100
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Like-for-Like Experience vs. All-Stay Split & 5-Format Accommodation Breakdown */}
              {accom?.equalSeedSearch && (
                <div style={{
                  borderRadius: '16px',
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  padding: '20px',
                  marginBottom: '26px'
                }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '16px' }}>
                    <div>
                      <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#38bdf8', fontWeight: 700, marginBottom: '4px' }}>
                        Like-for-Like Methodology · Equal 5-vs-5 Search Seeds &amp; Unified Editorial Sample
                      </div>
                      <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#f8fafc' }}>
                        {snapshot?.destination?.name || selectedSlug} — Neighbourhood Experiences vs. All Stay Formats
                      </h2>
                    </div>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                      {accom.equalSeedSearch.experienceQueryCount + accom.equalSeedSearch.stayQueryCount} balanced UK queries · {accom.unifiedEditorial?.totalArticlesSampled || 0} unified UK articles
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px', marginBottom: '18px' }}>
                    {/* Left: Like-for-Like Experience vs All-Stay Split */}
                    <div style={{
                      padding: '16px',
                      borderRadius: '12px',
                      background: 'rgba(7, 11, 20, 0.62)',
                      border: '1px solid rgba(148, 163, 184, 0.12)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '14px'
                    }}>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: 700, color: '#e2e8f0', marginBottom: '14px' }}>
                          Apples-to-Apples Share Split (Same Instrument &amp; Budget)
                        </div>

                        {/* Split Bar 1: Equal 5-vs-5 UK Search Breadth */}
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                            <span style={{ color: '#cbd5e1', fontWeight: 600 }}>
                              Google UK Search Breadth (5 Exp vs. 5 Stay seeds)
                            </span>
                          </div>
                          <div style={{ display: 'flex', height: '12px', borderRadius: '999px', overflow: 'hidden', background: 'rgba(148, 163, 184, 0.14)', marginBottom: '6px' }}>
                            <div style={{ width: `${accom.equalSeedSearch.experienceSharePct}%`, background: '#10b981' }} />
                            <div style={{ width: `${accom.equalSeedSearch.staySharePct}%`, background: '#38bdf8' }} />
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                            <span style={{ color: '#34d399', fontWeight: 700 }}>
                              Experiences: {accom.equalSeedSearch.experienceSharePct}% ({accom.equalSeedSearch.experienceQueryCount} queries)
                            </span>
                            <span style={{ color: '#38bdf8', fontWeight: 700 }}>
                              All Stays: {accom.equalSeedSearch.staySharePct}% ({accom.equalSeedSearch.stayQueryCount} queries)
                            </span>
                          </div>
                        </div>

                        {/* Split Bar 2: Single Unified UK Editorial RSS Sample */}
                        {accom.unifiedEditorial && (
                          <div style={{ marginBottom: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                              <span style={{ color: '#cbd5e1', fontWeight: 600 }}>
                                UK Editorial Share of Voice (1 unified news feed)
                              </span>
                            </div>
                            <div style={{ display: 'flex', height: '12px', borderRadius: '999px', overflow: 'hidden', background: 'rgba(148, 163, 184, 0.14)', marginBottom: '6px' }}>
                              <div style={{ width: `${accom.unifiedEditorial.experienceSharePct}%`, background: '#fbbf24' }} />
                              <div style={{ width: `${accom.unifiedEditorial.staySharePct}%`, background: '#a78bfa' }} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                              <span style={{ color: '#fbbf24', fontWeight: 700 }}>
                                Experiences: {accom.unifiedEditorial.experienceSharePct}% ({accom.unifiedEditorial.experienceMatches} mentions)
                              </span>
                              <span style={{ color: '#c4b5fd', fontWeight: 700 }}>
                                All Stays: {accom.unifiedEditorial.staySharePct}% ({accom.unifiedEditorial.stayMatches} mentions)
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Separate CAS Vibe Positioning Note */}
                        {accom.vibePositioning && (
                          <div style={{
                            padding: '9px 11px',
                            borderRadius: '8px',
                            background: 'rgba(30, 41, 59, 0.45)',
                            border: '1px solid rgba(148, 163, 184, 0.12)',
                            fontSize: '11px',
                            color: '#94a3b8',
                            lineHeight: 1.45
                          }}>
                            <strong style={{ color: '#e2e8f0' }}>Inside the 20-Tag CAS Taxonomy:</strong> Top 5 Active Vibes avg{' '}
                            <strong style={{ color: '#34d399' }}>{accom.vibePositioning.top5ActiveVibesAvg}/100</strong> vs. Stay-Led Vibes
                            (Design-Led Hotels + Quiet Escapes) avg{' '}
                            <strong style={{ color: '#fbbf24' }}>{accom.vibePositioning.stayLedVibesAvg}/100</strong> — showing how rarely stays own a distinct vibe narrative on their own.
                          </div>
                        )}
                      </div>

                      <div style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(15, 23, 42, 0.85)',
                        border: '1px solid rgba(148, 163, 184, 0.14)',
                        fontSize: '12px',
                        color: '#cbd5e1',
                        lineHeight: 1.5
                      }}>
                        <strong style={{ color: '#fde68a' }}>Methodology Note:</strong> Google Autocomplete measures{' '}
                        <em>query breadth</em> (distinct modifiers typed by UK searchers on an equal 5-vs-5 seed budget), not raw monthly search volume. Monthly UK search volume can be layered in via Google Keyword Planner / DataForSEO on the same 5-vs-5 basket.
                      </div>
                    </div>

                    {/* Right: 5-Format Accommodation Split (Equal 3 seeds per format) */}
                    <div style={{
                      padding: '16px',
                      borderRadius: '12px',
                      background: 'rgba(7, 11, 20, 0.62)',
                      border: '1px solid rgba(148, 163, 184, 0.12)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: '#e2e8f0' }}>
                          5-Format Stay Split (3 UK seeds per format)
                        </span>
                        <span style={{ fontSize: '11px', color: '#94a3b8', whiteSpace: 'nowrap' }}>
                          Hotels {accom.hotelsSharePct}% · Airbnb+Hostels {accom.altStaySharePct}%
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(accom.formats || []).map((fmt) => {
                          const isOpen = expandedFormatId === fmt.id;
                          return (
                            <div
                              key={fmt.id}
                              style={{
                                borderRadius: '8px',
                                background: isOpen ? 'rgba(30, 41, 59, 0.55)' : 'rgba(15, 23, 42, 0.5)',
                                border: '1px solid rgba(148, 163, 184, 0.12)',
                                overflow: 'hidden'
                              }}
                            >
                              <button
                                onClick={() => setExpandedFormatId(isOpen ? null : fmt.id)}
                                style={{
                                  width: '100%',
                                  padding: '9px 11px',
                                  background: 'transparent',
                                  border: 'none',
                                  cursor: 'pointer',
                                  textAlign: 'left'
                                }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px', gap: '8px' }}>
                                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#f8fafc' }}>
                                    {fmt.label}
                                  </span>
                                  <span style={{ fontSize: '12px', fontWeight: 700, color: fmt.color, whiteSpace: 'nowrap' }}>
                                    {fmt.sharePct}% share · {fmt.ukQueryCount} queries
                                  </span>
                                </div>
                                <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.14)', overflow: 'hidden' }}>
                                  <div style={{ width: `${Math.min(100, fmt.sharePct * 1.6)}%`, height: '100%', background: fmt.color, borderRadius: '999px' }} />
                                </div>
                              </button>

                              {isOpen && (
                                <div style={{ padding: '0 11px 10px 11px', borderTop: '1px solid rgba(148, 163, 184, 0.1)' }}>
                                  <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginTop: '8px', marginBottom: '6px' }}>
                                    Captured UK Search Queries
                                  </div>
                                  {(fmt.sampleQueries || []).length > 0 ? (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                      {fmt.sampleQueries.map((q) => (
                                        <span key={q} style={{ fontSize: '11px', padding: '2px 7px', borderRadius: '5px', background: 'rgba(7, 11, 20, 0.75)', border: '1px solid rgba(148, 163, 184, 0.18)', color: '#e2e8f0' }}>
                                          “{q}”
                                        </span>
                                      ))}
                                    </div>
                                  ) : (
                                    <span style={{ fontSize: '11px', color: '#64748b' }}>No direct UK autocomplete queries captured for this format.</span>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Landmark-Proximity ("Hotels Near X") Proof Strip */}
                  {(accom.proximityQueries || []).length > 0 && (
                    <div style={{
                      padding: '12px 14px',
                      borderRadius: '10px',
                      background: 'rgba(7, 11, 20, 0.5)',
                      border: '1px solid rgba(148, 163, 184, 0.12)'
                    }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '8px' }}>
                        Live Landmark-Proximity Stay Searches (“Hotels Near X” · Google UK)
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {accom.proximityQueries
                          .flatMap((grp) => grp.suggestions || [])
                          .slice(0, 12)
                          .map((q) => (
                            <span
                              key={q}
                              style={{
                                fontSize: '11px',
                                padding: '3px 9px',
                                borderRadius: '999px',
                                background: 'rgba(56, 189, 248, 0.1)',
                                border: '1px solid rgba(56, 189, 248, 0.25)',
                                color: '#bae6fd'
                              }}
                            >
                              {q}
                            </span>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Filter & Sort Controls */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                marginBottom: '16px'
              }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {[
                    { id: 'all', label: `All 20 Vibes (${snapshot?.rankedTags?.length || 0})` },
                    { id: 'top5', label: 'Top 5 Active on Page' },
                    { id: 'core', label: 'Core DNA (14)' },
                    { id: 'pulse', label: 'Live Dec Pulse (6)' }
                  ].map((tab) => {
                    const active = typeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setTypeFilter(tab.id)}
                        style={{
                          padding: '7px 13px',
                          borderRadius: '999px',
                          border: active ? '1px solid rgba(245, 158, 11, 0.6)' : '1px solid rgba(148, 163, 184, 0.18)',
                          background: active ? 'rgba(245, 158, 11, 0.16)' : 'transparent',
                          color: active ? '#fde68a' : '#94a3b8',
                          fontSize: '12px',
                          fontWeight: active ? 700 : 500,
                          cursor: 'pointer'
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#94a3b8' }}>
                  <ArrowUpDown size={13} />
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      background: '#0f172a',
                      color: '#f8fafc',
                      border: '1px solid rgba(148, 163, 184, 0.25)',
                      borderRadius: '8px',
                      padding: '6px 10px',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    <option value="casScore">Combined CAS (4-Pillar)</option>
                    <option value="search">Google UK Search (30%)</option>
                    <option value="gemini">Gemini AI / GEO (30%)</option>
                    <option value="editorial">UK Editorial RSS (20%)</option>
                    <option value="social">Social Pulse (20%)</option>
                  </select>
                </div>
              </div>

              {/* Main 2-Column Layout: Breakdown Table + Live GEO Citation Share */}
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '20px' }}>
                <div style={{
                  borderRadius: '16px',
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  overflow: 'hidden'
                }}>
                  {/* Table Header */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 18px',
                    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                    background: 'rgba(7, 11, 20, 0.5)'
                  }}>
                    <div>
                      <h2 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: '#f8fafc' }}>
                        {snapshot?.destination?.name || selectedSlug} — Vibe Trend & Pulse Breakdown
                      </h2>
                      <p style={{ fontSize: '12px', color: '#94a3b8', margin: '3px 0 0 0' }}>
                        Click any vibe row to inspect the real UK search queries, editorial headlines and search aliases behind the score.
                      </p>
                    </div>
                    <Link
                      to={`/destinations/london/${selectedSlug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#fbbf24',
                        textDecoration: 'none',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      View Live Consumer Page <ExternalLink size={12} />
                    </Link>
                  </div>

                  {/* Vibe Rows */}
                  <div>
                    {displayedTags.map((tag, idx) => {
                      const isExpanded = expandedTagId === tag.tagId;
                      const patternStyle = getPatternStyle(tag.sourcePattern?.id);
                      const canonicalDef = VIBE_TAG_BY_ID[tag.tagId];
                      const isTop5Overall = (snapshot?.rankedTags || []).findIndex((t) => t.tagId === tag.tagId) < 5;

                      return (
                        <div
                          key={tag.tagId}
                          style={{
                            borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                            background: isExpanded ? 'rgba(30, 41, 59, 0.45)' : 'transparent'
                          }}
                        >
                          <div
                            role="button"
                            tabIndex={0}
                            onClick={() => setExpandedTagId(isExpanded ? null : tag.tagId)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setExpandedTagId(isExpanded ? null : tag.tagId);
                              }
                            }}
                            style={{
                              padding: '15px 18px',
                              cursor: 'pointer',
                              display: 'grid',
                              gridTemplateColumns: 'minmax(220px, 1.35fr) minmax(90px, 0.45fr) minmax(260px, 1.6fr) 28px',
                              gap: '16px',
                              alignItems: 'center'
                            }}
                          >
                            {/* Column 1: Rank + Name + Badges */}
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '5px' }}>
                                <span style={{
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  color: idx < 5 && sortBy === 'casScore' ? '#fbbf24' : '#64748b',
                                  minWidth: '22px'
                                }}>
                                  #{idx + 1}
                                </span>
                                <span style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc' }}>
                                  {tag.label}
                                </span>
                                <span style={{
                                  fontSize: '10px',
                                  fontWeight: 700,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.06em',
                                  padding: '2px 7px',
                                  borderRadius: '999px',
                                  background: tag.type === 'pulse' ? 'rgba(245, 158, 11, 0.16)' : 'rgba(148, 163, 184, 0.12)',
                                  color: tag.type === 'pulse' ? '#fcd34d' : '#cbd5e1',
                                  border: tag.type === 'pulse' ? '1px solid rgba(245, 158, 11, 0.35)' : '1px solid rgba(148, 163, 184, 0.2)'
                                }}>
                                  {tag.type === 'pulse' ? 'Dec Pulse' : 'Core DNA'}
                                </span>
                                {isTop5Overall && (
                                  <span style={{
                                    fontSize: '10px',
                                    fontWeight: 700,
                                    padding: '2px 6px',
                                    borderRadius: '6px',
                                    background: 'rgba(16, 185, 129, 0.14)',
                                    color: '#6ee7b7'
                                  }}>
                                    Live Tile
                                  </span>
                                )}
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingLeft: '30px' }}>
                                <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                                  {CATEGORY_LABELS[tag.category] || tag.category}
                                </span>
                                {tag.sourcePattern?.label && (
                                  <span style={{
                                    fontSize: '10px',
                                    fontWeight: 600,
                                    padding: '2px 8px',
                                    borderRadius: '999px',
                                    color: patternStyle.color,
                                    background: patternStyle.bg,
                                    border: `1px solid ${patternStyle.border}`
                                  }}>
                                    {tag.sourcePattern.label}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Column 2: Combined CAS */}
                            <div>
                              <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', marginBottom: '2px' }}>
                                CAS Score
                              </div>
                              <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
                                <span style={{ fontSize: '22px', fontWeight: 800, color: '#f8fafc', lineHeight: 1 }}>
                                  {tag.casScore}
                                </span>
                                <span style={{ fontSize: '11px', color: '#64748b' }}>/100</span>
                              </div>
                            </div>

                            {/* Column 3: 4-Source Horizontal Breakdown Bars */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(56px, 1fr))', gap: '10px' }}>
                              {SOURCE_META.map((src) => {
                                const val = tag.breakdown?.[src.key] ?? 0;
                                return (
                                  <div key={src.key}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '4px' }}>
                                      <span style={{ color: '#94a3b8' }}>{src.short}</span>
                                      <span style={{ color: val > 0 ? src.color : '#475569', fontWeight: 700 }}>{val}</span>
                                    </div>
                                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.14)', overflow: 'hidden' }}>
                                      <div style={{ width: `${Math.min(100, val)}%`, height: '100%', background: src.color, borderRadius: '999px' }} />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Column 4: Expand Chevron */}
                            <div style={{ color: '#64748b', display: 'flex', justifyContent: 'flex-end' }}>
                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </div>
                          </div>

                          {/* Expandable Evidence Drawer */}
                          {isExpanded && (
                            <div style={{
                              padding: '0 18px 18px 48px',
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                              gap: '16px'
                            }}>
                              <div style={{
                                padding: '12px 14px',
                                borderRadius: '10px',
                                background: 'rgba(7, 11, 20, 0.65)',
                                border: '1px solid rgba(148, 163, 184, 0.12)'
                              }}>
                                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#cbd5e1', marginBottom: '8px' }}>
                                  Captured Real Evidence ({(tag.sampleEvidence || []).length})
                                </div>
                                {(tag.sampleEvidence || []).length > 0 ? (
                                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    {tag.sampleEvidence.map((ev, eIdx) => {
                                      const badge = EVIDENCE_SOURCE_BADGE[ev.source] || { label: ev.source, color: '#94a3b8', bg: 'rgba(148,163,184,0.12)' };
                                      return (
                                        <li key={eIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: '#e2e8f0', lineHeight: 1.45 }}>
                                          <span style={{
                                            fontSize: '10px',
                                            fontWeight: 700,
                                            padding: '1px 6px',
                                            borderRadius: '4px',
                                            color: badge.color,
                                            background: badge.bg,
                                            whiteSpace: 'nowrap',
                                            marginTop: '1px'
                                          }}>
                                            {badge.label}
                                          </span>
                                          <span>“{ev.text}”</span>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                ) : (
                                  <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
                                    No direct sample query strings matched this tag in the latest audit window.
                                  </p>
                                )}
                              </div>

                              <div style={{
                                padding: '12px 14px',
                                borderRadius: '10px',
                                background: 'rgba(7, 11, 20, 0.65)',
                                border: '1px solid rgba(148, 163, 184, 0.12)'
                              }}>
                                <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#cbd5e1', marginBottom: '6px' }}>
                                  Canonical Taxonomy Metadata
                                </div>
                                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 10px 0', lineHeight: 1.5 }}>
                                  {canonicalDef?.description || 'Canonical Atmosvibe trend tag.'}
                                </p>
                                <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '6px' }}>
                                  Canonical ID: <code style={{ color: '#e2e8f0' }}>{tag.tagId}</code>
                                </div>
                                {canonicalDef?.searchAliases?.length > 0 && (
                                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                    {canonicalDef.searchAliases.map((alias) => (
                                      <span key={alias} style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '6px', background: 'rgba(148, 163, 184, 0.1)', color: '#cbd5e1' }}>
                                        {alias}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Live Gemini GEO Citation Share Panel */}
                <div style={{
                  borderRadius: '16px',
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  padding: '20px'
                }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '14px' }}>
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#a78bfa', fontWeight: 700, marginBottom: '4px' }}>
                        <Globe size={13} /> Live Gemini 2.5 Flash Grounded Citations
                      </div>
                      <h3 style={{ fontSize: '17px', fontWeight: 700, margin: 0, color: '#f8fafc' }}>
                        Domains AI Cites for {snapshot?.destination?.name || selectedSlug}
                      </h3>
                    </div>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                      Measured across 5 destination planning prompts
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}>
                    {(snapshot?.topCitations || []).map((cit, idx) => {
                      const isTravelvrse = cit.domain?.toLowerCase().includes('travelvrse');
                      const pct = Math.round(((cit.count || 0) / maxCitationCount) * 100);
                      return (
                        <div
                          key={cit.domain}
                          style={{
                            padding: '10px 12px',
                            borderRadius: '10px',
                            background: isTravelvrse ? 'rgba(16, 185, 129, 0.14)' : 'rgba(7, 11, 20, 0.55)',
                            border: isTravelvrse ? '1px solid rgba(16, 185, 129, 0.45)' : '1px solid rgba(148, 163, 184, 0.12)'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', gap: '8px' }}>
                            <span style={{ fontSize: '13px', fontWeight: isTravelvrse ? 700 : 600, color: isTravelvrse ? '#6ee7b7' : '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              #{idx + 1} {cit.domain}
                            </span>
                            <span style={{ fontSize: '12px', fontWeight: 700, color: isTravelvrse ? '#34d399' : '#a78bfa', whiteSpace: 'nowrap' }}>
                              {cit.count} {cit.count === 1 ? 'citation' : 'citations'}
                            </span>
                          </div>
                          <div style={{ height: '5px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.14)', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: isTravelvrse ? '#10b981' : '#a78bfa', borderRadius: '999px' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Cross-London 6-Neighbourhood Comparison Matrix */
            <div style={{
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.72)',
              border: '1px solid rgba(148, 163, 184, 0.14)',
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '16px 18px',
                borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: 'rgba(7, 11, 20, 0.5)'
              }}>
                <div>
                  <h2 style={{ fontSize: '17px', fontWeight: 700, margin: 0, color: '#f8fafc' }}>
                    Cross-London Vibe Demand Heatmap (All 6 Neighbourhoods)
                  </h2>
                  <p style={{ fontSize: '12px', color: '#94a3b8', margin: '3px 0 0 0' }}>
                    Switch between Combined CAS and any single contributing source to spot city-wide trends vs. local neighbourhood signatures.
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {[
                    { id: 'casScore', label: 'Combined CAS' },
                    { id: 'search', label: 'Google UK Search' },
                    { id: 'gemini', label: 'Gemini AI' },
                    { id: 'editorial', label: 'UK Editorial' },
                    { id: 'social', label: 'Social Pulse' }
                  ].map((m) => {
                    const active = matrixMetric === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setMatrixMetric(m.id)}
                        style={{
                          padding: '6px 11px',
                          borderRadius: '8px',
                          border: active ? '1px solid rgba(56, 189, 248, 0.6)' : '1px solid rgba(148, 163, 184, 0.18)',
                          background: active ? 'rgba(56, 189, 248, 0.16)' : 'transparent',
                          color: active ? '#bae6fd' : '#94a3b8',
                          fontSize: '12px',
                          fontWeight: active ? 700 : 500,
                          cursor: 'pointer'
                        }}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '760px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94a3b8' }}>
                      <th style={{ textAlign: 'left', padding: '12px 16px' }}>Canonical Vibe Tag</th>
                      {NEIGHBOURHOOD_ORDER.map((h) => (
                        <th key={h.slug} style={{ textAlign: 'center', padding: '12px 10px' }}>
                          {h.shortLabel}
                        </th>
                      ))}
                      <th style={{ textAlign: 'center', padding: '12px 14px', color: '#fbbf24' }}>London Avg</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matrixRows.map(({ tag, scoresByHood, avg }) => (
                      <tr key={tag.id} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}>
                        <td style={{ padding: '10px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 600, color: '#f8fafc' }}>{tag.label}</span>
                            {tag.type === 'pulse' && (
                              <span style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', padding: '1px 6px', borderRadius: '999px', background: 'rgba(245, 158, 11, 0.16)', color: '#fcd34d' }}>
                                Pulse
                              </span>
                            )}
                          </div>
                        </td>
                        {NEIGHBOURHOOD_ORDER.map((h) => {
                          const score = scoresByHood[h.slug] || 0;
                          const cell = heatCellStyle(score);
                          return (
                            <td key={h.slug} style={{ padding: '7px 8px', textAlign: 'center' }}>
                              <button
                                onClick={() => {
                                  setSelectedSlug(h.slug);
                                  setViewMode('single');
                                  setExpandedTagId(tag.id);
                                }}
                                title={`Inspect ${tag.label} in ${h.shortLabel}`}
                                style={{
                                  width: '100%',
                                  padding: '6px 4px',
                                  borderRadius: '8px',
                                  background: cell.bg,
                                  color: cell.color,
                                  border: `1px solid ${cell.border}`,
                                  fontSize: '12px',
                                  fontWeight: 700,
                                  cursor: 'pointer'
                                }}
                              >
                                {score}
                              </button>
                            </td>
                          );
                        })}
                        <td style={{ padding: '10px 14px', textAlign: 'center', fontSize: '13px', fontWeight: 800, color: '#fde68a' }}>
                          {avg}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </Layout>
  );
};

export default PartnerTrendsPage;
