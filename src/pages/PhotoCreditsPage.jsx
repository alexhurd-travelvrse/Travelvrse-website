import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import mediaCredits from '../data/mediaCredits.json';
import './EditorialDetailPages.css';

const pillLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '7px 13px',
  borderRadius: '999px',
  background: '#FFFFFF',
  border: '1px solid rgba(17, 19, 24, 0.12)',
  color: '#111318',
  fontSize: '12.5px',
  fontWeight: 700,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
};

const formatFileLabel = (imgPath) => {
  const parts = String(imgPath || '').split('/');
  return parts[parts.length - 1] || imgPath;
};

export default function PhotoCreditsPage() {
  const entries = Object.entries(mediaCredits);
  const photoEntries = entries.filter(([, meta]) => meta.category !== 'ai');
  const aiEntries = entries.filter(([, meta]) => meta.category === 'ai');

  return (
    <Layout>
      <Helmet>
        <title>Photo Credits &amp; Open Licences | Travelvrse</title>
        <meta
          name="description"
          content="Creative Commons photography credits, Unsplash and Nuitée partner hotel disclosures, and stylized 3D Vibe Walk preview information across Travelvrse."
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:site_name" content="Travelvrse" />
        <link rel="canonical" href="https://www.travelvrse.com/credits" />
      </Helmet>

      <div className="edp-page" style={{ paddingTop: '24px', paddingBottom: '72px' }}>
        <div className="edp-container" style={{ maxWidth: '1080px', width: '100%' }}>
          <header style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: 0 }}>
            <div>
              <Link
                to="/"
                style={{
                  fontSize: '12.5px',
                  fontWeight: 700,
                  color: '#4F46E5',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                ← Back to Travelvrse
              </Link>
            </div>

            <h1 className="edp-h1" style={{ marginBottom: '2px' }}>
              Photo Credits &amp; Open Licences
            </h1>

            <p className="edp-lead" style={{ marginBottom: '4px' }}>
              All neighbourhood and editorial photography across Travelvrse is real licensed photography (Wikimedia Commons under Creative Commons / public domain, Unsplash &amp; Pixabay editorial, and Nuitée hotel partners), with interactive stylized 3D Vibe Walk previews clearly labelled as 3D walkthroughs.
            </p>

            <nav aria-label="Credits sections" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
              <a href="#licensed-photography" style={pillLinkStyle}>
                Licensed Photography ({photoEntries.length})
              </a>
              {aiEntries.length > 0 && (
                <a href="#ai-3d-disclosure" style={pillLinkStyle}>
                  Editorial &amp; 3D Visuals ({aiEntries.length})
                </a>
              )}
              <a href="#partner-disclosures" style={pillLinkStyle}>
                Partner &amp; 3D Disclosures
              </a>
            </nav>
          </header>

          <section id="licensed-photography" className="edp-section" style={{ minWidth: 0 }}>
            <div>
              <h2 className="edp-h2">Licensed Neighbourhood Photography ({photoEntries.length})</h2>
              <p style={{ margin: '6px 0 0 0', fontSize: '13.5px', color: '#4B5563', lineHeight: 1.55 }}>
                Documentary neighbourhood photographs credited under Creative Commons (TASL), public domain, and editorial licences. Click any licence badge to inspect its terms.
              </p>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(17, 19, 24, 0.08)',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 10px 28px rgba(17, 19, 24, 0.04)',
                width: '100%',
                minWidth: 0,
              }}
            >
              <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', textAlign: 'left', minWidth: '620px' }}>
                  <thead>
                    <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB', color: '#4F46E5' }}>
                      <th style={{ padding: '12px 14px' }}>Preview</th>
                      <th style={{ padding: '12px 14px' }}>Area</th>
                      <th style={{ padding: '12px 14px' }}>Author / Source</th>
                      <th style={{ padding: '12px 14px' }}>Licence</th>
                      <th style={{ padding: '12px 14px' }}>Original</th>
                    </tr>
                  </thead>
                  <tbody>
                    {photoEntries.map(([imgPath, meta]) => (
                      <tr key={imgPath} style={{ borderBottom: '1px solid rgba(17, 19, 24, 0.07)' }}>
                        <td style={{ padding: '9px 14px', width: '92px' }}>
                          <img
                            src={meta.version ? `${imgPath}?v=${meta.version}` : imgPath.startsWith('/media/') ? `${imgPath}?v=2` : imgPath}
                            alt={`${meta.area || 'Neighbourhood'} credit preview`}
                            loading="lazy"
                            style={{
                              width: '64px',
                              height: '42px',
                              objectFit: 'cover',
                              borderRadius: '6px',
                              border: '1px solid rgba(17, 19, 24, 0.12)',
                              display: 'block',
                              background: '#F3F4F6',
                            }}
                          />
                        </td>
                        <td style={{ padding: '9px 14px', color: '#111318', fontWeight: 700, whiteSpace: 'nowrap' }}>
                          {(meta.area || '').replace(/-/g, ' ')}
                        </td>
                        <td style={{ padding: '9px 14px', color: '#374151' }}>
                          <div>
                            {meta.authorUrl ? (
                              <a
                                href={meta.authorUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: '#111318', fontWeight: 600, textDecoration: 'underline' }}
                              >
                                {meta.author}
                              </a>
                            ) : (
                              meta.author
                            )}
                            {meta.license === 'Unsplash License' && (
                              <>
                                {' on '}
                                <a
                                  href="https://unsplash.com/?utm_source=travelvrse&utm_medium=referral"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ color: '#4F46E5', textDecoration: 'underline' }}
                                >
                                  Unsplash
                                </a>
                              </>
                            )}
                            {meta.license === 'Pixabay Content License' && (
                              <>
                                {' on '}
                                <a
                                  href="https://pixabay.com/"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ color: '#4F46E5', textDecoration: 'underline' }}
                                >
                                  Pixabay
                                </a>
                              </>
                            )}
                          </div>
                          {meta.modifications && (
                            <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '2px' }}>{meta.modifications}</div>
                          )}
                        </td>
                        <td style={{ padding: '9px 14px' }}>
                          {meta.licenseUrl ? (
                            <a
                              href={meta.licenseUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: '#059669', fontWeight: 700, textDecoration: 'underline', whiteSpace: 'nowrap' }}
                            >
                              {meta.license} ↗
                            </a>
                          ) : (
                            <span style={{ color: '#059669', fontWeight: 700, whiteSpace: 'nowrap' }}>{meta.license}</span>
                          )}
                        </td>
                        <td style={{ padding: '9px 14px' }}>
                          <a
                            href={meta.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#4F46E5', textDecoration: 'underline', fontWeight: 700, whiteSpace: 'nowrap' }}
                          >
                            Source ↗
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {aiEntries.length > 0 && (
            <section id="ai-3d-disclosure" className="edp-section" style={{ minWidth: 0 }}>
              <div>
                <h2 className="edp-h2">Travelvrse Editorial &amp; Stylized 3D Previews ({aiEntries.length})</h2>
                <p style={{ margin: '6px 0 0 0', fontSize: '13.5px', color: '#4B5563', lineHeight: 1.55, maxWidth: '820px' }}>
                  Stylized 3D Vibe Walk previews created to evoke atmosphere, light, and setting — not documentary photographs of hotel bedrooms or exact architectural replicas.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: '12px',
                  minWidth: 0,
                }}
              >
                {aiEntries.map(([imgPath, meta]) => (
                  <article key={imgPath} className="edp-item-card" style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <img
                      src={imgPath.startsWith('/media/') ? `${imgPath}?v=2` : imgPath}
                      alt={`${meta.area || 'Travelvrse'} stylized preview`}
                      loading="lazy"
                      style={{
                        width: '100%',
                        aspectRatio: '16 / 10',
                        objectFit: 'cover',
                        display: 'block',
                        background: '#F3F4F6',
                      }}
                    />
                    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 800,
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase',
                          color: '#E11D74',
                        }}
                      >
                        {(meta.area || '').replace(/-/g, ' ')}
                      </span>
                      <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#111318', wordBreak: 'break-word' }}>
                        {formatFileLabel(imgPath)}
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#4B5563', fontWeight: 600 }}>
                        {meta.license}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section id="partner-disclosures" className="edp-section" style={{ minWidth: 0 }}>
            <h2 className="edp-h2">Partner Imagery, Licences &amp; Audio Disclosures</h2>

            <div
              className="edp-sensory-grid"
              style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))' }}
            >
              <div className="edp-sensory-item" style={{ borderLeftColor: '#4F46E5' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.7px', textTransform: 'uppercase', color: '#4F46E5', marginBottom: '5px' }}>
                  Nuitée / Hotel Partner Imagery
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: '#374151', lineHeight: 1.55 }}>
                  Hotel accommodation photographs and property galleries displayed on Stay pages and booking cards are supplied via our hospitality connectivity partner Nuitée and respective hotel partners. All copyright remains with the hotels and respective image owners.
                </p>
              </div>

              <div className="edp-sensory-item" style={{ borderLeftColor: '#E11D74' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.7px', textTransform: 'uppercase', color: '#E11D74', marginBottom: '5px' }}>
                  Stylized 3D Vibe Walk Previews
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: '#374151', lineHeight: 1.55 }}>
                  Interactive Gaussian Splat Vibe Walk previews are clearly labelled stylized 3D atmosphere walkthroughs crafted to convey layout, light, and street feel rather than literal architectural surveys — separate from the real licensed photography used across editorial cards, stays, and local gems.
                </p>
              </div>

              <div className="edp-sensory-item" style={{ borderLeftColor: '#D97706' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.7px', textTransform: 'uppercase', color: '#B45309', marginBottom: '5px' }}>
                  Unsplash, Pixabay &amp; Pexels Editorial Photography
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: '#374151', lineHeight: 1.55 }}>
                  Selected mood-deck visuals are sourced under open editorial terms from{' '}
                  <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" style={{ color: '#4F46E5', fontWeight: 700, textDecoration: 'underline' }}>
                    Unsplash License ↗
                  </a>
                  ,{' '}
                  <a href="https://pixabay.com/service/license-summary/" target="_blank" rel="noopener noreferrer" style={{ color: '#4F46E5', fontWeight: 700, textDecoration: 'underline' }}>
                    Pixabay Content License ↗
                  </a>
                  , and{' '}
                  <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer" style={{ color: '#4F46E5', fontWeight: 700, textDecoration: 'underline' }}>
                    Pexels License ↗
                  </a>
                  . Attribution is maintained in our registry alongside Creative Commons records.
                </p>
              </div>

              <div className="edp-sensory-item" style={{ borderLeftColor: '#059669' }}>
                <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.7px', textTransform: 'uppercase', color: '#059669', marginBottom: '5px' }}>
                  Music &amp; Neighbourhood Soundtracks (Spotify)
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: '#374151', lineHeight: 1.55 }}>
                  Neighbourhood soundtracks in Travelvrse are streamed via official Spotify Embeds. All track and playlist rights remain with their respective artists, labels, and Spotify. Travelvrse is not affiliated with, sponsored by, or endorsed by Spotify.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </Layout>
  );
}
