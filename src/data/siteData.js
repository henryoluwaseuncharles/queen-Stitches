export const BUSINESS = {
  name: 'Quen Stitches',
  googleName: 'Queen Stitches',
  tagline: 'Made to fit your moment.',
  description: 'Fashion Designer & bespoke tailoring studio. Premium finishing for custom clothing, wedding dresses, suits, pageant wear and more.',
  phone: '+234 800 000 0000',
  phoneDisplay: '+234 800 000 0000',
  whatsapp: '2348000000000',
  email: 'hello@quenstitches.com',
  address: 'Lagos, Nigeria',
  hours: 'Mon – Sat: 9:00 AM – 6:00 PM',
  instagram: 'https://instagram.com/quenstitches',
  facebook: 'https://facebook.com/quenstitches',
};

export const DEFAULT_SETTINGS = {
  business: BUSINESS,
};

export const IMAGES = {
  hero: '/images/unnamed-3.webp', // unnamed (3) — primary / first image
  gallery: [
    '/images/unnamed-3.webp',
    '/images/pic.webp',
    '/images/unnamed.webp',
    '/images/unnamed-1.webp',
    '/images/unnamed-2.webp',
  ],
};

// Every section of the website, used by the header menu box and the home page.
export const SECTIONS = [
  { title: 'Home', path: '/', desc: 'Welcome to Quen Stitches', icon: '✦', tone: 'plum', image: '/images/unnamed-3.webp' },
  { title: 'Services', path: '/services', desc: '12 bespoke design & tailoring services', icon: '✂', tone: 'berry', image: '/images/pic.webp' },
  { title: 'Portfolio', path: '/portfolio', desc: 'Real creations from the studio', icon: '◈', tone: 'gold', image: '/images/unnamed.webp' },
  { title: 'Reviews', path: '/reviews', desc: 'Customer words & owner reply', icon: '★', tone: 'teal', image: '/images/unnamed-2.webp' },
  { title: 'About', path: '/about', desc: 'Our story & what we value', icon: '♡', tone: 'plum', image: '/images/unnamed-1.webp' },
  { title: 'Contact', path: '/contact', desc: 'Reach us & send an enquiry', icon: '✉', tone: 'gold' },
  { title: 'Track Order', path: '/track', desc: 'Check status & accept your quote', icon: '⌕', tone: 'teal' },
  { title: 'Place an Order', path: '/order', desc: 'Start your custom request', icon: '＋', tone: 'berry' },
];

export const SERVICES = [
  {
    id: 'childrens-fashion-design',
    name: "Children's fashion design",
    group: 'Design',
    short: 'Beautiful, comfortable outfits made specially for little ones.',
    description: 'Playful, polished pieces designed for children, with comfortable fits and thoughtful finishing for every occasion.',
    points: ['Custom sizing', 'Occasion and everyday wear', 'Comfortable, quality fabrics'],
  },
  {
    id: 'clothing-restyling',
    name: 'Clothing restyling',
    group: 'Craft',
    short: 'Give favourite garments a fresh look and a better fit.',
    description: 'We rework, reshape and refresh existing clothing so pieces you love feel new again.',
    points: ['Fit adjustments', 'Style updates', 'Careful finishing'],
  },
  {
    id: 'custom-clothing-design',
    name: 'Custom clothing design',
    group: 'Design',
    short: 'Bring your own idea to life, made entirely around you.',
    description: 'Share your inspiration, fabric and measurements. We design and make a one-of-a-kind piece to your brief.',
    points: ['Design consultation', 'Personal measurements', 'Made to your brief'],
  },
  {
    id: 'custom-wedding-dress-design',
    name: 'Custom wedding dress design',
    group: 'Bridal',
    short: 'A one-of-a-kind bridal look created for your day.',
    description: 'From first sketch to final fitting, we design a wedding dress that reflects your style and fits you perfectly.',
    points: ['One-to-one design sessions', 'Fabric and detail guidance', 'Fittings before completion'],
  },
  {
    id: 'delivery',
    name: 'Delivery',
    group: 'Service',
    short: 'Your finished pieces brought safely to you.',
    description: 'Reliable delivery of your completed order, with careful packaging and timely updates.',
    points: ['Safe packaging', 'Timely dispatch', 'Delivery updates'],
  },
  {
    id: 'mens-fashion-design',
    name: "Men's fashion design",
    group: 'Design',
    short: 'Tailored menswear with sharp lines and a personal fit.',
    description: 'Custom-designed menswear for occasions, work and everyday style, cut to your measurements.',
    points: ['Made-to-measure fits', 'Occasion and formal wear', 'Personal style guidance'],
  },
  {
    id: 'pageant-wear-design',
    name: 'Pageant wear design',
    group: 'Design',
    short: 'Stage-ready looks designed to make an impression.',
    description: 'Statement pageant and competition wear, crafted for presence, comfort and flawless finishing.',
    points: ['Statement silhouettes', 'Detailed embellishment', 'Stage-ready finishing'],
  },
  {
    id: 'pattern-making',
    name: 'Pattern making',
    group: 'Craft',
    short: 'Accurate patterns drafted for your exact measurements.',
    description: 'Custom pattern drafting as the foundation of a great fit, for bespoke pieces and production.',
    points: ['Bespoke pattern drafts', 'Size and fit accuracy', 'Reusable patterns'],
  },
  {
    id: 'suit-design',
    name: 'Suit design',
    group: 'Design',
    short: 'Structured suits tailored to look and feel effortless.',
    description: 'Custom suits for men and women with clean tailoring, quality lining and a confident fit.',
    points: ['Made-to-measure', 'Fabric selection', 'Fitting and finishing'],
  },
  {
    id: 'tailoring',
    name: 'Tailoring',
    group: 'Craft',
    short: 'Precision tailoring with premium finishing.',
    description: 'Every garment is carefully cut, sewn and finished with attention to detail — our major priority.',
    points: ['Precision cutting', 'Premium finishing', 'Fit perfection'],
  },
  {
    id: 'wedding-dress-design',
    name: 'Wedding dress design',
    group: 'Bridal',
    short: 'Elegant bridal gowns made to fit your celebration.',
    description: 'Classic or contemporary bridal gowns tailored to your measurements and your vision.',
    points: ['Bridal consultation', 'Custom fit', 'Final fitting'],
  },
  {
    id: 'womens-fashion-design',
    name: "Women's fashion design",
    group: 'Design',
    short: 'Bespoke pieces that feel like you, beautifully made.',
    description: 'Custom womenswear for every chapter — occasion wear, everyday elegance, traditional and modern styles.',
    points: ['Personal style consultation', 'Made-to-measure', 'Occasion and everyday pieces'],
  },
];

export const SERVICE_GROUPS = ['All', 'Design', 'Bridal', 'Craft', 'Service'];

export const CATEGORIES = ['All', 'Bridal', 'Occasion', 'Traditional', 'Everyday', 'Custom'];

// Portfolio items use the client's real photographs.
export const DESIGNS = [
  {
    id: 'look-1',
    name: 'Signature Creation I',
    category: 'Custom',
    description: 'A bespoke Quen Stitches creation, made with precision cutting and premium finishing. Request a similar style in your own fabric, colours and measurements.',
    fabric: 'Chosen with you',
    timeline: 'Confirmed in your quote',
    image: '/images/unnamed-3.webp',
    featured: true,
  },
  {
    id: 'look-2',
    name: 'Signature Creation II',
    category: 'Occasion',
    description: 'A tailored look from the studio. Share the style you love and we will make it to fit you perfectly.',
    fabric: 'Chosen with you',
    timeline: 'Confirmed in your quote',
    image: '/images/pic.webp',
    featured: true,
  },
  {
    id: 'look-3',
    name: 'Signature Creation III',
    category: 'Custom',
    description: 'Another example of our custom work and careful finishing. Tell us how you would like yours adapted.',
    fabric: 'Chosen with you',
    timeline: 'Confirmed in your quote',
    image: '/images/unnamed.webp',
    featured: true,
  },
  {
    id: 'look-4',
    name: 'Signature Creation IV',
    category: 'Occasion',
    description: 'Made-to-measure design with attention to every stitch. Request this look in your size and preferred colours.',
    fabric: 'Chosen with you',
    timeline: 'Confirmed in your quote',
    image: '/images/unnamed-1.webp',
    featured: true,
  },
  {
    id: 'look-5',
    name: 'Signature Creation V',
    category: 'Custom',
    description: 'A finished piece from Quen Stitches, crafted with personal fit and premium finishing.',
    fabric: 'Chosen with you',
    timeline: 'Confirmed in your quote',
    image: '/images/unnamed-2.webp',
    featured: true,
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Semilore Ipadeola',
    meta: '1 review · 2 photos · 3 months ago',
    text: "It was exactly what I ordered, it got perfectly and I absolutely loved it. I didn't even have to go for fitting because of distance and she still delivered even before the deadline. She's reliable and good at what she does",
    ownerReply: {
      author: 'Queen Stitches (owner)',
      meta: '3 months ago',
      text: 'Premium finishing is our major priority',
    },
  },
  {
    id: 'r2',
    name: 'Ibukun Odediwin',
    meta: '5 reviews · 10 months ago',
    text: 'Great customer service and prompt work delivery without any problems. I recommend Queen Stitches due to its excellent and quality service',
  },
  {
    id: 'r3',
    name: 'Ogaga Asomaku',
    meta: '2 reviews · 1 photo · Edited 10 months ago',
    text: "It's the best.... Made me the most comfortable Ankara Top.. I recommend Queens Stitches",
  },
  {
    id: 'r4',
    name: 'Tosin Aremu',
    meta: '1 review · 10 months ago',
    text: 'If you’re looking for reliability, premium tailoring, and a team that genuinely cares about delivering perfection, Queens Stitches is the place to go. I will absolutely be returning and recommending them to everyone I know. Every stitch reflects precision, creativity, and passion for quality tailoring....',
  },
];

export const ORDER_STATUSES = [
  'Pending Review',
  'Awaiting Customer Confirmation',
  'Confirmed',
  'In Production',
  'Ready for Collection or Dispatch',
  'Completed',
  'Cancelled',
];

export const STATUS_NOTES = {
  'Pending Review': 'We\'ve received your request and will review it shortly.',
  'Awaiting Customer Confirmation': 'A quote has been sent. Please review and confirm to proceed.',
  'Confirmed': 'Your order is confirmed and scheduled for production.',
  'In Production': 'Your piece is being made with care.',
  'Ready for Collection or Dispatch': 'Your order is ready. We\'ll arrange collection or delivery.',
  'Completed': 'This order has been completed. Thank you for choosing Quen Stitches.',
  'Cancelled': 'This order was cancelled.',
};

export function formatNaira(amount) {
  const n = Number(amount || 0);
  return '₦' + n.toLocaleString('en-NG');
}

export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function whatsappLink(message) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function makeOrderRef() {
  const year = new Date().getFullYear();
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `QS-${year}-${rand}`;
}

export function statusClass(status) {
  const map = {
    'Pending Review': 'status-pending',
    'Awaiting Customer Confirmation': 'status-awaiting',
    'Confirmed': 'status-confirmed',
    'In Production': 'status-production',
    'Ready for Collection or Dispatch': 'status-ready',
    'Completed': 'status-completed',
    'Cancelled': 'status-cancelled',
  };
  return map[status] || '';
}
