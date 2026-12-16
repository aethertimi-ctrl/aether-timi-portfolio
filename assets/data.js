/* ==========================================================================
   AETHER TIMI — Single Source of Truth (Verified Studio Data)
   ========================================================================== */
(function () {
  'use strict';

  window.AETHER_DATA = {
    studio: {
      name: 'Aether Timi',
      descriptor: 'An Independent Digital Design & Development Studio.',
      tagline: 'Intelligently Crafted. Professionally Developed. Built to make an impression.',
      founderName: 'Timi',
      founderRole: 'Founder & AI Creative Developer',
      location: 'Nigeria · Serving clients worldwide',
      whatsappNumber: '2348139342375',
      whatsappDisplay: '+234 813 934 2375',
      email: 'aethertimi@gmail.com',
      formspree: 'https://formspree.io/f/moedbbyq',
      socials: [
        { label: 'GitHub', href: 'https://github.com/aethertimi-ctrl', handle: '@aethertimi-ctrl' },
        { label: 'X', href: 'https://x.com/AetherTimi', handle: '@AetherTimi' },
        { label: 'TikTok', href: 'https://www.tiktok.com/@aethertimi', handle: '@aethertimi' }
      ],
      terms: {
        currency: 'USD',
        delivery: '7 days',
        depositPct: 60,
        balancePct: 40,
        summary: 'Standard delivery is 7 days. All pricing is in USD, with a 60% upfront deposit to begin work and 40% upon completion before final handover.'
      }
    },

    /* 4 Restructured Service Categories (Phase 6) */
    services: [
      {
        id: 'business-websites',
        num: '01',
        title: 'Business Websites',
        shortTitle: 'Business Websites',
        summary: 'Authoritative, conversion-focused websites built to establish credibility, clarify your offer, and turn discerning visitors into qualified enquiries.',
        audience: 'Small & medium-sized businesses, startups, founders, consultants, and personal brands in Nigeria and internationally.',
        includes: [
          'Business & corporate websites',
          'High-converting landing pages',
          'Personal brand & founder websites',
          'SEO foundations, mobile precision & WhatsApp/email intake'
        ],
        startingUsd: 150,
        exampleProjectId: 'et-et-salon',
        visual: '/assets/demos/salon.webp',
        ctaLabel: 'Enquire about a Business Website'
      },
      {
        id: 'ecommerce-whatsapp',
        num: '02',
        title: 'E-commerce & WhatsApp Stores',
        shortTitle: 'WhatsApp Stores & Commerce',
        summary: 'Structured digital storefronts and product catalogues that let customers browse effortlessly and place complete, ready-to-confirm orders straight into WhatsApp.',
        audience: 'Retail brands, beauty & lifestyle businesses, food vendors, and independent merchants selling directly to mobile-first buyers.',
        includes: [
          'WhatsApp shopping & pre-filled order experiences',
          'Digital storefronts & curated product catalogues',
          'Service menus with direct booking flows',
          'Clean mobile-first checkout & enquiry handoff'
        ],
        startingUsd: 250,
        exampleProjectId: 'et-et-salon',
        visual: '/assets/demos/salon.webp',
        ctaLabel: 'Plan a Storefront or Catalogue'
      },
      {
        id: 'events-celebrations',
        num: '03',
        title: 'Event & Celebration Websites',
        shortTitle: 'Events & Celebrations',
        summary: 'Memorable, share-ready digital experiences crafted for milestones, concerts, weddings, and private gatherings—designed to look effortless on every phone screen.',
        audience: 'Event organisers, hosts, couples, nightlife promoters, and individuals celebrating meaningful moments.',
        includes: [
          'Birthday & wedding celebration websites',
          'Event, concert & festival landing pages',
          'Digital invitations, RSVPs & live countdowns',
          'Curated galleries, schedules & attendee registration'
        ],
        startingUsd: 150,
        exampleProjectId: 'birthday',
        visual: '/assets/demos/birthday.webp',
        ctaLabel: 'Create an Event Website'
      },
      {
        id: 'digital-experiences',
        num: '04',
        title: 'Digital Experiences',
        shortTitle: 'Custom Digital Experiences',
        summary: 'Bespoke interactive web experiences, hospitality booking interfaces, and campaign microsites engineered when an ordinary template cannot carry the ambition of the idea.',
        audience: 'Hospitality operators, managed shortlet brands, creative campaigns, and studios seeking a signature digital presence.',
        includes: [
          'Interactive & custom-directed website experiences',
          'Shortlet & hospitality booking interfaces',
          'Product launch & digital campaign microsites',
          'Custom interactive tools, calculators & visual narratives'
        ],
        startingUsd: 400,
        exampleProjectId: 'aether-stays',
        visual: '/assets/demos/shortlets.jpg',
        ctaLabel: 'Discuss a Custom Experience'
      }
    ],

    /* 4 Verified Portfolio Case Studies (Phase 7) */
    projects: [
      {
        id: 'birthday',
        num: '01',
        name: 'Burgundy & Rose-Gold Birthday',
        category: 'Events & Celebrations',
        categorySlug: 'events',
        badge: 'Studio Demo · Celebration',
        overview: 'A bespoke digital celebration website crafted to turn a personal milestone into a refined, intimate keepsake that feels effortless to share and revisit on any phone.',
        objective: 'Deliver a warm, editorial celebration experience with strong typography, curated photography pacing, and clear event details—far removed from generic invitation templates.',
        designDirection: 'Deep burgundy grounds paired with soft rose-gold accents, graceful serif display headings, and generous breathing room so every wish and photo feels intentional.',
        challenges: 'Balancing rich celebratory warmth with crisp text legibility and fast loading across everyday mobile connections.',
        features: [
          'Editorial hero greeting & milestone framing',
          'Curated photo gallery & celebration story flow',
          'Mobile-first responsive layout & touch-friendly navigation',
          'Direct sharing & lightweight static performance'
        ],
        technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Vercel'],
        image: '/assets/demos/birthday.webp',
        imageType: 'mobile',
        liveUrl: 'https://birthday-website-nine-coral.vercel.app/'
      },
      {
        id: 'et-et-salon',
        num: '02',
        name: 'ET ET Mobile Salon',
        category: 'Business & Commerce',
        categorySlug: 'business',
        badge: 'Studio Demo · Beauty & Commerce',
        overview: 'A doorstep grooming brand website and WhatsApp booking storefront built to make browsing treatments, understanding pricing, and confirming appointments frictionless.',
        objective: 'Position a mobile beauty and grooming business with the polish of an established studio while routing bookings directly into WhatsApp where customers already communicate.',
        designDirection: 'Clean, modern editorial structure with clear service hierarchy, calm neutral surfaces, and unmistakable booking calls to action.',
        challenges: 'Presenting multiple grooming services cleanly on small mobile screens without overwhelming visitors or hiding the booking trigger.',
        features: [
          'Structured service menu & doorstep positioning',
          'Direct WhatsApp booking & enquiry integration',
          'Mobile-first layout tuned for quick thumb navigation',
          'Fast static delivery with clean visual hierarchy'
        ],
        technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'WhatsApp Integration'],
        image: '/assets/demos/salon.webp',
        imageType: 'mobile',
        liveUrl: 'https://aethertimi-ctrl.github.io/ET-ET-SALON/'
      },
      {
        id: 'irave',
        num: '03',
        name: 'iRave — The Oblee Edition',
        category: 'Events & Celebrations',
        categorySlug: 'events',
        badge: 'Studio Demo · Nightlife & Events',
        overview: 'A high-energy event landing page crafted to build anticipation, communicate venue and edition details clearly, and drive pass enquiries before the doors open.',
        objective: 'Capture the kinetic atmosphere of a live city-wide rave while keeping dates, line-up cues, and pass actions immediately scannable.',
        designDirection: 'High-contrast dark canvas punctuated by electric acid-lime typography, bold Swiss-influenced issue numbering, and sharp architectural framing.',
        challenges: 'Maintaining strong visual punch and nightlife personality without sacrificing contrast, load speed, or mobile clarity.',
        features: [
          'Bold issue-style event hero & pass CTA',
          'Atmospheric typographic hierarchy & event details',
          'Responsive phone & desktop presentation',
          'Lightweight static build optimised for social link traffic'
        ],
        technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Vercel'],
        image: '/assets/demos/rave.webp',
        imageType: 'mobile',
        liveUrl: 'https://rave-template.vercel.app/'
      },
      {
        id: 'aether-stays',
        num: '04',
        name: 'Aether Stays — Managed Shortlets',
        category: 'Experimental Experiences',
        categorySlug: 'experimental',
        badge: 'Studio Build · Hospitality',
        overview: 'A hospitality-grade shortlet booking foundation designed for managed apartments across prime Lagos neighbourhoods including Lekki, Victoria Island, Ikoyi, Oniru, and Ikeja GRA.',
        objective: 'Elevate shortlet apartment discovery from scattered social-media DMs into a structured, trustworthy digital showcase with clear location browsing and direct booking enquiries.',
        designDirection: 'Calm, hospitality-focused editorial composition with architectural spacing, structured property cards, and clear availability/enquiry pathways.',
        challenges: 'Organising multi-location property details cleanly for both local Nigerian guests and diaspora or international travellers.',
        features: [
          'Curated managed-apartment showcase across key Lagos districts',
          'Structured property presentation & hospitality positioning',
          'Direct WhatsApp booking & guest enquiry flow',
          'Responsive desktop and mobile browsing experience'
        ],
        technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'GitHub Pages'],
        image: '/assets/demos/shortlets.jpg',
        imageType: 'desktop',
        liveUrl: 'https://aethertimi-ctrl.github.io/Aether-Shortlets/'
      }
    ],

    /* Approved USD Pricing Structure (Phase 10 + User Confirmation) */
    packages: [
      {
        id: 'essential',
        name: 'Essential',
        price: '$150',
        priceSuffix: 'USD',
        deposit: '$90 USD (60%)',
        balance: '$60 USD (40%)',
        delivery: '7 days standard',
        revisions: '2 structured revision rounds',
        idealFor: 'Landing pages, personal websites, celebration sites, and straightforward single-page business websites.',
        deliverables: [
          'Custom-directed responsive single-page website',
          'Mobile & desktop layout precision and QA',
          'WhatsApp & email enquiry integration',
          'Foundational SEO metadata & social preview setup',
          '100% ownership of completed website files upon final balance'
        ],
        exclusions: 'Custom domain registration, paid third-party hosting, and multi-page store architecture are billed separately.'
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '$250',
        priceSuffix: 'USD',
        deposit: '$150 USD (60%)',
        balance: '$100 USD (40%)',
        delivery: '7 days standard',
        revisions: '3 structured revision rounds',
        featured: true,
        idealFor: 'Multi-page business websites, WhatsApp storefronts, advanced interactions, and tailored integrations.',
        deliverables: [
          'Multi-page studio architecture (up to 5 core pages)',
          'Tailored creative direction & refined micro-interactions',
          'Interactive project enquiry, booking, or WhatsApp catalogue flow',
          'Structured SEO, accessibility audit & speed optimisation',
          '100% ownership of completed website files upon final balance'
        ],
        exclusions: 'Custom domain registration, paid hosting plans, and custom backend/database engineering are scoped separately.'
      },
      {
        id: 'signature',
        name: 'Signature',
        price: '$400+',
        priceSuffix: 'USD',
        deposit: '60% upfront',
        balance: '40% on completion',
        delivery: '7 days (or agreed milestone plan)',
        revisions: 'Dedicated refinement rounds',
        idealFor: 'Bespoke digital experiences, managed shortlet platforms, rich product catalogues, and custom interactive interfaces.',
        deliverables: [
          'Bespoke art direction & custom interactive components',
          'Full multi-section or multi-page digital experience',
          'Advanced booking, catalogue, or custom calculator flows',
          'Priority cross-device testing, launch support & full file handover',
          'Milestone schedule confirmed upfront during discovery if scope exceeds 7 days'
        ],
        exclusions: 'Third-party subscriptions, domain fees, and ongoing post-launch content management (available via Monthly Care).'
      }
    ],

    monthlyCare: {
      name: 'Monthly Care',
      price: '$25',
      period: '/ month USD',
      summary: 'Optional ongoing care for launched websites: minor content and copy updates, routine link and performance checks, and priority studio support.'
    },

    /* Authentic Verified Testimonials (Phase 12 — Zero Fabrication) */
    testimonials: [
      {
        quote: 'She was happy, actually, because I was with her when I sent it. She was blushing and she really loved and appreciated it. Thank you.',
        meta: 'Commissioned Client · Personalised Website · Verified WhatsApp Feedback'
      },
      {
        quote: 'Nahhhh man, you are good. Thanks so so much.',
        meta: 'Commissioned Client · Birthday Website · Verified WhatsApp Feedback'
      }
    ],

    /* 5 Essential Buyer FAQs (Consistent 7-day / 60-40 / USD) */
    faqs: [
      {
        q: 'What is the standard delivery timeline?',
        a: 'Standard delivery is 7 days once your project brief, content, and 60% upfront deposit are confirmed. If a Signature or bespoke build requires a different timeline, we agree on a clear milestone schedule during consultation.'
      },
      {
        q: 'How does the 60 / 40 payment structure work?',
        a: 'All projects are priced in USD. A 60% upfront deposit is required to commence work, and the remaining 40% balance is payable upon completion before final delivery and file handover.'
      },
      {
        q: 'Do I own my website after completion?',
        a: 'Yes. Clients receive full ownership of their completed website files and relevant deliverables upon completion and final balance payment, subject to agreed project terms.'
      },
      {
        q: 'Are domain registration and hosting included?',
        a: 'Custom domain registration and paid hosting are billed separately so they remain registered directly in your name. We advise on the right provider and handle complete technical setup.'
      },
      {
        q: 'Do you work with clients in Nigeria and internationally?',
        a: 'Yes. Aether Timi is based in Nigeria and works seamlessly with clients locally and internationally via WhatsApp and email, with transparent USD pricing and clear communication from discovery to handover.'
      }
    ],

    /* 5-Step Process (Phase 8 Section 4) */
    process: [
      {
        num: '01',
        title: 'Discovery & Project Understanding',
        desc: 'We align on your goals, audience, content, deliverables, and commercial scope before a single layout is drawn.'
      },
      {
        num: '02',
        title: 'Creative Direction & Planning',
        desc: 'We establish the typography, colour system, page architecture, and visual rhythm tailored specifically to your brand.'
      },
      {
        num: '03',
        title: 'Design & Development',
        desc: 'Human design judgement and clean front-end engineering—supported by AI-assisted workflows for speed without compromising originality.'
      },
      {
        num: '04',
        title: 'Testing & Refinement',
        desc: 'Every page, CTA, form, and interaction is verified across mobile, tablet, and desktop viewports for speed, contrast, and reliability.'
      },
      {
        num: '05',
        title: 'Delivery & Handover',
        desc: 'Upon final approval and 40% balance settlement, we launch your site cleanly and hand over full ownership of your completed files.'
      }
    ],

    /* 8 Style Editions (Accessible via subtle footer link only) */
    editions: [
      { id: 'classic', name: 'Studio Main', href: '/', vibe: 'Architectural editorial studio (current)', colors: ['#0F0E0D', '#C98A5B', '#F2EDE4'] },
      { id: 'bento', name: 'Bento', href: '/bento', vibe: 'Industrial modular grid', colors: ['#F5F5F7', '#111113', '#FFFFFF'] },
      { id: 'atelier', name: 'Atelier', href: '/atelier', vibe: 'Quiet luxury · high fashion', colors: ['#0E0D0C', '#C5A572', '#EAE4D8'] },
      { id: 'swiss', name: 'Swiss', href: '/swiss', vibe: '12-col typographic grid', colors: ['#F8F8F6', '#E63946', '#111111'] },
      { id: 'sketchbook', name: 'Sketchbook', href: '/sketchbook', vibe: 'Hand-drawn · taped photos', colors: ['#FAF6EE', '#FFE066', '#2B2926'] },
      { id: 'blueprint', name: 'Blueprint', href: '/blueprint', vibe: 'Architectural drafting grid', colors: ['#0D367B', '#FFD166', '#F4F7FC'] },
      { id: 'brutalist', name: 'Brutalist', href: '/brutalist', vibe: 'Raw neo-brutalist blocks', colors: ['#F4F4F0', '#FFDE00', '#FF5C00'] },
      { id: 'comic', name: 'Comic', href: '/comic', vibe: 'Pop-art comic book', colors: ['#F4ECD8', '#E63946', '#FFDE00'] }
    ]
  };
})();
