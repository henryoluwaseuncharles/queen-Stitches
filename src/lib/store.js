import { DESIGNS, SERVICES, DEFAULT_SETTINGS, makeOrderRef } from '../data/siteData';

const KEYS = {
  orders: 'qs_orders',
  enquiries: 'qs_enquiries',
  designs: 'qs_designs',
  services: 'qs_services',
  settings: 'qs_settings',
  admin: 'qs_admin_session',
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function uid() {
  return 'id_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function seedOrders() {
  const now = Date.now();
  return [
    {
      id: uid(),
      ref: 'QS-2026-1042',
      status: 'Pending Review',
      createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
      customer: { name: 'Amara Nwosu', phone: '08031234567', email: 'amara@example.com', contactMethod: 'WhatsApp' },
      requestType: 'Design',
      designId: 'look-2',
      designName: 'Signature Creation II',
      serviceName: '',
      description: 'I would like something like Signature Creation II for my birthday dinner, in green and gold tones.',
      fabric: 'Ankara & crepe',
      colours: 'Green, gold',
      occasion: 'Birthday dinner',
      dueDate: '2026-05-20',
      measurements: 'Bust 36, Waist 30, Hip 42, Length 45',
      notes: 'Please make the neckline slightly higher.',
      quote: null,
      quoteAccepted: false,
      statusHistory: [
        { status: 'Pending Review', at: new Date(now - 1000 * 60 * 60 * 5).toISOString(), by: 'Customer', note: 'Order request submitted.' },
      ],
      internalNotes: [],
    },
    {
      id: uid(),
      ref: 'QS-2026-1038',
      status: 'In Production',
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 4).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
      customer: { name: 'Titilayo Adeyemi', phone: '08059876543', email: '', contactMethod: 'Phone call' },
      requestType: 'Custom design',
      designId: '',
      designName: '',
      serviceName: 'Custom wedding dress design',
      description: 'Traditional engagement outfit with modern fit. I have reference photos to share on WhatsApp.',
      fabric: 'Aso-oke',
      colours: 'Champagne gold and ivory',
      occasion: 'Engagement ceremony',
      dueDate: '2026-06-10',
      measurements: 'To be taken in studio',
      notes: 'Will come in for measurements on Saturday.',
      quote: { amount: 150000, timeline: '2-3 weeks', note: 'Includes gele styling fabric. Final fitting one week before event.', sentAt: new Date(now - 1000 * 60 * 60 * 24 * 3).toISOString() },
      quoteAccepted: true,
      statusHistory: [
        { status: 'Pending Review', at: new Date(now - 1000 * 60 * 60 * 24 * 4).toISOString(), by: 'Customer', note: 'Order request submitted.' },
        { status: 'Awaiting Customer Confirmation', at: new Date(now - 1000 * 60 * 60 * 24 * 3).toISOString(), by: 'Admin', note: 'Quote sent to customer.' },
        { status: 'Confirmed', at: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(), by: 'Customer', note: 'Customer accepted the quote.' },
        { status: 'In Production', at: new Date(now - 1000 * 60 * 60 * 24).toISOString(), by: 'Admin', note: 'Production started.' },
      ],
      internalNotes: [{ at: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(), text: 'Customer confirmed measurements in studio.' }],
    },
  ];
}

function seedEnquiries() {
  const now = Date.now();
  return [
    {
      id: uid(),
      name: 'Funke B.',
      email: 'funke@example.com',
      phone: '08021112222',
      message: 'Hello, do you make outfits for bridesmaids? We need 5 dresses for a wedding in July.',
      createdAt: new Date(now - 1000 * 60 * 60 * 26).toISOString(),
      status: 'New',
    },
  ];
}

export function getDesigns() {
  return load(KEYS.designs, DESIGNS);
}
export function saveDesigns(items) { save(KEYS.designs, items); }

export function getServices() {
  return load(KEYS.services, SERVICES);
}
export function saveServices(items) { save(KEYS.services, items); }

export function getSettings() {
  return load(KEYS.settings, DEFAULT_SETTINGS);
}
export function saveSettings(s) { save(KEYS.settings, s); }

export function getOrders() {
  const existing = localStorage.getItem(KEYS.orders);
  if (!existing) {
    const seeded = seedOrders();
    save(KEYS.orders, seeded);
    return seeded;
  }
  return load(KEYS.orders, []);
}
export function saveOrders(items) { save(KEYS.orders, items); }

export function getOrderByRef(ref) {
  const needle = String(ref || '').trim().toLowerCase();
  return getOrders().find(o => o.ref.toLowerCase() === needle) || null;
}

export function getOrderById(id) {
  return getOrders().find(o => o.id === id) || null;
}

export function createOrder(payload) {
  const orders = getOrders();
  let ref = makeOrderRef();
  while (orders.some(o => o.ref === ref)) ref = makeOrderRef();
  const now = new Date().toISOString();
  const order = {
    id: uid(),
    ref,
    status: 'Pending Review',
    createdAt: now,
    updatedAt: now,
    customer: {
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: (payload.email || '').trim(),
      contactMethod: payload.contactMethod,
    },
    requestType: payload.requestType,
    designId: payload.designId || '',
    designName: payload.designName || '',
    serviceName: payload.serviceName || '',
    description: payload.description.trim(),
    fabric: (payload.fabric || '').trim(),
    colours: (payload.colours || '').trim(),
    occasion: (payload.occasion || '').trim(),
    dueDate: payload.dueDate || '',
    measurements: (payload.measurements || '').trim(),
    notes: (payload.notes || '').trim(),
    quote: null,
    quoteAccepted: false,
    statusHistory: [{ status: 'Pending Review', at: now, by: 'Customer', note: 'Order request submitted.' }],
    internalNotes: [],
  };
  orders.unshift(order);
  saveOrders(orders);
  return order;
}

export function updateOrder(id, patch) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === id);
  if (idx === -1) return null;
  orders[idx] = { ...orders[idx], ...patch, updatedAt: new Date().toISOString() };
  saveOrders(orders);
  return orders[idx];
}

export function setOrderStatus(id, status, actor, note) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === id);
  if (idx === -1) return null;
  const now = new Date().toISOString();
  const order = orders[idx];
  const history = order.statusHistory || [];
  history.push({ status, at: now, by: actor, note: note || '' });
  orders[idx] = { ...order, status, statusHistory: history, updatedAt: now };
  saveOrders(orders);
  return orders[idx];
}

export function setOrderQuote(id, quote) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === id);
  if (idx === -1) return null;
  const now = new Date().toISOString();
  const order = orders[idx];
  const history = order.statusHistory || [];
  history.push({ status: 'Awaiting Customer Confirmation', at: now, by: 'Admin', note: 'Quote sent to customer.' });
  orders[idx] = {
    ...order,
    quote: { ...quote, sentAt: now },
    status: 'Awaiting Customer Confirmation',
    quoteAccepted: false,
    statusHistory: history,
    updatedAt: now,
  };
  saveOrders(orders);
  return orders[idx];
}

export function acceptQuote(id) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === id);
  if (idx === -1) return null;
  const order = orders[idx];
  if (order.status !== 'Awaiting Customer Confirmation' || !order.quote) return null;
  const now = new Date().toISOString();
  const history = order.statusHistory || [];
  history.push({ status: 'Confirmed', at: now, by: 'Customer', note: 'Customer accepted the quote.' });
  orders[idx] = { ...order, status: 'Confirmed', quoteAccepted: true, statusHistory: history, updatedAt: now };
  saveOrders(orders);
  return orders[idx];
}

export function addOrderNote(id, text) {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === id);
  if (idx === -1) return null;
  const notes = orders[idx].internalNotes || [];
  notes.push({ at: new Date().toISOString(), text });
  orders[idx] = { ...orders[idx], internalNotes: notes, updatedAt: new Date().toISOString() };
  saveOrders(orders);
  return orders[idx];
}

export function getEnquiries() {
  const existing = localStorage.getItem(KEYS.enquiries);
  if (!existing) {
    const seeded = seedEnquiries();
    save(KEYS.enquiries, seeded);
    return seeded;
  }
  return load(KEYS.enquiries, []);
}
export function saveEnquiries(items) { save(KEYS.enquiries, items); }

export function addEnquiry(payload) {
  const items = getEnquiries();
  const entry = {
    id: uid(),
    name: payload.name.trim(),
    email: (payload.email || '').trim(),
    phone: (payload.phone || '').trim(),
    message: payload.message.trim(),
    createdAt: new Date().toISOString(),
    status: 'New',
  };
  items.unshift(entry);
  saveEnquiries(items);
  return entry;
}

export function updateEnquiry(id, patch) {
  const items = getEnquiries();
  const idx = items.findIndex(e => e.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...patch };
  saveEnquiries(items);
  return items[idx];
}

export function isAdmin() {
  return sessionStorage.getItem(KEYS.admin) === '1';
}
export function adminLogin(password) {
  // Demo gate. Real deployment uses Firebase Auth (admin-only).
  if (password === 'quen2026') {
    sessionStorage.setItem(KEYS.admin, '1');
    return true;
  }
  return false;
}
export function adminLogout() {
  sessionStorage.removeItem(KEYS.admin);
}

export function resetDemoData() {
  Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  sessionStorage.removeItem(KEYS.admin);
}
