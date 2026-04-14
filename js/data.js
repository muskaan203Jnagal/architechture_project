/* ════════════════════════════════════════════
   data.js — MAHEY Architect Designer
   Client: MAHEY Architect Designer, Jalandhar, Punjab
   Phone: 098151 19953 | Web: www.maheyarch.designer
════════════════════════════════════════════ */

const SITE_DATA = {

  nav: {
    logo: 'MA<span>HEY</span>',
    links: [
      { label:'Home',     href:'index.html',    active:false },
      { label:'Services', href:'pages/services.html', active:false },
      { label:'Projects', href:'index.html#projects',     active:false },
      { label:'About',    href:'pages/about.html',        active:false },
      { label:'Contact',  href:'pages/contact.html',      active:false },
    ],
    cta: { label:'Book Consultation', href:'pages/contact.html' },
  },

  marquee: [
    'Residential Design','Commercial Architecture','Interior Planning',
    'Facade Design','Urban Planning','3D Visualization','Construction','Renovation',
  ],

  services: [
    {
      num:'01', name:'Residential Design',
      desc:'Bespoke homes that reflect your lifestyle — from intimate family residences to sprawling luxury villas across Punjab.',
      img:'images/service-1.jpg',
      bg:'linear-gradient(135deg,#162218 0%,#0a1214 60%,#12100a 100%)',
    },
    {
      num:'02', name:'Commercial Architecture',
      desc:'Bold, functional spaces that define your brand. Offices, showrooms and commercial buildings built to impress.',
      img:'images/service-2.jpg',
      bg:'linear-gradient(135deg,#0e1c22 0%,#0a1010 60%,#160e08 100%)',
    },
    {
      num:'03', name:'Facade Design',
      desc:'Striking exteriors that make a statement. We design facades that turn heads and stand the test of time.',
      img:'images/service-3.jpg',
      bg:'linear-gradient(135deg,#181810 0%,#0c1416 60%,#101810 100%)',
    },
    {
      num:'04', name:'Interior Planning',
      desc:'Purposeful interiors designed for flow, balance, and quiet luxury that feels effortlessly livable.',
      img:'images/service-4.jpg',
      bg:'linear-gradient(135deg,#101820 0%,#10100a 60%,#181412 100%)',
    },
  ],

  projects: [
    { tag:'Residential · Jalandhar', title:'LUXURY VILLA', size:'large',
      img:'images/project-1.jpg', bg:'linear-gradient(155deg,#162216 0%,#0a1416 50%,#1c1008 100%)' },
    { tag:'Residential · Punjab', title:'MODERN FACADE', size:'small',
      img:'images/project-2.jpg', bg:'linear-gradient(135deg,#0e1c20 0%,#121008 60%,#181416 100%)' },
    { tag:'Residential · Ludhiana', title:'ELITE RESIDENCE', size:'small',
      img:'images/project-3.jpg', bg:'linear-gradient(135deg,#181410 0%,#0c1818 60%,#141208 100%)' },
  ],

  testimonials: [
    { quote:'"MAHEY completely transformed our vision into reality. The level of detail and care they brought to our home was truly exceptional."', name:'Gurpreet Singh', role:'Residential Client, Jalandhar', initial:'G' },
    { quote:'"Our commercial space became the most admired building in the area. MAHEY exceeded every expectation we had."', name:'Rajinder Kaur', role:'Business Owner, Phagwara', initial:'R' },
    { quote:'"From the first sketch to the final finish — every decision was thoughtful, purposeful, and beautiful. Highly recommended."', name:'Harpreet Bhatia', role:'Residential Client, Amritsar', initial:'H' },
    { quote:'"Professional, responsive, and incredibly talented. MAHEY is the only architect studio we will ever call for future projects."', name:'Vikram Sharma', role:'Villa Owner, Ludhiana', initial:'V' },
  ],

  servicesFull: [
    {
      num:'01', name:'Residential Design',
      desc:'We design homes that are a true reflection of who you are. From intimate family houses to grand luxury villas, every project is a deeply personal study in how people want to live.',
      features:['Concept & Schematic Design','3D Rendering & Visualization','Material & Finish Selection','Full Project Supervision'],
      img:'images/service-full-1.jpg',
      bg:'linear-gradient(135deg,#162218,#0a1214,#12100a)',
    },
    {
      num:'02', name:'Commercial Architecture',
      desc:'Bold, functional, and brand-defining spaces that perform commercially while leaving a lasting architectural impression on everyone who walks through the door.',
      features:['Feasibility & Site Analysis','Master Planning','Interior Build-Out','Authority Approvals & Permits'],
      img:'images/service-full-2.jpg',
      bg:'linear-gradient(135deg,#0e1c22,#0a1010,#160e08)',
    },
    {
      num:'03', name:'Facade & Exterior Design',
      desc:'The exterior is the first impression. We craft striking, durable facades using premium materials and forward-thinking design principles that stand apart from everything around them.',
      features:['Facade Concept Design','Material & Cladding Selection','Lighting Design','3D Facade Visualisation'],
      img:'images/service-full-3.jpg',
      bg:'linear-gradient(135deg,#181810,#0c1416,#101810)',
    },
    {
      num:'04', name:'Interior Planning & Design',
      desc:'The interior is where architecture is truly felt. We craft interior environments with the same rigour as the exterior — blending materials, light, and proportion into spaces you never want to leave.',
      features:['Space Planning & Layout','Custom Furniture Design','Lighting & Ambience','Material & Colour Curation'],
      img:'images/service-full-4.jpg',
      bg:'linear-gradient(135deg,#101820,#10100a,#181412)',
    },
  ],

  process: [
    { num:'01', icon:'◎', title:'Discovery',   desc:'We begin with a deep listening session to understand your vision, lifestyle, budget, and aspirations for the project.' },
    { num:'02', icon:'⬡', title:'Concept',     desc:'Our design team translates your brief into bold concept schemes presented with hand sketches and 3D studies.' },
    { num:'03', icon:'⊞', title:'Development', desc:'Concepts evolve into detailed drawings, material boards, and complete engineering-ready documentation.' },
    { num:'04', icon:'◈', title:'Delivery',    desc:'We manage construction closely, ensuring every detail of the design is faithfully realised on site.' },
  ],

  faq: [
    { q:'How long does a typical residential project take?', a:'A residential project from initial concept to completion typically takes 8–18 months depending on scope. We provide a detailed timeline at the start of every engagement.' },
    { q:'Do you work across all of Punjab?', a:'Yes. Our studio is based in Jalandhar and we take on projects across Punjab — Ludhiana, Amritsar, Phagwara, Chandigarh, and beyond.' },
    { q:'What is included in your architectural fee?', a:'Our fee covers concept design, developed design, documentation, authority approvals assistance, and construction observation — fully transparent scope upfront.' },
    { q:'Can I supply my own contractor?', a:'Absolutely. We work comfortably with your preferred builder, or can recommend trusted contractors from our Punjab network.' },
    { q:'Do you provide 3D visualisation before construction?', a:'Yes — photorealistic 3D renders and walkthroughs are part of our standard process, so you can fully experience the space before a single brick is laid.' },
  ],

  footer: {
    brand:'Crafting iconic homes and spaces that define the way Punjab lives, works, and experiences the world.',
    columns: [
      {
        heading:'Navigation',
        links:[
          { label:'Home',     href:'index.html'    },
          { label:'Services', href:'pages/services.html' },
          { label:'Projects', href:'index.html#projects'     },
          { label:'About',    href:'pages/about.html'        },
        ],
      },
      {
        heading:'Services',
        links:[
          { label:'Residential Design', href:'pages/services.html' },
          { label:'Commercial',         href:'pages/services.html' },
          { label:'Facade Design',      href:'pages/services.html' },
          { label:'Interior Planning',  href:'pages/services.html' },
        ],
      },
      {
        heading:'Contact Us',
        links:[
          { label:'Jalandhar, Punjab',      href:'#'                                              },
          { label:'098151 19953',           href:'tel:+910981511953'                              },
          { label:'maheyarch.designer',     href:'https://www.maheyarch.designer'                 },
          { label:'Facebook Page',          href:'https://www.facebook.com/maheyarch.designer/'  },
        ],
      },
    ],
    socials:[
      { label:'Facebook',  href:'https://www.facebook.com/maheyarch.designer/' },
      { label:'Instagram', href:'#' },
      { label:'WhatsApp',  href:'https://wa.me/910981511953'                   },
    ],
    copy:'© 2025 MAHEY Architect Designer. All rights reserved. Jalandhar, Punjab.',
  },
};
