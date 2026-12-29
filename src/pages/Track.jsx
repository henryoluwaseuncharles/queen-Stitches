import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getOrderByRef, acceptQuote } from '../lib/store';
import { formatDate, formatDateTime, statusClass, STATUS_NOTES, formatNaira, whatsappLink, BUSINESS } from '../data/siteData';

function normalizePhone(p) {
  return String(p || '').replace(/\D/g, '');
}

export default function Track() {
  const [searchParams] = useSearchParams();
  const [ref, setRef] = useState(searchParams.get('ref') || '');
  const [phone, setPhone] = useState(searchParams.get('phone') || '');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [lookedUp, setLookedUp] = useState(false);

  function lookup(r = ref, p = phone) {
    setError('');
    setResult(null);
    setLookedUp(true);
    const rClean = r.trim();
    const pClean = p.trim();
    if (!rClean || !pClean) {
      setError('Please enter your order reference and phone number.');
      return;
    }
    const order = getOrderByRef(rClean);
    if (!order) {
      setError('We couldn’t find an order with that reference. Please check and try again.');
      return;
    }
    // Simple verification: phone must match (last digits tolerant).
    const a = normalizePhone(order.customer.phone);
    const b = normalizePhone(pClean);
    const match = a && b && (a === b || a.endsWith(b) || b.endsWith(a));
    if (!match) {
      setError('The phone number does not match this order reference. Please check and try again.');
      return;
    }
    setResult(order);
  }

  useEffect(() => {
    const qRef = searchParams.get('ref');
    const qPhone = searchParams.get('phone');
    if (qRef && qPhone) {
      setRef(qRef);
      setPhone(qPhone);
      lookup(qRef, qPhone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleAcceptQuote() {
    if (!result) return;
    const updated = acceptQuote(result.id);
    if (updated) {
      setResult(updated);
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    lookup();
  }

  const timeline = result ? (result.statusHistory || []).filter(h => h.by !== 'System') : [];

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>Track order</span></p>
          <p className="eyebrow">Order tracking</p>
          <h1>Track your order.</h1>
          <p>Enter your order reference and the phone number you used when placing the request.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="track-layout">
            <div className="track-form-card">
              <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Find your order</h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 24, lineHeight: 1.7 }}>
                Your reference looks like <strong style={{ color: 'var(--ink-soft)' }}>QS-2026-1042</strong>.
              </p>

              {error && <div className="notice notice-error" style={{ marginBottom: 20 }}>{error}</div>}

              <form onSubmit={onSubmit} noValidate>
                <div className="field">
                  <label htmlFor="ref">Order reference</label>
                  <input id="ref" type="text" value={ref} onChange={e => setRef(e.target.value)} placeholder="QS-2026-0000" autoComplete="off" />
                </div>
                <div className="field">
                  <label htmlFor="trackPhone">Phone number</label>
                  <input id="trackPhone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="The phone number on the order" autoComplete="tel" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Track order</button>
              </form>

              <p style={{ marginTop: 20, fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.75 }}>
                Need help? <a href={whatsappLink('Hello Quen Stitches, I need help tracking my order.')} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>Contact us on WhatsApp</a>.
              </p>
            </div>

            <div className={`track-result ${!result ? 'empty' : ''}`}>
              {!result ? (
                <div>
                  <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '1.8rem', color: '#A8A29A', marginBottom: 8 }}>Your order status will appear here.</p>
                  <p style={{ fontSize: '0.9rem' }}>{lookedUp ? 'No matching order to show.' : 'Enter your details to see the latest update.'}</p>
                </div>
              ) : (
                <div>
                  <p className="track-ref">Order reference</p>
                  <h2>{result.ref}</h2>
                  <p className="track-meta">Placed on {formatDate(result.createdAt)} · {result.requestType}{result.designName ? ` — ${result.designName}` : ''}{result.serviceName ? ` — ${result.serviceName}` : ''}</p>

                  <div style={{ marginBottom: 20 }}>
                    <span className={`status-pill ${statusClass(result.status)}`}>{result.status}</span>
                  </div>

                  <div className="notice" style={{ marginBottom: 8 }}>
                    {STATUS_NOTES[result.status] || 'Your order is being handled.'}
                  </div>

                  {result.quote && (
                    <div className="quote-box">
                      <p className="eyebrow" style={{ marginBottom: 10 }}>Your quote</p>
                      <div className="quote-amount">{formatNaira(result.quote.amount)}</div>
                      <p className="quote-meta">
                        {result.quote.timeline ? `Estimated timeline: ${result.quote.timeline}` : 'Timeline to be confirmed.'}
                        {result.quote.sentAt ? ` · Sent ${formatDate(result.quote.sentAt)}` : ''}
                      </p>
                      {result.quote.note && <p><strong style={{ color: 'var(--ink-soft)' }}>Note:</strong> {result.quote.note}</p>}

                      {result.status === 'Awaiting Customer Confirmation' && !result.quoteAccepted && (
                        <div style={{ marginTop: 18 }}>
                          <p style={{ marginBottom: 14 }}>If you’re happy with this quote, confirm below and we’ll move your order forward.</p>
                          <div className="btn-row">
                            <button className="btn btn-primary" onClick={handleAcceptQuote}>Accept quote</button>
                            <a className="btn btn-outline" href={whatsappLink(`Hello Quen Stitches, I have a question about my quote for order ${result.ref}.`)} target="_blank" rel="noreferrer">Ask a question</a>
                          </div>
                        </div>
                      )}

                      {result.quoteAccepted && (
                        <p style={{ marginTop: 14, color: '#34483E', fontWeight: 500 }}>Quote accepted. Thank you — we’ll be in touch with next steps.</p>
                      )}
                    </div>
                  )}

                  <div className="track-timeline">
                    <h3>Order updates</h3>
                    {timeline.length === 0 ? (
                      <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>No updates yet.</p>
                    ) : (
                      <div className="timeline-list">
                        {[...timeline].reverse().map((h, i) => (
                          <div className={`timeline-item ${i === 0 ? 'latest' : ''}`} key={`${h.status}-${h.at}-${i}`}>
                            <div className="timeline-dot" aria-hidden="true" />
                            <div className="timeline-content">
                              <p className="timeline-status">{h.status}</p>
                              {h.note && <p className="timeline-note">{h.note}</p>}
                              <p className="timeline-time">{formatDateTime(h.at)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--line)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <a className="btn btn-outline btn-sm" href={whatsappLink(`Hello Quen Stitches, I'd like an update on my order ${result.ref}.`)} target="_blank" rel="noreferrer">Message us about this order</a>
                    <span style={{ fontSize: '0.8rem', color: 'var(--muted)', alignSelf: 'center' }}>or call {BUSINESS.phoneDisplay}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
