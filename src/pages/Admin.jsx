import { useMemo, useState } from 'react';
import { getOrders, getEnquiries, isAdmin, adminLogin, adminLogout, setOrderStatus, setOrderQuote, addOrderNote, updateEnquiry, getSettings, saveSettings, getDesigns, resetDemoData } from '../lib/store';
import { ORDER_STATUSES, formatDate, formatDateTime, statusClass, formatNaira } from '../data/siteData';

const TABS = ['Orders', 'Enquiries', 'Designs', 'Settings'];

export default function Admin() {
  const [authed, setAuthed] = useState(isAdmin());
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState('Orders');
  const [orders, setOrders] = useState(() => getOrders());
  const [enquiries, setEnquiries] = useState(() => getEnquiries());
  const [settings, setSettings] = useState(() => getSettings());
  const [designs] = useState(() => getDesigns());
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [quoteDraft, setQuoteDraft] = useState({ amount: '', timeline: '', note: '' });
  const [noteDraft, setNoteDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState('');
  const [notice, setNotice] = useState('');

  const selectedOrder = useMemo(() => orders.find(o => o.id === selectedOrderId) || null, [orders, selectedOrderId]);

  function refresh() {
    setOrders(getOrders());
    setEnquiries(getEnquiries());
    setSettings(getSettings());
  }

  function handleLogin(e) {
    e.preventDefault();
    if (adminLogin(password)) {
      setAuthed(true);
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('Incorrect password. For this demo, use the password provided in the handover notes.');
    }
  }

  function handleLogout() {
    adminLogout();
    setAuthed(false);
    setSelectedOrderId(null);
  }

  function openOrder(order) {
    setSelectedOrderId(order.id);
    setStatusDraft(order.status);
    setQuoteDraft({
      amount: order.quote?.amount ?? '',
      timeline: order.quote?.timeline ?? '',
      note: order.quote?.note ?? '',
    });
    setNoteDraft('');
    setNotice('');
  }

  function handleStatusSave() {
    if (!selectedOrder || !statusDraft) return;
    setOrderStatus(selectedOrder.id, statusDraft, 'Admin', `Status updated to "${statusDraft}".`);
    refresh();
    setNotice('Order status updated.');
  }

  function handleQuoteSave(e) {
    e.preventDefault();
    if (!selectedOrder) return;
    const amount = Number(quoteDraft.amount);
    if (!amount || amount < 1) { setNotice('Please enter a valid quote amount.'); return; }
    setOrderQuote(selectedOrder.id, {
      amount,
      timeline: quoteDraft.timeline.trim(),
      note: quoteDraft.note.trim(),
    });
    refresh();
    setStatusDraft('Awaiting Customer Confirmation');
    setNotice('Quote saved and customer marked as awaiting confirmation.');
  }

  function handleAddNote(e) {
    e.preventDefault();
    if (!selectedOrder || !noteDraft.trim()) return;
    addOrderNote(selectedOrder.id, noteDraft.trim());
    setNoteDraft('');
    refresh();
    setNotice('Internal note added.');
  }

  function handleEnquiryStatus(id, status) {
    updateEnquiry(id, { status });
    refresh();
  }

  function handleSettingsSave(e) {
    e.preventDefault();
    saveSettings(settings);
    setNotice('Settings saved locally for this demo.');
  }

  function handleReset() {
    if (window.confirm('Reset demo data? This will clear local orders, enquiries and settings on this browser.')) {
      resetDemoData();
      setAuthed(false);
      setSelectedOrderId(null);
      setOrders(getOrders());
      setEnquiries(getEnquiries());
      setSettings(getSettings());
      setNotice('');
    }
  }

  if (!authed) {
    return (
      <div className="admin-shell">
        <div className="container">
          <div className="admin-login-wrap">
            <div className="admin-login-card">
              <p className="eyebrow">Admin</p>
              <h1>Studio sign in</h1>
              <p>This area is for the Quen Stitches team to manage orders, enquiries and content.</p>
              {loginError && <div className="notice notice-error" style={{ marginBottom: 20 }}>{loginError}</div>}
              <form onSubmit={handleLogin}>
                <div className="field">
                  <label htmlFor="password">Password</label>
                  <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign in</button>
              </form>
              <p className="admin-note">
                <strong>Demo note:</strong> this demo uses a local password gate. In production, this should use Firebase Authentication with admin-only access and server-side security rules. Demo password: <code>quen2026</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'Pending Review').length,
    active: orders.filter(o => ['Awaiting Customer Confirmation', 'Confirmed', 'In Production', 'Ready for Collection or Dispatch'].includes(o.status)).length,
    newEnquiries: enquiries.filter(e => e.status === 'New').length,
  };

  return (
    <div className="admin-shell">
      <div className="container">
        <div className="admin-top">
          <div>
            <p className="eyebrow">Admin dashboard</p>
            <h1>Welcome back.</h1>
            <p>Manage orders, review enquiries and keep the studio running smoothly.</p>
          </div>
          <div className="btn-row">
            <button className="btn btn-outline btn-sm" onClick={handleReset}>Reset demo data</button>
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Sign out</button>
          </div>
        </div>

        {notice && <div className="notice notice-success" style={{ marginBottom: 20 }}>{notice}</div>}

        <div className="admin-stats">
          <div className="stat-card"><span className="stat-label">Total orders</span><span className="stat-value">{stats.total}</span></div>
          <div className="stat-card"><span className="stat-label">Pending review</span><span className="stat-value">{stats.pending}</span></div>
          <div className="stat-card"><span className="stat-label">Active orders</span><span className="stat-value">{stats.active}</span></div>
          <div className="stat-card"><span className="stat-label">New enquiries</span><span className="stat-value">{stats.newEnquiries}</span></div>
        </div>

        <div className="admin-nav" aria-label="Admin sections">
          {TABS.map(t => (
            <button key={t} className={tab === t ? 'active' : ''} onClick={() => { setTab(t); setNotice(''); }}>{t}</button>
          ))}
        </div>

        {tab === 'Orders' && (
          <div className="order-detail-grid">
            <div className="admin-panel">
              <div className="admin-panel-header">
                <h2>Orders</h2>
                <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{orders.length} total</span>
              </div>
              {orders.length === 0 ? (
                <div className="empty-state">No orders yet.</div>
              ) : (
                <div className="table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Ref</th>
                        <th>Customer</th>
                        <th>Request</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(o => (
                        <tr key={o.id} onClick={() => openOrder(o)} style={{ cursor: 'pointer' }}>
                          <td className="ref">{o.ref}</td>
                          <td>
                            <div style={{ fontWeight: 500, color: 'var(--ink)' }}>{o.customer.name}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{o.customer.phone}</div>
                          </td>
                          <td>{o.requestType}{o.designName ? `: ${o.designName}` : ''}{o.serviceName ? `: ${o.serviceName}` : ''}</td>
                          <td><span className={`status-pill ${statusClass(o.status)}`}>{o.status}</span></td>
                          <td style={{ whiteSpace: 'nowrap' }}>{formatDate(o.createdAt)}</td>
                          <td><button className="btn btn-outline btn-xs" onClick={(e) => { e.stopPropagation(); openOrder(o); }}>View</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="admin-panel">
              {!selectedOrder ? (
                <div className="empty-state">Select an order to view details, set a quote, and update status.</div>
              ) : (
                <div>
                  <div className="admin-panel-header">
                    <div>
                      <p className="track-ref">Order</p>
                      <h2 style={{ marginBottom: 4 }}>{selectedOrder.ref}</h2>
                      <span className={`status-pill ${statusClass(selectedOrder.status)}`}>{selectedOrder.status}</span>
                    </div>
                  </div>

                  <div className="detail-block">
                    <h3>Customer</h3>
                    <ul className="detail-list">
                      <li><strong>Name</strong><span>{selectedOrder.customer.name}</span></li>
                      <li><strong>Phone</strong><span>{selectedOrder.customer.phone}</span></li>
                      <li><strong>Email</strong><span>{selectedOrder.customer.email || '—'}</span></li>
                      <li><strong>Preferred contact</strong><span>{selectedOrder.customer.contactMethod}</span></li>
                    </ul>
                  </div>

                  <div className="detail-block">
                    <h3>Request</h3>
                    <ul className="detail-list">
                      <li><strong>Type</strong><span>{selectedOrder.requestType}</span></li>
                      {selectedOrder.designName && <li><strong>Design</strong><span>{selectedOrder.designName}</span></li>}
                      {selectedOrder.serviceName && <li><strong>Service</strong><span>{selectedOrder.serviceName}</span></li>}
                      <li><strong>Description</strong><span>{selectedOrder.description}</span></li>
                      <li><strong>Fabric</strong><span>{selectedOrder.fabric || '—'}</span></li>
                      <li><strong>Colours</strong><span>{selectedOrder.colours || '—'}</span></li>
                      <li><strong>Occasion</strong><span>{selectedOrder.occasion || '—'}</span></li>
                      <li><strong>Needed by</strong><span>{selectedOrder.dueDate ? formatDate(selectedOrder.dueDate) : '—'}</span></li>
                      <li><strong>Measurements</strong><span style={{ whiteSpace: 'pre-wrap' }}>{selectedOrder.measurements || '—'}</span></li>
                      <li><strong>Notes</strong><span style={{ whiteSpace: 'pre-wrap' }}>{selectedOrder.notes || '—'}</span></li>
                    </ul>
                  </div>

                  <div className="detail-block">
                    <h3>Quote</h3>
                    {selectedOrder.quote && (
                      <div className="notice" style={{ marginBottom: 16 }}>
                        <p><strong>Current quote:</strong> {formatNaira(selectedOrder.quote.amount)}{selectedOrder.quote.timeline ? ` · ${selectedOrder.quote.timeline}` : ''}</p>
                        {selectedOrder.quote.note && <p style={{ marginTop: 6 }}>{selectedOrder.quote.note}</p>}
                        <p style={{ marginTop: 6, fontSize: '0.8rem', color: 'var(--muted)' }}>Sent {formatDateTime(selectedOrder.quote.sentAt)} · {selectedOrder.quoteAccepted ? 'Accepted by customer' : 'Not yet accepted'}</p>
                      </div>
                    )}
                    <form onSubmit={handleQuoteSave}>
                      <div className="field-row">
                        <div className="field">
                          <label htmlFor="quoteAmount">Price (NGN)</label>
                          <input id="quoteAmount" type="number" min="0" value={quoteDraft.amount} onChange={e => setQuoteDraft(d => ({ ...d, amount: e.target.value }))} placeholder="e.g. 65000" />
                        </div>
                        <div className="field">
                          <label htmlFor="quoteTimeline">Timeline</label>
                          <input id="quoteTimeline" type="text" value={quoteDraft.timeline} onChange={e => setQuoteDraft(d => ({ ...d, timeline: e.target.value }))} placeholder="e.g. 2 weeks" />
                        </div>
                      </div>
                      <div className="field">
                        <label htmlFor="quoteNote">Quote note <span className="opt">(optional)</span></label>
                        <textarea id="quoteNote" value={quoteDraft.note} onChange={e => setQuoteDraft(d => ({ ...d, note: e.target.value }))} style={{ minHeight: 90 }} placeholder="Any details for the customer..." />
                      </div>
                      <button type="submit" className="btn btn-primary btn-sm">Save quote &amp; mark awaiting confirmation</button>
                    </form>
                  </div>

                  <div className="detail-block">
                    <h3>Update status</h3>
                    <div className="status-controls">
                      <div className="field">
                        <label htmlFor="statusSelect">Order status</label>
                        <select id="statusSelect" value={statusDraft} onChange={e => setStatusDraft(e.target.value)}>
                          {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <button type="button" className="btn btn-outline btn-sm" onClick={handleStatusSave}>Update status</button>
                    </div>
                  </div>

                  <div className="detail-block">
                    <h3>Internal notes</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 14 }}>These notes are for the studio only and are not shown to the customer.</p>
                    <form onSubmit={handleAddNote}>
                      <div className="field">
                        <label htmlFor="noteDraft">Add a note</label>
                        <textarea id="noteDraft" value={noteDraft} onChange={e => setNoteDraft(e.target.value)} style={{ minHeight: 90 }} placeholder="e.g. Customer confirmed fabric choice on WhatsApp." />
                      </div>
                      <button type="submit" className="btn btn-outline btn-sm">Add note</button>
                    </form>
                    <div className="note-list">
                      {(selectedOrder.internalNotes || []).length === 0 && <p style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>No internal notes yet.</p>}
                      {[...(selectedOrder.internalNotes || [])].reverse().map((n, i) => (
                        <div className="note-item" key={i}>
                          <p className="note-meta">{formatDateTime(n.at)}</p>
                          <p>{n.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="detail-block">
                    <h3>Status history</h3>
                    <div className="timeline-list">
                      {[...(selectedOrder.statusHistory || [])].reverse().map((h, i) => (
                        <div className="timeline-item" key={i}>
                          <div className="timeline-dot" aria-hidden="true" />
                          <div className="timeline-content">
                            <p className="timeline-status">{h.status}</p>
                            <p className="timeline-note">{h.note || ''} {h.by ? `· ${h.by}` : ''}</p>
                            <p className="timeline-time">{formatDateTime(h.at)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'Enquiries' && (
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2>Enquiries</h2>
              <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{enquiries.length} total</span>
            </div>
            {enquiries.length === 0 ? (
              <div className="empty-state">No enquiries yet.</div>
            ) : (
              <div className="table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Name</th>
                      <th>Contact</th>
                      <th>Message</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map(enq => (
                      <tr key={enq.id}>
                        <td style={{ whiteSpace: 'nowrap' }}>{formatDate(enq.createdAt)}</td>
                        <td style={{ fontWeight: 500, color: 'var(--ink)' }}>{enq.name}</td>
                        <td>
                          <div style={{ fontSize: '0.82rem' }}>{enq.email || '—'}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{enq.phone || ''}</div>
                        </td>
                        <td style={{ maxWidth: 360 }}>{enq.message}</td>
                        <td><span className={`status-pill ${enq.status === 'New' ? 'status-pending' : 'status-completed'}`}>{enq.status}</span></td>
                        <td>
                          {enq.status === 'New' ? (
                            <button className="btn btn-outline btn-xs" onClick={() => handleEnquiryStatus(enq.id, 'Answered')}>Mark answered</button>
                          ) : (
                            <button className="btn btn-ghost btn-xs" onClick={() => handleEnquiryStatus(enq.id, 'New')}>Mark new</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'Designs' && (
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2>Designs</h2>
              <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{designs.length} items</span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 20, lineHeight: 1.7 }}>
              These are the portfolio designs shown on the website. In a production Firebase setup, you would add/edit/remove designs here and changes would be saved to Firestore.
            </p>
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Look</th>
                    <th>Category</th>
                    <th>Fabric</th>
                    <th>Timeline</th>
                  </tr>
                </thead>
                <tbody>
                  {designs.map(d => (
                    <tr key={d.id}>
                      <td>
                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                          <img src={d.image} alt="" style={{ width: 44, height: 58, objectFit: 'cover', objectPosition: 'center top', border: '1px solid var(--line)' }} />
                          <span style={{ fontWeight: 500, color: 'var(--ink)' }}>{d.name}</span>
                        </div>
                      </td>
                      <td>{d.category}</td>
                      <td>{d.fabric}</td>
                      <td>{d.timeline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'Settings' && (
          <div className="admin-panel" style={{ maxWidth: 760 }}>
            <div className="admin-panel-header">
              <h2>Business settings</h2>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 24, lineHeight: 1.7 }}>
              Update the business details shown on the website. In this demo, settings are saved in your browser.
            </p>
            <form onSubmit={handleSettingsSave}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="bizName">Business name</label>
                  <input id="bizName" type="text" value={settings.business.name} onChange={e => setSettings(s => ({ ...s, business: { ...s.business, name: e.target.value } }))} />
                </div>
                <div className="field">
                  <label htmlFor="bizPhone">Phone</label>
                  <input id="bizPhone" type="text" value={settings.business.phoneDisplay} onChange={e => setSettings(s => ({ ...s, business: { ...s.business, phoneDisplay: e.target.value, phone: e.target.value } }))} />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="bizEmail">Email</label>
                  <input id="bizEmail" type="email" value={settings.business.email} onChange={e => setSettings(s => ({ ...s, business: { ...s.business, email: e.target.value } }))} />
                </div>
                <div className="field">
                  <label htmlFor="bizAddress">Location</label>
                  <input id="bizAddress" type="text" value={settings.business.address} onChange={e => setSettings(s => ({ ...s, business: { ...s.business, address: e.target.value } }))} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="bizHours">Opening hours</label>
                <input id="bizHours" type="text" value={settings.business.hours} onChange={e => setSettings(s => ({ ...s, business: { ...s.business, hours: e.target.value } }))} />
              </div>
              <div className="field">
                <label htmlFor="bizDesc">Business description</label>
                <textarea id="bizDesc" value={settings.business.description} onChange={e => setSettings(s => ({ ...s, business: { ...s.business, description: e.target.value } }))} style={{ minHeight: 100 }} />
              </div>
              <button type="submit" className="btn btn-primary">Save settings</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
