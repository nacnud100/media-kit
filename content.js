/* ================================================================
   DUNCAN'S MEDIA KIT: THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Change a number, price or line here and it updates everywhere:
   the website, the package builder, the enquiry message and the PDF.

   Rules: keep the 'quotes', the commas and the brackets as they are.
   Numbers have no quotes and no commas (6150, not "6,150").
   ================================================================ */

export default {

  /* ---------- 1. STATS ---------- */
  stats: {
    updated: 'November 2026',          // when you last refreshed views and followers
    audienceUpdated: 'October 2026',   // when you last refreshed age / location / gender

    viewsMillions: 20,                 // shows as "~20 million"
    viewsPeriod: '3-month period',     // what that number covers

    instagramFollowers: 6150,
    tiktokFollowers: 1900,
    male: 56,
    female: 44,

    // Big headline percentages. Type a number, or 'auto' to calculate it from the chart below.
    // TO CONFIRM: 82 doesn't match the chart (72.5), and 77.3 doesn't match it either (76.3).
    singaporeHeadline: 'auto',
    age25to44Headline: 'auto',

    locations: [
      ['Singapore', 72.5],
      ['United States', 5.6],
      ['Indonesia', 3.2],
      ['Malaysia', 2.4],
      ['Australia', 0.9],
    ],
    ages: [
      ['18–24', 12.4],
      ['25–34', 55.6],
      ['35–44', 20.7],
      ['45–54', 6.7],
    ],
  },

  /* ---------- 2. PRICES (SGD) ---------- */
  packages: [
    { id: 'essential', name: 'Essential', price: 1200,
      line: 'One Reel, done properly.',
      includes: ['1 Instagram Reel'],
      covers: ['reel'] },
    { id: 'amplify', name: 'Amplify', price: 1400,
      line: 'Same Reel, second audience.',
      includes: ['1 Instagram Reel', 'TikTok cross-post'],
      covers: ['reel'] },
    { id: 'full', name: 'Full Campaign', price: 1600, recommended: true,
      line: 'Reel, TikTok, and Stories. The full works.',
      includes: ['1 Instagram Reel', 'TikTok cross-post', 'Up to 3 Instagram Story frames'],
      covers: ['reel', 'storyset'] },
  ],

  // price: null shows as "Custom". max is the most a brand can add of that item.
  rates: [
    { group: 'Individual social deliverables', items: [
      { id: 'story',    name: 'Instagram Story',       note: 'Single frame',   price: 200,  max: 2 },
      { id: 'storyset', name: 'Instagram Story Set',   note: 'Up to 3 frames', price: 350,  max: 5 },
      { id: 'static',   name: 'Instagram Static Post', note: '',               price: 500,  max: 5 },
      { id: 'carousel', name: 'Instagram Carousel',    note: '',               price: 650,  max: 5 },
      { id: 'reel',     name: 'Instagram Reel',        note: '',               price: 1200, max: 5 },
    ]},
    { group: 'UGC & content creation', items: [
      { id: 'ugc',      name: 'UGC Video', note: 'Content for your own channels', price: 700, max: 10 },
    ]},
    { group: 'Hosting & appearances', items: [
      { id: 'appear',   name: 'Event Appearance',   note: '',         price: 500,  max: 5 },
      { id: 'mc',       name: 'Event MC / Hosting', note: '',         price: 1500, max: 5 },
      { id: 'pod',      name: 'Podcast Hosting',    note: 'Per hour', price: 200,  max: 12, unit: 'hr', start: 2 },
    ]},
    { group: 'Long-term partnerships', items: [
      { id: 'camp',     name: 'Multi-post / ambassador', note: 'Scoped and quoted around your campaign', price: null, max: 1 },
    ]},
  ],
  disclaimer: 'Rates are starting rates and may vary according to campaign scope, production requirements, usage rights, exclusivity and deliverables. Paid media usage, extended licensing, raw footage and category exclusivity are quoted separately.',
  openTo: 'lifestyle, sport & fitness, F&B, tech and travel partnerships. Financial brands welcome for awareness content — no product recommendations or sales pitches.',

  /* ---------- 3. FEATURED BRAND COLLABORATIONS ----------
     A card stays hidden until confirmed is true AND the image, objective,
     approach, link and views are filled in. No finished cards = no section.
     image: upload the picture to the img folder, then type its file name.
     logo:  optional, same way. Leave '' to show the brand name in type.   */
  collabs: [
    { confirmed: false, brand: 'UNIQLO',      logo: '', image: 'uniqlo.webp', campaign: '',
      objective: '', approach: '', views: null, shares: null, saves: null, link: '' },
    { confirmed: false, brand: 'OPPO',        logo: '', image: '', campaign: '',
      objective: '', approach: '', views: null, shares: null, saves: null, link: '' },
    { confirmed: false, brand: 'Genki Sushi', logo: 'l-genki.webp', image: '', campaign: '',
      objective: '', approach: '', views: null, shares: null, saves: null, link: '' },
  ],

  /* ---------- 4. WORDS AND PICTURES ---------- */
  hero: {
    line: 'The ang moh FA who never sits still.',
    sub: 'Run club, $4 dumplings, and money talk that won’t put you to sleep.',
    imagePhone: 'hero-phone.webp',
    imageWide: 'hero-wide.webp',
  },
  brandStrip: ['UNIQLO', 'New Balance', 'Adidas', 'OPPO'],

  // Views here are all-time totals for that one post.
  content: [
    { image: 'hyrox.webp',    title: 'HYROX race video',      views: '23.8M+', big: true,  pillar: 'Fitness & lifestyle', text: 'Training, HYROX, health, experiences and everyday lifestyle.', link: 'https://www.instagram.com/reel/DWqg-Cijr3U/', cta: 'Watch reel' },
    { image: 'birthday.webp', title: 'Birthday spending',     views: '17.8M+', big: true,  pillar: 'Life with Duncan',    text: 'Stories, observations, humour, personal growth and everyday Singapore life.', link: 'https://www.instagram.com/p/Dej8lgZCa0P/', cta: 'See carousel' },
    { image: 'dumpling.webp', title: '$4 dumpling video',     views: '373K+',  big: false, pillar: 'Food & finds',        text: 'Affordable eats, food discoveries and experiences.', link: 'https://www.instagram.com/reel/DbaF1_ip6-y/', cta: 'Watch reel' },
    { image: 'bali.webp',     title: 'Tracking my Bali trip', views: '22K+',   big: false, pillar: 'Money & adulting',    text: 'Personal finance and adult decisions made relatable.', link: 'https://www.instagram.com/reel/DX3lc7Uu0TA/', cta: 'Watch reel' },
  ],

  about: 'Trained as a chef, moved into startup marketing, now a financial advisor who creates content about everything in between — food, sport, money and everyday Singapore life. Storytelling and humour tie it together, so brand content feels organic, not like an ad.',
  roles: [
    { image: 'creator.webp', title: 'Creator', text: 'Short-form storytelling and social content' },
    { image: 'host.webp',    title: 'Host',    text: 'Podcast and live-event hosting experience' },
    { image: 'finance.webp', title: 'Finance', text: 'Professional financial-services background' },
    { image: 'fitness.webp', title: 'Fitness & lifestyle', text: 'Fitness, food, experiences and everyday Singapore life' },
  ],

  // logos: [file in img folder, tile colour, name]
  appearances: [
    { title: 'DollarsAndSense podcast', text: 'Podcast guest · podcast hosting', logos: [['l-ds.webp', '#ffffff', 'DollarsAndSense']] },
    { title: 'Corporate event emcee', text: 'Ascendance Wealth Management · up to 350 attendees', logos: [['l-awm.webp', '#ffffff', 'Ascendance Wealth Management']] },
    { title: 'Singapore dating show', text: 'Appearance on “Maybe It’s You”, by The Daily Catch Up', logos: [['l-miy.webp', '#ece8ff', 'Maybe It’s You'], ['l-tdk.webp', '#ffbe3c', 'The Daily Catch Up']] },
    { title: 'Brand modelling', text: '313@somerset · ION Orchard · Atico', logos: [['l-s313.webp', '#962486', '313@somerset'], ['l-ion.webp', '#ffffff', 'ION Orchard'], ['l-atico.webp', '#ffffff', 'Atico']] },
    { title: 'Food & restaurant collabs', text: 'Genki Sushi · Alice Boulangerie & Restaurant · Chimichanga', logos: [['l-genki.webp', '#ffffff', 'Genki Sushi'], ['l-alice.webp', '#ab6146', 'Alice Boulangerie & Restaurant'], ['l-chimi.webp', '#ec1d63', 'Chimichanga']] },
  ],

  /* ---------- 5. CONTACT AND SET-UP ---------- */
  contact: {
    email: 'duncanthomaslai@gmail.com',
    instagram: ['@nacnud100', 'https://www.instagram.com/nacnud100/'],
    tiktok: ['@thatboulderingguy', 'https://www.tiktok.com/@thatboulderingguy'],
  },
  // Paste a Web3Forms access key here to switch on one-tap sending.
  // Empty = the form prepares an email for the brand to send, as it does today.
  formKey: '',

  siteUrl: 'https://duncanlai.vercel.app',
  shareTitle: 'Duncan Lai · Media Kit & Rates',
  shareText: 'The ang moh FA who never sits still. Singapore creator and host: audience, work, and partnership rates.',
};
