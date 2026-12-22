export const SERVICES = [
  {
    id: 'web',
    title: 'Web Development',
    blurb: 'Fast, beautiful websites and web apps — from landing pages to full platforms.',
    icon: 'globe',
    subs: ['Landing Pages', 'Business Websites', 'E-commerce', 'Web Apps', 'SaaS Products', 'Portfolios', 'Booking Systems', 'Dashboards'],
  },
  {
    id: 'design',
    title: 'Graphic Design',
    blurb: 'Ides that turn into recognition — logos, branding and print.',
    icon: 'pen',
    subs: ['Logo Design', 'Brand Identity', 'Packaging', 'Social Media Kits', 'Pitch Decks', 'Merch & Print', 'Illustration', 'Icons'],
  },
  {
    id: 'video',
    title: 'Video Editing',
    blurb: 'Cinematic edits for reels, ads, films and everything in between.',
    icon: 'film',
    subs: ['Reels & Shorts', 'YouTube Editing', 'Ads & Commercials', 'Films & Documentaries', 'Motion Graphics', 'Color Grading', 'Thumbnails'],
  },
  {
    id: 'threed',
    title: '3D & Art',
    blurb: 'Renders, models and artwork with real depth.',
    icon: 'cube',
    subs: ['3D Modeling', 'Product Renders', 'Character Art', 'AR/VR Assets', 'NFT & Game Assets', 'Digital Painting', 'Typography Art'],
  },
  {
    id: 'social',
    title: 'Social Media',
    blurb: 'We run your channels like they are our own — strategy to posting.',
    icon: 'share',
    subs: ['Account Management', 'Content Strategy', 'Reels Production', 'Community Management', 'Influencer Collabs', 'Analytics & Growth'],
  },
  {
    id: 'ads',
    title: 'Ads & Marketing',
    blurb: 'Campaigns that stop the scroll and start conversations.',
    icon: 'megaphone',
    subs: ['Meta & Google Ads', 'Ad Creatives', 'Copywriting', 'Email Marketing', 'SEO', 'Landing Page CRO'],
  },
];

export const WORK_CATEGORIES = ['All', 'Web Development', 'Video Editing', 'Graphic Design', '3D & Art', 'Social Media', 'Apps'];

export const WORKS_SEED = [
  {
    id: 'redflix', featured: true, real: true,
    title: 'Redflix', category: 'Web Development',
    desc: 'A full streaming platform for free movies and TV shows — TMDB-powered catalog, instant playback, trending rows and a polished dark UI. Built end-to-end by Rubra.',
    image: '/assets/redflixss.png', link: 'https://redflix.rubrastudios.site', external: true,
    tags: ['React', 'TMDB', 'Streaming'], year: '2026',
  },
  {
    id: 'worklink', featured: true, real: true,
    title: 'WorkLink', category: 'Apps',
    desc: 'A work platform connecting daily wage workers and employers with nearby opportunities — profiles, listings and one-tap contact. Built and maintained by Rubra in India.',
    image: '/assets/worklink-icon.png', link: '/worklink', external: false,
    tags: ['Web App', 'India', 'Android APK'], year: '2026',
  },
  /* ---- web development ---- */
  { id: 'w1', title: 'Nordic Atelier', category: 'Web Development', desc: 'E-commerce storefront for a Scandinavian furniture label — editorial layouts, smooth filtering and one-page checkout.', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Shopify', 'UI Design'], year: '2025' },
  { id: 'w2', title: 'Pulse CRM', category: 'Web Development', desc: 'Internal CRM dashboard for a sales team — pipeline kanban, activity feeds and automated reporting.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['React', 'Dashboard'], year: '2025' },
  { id: 'w3', title: 'Terra & Tide', category: 'Web Development', desc: 'Portfolio site for a coastal architecture studio with scroll-driven project case studies.', image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Next.js', 'Motion'], year: '2024' },
  { id: 'w4', title: 'Lumen Bank', category: 'Web Development', desc: 'Marketing site + onboarding flow for a fintech app — conversion-focused copy and A/B-tested sections.', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Fintech', 'CRO'], year: '2025' },
  /* ---- video editing ---- */
  { id: 'v1', title: 'Ember Athletics — Launch Film', category: 'Video Editing', desc: '60-second brand launch film with kinetic typography, grade and sound design for a sportswear drop.', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Commercial', 'Color'], year: '2025' },
  { id: 'v2', title: 'Monsoon Diaries', category: 'Video Editing', desc: 'Travel documentary series — 8 episodes graded to a consistent cinematic look across three countries.', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Documentary', 'Grade'], year: '2024' },
  { id: 'v3', title: 'Reel Pack Vol. 4', category: 'Video Editing', desc: 'A monthly retention engine — 30 short-form edits with hooks, captions and trending audio strategy.', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Reels', 'Retention'], year: '2025' },
  { id: 'v4', title: 'Kisan Connect Ad', category: 'Video Editing', desc: 'Regional-language product ad with localized humor — 2M+ organic reach in its first week.', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Ads', 'Regional'], year: '2024' },
  /* ---- graphic design ---- */
  { id: 'g1', title: 'Halcyon Rebrand', category: 'Graphic Design', desc: 'Full identity for a boutique hotel group — logotype, art direction, signage and a 120-page brand book.', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Branding', 'Print'], year: '2025' },
  { id: 'g2', title: 'Mithaas Packaging', category: 'Graphic Design', desc: 'Packaging system for a spice brand — shelf-ready labels, gift boxes and launch campaign visuals.', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Packaging', 'Print'], year: '2024' },
  { id: 'g3', title: 'Foundry Type Specimen', category: 'Graphic Design', desc: 'Interactive digital specimen for an indie type foundry — animated glyph explorations.', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Typography', 'Web'], year: '2025' },
  { id: 'g4', title: 'Cafe Lumen Menu System', category: 'Graphic Design', desc: 'Menu, loyalty cards and in-store posters for a third-wave coffee chain across 6 locations.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Print', 'System'], year: '2024' },
  /* ---- 3d & art ---- */
  { id: 't1', title: 'Aria — Character Sheet', category: '3D & Art', desc: 'Full character turnaround and expression sheet for an animated short — painted and rendered.', image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Character', 'Render'], year: '2025' },
  { id: 't2', title: 'Obsidian Watch Renders', category: '3D & Art', desc: 'Product visualization suite for a luxury watch launch — 40 hero renders and AR-ready assets.', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Product', 'AR'], year: '2024' },
  { id: 't3', title: 'Neon District', category: '3D & Art', desc: 'Environment art for a music-video world — neon-soaked streets built in Blender.', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Environment', 'Blender'], year: '2025' },
  /* ---- social media ---- */
  { id: 's1', title: '@slowmornings Growth', category: 'Social Media', desc: 'Full channel management for a wellness creator — 0 to 240k followers in 14 months.', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Management', 'Growth'], year: '2025' },
  { id: 's2', title: 'Streetfood Kashmir Series', category: 'Social Media', desc: 'Content engine for a food page — storytelling reels, community plays and collab strategy.', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Content', 'Reels'], year: '2024' },
  /* ---- apps ---- */
  { id: 'a1', title: 'Zauq — Recipe App', category: 'Apps', desc: 'Mobile recipe app with offline mode, step timers and regional cuisine collections.', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['iOS', 'Android'], year: '2025' },
  { id: 'a2', title: 'Drift — Habit Tracker', category: 'Apps', desc: 'Minimal habit tracker with widgets, streaks and gentle notifications — 50k downloads.', image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80', link: '#', tags: ['Mobile', 'Wellness'], year: '2024' },
];

export const TESTIMONIALS = [
  { name: 'Rahul Verma', role: 'Founder, Kaagaz & Co.', text: 'They rebuilt our site in three weeks and it finally looks like the brand we spent years building. Worth every rupee.', color: '#ff4d3d', initials: 'RV' },
  { name: 'Imran Sheikh', role: 'CEO, Pulse CRM', text: 'The dashboard they built is the first piece of software our team actually enjoys using. Clean, fast, and it just works.', color: '#ff1f1f', initials: 'IS' },
  { name: 'Daniel D\'Souza', role: 'Founder, Halcyon Hotels', text: 'The rebrand Rubra delivered felt like us, only sharper. Guests literally photograph our signage now.', color: '#c81e12', initials: 'DD' },
  { name: 'Arjun Malhotra', role: 'Head of Brand, NORTH/22', text: 'The identity system they delivered is the first one our whole team actually uses. Consistent, bold, unmistakably us.', color: '#ff7a5c', initials: 'AM' },
  { name: 'Mohammed Rafi', role: 'Founder, Mithaas Spices', text: 'Rubra did our packaging and the whole launch look. Sales doubled in the first month — they think like a partner, not a vendor.', color: '#ff6a5c', initials: 'MR' },
  { name: 'Thomas D\'Cruz', role: 'Marketing Lead, Lumen Bank', text: 'Ad creatives, landing pages, copy — one team handled everything and the CAC dropped 40%.', color: '#ff2a1a', initials: 'TC' },
  { name: 'Gurpreet Singh', role: 'Director, Monsoon Diaries', text: 'The grade they gave our documentary series was cinema-level. Viewers think we hired a much bigger studio.', color: '#ff5a48', initials: 'GS' },
  { name: 'Vikram Nair', role: 'Travel Creator', text: 'They took my YouTube channel from random uploads to a real editing system. Retention went up 3x. Unreal.', color: '#a3130a', initials: 'VN' },
];

export const JOBS = [
  { title: 'Motion Graphics Designer', loc: 'Remote', type: 'Full-time' },
  { title: 'React Developer', loc: 'Remote', type: 'Contract' },
  { title: 'Video Editor (Reels)', loc: 'Remote', type: 'Part-time' },
  { title: 'Brand Designer', loc: 'Remote', type: 'Full-time' },
];

export const MARQUEE_ITEMS = ['Web Development', 'UI/UX Design', 'Video Editing', '3D Modeling', 'Brand Identity', 'Social Media', 'Motion Graphics', 'E-commerce', 'Ad Creatives', 'Illustration'];
