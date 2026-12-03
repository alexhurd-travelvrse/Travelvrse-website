import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import mediaCredits from '../data/mediaCredits.json';

export default function PhotoCreditsPage() {
  const entries = Object.entries(mediaCredits);

  return (
    <Layout>
      <Helmet>
        <title>Photo Credits &amp; Open Licences | Travelvrse</title>
        <meta name="description" content="Creative Commons and editorial photography attribution for Travelvrse London neighbourhood guides and Vibe Match experiences." />
        <link rel="canonical" href="https://www.travelvrse.com/credits" />
      </Helmet>

      <div style={{ background: '#0b0d10', color: '#f8fafc', minHeight: '100vh', padding: '32px 20px 80px 20px', fontFamily: 'Inter, system-ui, sans-serif' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <div style={{ marginBottom: '24px' }}>
            <Link to="/" style={{ fontSize: '12px', fontWeight: 700, color: '#7dd3fc', textDecoration: 'none' }}>Ã¢â€ Â Back to Travelvrse</Link>
            <h1 style={{ fontSize: 'clamp(24px, 3.2vw, 34px)', fontWeight: 900, margin: '10px 0 8px 0' }}>
              Photo Credits &amp; Open Licences
            </h1>
            <p style={{ margin: 0, fontSize: '14px', color: '#94a3b8', lineHeight: 1.6, maxWidth: '720px' }}>
              Travelvrse uses real neighbourhood photography licensed under Creative Commons (via Wikimedia Commons / Geograph) and Unsplash editorial licences. All photographers and source licences are credited below.
            </p>
          </div>

          <div style={{
            background: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '18px',
            overflow: 'hidden'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#7dd3fc' }}>
                    <th style={{ padding: '12px 14px' }}>Preview</th>
                    <th style={{ padding: '12px 14px' }}>Area</th>
                    <th style={{ padding: '12px 14px' }}>Author / Source</th>
                    <th style={{ padding: '12px 14px' }}>Licence</th>
                    <th style={{ padding: '12px 14px' }}>Original</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map(([imgPath, meta]) => (
                    <tr key={imgPath} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <td style={{ padding: '8px 14px' }}>
                        <img
                          src={imgPath}
                          alt={meta.area || 'London neighbourhood'}
                          loading="lazy"
                          style={{ width: '64px', height: '42px', objectFit: 'cover', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.14)' }}
                        />
                      </td>
                      <td style={{ padding: '8px 14px', color: '#e2e8f0', fontWeight: 700, textTransform: 'capitalize' }}>
                        {(meta.area || '').replace('-', ' ')}
                      </td>
                      <td style={{ padding: '8px 14px', color: '#cbd5e1' }}>{meta.author}</td>
                      <td style={{ padding: '8px 14px', color: '#34d399', fontWeight: 700 }}>{meta.license}</td>
                      <td style={{ padding: '8px 14px' }}>
                        <a
                          href={meta.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: '#7dd3fc', textDecoration: 'underline', fontWeight: 600 }}
                        >
                          Source Ã¢â€ â€”
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{
            marginTop: '20px',
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '16px 20px'
          }}>
            <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#4ade80', marginBottom: '6px' }}>
              Music &amp; Neighbourhood Soundtracks
            </div>
            <p style={{ margin: 0, fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.55 }}>
              Neighbourhood soundtracks in Travelvrse are streamed via official Spotify Embeds. All track and playlist rights remain with their respective artists, labels, and Spotify. Travelvrse is not affiliated with, sponsored by, or endorsed by Spotify.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
