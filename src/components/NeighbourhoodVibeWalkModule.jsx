import React, { useState } from 'react';
import { Users, HelpCircle, CheckCircle2, Sparkles, Clock } from 'lucide-react';

export default function NeighbourhoodVibeWalkModule({ cityName, tribes = [], quiz = [] }) {
  const [answers, setAnswers] = useState({});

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
            background: 'rgba(17, 20, 25, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            padding: '24px'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#e6c587', marginBottom: '4px' }}>
                <Users size={13} /> From Our Vibe Walk Field Audits
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 500, margin: 0, color: '#f8f7f4' }}>
                Who You’ll Meet in {cityName}
              </h2>
            </div>
            <span style={{ fontSize: '12px', color: 'rgba(248, 247, 244, 0.56)' }}>
              Real crowd rhythm by time of day
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
            {tribes.map((tribe) => (
              <div
                key={tribe.window}
                style={{
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700, color: '#6ee7b7' }}>
                      <Clock size={12} /> {tribe.window}
                    </span>
                    <span style={{ fontSize: '10.5px', padding: '2px 8px', borderRadius: '999px', background: 'rgba(230, 197, 135, 0.12)', color: '#e6c587', fontWeight: 600 }}>
                      {tribe.acousticFeel}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '18px', fontWeight: 500, margin: '0 0 8px 0', color: '#f8f7f4' }}>
                    {tribe.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'rgba(248, 247, 244, 0.76)', lineHeight: 1.55, margin: 0 }}>
                    {tribe.crowd}
                  </p>
                </div>

                <div style={{ paddingTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '12px', color: '#bae6fd', lineHeight: 1.45 }}>
                  <strong style={{ color: '#f8f7f4' }}>Local move:</strong> {tribe.localMove}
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
            background: 'linear-gradient(145deg, rgba(17, 20, 25, 0.96), rgba(15, 23, 42, 0.92))',
            border: '1px solid rgba(110, 231, 183, 0.22)',
            padding: '24px'
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '18px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6ee7b7', marginBottom: '4px' }}>
                <HelpCircle size={13} /> 30-Second Local Insider Check
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 500, margin: 0, color: '#f8f7f4' }}>
                Test Your {cityName} Vibe Knowledge
              </h2>
            </div>

            <div style={{
              padding: '6px 12px',
              borderRadius: '999px',
              background: answeredCount === quiz.length ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255, 255, 255, 0.06)',
              border: answeredCount === quiz.length ? '1px solid rgba(16, 185, 129, 0.45)' : '1px solid rgba(255, 255, 255, 0.12)',
              fontSize: '12px',
              fontWeight: 700,
              color: answeredCount === quiz.length ? '#6ee7b7' : '#e2e8f0'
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
                    background: 'rgba(11, 13, 16, 0.65)',
                    border: '1px solid rgba(255, 255, 255, 0.09)',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#e6c587', letterSpacing: '0.08em' }}>
                    QUESTION 0{qIdx + 1}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#f8f7f4', lineHeight: 1.45 }}>
                    {q.question}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                    {q.options.map((opt, optIdx) => {
                      const isThisPicked = picked === optIdx;
                      const isThisRight = optIdx === q.correctIndex;
                      let bg = 'rgba(255, 255, 255, 0.04)';
                      let border = '1px solid rgba(255, 255, 255, 0.12)';
                      let color = '#e2e8f0';

                      if (isAnswered) {
                        if (isThisRight) {
                          bg = 'rgba(16, 185, 129, 0.18)';
                          border = '1px solid rgba(16, 185, 129, 0.55)';
                          color = '#ecfdf5';
                        } else if (isThisPicked) {
                          bg = 'rgba(251, 113, 133, 0.16)';
                          border = '1px solid rgba(251, 113, 133, 0.5)';
                          color = '#fecdd3';
                        } else {
                          color = 'rgba(248, 247, 244, 0.45)';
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
                            fontWeight: isThisPicked || (isAnswered && isThisRight) ? 600 : 400,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px'
                          }}
                        >
                          <span>{opt}</span>
                          {isAnswered && isThisRight && <CheckCircle2 size={14} style={{ color: '#34d399', flexShrink: 0 }} />}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div style={{
                      marginTop: '4px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(230, 197, 135, 0.1)',
                      border: isCorrect ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(230, 197, 135, 0.3)',
                      fontSize: '12px',
                      color: '#f8f7f4',
                      lineHeight: 1.5,
                      display: 'flex',
                      gap: '7px',
                      alignItems: 'flex-start'
                    }}>
                      <Sparkles size={13} style={{ color: isCorrect ? '#6ee7b7' : '#e6c587', flexShrink: 0, marginTop: '2px' }} />
                      <span>{q.insiderReveal}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <details style={{ marginTop: '14px', padding: '10px 14px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <summary style={{ cursor: 'pointer', fontSize: '12px', fontWeight: 600, color: 'rgba(248, 247, 244, 0.72)' }}>
              View {cityName} Local Insider Answers &amp; Field Notes
            </summary>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              {quiz.map((q) => (
                <div key={`reveal-${q.id}`} style={{ fontSize: '12.5px', color: 'rgba(248, 247, 244, 0.8)', lineHeight: 1.5 }}>
                  <strong style={{ color: '#e6c587' }}>{q.question}</strong> — {q.insiderReveal}
                </div>
              ))}
            </div>
          </details>
        </div>
      )}
    </section>
  );
}
