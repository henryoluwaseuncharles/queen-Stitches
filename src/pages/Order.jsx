import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getDesigns, getServices, createOrder } from '../lib/store';
import { BUSINESS, whatsappLink, formatDate } from '../data/siteData';

const STEPS = ['Your request', 'Contact details', 'Requirements', 'Review'];

function emptyForm() {
  return {
    requestType: 'Design',
    designId: '',
    serviceName: '',
    category: '',
    name: '',
    phone: '',
    email: '',
    contactMethod: 'WhatsApp',
    description: '',
    fabric: '',
    colours: '',
    occasion: '',
    dueDate: '',
    measurements: '',
    notes: '',
    referenceImageName: '',
  };
}

export default function Order() {
  const [searchParams] = useSearchParams();
  const designs = getDesigns();
  const services = getServices();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitKey] = useState(() => 'qs_submit_' + Math.random().toString(36).slice(2));

  useEffect(() => {
    const designId = searchParams.get('design');
    const type = searchParams.get('type');
    const service = searchParams.get('service');
    setForm(f => {
      const next = { ...f };
      if (designId && designs.some(d => d.id === designId)) {
        next.requestType = 'Design';
        next.designId = designId;
      } else if (type === 'custom') {
        next.requestType = 'Custom design';
        next.designId = '';
      } else if (type === 'service') {
        next.requestType = 'Service';
        next.serviceName = service || '';
        next.designId = '';
      }
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const selectedDesign = useMemo(() => designs.find(d => d.id === form.designId) || null, [designs, form.designId]);

  function setField(name, value) {
    setForm(f => ({ ...f, [name]: value }));
    setErrors(e => ({ ...e, [name]: '' }));
  }

  function onFileChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) { setField('referenceImageName', ''); return; }
    const okTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
    if (!okTypes.includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp|heic)$/i)) {
      setErrors(err => ({ ...err, referenceImage: 'Please choose a JPG, PNG or WEBP image.' }));
      e.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors(err => ({ ...err, referenceImage: 'Please choose an image under 5MB.' }));
      e.target.value = '';
      return;
    }
    setErrors(err => ({ ...err, referenceImage: '' }));
    setField('referenceImageName', file.name);
  }

  function validateStep(s) {
    const e = {};
    if (s === 0) {
      if (form.requestType === 'Design' && !form.designId) e.designId = 'Please select a design.';
      if (form.requestType === 'Service' && !form.serviceName) e.serviceName = 'Please select a service.';
      if (form.requestType === 'Custom design' && !form.description.trim() && !form.category) {
        // allow moving on but encourage description in step 3; no hard block here
      }
    }
    if (s === 1) {
      if (!form.name.trim()) e.name = 'Please enter your full name.';
      if (!form.phone.trim()) e.phone = 'Please enter your phone number.';
      else if (form.phone.trim().replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.';
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
      if (!form.contactMethod) e.contactMethod = 'Please choose a preferred contact method.';
    }
    if (s === 2) {
      if (!form.description.trim()) e.description = 'Please describe what you would like made.';
      if (form.dueDate) {
        const today = new Date();
        today.setHours(0,0,0,0);
        const due = new Date(form.dueDate + 'T00:00:00');
        if (due < today) e.dueDate = 'Please choose a date from today onward.';
      }
    }
    return e;
  }

  function goNext() {
    const e = validateStep(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep(s => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function goBack() {
    setErrors({});
    setStep(s => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submit() {
    const allErrors = { ...validateStep(0), ...validateStep(1), ...validateStep(2) };
    if (Object.keys(allErrors).length) {
      setErrors(allErrors);
      // jump to the first step with an error
      if (Object.keys(validateStep(0)).length) setStep(0);
      else if (Object.keys(validateStep(1)).length) setStep(1);
      else setStep(2);
      return;
    }
    // Prevent double submission.
    if (sessionStorage.getItem(submitKey)) return;
    setSubmitting(true);
    try {
      const order = createOrder({
        ...form,
        designName: selectedDesign ? selectedDesign.name : '',
      });
      sessionStorage.setItem(submitKey, order.ref);
      setSubmittedOrder(order);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedOrder) {
    const waMsg = `Hello Quen Stitches, I just placed an order request.\n\nOrder reference: ${submittedOrder.ref}\nName: ${submittedOrder.customer.name}\nRequest: ${submittedOrder.requestType}${submittedOrder.designName ? ` - ${submittedOrder.designName}` : ''}${submittedOrder.serviceName ? ` - ${submittedOrder.serviceName}` : ''}\n\nI would like to follow up on this request.`;
    return (
      <>
        <div className="page-hero">
          <div className="container">
            <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>Order request</span></p>
            <p className="eyebrow">Request received</p>
            <h1>Thank you, {submittedOrder.customer.name.split(' ')[0]}.</h1>
            <p>Your request has been received. We’ll review it and get back to you with the next steps.</p>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="success-panel card" style={{ maxWidth: 720, padding: '48px 32px' }}>
              <div className="success-icon" aria-hidden="true">✓</div>
              <h2>Your order reference</h2>
              <p>Keep this reference safe. You’ll need it to track your order.</p>
              <div className="ref-display">{submittedOrder.ref}</div>

              <div className="summary-box" style={{ textAlign: 'left', marginTop: 24 }}>
                <div className="summary-row"><span>Name</span><span>{submittedOrder.customer.name}</span></div>
                <div className="summary-row"><span>Phone</span><span>{submittedOrder.customer.phone}</span></div>
                <div className="summary-row"><span>Request</span><span>{submittedOrder.requestType}{submittedOrder.designName ? ` — ${submittedOrder.designName}` : ''}{submittedOrder.serviceName ? ` — ${submittedOrder.serviceName}` : ''}</span></div>
                {submittedOrder.occasion && <div className="summary-row"><span>Occasion</span><span>{submittedOrder.occasion}</span></div>}
                {submittedOrder.dueDate && <div className="summary-row"><span>Preferred date</span><span>{formatDate(submittedOrder.dueDate)}</span></div>}
                <div className="summary-row"><span>Status</span><span>Pending Review</span></div>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.75 }}>
                <strong style={{ color: 'var(--ink-soft)' }}>What happens next:</strong> we’ll review your request and contact you on {submittedOrder.customer.contactMethod.toLowerCase()} with a quote and timeline. Production is only confirmed after you accept the quote.
              </p>

              <div className="success-actions">
                <a className="btn btn-primary" href={whatsappLink(waMsg)} target="_blank" rel="noreferrer">Follow up on WhatsApp</a>
                <Link className="btn btn-outline" to={`/track?ref=${encodeURIComponent(submittedOrder.ref)}&phone=${encodeURIComponent(submittedOrder.customer.phone)}`}>Track this order</Link>
                <button className="btn btn-ghost" onClick={() => window.print()}>Print confirmation</button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>Place an order</span></p>
          <p className="eyebrow">Order request</p>
          <h1>Place an order.</h1>
          <p>Tell us what you’d like made. We’ll review your request, confirm the details, and send you a quote before anything is final.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="form-shell">
            <div className="form-main">
              <div className="stepper" aria-label="Form progress">
                {STEPS.map((label, i) => (
                  <div key={label} className={`stepper-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                    <span className="num" aria-hidden="true">{i < step ? '✓' : i + 1}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              {step === 0 && (
                <div>
                  <h2 className="form-section-title">What would you like?</h2>
                  <p className="form-section-desc">Choose a design from our portfolio, pick a service, or tell us about a custom idea.</p>

                  <div className="field">
                    <label>Request type</label>
                    <div className="radio-group">
                      {['Design', 'Service', 'Custom design'].map(t => (
                        <label className="radio-label" key={t}>
                          <input
                            type="radio"
                            name="requestType"
                            value={t}
                            checked={form.requestType === t}
                            onChange={e => { setField('requestType', e.target.value); if (e.target.value !== 'Design') setField('designId', ''); }}
                          />
                          <span>{t}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {form.requestType === 'Design' && (
                    <div className="field">
                      <label htmlFor="designId">Select a design</label>
                      <select id="designId" value={form.designId} onChange={e => setField('designId', e.target.value)} className={errors.designId ? 'input-invalid' : ''}>
                        <option value="">Choose a design...</option>
                        {designs.map(d => <option key={d.id} value={d.id}>{d.name} — {d.category}</option>)}
                      </select>
                      {errors.designId && <p className="field-error">{errors.designId}</p>}
                      {selectedDesign && (
                        <div style={{ marginTop: 16, display: 'flex', gap: 16, alignItems: 'flex-start', padding: 16, background: 'var(--bg)', border: '1px solid var(--line)' }}>
                          <img src={selectedDesign.image} alt={selectedDesign.name} style={{ width: 84, height: 112, objectFit: 'cover', filter: 'grayscale(100%)', flexShrink: 0 }} />
                          <div>
                            <p style={{ fontWeight: 600, marginBottom: 4 }}>{selectedDesign.name}</p>
                            <p style={{ fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.7 }}>{selectedDesign.category} · {selectedDesign.fabric}</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 6 }}>You can request adjustments in the next steps.</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {form.requestType === 'Service' && (
                    <div className="field">
                      <label htmlFor="serviceName">Select a service</label>
                      <select id="serviceName" value={form.serviceName} onChange={e => setField('serviceName', e.target.value)} className={errors.serviceName ? 'input-invalid' : ''}>
                        <option value="">Choose a service...</option>
                        {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                      </select>
                      {errors.serviceName && <p className="field-error">{errors.serviceName}</p>}
                    </div>
                  )}

                  {form.requestType === 'Custom design' && (
                    <div className="field">
                      <label htmlFor="category">Clothing type <span className="opt">(optional)</span></label>
                      <select id="category" value={form.category} onChange={e => setField('category', e.target.value)}>
                        <option value="">Select a type...</option>
                        <option>Dress</option>
                        <option>Two-piece set</option>
                        <option>Traditional wear</option>
                        <option>Bridal / occasion</option>
                        <option>Corporate wear</option>
                        <option>Casual wear</option>
                        <option>Other</option>
                      </select>
                      <p className="field-hint">You’ll be able to describe your idea in detail in the next steps.</p>
                    </div>
                  )}

                  <div className="form-nav">
                    <span />
                    <button type="button" className="btn btn-primary" onClick={goNext}>Continue</button>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="form-section-title">Your contact details</h2>
                  <p className="form-section-desc">We’ll use this to follow up on your request and share your quote.</p>

                  <div className="field">
                    <label htmlFor="name">Full name</label>
                    <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={e => setField('name', e.target.value)} className={errors.name ? 'input-invalid' : ''} />
                    {errors.name && <p className="field-error">{errors.name}</p>}
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="phone">Phone number</label>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={e => setField('phone', e.target.value)} className={errors.phone ? 'input-invalid' : ''} placeholder="e.g. 0803 123 4567" />
                      {errors.phone && <p className="field-error">{errors.phone}</p>}
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email address <span className="opt">(optional)</span></label>
                      <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={e => setField('email', e.target.value)} className={errors.email ? 'input-invalid' : ''} />
                      {errors.email && <p className="field-error">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="field">
                    <label>Preferred contact method</label>
                    <div className="radio-group">
                      {['WhatsApp', 'Phone call', 'Email'].map(m => (
                        <label className="radio-label" key={m}>
                          <input type="radio" name="contactMethod" value={m} checked={form.contactMethod === m} onChange={e => setField('contactMethod', e.target.value)} />
                          <span>{m}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-nav">
                    <button type="button" className="btn btn-outline" onClick={goBack}>Back</button>
                    <button type="button" className="btn btn-primary" onClick={goNext}>Continue</button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="form-section-title">Your requirements</h2>
                  <p className="form-section-desc">The more detail you share, the easier it is for us to give you an accurate quote.</p>

                  <div className="field">
                    <label htmlFor="description">Describe what you want</label>
                    <textarea
                      id="description"
                      value={form.description}
                      onChange={e => setField('description', e.target.value)}
                      className={errors.description ? 'input-invalid' : ''}
                      placeholder="Tell us about the style, fit, any changes you'd like, or the idea you have in mind..."
                    />
                    {errors.description && <p className="field-error">{errors.description}</p>}
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="fabric">Preferred fabric <span className="opt">(optional)</span></label>
                      <input id="fabric" type="text" value={form.fabric} onChange={e => setField('fabric', e.target.value)} placeholder="e.g. Ankara, lace, satin" />
                    </div>
                    <div className="field">
                      <label htmlFor="colours">Colours <span className="opt">(optional)</span></label>
                      <input id="colours" type="text" value={form.colours} onChange={e => setField('colours', e.target.value)} placeholder="e.g. emerald green and gold" />
                    </div>
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="occasion">Occasion <span className="opt">(optional)</span></label>
                      <input id="occasion" type="text" value={form.occasion} onChange={e => setField('occasion', e.target.value)} placeholder="e.g. wedding, birthday, work" />
                    </div>
                    <div className="field">
                      <label htmlFor="dueDate">When do you need it? <span className="opt">(optional)</span></label>
                      <input id="dueDate" type="date" value={form.dueDate} onChange={e => setField('dueDate', e.target.value)} className={errors.dueDate ? 'input-invalid' : ''} />
                      {errors.dueDate && <p className="field-error">{errors.dueDate}</p>}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="measurements">Measurements <span className="opt">(optional)</span></label>
                    <textarea id="measurements" value={form.measurements} onChange={e => setField('measurements', e.target.value)} placeholder="e.g. Bust 36, Waist 28, Hip 40, Length 60 (inches). If you don't have measurements yet, you can write 'To be taken in studio'." style={{ minHeight: 100 }} />
                    <p className="field-hint">Your measurements are kept private and only used for your order.</p>
                  </div>

                  <div className="field">
                    <label htmlFor="referenceImage">Reference image <span className="opt">(optional)</span></label>
                    <input id="referenceImage" type="file" accept="image/png,image/jpeg,image/webp,image/heic" onChange={onFileChange} />
                    {form.referenceImageName && <p className="field-hint">Selected: {form.referenceImageName}</p>}
                    {errors.referenceImage && <p className="field-error">{errors.referenceImage}</p>}
                    <p className="field-hint">JPG, PNG or WEBP, up to 5MB. In this demo, image uploads are noted but not stored — in production they are saved securely to private storage.</p>
                  </div>

                  <div className="field">
                    <label htmlFor="notes">Anything else we should know? <span className="opt">(optional)</span></label>
                    <textarea id="notes" value={form.notes} onChange={e => setField('notes', e.target.value)} placeholder="Delivery preference, special requests, or timing notes." style={{ minHeight: 100 }} />
                  </div>

                  <div className="form-nav">
                    <button type="button" className="btn btn-outline" onClick={goBack}>Back</button>
                    <button type="button" className="btn btn-primary" onClick={goNext}>Review request</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="form-section-title">Review your request</h2>
                  <p className="form-section-desc">Please check the details below before submitting. You’ll receive an order reference after this step.</p>

                  <div className="summary-box">
                    <div className="summary-row"><span>Request type</span><span>{form.requestType}</span></div>
                    {selectedDesign && <div className="summary-row"><span>Design</span><span>{selectedDesign.name}</span></div>}
                    {form.serviceName && <div className="summary-row"><span>Service</span><span>{form.serviceName}</span></div>}
                    {form.category && <div className="summary-row"><span>Clothing type</span><span>{form.category}</span></div>}
                    <div className="summary-row"><span>Full name</span><span>{form.name}</span></div>
                    <div className="summary-row"><span>Phone</span><span>{form.phone}</span></div>
                    <div className="summary-row"><span>Email</span><span>{form.email || '—'}</span></div>
                    <div className="summary-row"><span>Preferred contact</span><span>{form.contactMethod}</span></div>
                    <div className="summary-row"><span>Description</span><span>{form.description}</span></div>
                    <div className="summary-row"><span>Fabric</span><span>{form.fabric || '—'}</span></div>
                    <div className="summary-row"><span>Colours</span><span>{form.colours || '—'}</span></div>
                    <div className="summary-row"><span>Occasion</span><span>{form.occasion || '—'}</span></div>
                    <div className="summary-row"><span>Needed by</span><span>{form.dueDate ? formatDate(form.dueDate) : '—'}</span></div>
                    <div className="summary-row"><span>Measurements</span><span style={{ whiteSpace: 'pre-wrap' }}>{form.measurements || '—'}</span></div>
                    <div className="summary-row"><span>Reference image</span><span>{form.referenceImageName || '—'}</span></div>
                    <div className="summary-row"><span>Other notes</span><span style={{ whiteSpace: 'pre-wrap' }}>{form.notes || '—'}</span></div>
                  </div>

                  <div className="notice notice-warn" style={{ marginBottom: 24 }}>
                    <strong>Before you submit:</strong> this is an order request, not a confirmed order. We’ll review it, share a quote and timeline, and only begin production after you confirm.
                  </div>

                  <div className="form-nav">
                    <button type="button" className="btn btn-outline" onClick={goBack}>Back</button>
                    <button type="button" className="btn btn-primary" onClick={submit} disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit request'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <aside className="form-aside">
              <div className="aside-card">
                <h3>What happens next</h3>
                <ul>
                  <li>We review your request and confirm the details.</li>
                  <li>You receive a quote and timeline.</li>
                  <li>You confirm when you’re happy to go ahead.</li>
                  <li>We make your piece and let you know when it’s ready.</li>
                </ul>
              </div>
              <div className="aside-card">
                <h3>Need help?</h3>
                <p>If you’re not sure what to choose, send us a message and we’ll guide you.</p>
                <p className="contact-line"><a href={whatsappLink("Hello Quen Stitches, I need help placing an order.")} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
                <p className="contact-line"><a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a></p>
              </div>
              <div className="aside-card">
                <h3>Your privacy</h3>
                <p>Your contact details, measurements and reference images are used only for your order and are kept private.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
