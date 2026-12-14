import React, { useState } from 'react';
import { Users, HelpCircle, CheckCircle2, Sparkles, Clock } from 'lucide-react';

export default function NeighbourhoodVibeWalkModule({ cityName, tribes = [], quiz = [], tone = 'light' }) {
  const [answers, setAnswers] = useState({});
  const isLight = tone === 'light';

  if ((!tribes || tribes.length === 0) && (!quiz || quiz.length === 0)) {
    return null;
  }

  const answeredCount = Object.keys(answers).length;
  const correctCount = quiz.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <section
      aria-label={`${cityName} Who You Will Meet and Local Vibe Quiz`}
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}
    >
      {/* Part A: Who You'll Meet in [Neighbourhood] */}
      {tribes.length > 0 && (
        <div
          style={{
            borderRadius: '20px',
            background: isLight ? '#FFFFFF' : 'rgba(17, 20, 25, 0.92)',
            border: isLight ? '1px solid rgba(17, 19, 24, 0.08)' : '1px solid rgba(255, 255, 255, 0.09)',
            padding: '24px',
            boxShadow: isLight ? '0 10px 30px rgba(17, 19, 24, 0.05)' : 'none'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: isLight ? '#E11D74' : '#e6c587', marginBottom: '4px' }}>
                <Users size={13} /> From Our Vibe Walk Field Audits
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(22px, 3vw, 26px)', fontWeight: 600, margin: 0, color: isLight ? '#111318' : '#f8f7f4' }}>
                Who You’ll Meet in {cityName}
              </h2>
            </div>
            <span style={{ fontSize: '12px', color: isLight ? '#6B7280' : 'rgba(248, 247, 244, 0.56)' }}>
              Real crowd rhythm by time of day
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
            {tribes.map((tribe) => (
              <div
                key={tribe.window}
                style={{
                  borderRadius: '14px',
                  background: isLight ? '#FAF9F6' : 'rgba(255, 255, 255, 0.03)',
                  border: isLight ? '1px solid rgba(17, 19, 24, 0.07)' : '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700, color: isLight ? '#059669' : '#6ee7b7' }}>
                      <Clock size={12} /> {tribe.window}
                    </span>
                    <span style={{ fontSize: '10.5px', padding: '2px 9px', borderRadius: '999px', background: isLight ? '#FDF2F8' : 'rgba(230, 197, 135, 0.12)', border: isLight ? '1px solid #F9A8D4' : 'none', color: isLight ? '#9D174D' : '#e6c587', fontWeight: 700 }}>
                      {tribe.acousticFeel}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '18px', fontWeight: 600, margin: '0 0 8px 0', color: isLight ? '#111318' : '#f8f7f4' }}>
                    {tribe.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: isLight ? '#374151' : 'rgba(248, 247, 244, 0.76)', lineHeight: 1.55, margin: 0 }}>
                    {tribe.crowd}
                  </p>
                </div>

                <div style={{ paddingTop: '10px', borderTop: isLight ? '1px solid rgba(17, 19, 24, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)', fontSize: '12px', color: isLight ? '#4F46E5' : '#bae6fd', lineHeight: 1.45 }}>
                  <strong style={{ color: isLight ? '#111318' : '#f8f7f4' }}>Local move:</strong> {tribe.localMove}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Part B: Playable Local Vibe Quiz */}
      {quiz.length > 0 && (
        <div
          style={{
            borderRadius: '20px',
            background: isLight ? '#FFFFFF' : 'linear-gradient(145deg, rgba(17, 20, 25, 0.96), rgba(15, 23, 42, 0.92))',
            border: isLight ? '1px solid rgba(79, 70, 229, 0.18)' : '1px solid rgba(110, 231, 183, 0.22)',
            padding: '24px',
            boxShadow: isLight ? '0 10px 30px rgba(17, 19, 24, 0.05)' : 'none'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '18px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: isLight ? '#4F46E5' : '#6ee7b7', marginBottom: '4px' }}>
                <HelpCircle size={13} /> 30-Second Local Insider Check
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(22px, 3vw, 26px)', fontWeight: 600, margin: 0, color: isLight ? '#111318' : '#f8f7f4' }}>
                Test Your {cityName} Vibe Knowledge
              </h2>
            </div>

            <div style={{
              padding: '6px 12px',
              borderRadius: '999px',
              background: answeredCount === quiz.length ? (isLight ? '#ECFDF5' : 'rgba(16, 185, 129, 0.16)') : (isLight ? '#F3F4F6' : 'rgba(255, 255, 255, 0.06)'),
              border: answeredCount === quiz.length ? (isLight ? '1px solid #6EE7B7' : '1px solid rgba(16, 185, 129, 0.45)') : (isLight ? '1px solid #E5E7EB' : '1px solid rgba(255, 255, 255, 0.12)'),
              fontSize: '12px',
              fontWeight: 700,
              color: answeredCount === quiz.length ? (isLight ? '#065F46' : '#6ee7b7') : (isLight ? '#111318' : '#e2e8f0')
            }}>
              {answeredCount === 0
                ? `${quiz.length} quick questions`
                : `Score: ${correctCount} / ${quiz.length} ${answeredCount === quiz.length ? '· Local Insider' : ''}`}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
            {quiz.map((q, qIdx) => {
              const picked = answers[q.id];
              const isAnswered = typeof picked === 'number';
              const isCorrect = picked === q.correctIndex;

              return (
                <div
                  key={q.id}
                  style={{
                    borderRadius: '14px',
                    background: isLight ? '#FAF9F6' : 'rgba(11, 13, 16, 0.65)',
                    border: isLight ? '1px solid rgba(17, 19, 24, 0.08)' : '1px solid rgba(255, 255, 255, 0.09)',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 700, color: isLight ? '#D97706' : '#e6c587', letterSpacing: '0.08em' }}>
                    QUESTION 0{qIdx + 1}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: isLight ? '#111318' : '#f8f7f4', lineHeight: 1.45 }}>
                    {q.question}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    {q.options.map((opt, optIdx) => {
                      const isThisPicked = picked === optIdx;
                      const isThisRight = optIdx === q.correctIndex;
                      let bg = isLight ? '#FFFFFF' : 'rgba(255, 255, 255, 0.04)';
                      let border = isLight ? '1px solid rgba(17, 19, 24, 0.12)' : '1px solid rgba(255, 255, 255, 0.12)';
                      let color = isLight ? '#1F2937' : '#e2e8f0';

                      if (isAnswered) {
                        if (isThisRight) {
                          bg = isLight ? '#ECFDF5' : 'rgba(16, 185, 129, 0.18)';
                          border = isLight ? '1px solid #34D399' : '1px solid rgba(16, 185, 129, 0.55)';
                          color = isLight ? '#065F46' : '#ecfdf5';
                        } else if (isThisPicked) {
                          bg = isLight ? '#FFF1F2' : 'rgba(251, 113, 133, 0.16)';
                          border = isLight ? '1px solid #FDA4AF' : '1px solid rgba(251, 113, 133, 0.5)';
                          color = isLight ? '#9F1239' : '#fecdd3';
                        } else {
                          color = isLight ? '#9CA3AF' : 'rgba(248, 247, 244, 0.45)';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          style={{
                            textAlign: 'left',
                            padding: '9px 12px',
                            borderRadius: '10px',
                            background: bg,
                            border,
                            color,
                            fontSize: '12.5px',
                            fontWeight: isThisPicked || (isAnswered && isThisRight) ? 700 : 500,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px'
                          }}
                        >
                          <span>{opt}</span>
                          {isAnswered && isThisRight && <CheckCircle2 size={14} style={{ color: isLight ? '#059669' : '#34d399', flexShrink: 0 }} />}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div style={{
                      marginTop: '4px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: isCorrect ? (isLight ? '#ECFDF5' : 'rgba(16, 185, 129, 0.1)') : (isLight ? '#FFFBEB' : 'rgba(230, 197, 135, 0.1)'),
                      border: isCorrect ? (isLight ? '1px solid #6EE7B7' : '1px solid rgba(16, 185, 129, 0.3)') : (isLight ? '1px solid #FCD34D' : '1px solid rgba(230, 197, 135, 0.3)'),
                      fontSize: '12px',
                      color: isLight ? '#1F2937' : '#f8f7f4',
                      lineHeight: 1.5,
                      display: 'flex',
                      gap: '7px',
                      alignItems: 'flex-start'
                    }}>
                      <Sparkles size={13} style={{ color: isCorrect ? (isLight ? '#059669' : '#6ee7b7') : (isLight ? '#D97706' : '#e6c587'), flexShrink: 0, marginTop: '2px' }} />
                      <span>{q.insiderReveal}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <details style={{ marginTop: '14px', padding: '10px 14px', borderRadius: '12px', background: isLight ? '#F8FAFC' : 'rgba(255, 255, 255, 0.03)', border: isLight ? '1px solid rgba(17, 19, 24, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)' }}>
            <summary style={{ cursor: 'pointer', fontSize: '12px', fontWeight: 700, color: isLight ? '#374151' : 'rgba(248, 247, 244, 0.72)' }}>
              View {cityName} Local Insider Answers &amp; Field Notes
            </summary>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              {quiz.map((q) => (
                <div key={`reveal-${q.id}`} style={{ fontSize: '12.5px', color: isLight ? '#374151' : 'rgba(248, 247, 244, 0.8)', lineHeight: 1.5 }}>
                  <strong style={{ color: isLight ? '#111318' : '#e6c587' }}>{q.question}</strong> — {q.insiderReveal}
                </div>
              ))}
            </div>
          </details>
        </div>
      )}
    </section>
  );
}
