/* ════════════════════════════════════════════
   data.js — All Site Data
   MAHEY Architect Designer
════════════════════════════════════════════ */

/* ── Marquee Items ── */
const MARQUEE_ITEMS = [
  'Residential Design',
  'Commercial Architecture',
  'Facade Design',
  'Interior Planning',
  'Urban Planning',
  'Jalandhar',
  'Punjab',
  'Est. 2020',
  'Premium Design',
  '150+ Projects',
  '100% Satisfaction',
  'Precision · Ambition · Artistry',
];

/* ── Homepage Services (Preview — 4 cards) ── */
const SERVICES_HOME = [
  {
    num:   '01',
    name:  'Residential Design',
    desc:  'Luxury villas, modern homes & premium residences tailored to your lifestyle across Punjab.',
    img:   'images/luxhouse.jpg',
    alt:   'Residential Design',
    href:  'services.html',
  },
  {
    num:   '02',
    name:  'Commercial Architecture',
    desc:  'Iconic offices, showrooms & commercial spaces built for impact and maximum functionality.',
    img:   'images/Commercial Architecture.jpg',
    alt:   'Commercial Architecture',
    href:  'services.html',
  },
  {
    num:   '03',
    name:  'Facade Design',
    desc:  'Striking exterior facades that define character, curb appeal, and lasting first impressions.',
    img:   'images/facade design.jpg',
    alt:   'Facade Design',
    href:  'services.html',
  },
  {
    num:   '04',
    name:  'Interior Planning',
    desc:  'Thoughtfully crafted interiors — ergonomic, elegant, and perfectly aligned with your vision.',
    img:   'images/Interior Planning.jpg',
    alt:   'Interior Planning',
    href:  'services.html',
  },
];

/* ── Full Services (Services Page) ── */
const SERVICES_FULL = [
  {
    num:      '01',
    name:     'Residential Design',
    desc:     'From initial sketch to final handover, we design dream homes that blend luxury with livability. Every room, every corner — crafted with purpose.',
    features: ['Bungalows & Villas', 'Duplex & Multi-storey', '3D Walkthrough Renders', 'Vastu-compliant Layouts'],
    img:      '../images/luxhouse.jpg',
    alt:      'Residential Design by MAHEY',
  },
  {
    num:      '02',
    name:     'Commercial Architecture',
    desc:     'We design commercial spaces that speak power — offices, showrooms, hotels, and retail environments that attract customers and inspire teams.',
    features: ['Office Buildings', 'Showrooms & Retail', 'Hotels & Hospitality', 'Structural Consultation'],
    img:      '../images/Commercial Architecture.jpg',
    alt:      'Commercial Architecture by MAHEY',
  },
  {
    num:      '03',
    name:     'Facade Design',
    desc:     'Your building\'s face to the world. We create facade treatments that combine materials, light, and geometry into an unforgettable exterior.',
    features: ['Modern Facade Systems', 'Cladding & Panelling', 'Lighting Integration', 'Renovation Facades'],
    img:      '../images/facade design.jpg',
    alt:      'Facade Design by MAHEY',
  },
  {
    num:      '04',
    name:     'Interior Planning',
    desc:     'Spaces that feel as good as they look. From spatial planning to material selection, we deliver interiors that perfectly reflect your personality.',
    features: ['Space Planning & Layout', 'Material & Finish Selection', 'Furniture & Fixture Design', 'Lighting Plans'],
    img:      '../images/Interior Planning.jpg',
    alt:      'Interior Planning by MAHEY',
  },
];

/* ── Projects (Homepage Grid) ── */
const PROJECTS = [
  {
    tag:   'Residential',
    title: 'Luxury Villa — Jalandhar',
    img:   'images/luxhouse.jpg',
    alt:   'Luxury Villa',
    size:  'large',
  },
  {
    tag:   'Commercial',
    title: 'Commercial Complex',
    img:   'images/Commercial Architecture.jpg',
    alt:   'Commercial Architecture',
    size:  'small',
  },
  {
    tag:   'Facade',
    title: 'Iconic Facade Design',
    img:   'images/facade design.jpg',
    alt:   'Facade Design',
    size:  'small',
  },
];

/* ── Testimonials ── */
const TESTIMONIALS = [
  {
    text:   'MAHEY transformed our empty plot into a dream home. The attention to detail, the quality of planning, and the timely delivery — everything was beyond our expectations.',
    name:   'Gurpreet Singh',
    role:   'Homeowner, Jalandhar',
    initials: 'GS',
  },
  {
    text:   'We hired MAHEY for our new showroom facade and the result was stunning. Our customers always compliment the exterior. Best investment we\'ve made.',
    name:   'Hardeep Kaur',
    role:   'Business Owner, Ludhiana',
    initials: 'HK',
  },
  {
    text:   'Professional, creative, and always on time. MAHEY took our brief and created something we could never have imagined ourselves. Truly exceptional work.',
    name:   'Rajinder Malhotra',
    role:   'Real Estate Developer',
    initials: 'RM',
  },
  {
    text:   'The interior planning they did for our office is incredible. Every space feels purposeful and luxurious. Our team loves working in the new environment.',
    name:   'Simran Bhatia',
    role:   'CEO, Jalandhar',
    initials: 'SB',
  },
];

/* ── Why Choose Us ── */
const WHY_ITEMS = [
  {
    icon: '🏆',
    title: 'Experienced Team',
    desc: '5+ years crafting premium residential and commercial spaces across Punjab with a seasoned design team.',
  },
  {
    icon: '✦',
    title: 'Modern Design',
    desc: 'Contemporary aesthetics fused with Punjabi sensibility — designs that are globally inspired, locally rooted.',
  },
  {
    icon: '⏱',
    title: 'On-Time Delivery',
    desc: 'We respect your timeline. Every project milestone is tracked and delivered as promised, every time.',
  },
  {
    icon: '💬',
    title: '100% Client Satisfaction',
    desc: 'Our 100% satisfaction record speaks for itself — we don\'t close a project until you\'re delighted.',
  },
  {
    icon: '📐',
    title: 'Precision Engineering',
    desc: 'Every drawing, every measurement is executed with engineering precision for flawless results.',
  },
  {
    icon: '🔒',
    title: 'Transparent Process',
    desc: 'No hidden costs, no surprises. We keep you informed at every stage from concept to completion.',
  },
];

/* ── Process Steps ── */
const PROCESS_STEPS = [
  {
    num:   '01',
    icon:  '💬',
    title: 'Consultation',
    desc:  'We start with a detailed brief to understand your vision, budget, timeline, and site requirements.',
  },
  {
    num:   '02',
    icon:  '✏️',
    title: 'Concept Design',
    desc:  'Our team creates initial concepts, floor plans, and 3D visualizations for your review and approval.',
  },
  {
    num:   '03',
    icon:  '📋',
    title: 'Planning & Approval',
    desc:  'Final drawings, material selections, structural plans, and all necessary approvals are managed by us.',
  },
  {
    num:   '04',
    icon:  '🏗',
    title: 'Execution',
    desc:  'Construction and execution under continuous supervision to ensure every detail meets our standard.',
  },
];

/* ── FAQ ── */
const FAQ_ITEMS = [
  {
    q: 'How much does an architectural design cost?',
    a: 'Costs vary depending on project size, complexity, and scope. We offer competitive pricing for all budgets — residential projects typically start from ₹25,000 for design consultation. Contact us for a free estimate.',
  },
  {
    q: 'How long does a residential project take?',
    a: 'A standard residential project (design + drawings) takes 3–6 weeks. Construction timelines depend on size but we provide detailed schedules upfront.',
  },
  {
    q: 'Do you handle government approvals and permits?',
    a: 'Yes. We prepare and assist with all necessary municipality drawings, permissions, and structural clearances in Jalandhar and surrounding areas.',
  },
  {
    q: 'Do you work outside Jalandhar?',
    a: 'Yes — we regularly take projects across Punjab including Ludhiana, Amritsar, Patiala, Phagwara, Hoshiarpur, and more.',
  },
  {
    q: 'Can I see 3D renders before construction?',
    a: 'Absolutely. We provide photorealistic 3D renderings and walkthroughs so you can fully visualize your space before a single brick is laid.',
  },
  {
    q: 'Do you also handle interior design?',
    a: 'Yes. Our interior planning service covers space layout, material selection, furniture arrangement, lighting, and complete finish specifications.',
  },
];