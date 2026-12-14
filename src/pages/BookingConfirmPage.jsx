import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '../components/Layout';
import Footer from '../components/Footer';
import { completeSouthBankLiveBooking } from '../services/nuiteeLiveFeedService';
import { writeAtmosvibeIntent } from '../services/atmosvibeIntentService';
import { normaliseMoodId } from '../data/atmosvibeMoodTaxonomy';
import { CheckCircle2, AlertTriangle, ArrowLeft, Calendar, ShieldCheck, Loader2 } from 'lucide-react';

export default function BookingConfirmPage() {
  const [searchParams] = useSearchParams();
  const prebookId = searchParams.get('pid') || searchParams.get('prebookId') || '';
  const transactionId = searchParams.get('tid') || searchParams.get('transactionId') || '';

  const [status, setStatus] = useState('loading'); // 'loading' | 'confirmed' | 'needs_guest' | 'error'
  const [booking, setBooking] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [pendingMeta, setPendingMeta] = useState(() => {
    try {
      const raw = sessionStorage.getItem('travelvrse_pending_booking');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [firstName, setFirstName] = useState(pendingMeta?.firstName || '');
  const [lastName, setLastName] = useState(pendingMeta?.lastName || '');
  const [email, setEmail] = useState(pendingMeta?.email || '');

  const finalizeBooking = async (guest) => {
    setStatus('loading');
    setErrorMsg('');
    const res = await completeSouthBankLiveBooking({
      prebookId,
      transactionId,
      firstName: guest.firstName,
      lastName: guest.lastName,
      email: guest.email
    });

    if (res.ok && res.booking) {
      setBooking(res.booking);
      setStatus('confirmed');
      try {
        writeAtmosvibeIntent({
          eventType: 'completed_booking',
          neighbourhoodSlug: searchParams.get('hood') || pendingMeta?.neighbourhoodSlug || 'south-bank',
          activeTrendTag: searchParams.get('vibe') || pendingMeta?.activeTrendTag || null,
          activeMood: normaliseMoodId(searchParams.get('mood') || pendingMeta?.activeMood) || null,
          scenePreference: searchParams.get('scene') || pendingMeta?.scenePreference || null,
          stayAesthetic: searchParams.get('aesthetic') || pendingMeta?.stayAesthetic || null,
          slot: 'stay',
          entityId: searchParams.get('hotel') || res.booking?.hotelId || pendingMeta?.hotelId || null,
          entityName: res.booking?.hotelName || pendingMeta?.hotelName || searchParams.get('hotel') || null
        });
        sessionStorage.removeItem('travelvrse_pending_booking');
      } catch {
        // ignore
      }
    } else {
      setErrorMsg(res.error || 'Unable to confirm booking.');
      setStatus('error');
    }
  };

  useEffect(() => {
    if (!prebookId || !transactionId) {
      setStatus('error');
      setErrorMsg('Missing booking reference parameters (prebookId or transactionId).');
      return;
    }

    if (pendingMeta?.firstName && pendingMeta?.lastName && pendingMeta?.email) {
      finalizeBooking(pendingMeta);
    } else {
      setStatus('needs_guest');
    }
  }, [prebookId, transactionId]);

  const handleManualConfirm = (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return;
    const guest = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim() };
    setPendingMeta(guest);
    finalizeBooking(guest);
  };

  return (
    <Layout>
      <Helmet>
        <title>Booking Confirmation | Travelvrse</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div
        style={{
          minHeight: '80vh',
          background: '#FAF9F6',
          color: '#111318',
          padding: '48px 20px 80px 20px',
          fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif"
        }}
      >
        <div
          style={{
            maxWidth: '580px',
            margin: '0 auto',
            background: '#FFFFFF',
            border: '1px solid rgba(17, 19, 24, 0.08)',
            borderRadius: '20px',
            padding: '28px',
            boxShadow: '0 10px 30px rgba(17, 19, 24, 0.06)'
          }}
        >
          {status === 'loading' && (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <Loader2 size={36} color="#4F46E5" style={{ animation: 'spin 1s linear infinite', marginBottom: '12px' }} />
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: '0 0 8px 0', color: '#111318' }}>Finalizing Your Reservation…</h1>
              <p style={{ fontSize: '13.5px', color: '#4B5563', margin: 0 }}>
                Confirming your stay directly with the hotel via Nuitée. Please do not close this window.
              </p>
            </div>
          )}

          {status === 'needs_guest' && (
            <form onSubmit={handleManualConfirm}>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: '0 0 8px 0', color: '#111318' }}>Complete Your Reservation</h1>
              <p style={{ fontSize: '13px', color: '#4B5563', margin: '0 0 18px 0' }}>
                Payment succeeded! Enter the lead guest details below to issue your hotel confirmation code.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
                <input
                  required
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111318' }}
                />
                <input
                  required
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111318' }}
                />
              </div>
              <input
                required
                type="email"
                placeholder="Confirmation email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: '10px', border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111318', marginBottom: '16px' }}
              />
              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '999px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
                }}
              >
                Issue Hotel Confirmation
              </button>
            </form>
          )}

          {status === 'confirmed' && booking && (
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ECFDF5', border: '1px solid #6EE7B7', color: '#065F46', padding: '5px 12px', borderRadius: '999px', fontSize: '11.5px', fontWeight: 800, marginBottom: '14px' }}>
                <CheckCircle2 size={14} color="#059669" /> RESERVATION CONFIRMED
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '26px', fontWeight: 600, margin: '0 0 6px 0', color: '#111318' }}>
                {booking.hotel?.name || pendingMeta?.hotelName || 'Your Stay Is Confirmed'}
              </h1>
              <p style={{ fontSize: '13.5px', color: '#4B5563', margin: '0 0 18px 0' }}>
                Confirmation sent to <strong style={{ color: '#111318' }}>{booking.guestInfo?.guestEmail || email}</strong>
              </p>

              <div style={{ background: '#FAF9F6', border: '1px solid rgba(17, 19, 24, 0.08)', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6B7280' }}>Booking Reference:</span>
                  <strong style={{ color: '#4F46E5' }}>{booking.bookingId}</strong>
                </div>
                {booking.hotelConfirmationCode && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#6B7280' }}>Hotel Confirmation Code:</span>
                    <strong style={{ color: '#059669' }}>{booking.hotelConfirmationCode}</strong>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#6B7280', display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Calendar size={13} /> Dates:</span>
                  <strong style={{ color: '#111318' }}>{booking.checkin || pendingMeta?.checkin} → {booking.checkout || pendingMeta?.checkout}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(17, 19, 24, 0.08)', paddingTop: '8px' }}>
                  <span style={{ color: '#6B7280' }}>Total Paid:</span>
                  <strong style={{ color: '#059669', fontSize: '15px' }}>
                    {booking.currency || pendingMeta?.currency || 'GBP'} {Number(booking.price || pendingMeta?.totalPrice || 0).toFixed(2)}
                  </strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#6B7280', marginBottom: '20px' }}>
                <ShieldCheck size={14} color="#059669" />
                <span>Fulfilled securely via Nuitée LiteAPI v3.0</span>
              </div>

              <Link
                to="/destinations/london/south-bank"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#EEF2FF',
                  border: '1px solid #C7D2FE',
                  color: '#4F46E5',
                  padding: '10px 18px',
                  borderRadius: '999px',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 700
                }}
              >
                <ArrowLeft size={14} /> Back to South Bank Hub
              </Link>
            </div>
          )}

          {status === 'error' && (
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#FFF1F2', border: '1px solid #FDA4AF', color: '#BE123C', padding: '5px 12px', borderRadius: '999px', fontSize: '11.5px', fontWeight: 800, marginBottom: '12px' }}>
                <AlertTriangle size={14} /> BOOKING ISSUE
              </div>
              <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '22px', fontWeight: 600, margin: '0 0 8px 0', color: '#111318' }}>We couldn’t finalize that reservation</h1>
              <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.55, margin: '0 0 18px 0' }}>
                {errorMsg}
              </p>
              <Link
                to="/destinations/london/south-bank"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'linear-gradient(135deg, #FF5733 0%, #E11D74 52%, #4F46E5 100%)',
                  color: '#FFFFFF',
                  padding: '10px 18px',
                  borderRadius: '999px',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                  boxShadow: '0 8px 20px rgba(225, 29, 116, 0.25)'
                }}
              >
                <ArrowLeft size={14} /> Return to South Bank Hub
              </Link>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </Layout>
  );
}
