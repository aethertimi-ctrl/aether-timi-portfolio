/* ==========================================================================
   AETHER TIMI — Lean Runtime Studio Data (Single Source of Truth for site.js)
   ========================================================================== */
(function () {
  'use strict';

  window.AETHER_DATA = {
    studio: {
      name: 'Aether Timi',
      whatsappNumber: '2348139342375',
      email: 'aethertimi@gmail.com',
      formspree: 'https://formspree.io/f/moedbbyq'
    },

    projects: [
      {
        id: 'birthday',
        num: '01',
        name: 'Burgundy & Rose-Gold Birthday',
        category: 'Events & Celebrations',
        imageType: 'mobile',
        liveUrl: 'https://birthday-website-nine-coral.vercel.app/'
      },
      {
        id: 'et-et-salon',
        num: '02',
        name: 'ET ET Mobile Salon',
        category: 'Business & Commerce',
        imageType: 'mobile',
        liveUrl: 'https://aethertimi-ctrl.github.io/ET-ET-SALON/'
      },
      {
        id: 'irave',
        num: '03',
        name: 'iRave — The Oblee Edition',
        category: 'Events & Celebrations',
        imageType: 'mobile',
        liveUrl: 'https://rave-template.vercel.app/'
      },
      {
        id: 'aether-stays',
        num: '04',
        name: 'Aether Stays — Managed Shortlets',
        category: 'Experimental Experiences',
        imageType: 'desktop',
        liveUrl: 'https://aethertimi-ctrl.github.io/Aether-Shortlets/'
      }
    ],

    editions: [
      { id: 'classic', name: 'Studio Main', href: '/', vibe: 'Architectural editorial studio (default)', colors: ['#0F0E0D', '#C98A5B', '#F2EDE4'] },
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
