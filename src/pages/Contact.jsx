import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS, whatsappLink } from '../data/siteData';
import { addEnquiry } from '../lib/store';

const initial = { name: '', email: '', phone: '', message: '', company: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(err => ({ ...err, [name]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.message.trim()) e.message = 'Please enter a message.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.email.trim() && !form.phone.trim()) e.contact = 'Please provide an email address or phone number so we can reply.';
    return e;
  }

  function onSubmit(e) {
    e.preventDefault();
    // Honeypot: if filled, silently "succeed".
    if (form.company) {
      setSent(true);
      return;
    }
    const next = validate();
    if (Object.keys(next).length) { setErrors(next); return; }
    addEnquiry(form);
    setSent(true);
    setForm(initial);
  }

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>Contact</span></p>
          <p className="eyebrow">Contact</p>
          <h1>Let’s talk.</h1>
          <p>Have a question, an idea, or an occasion coming up? Send a message and we’ll get back to you.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-card">
              {sent ? (
                <div className="success-panel" style={{ padding: '24px 0' }}>
                  <div className="success-icon" aria-hidden="true">✓</div>
                  <h2>Message received.</h2>
                  <p>Thank you for reaching out. We’ll get back to you as soon as possible.</p>
                  <div className="success-actions">
                    <button className="btn btn-primary" onClick={() => { setSent(false); setErrors({}); }}>Send another message</button>
                    <Link to="/portfolio" className="btn btn-outline">View portfolio</Link>
                  </div>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Send a message</h2>
                  <p style={{ color: 'var(--muted)', marginBottom: 28, fontSize: '0.92rem', lineHeight: 1.7 }}>Fill in the form below and we’ll respond by your preferred contact method.</p>

                  {errors.contact && <div className="notice notice-error" style={{ marginBottom: 20 }}>{errors.contact}</div>}

                  <form onSubmit={onSubmit} noValidate>
                    <div className="field" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={onChange} />
                    </div>

                    <div className="field">
                      <label htmlFor="name">Full name</label>
                      <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} className={errors.name ? 'input-invalid' : ''} />
                      {errors.name && <p className="field-error">{errors.name}</p>}
                    </div>

                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="email">Email address <span className="opt">(optional)</span></label>
                        <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} className={errors.email ? 'input-invalid' : ''} />
                        {errors.email && <p className="field-error">{errors.email}</p>}
                      </div>
                      <div className="field">
                        <label htmlFor="phone">Phone number <span className="opt">(optional)</span></label>
                        <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} />
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="message">Your message</label>
                      <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Tell us about what you need..." className={errors.message ? 'input-invalid' : ''} />
                      {errors.message && <p className="field-error">{errors.message}</p>}
                    </div>

                    <button type="submit" className="btn btn-primary">Send message</button>
                  </form>
                </>
              )}
            </div>

            <div className="contact-details">
              <p className="eyebrow">Studio details</p>
              <h3>We’d love to hear from you.</h3>
              <p>For quick questions, WhatsApp is usually the fastest way to reach us. For orders, use the order form so we have all the details we need.</p>

              <ul className="contact-list">
                <li>
                  <span>Phone / WhatsApp</span>
                  <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
                </li>
                <li>
                  <span>Email</span>
                  <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                </li>
                <li>
                  <span>Location</span>
                  <p>{BUSINESS.address}</p>
                </li>
                <li>
                  <span>Hours</span>
                  <p>{BUSINESS.hours}</p>
                </li>
              </ul>

              <div className="btn-row">
                <a className="btn btn-primary whatsapp-cta" href={whatsappLink("Hello Quen Stitches, I'd like to make an enquiry.")} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
                <Link to="/order" className="btn btn-outline">Place an order</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
