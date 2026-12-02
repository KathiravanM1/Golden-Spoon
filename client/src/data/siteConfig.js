// ─── Site-wide configuration ────────────────────────────────────────────────
// Edit copy, images, contact details, map coords and animation values here.
// Nothing in JSX is hard-coded.

import heroImage from '../assets/Seoul.jpg'

export const siteConfig = {
  // ── Feature flags ──────────────────────────────────────────────────────────
  showOpeningSoonBadge: true,

  // ── Copy ───────────────────────────────────────────────────────────────────
  hero: {
    script: 'Welcome!',
    h1: 'Golden Spoon',
    badge: 'Korean Restaurant',
  },

  story: {
    script: 'Discover our',
    bold: 'Story',
    paragraph:
      "Our cafe 'Golden Spoon' sits in the very heart of the city, in a cosy lane opposite the old market hall. At the start of the last century this building was home to three well-known artists of their time…",
    cta: 'ABOUT US',
  },

  recipes: {
    script: 'Delicious',
    bold: 'RECIPES',
  },

  menu: {
    script: 'Get to know our',
    bold: 'Menu',
    paragraph:
      'You could talk about our charcoal-grilled meats for hours, but here is the essence: thinly cut marbled beef, a sea of toppings, everything cooked over live binchotan charcoal. The salads are simply delicious and varied. Soup is the secret of a good lunch, and with our stews it is guaranteed. The main dishes on our menu come from across Korea and are cooked with love…',
    cta: 'full menu',
  },

  contacts: {
    heading: 'Find us online',
    address: '',
    phone: '',
    instagramUrl: '',
    googleReviewUrl: '',
    mapEmbedUrl: '',
    directionsUrl: '',
  },

  copyright: 'Golden Spoon © 2026 • All rights reserved',

  // ── Navigation ─────────────────────────────────────────────────────────────
  navLinks: [
    { label: 'HOME', href: '#main' },
    { label: 'OUR STORY', href: '/about-us' },
    { label: 'MENU', href: '#menu' },
    { label: 'CONTACT', href: '#contacts' },
  ],

  // ── Images (Unsplash royalty-free, replace with own WebP assets) ───────────
  images: {
    hero: heroImage,
    storyLeft:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700&q=80&fm=webp',
    storyRight:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&q=80&fm=webp',
    menuGrid: [
      { src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80&fm=webp', alt: 'Fresh garden salad plate' },
      { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=700&q=80&fm=webp', alt: 'Charcoal-grilled marbled beef on dark plate' },
      { src: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700&q=80&fm=webp', alt: 'Baked dish in rich red sauce' },
      { src: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=80&fm=webp', alt: 'Tray with bowl, spoons and lemons' },
    ],
    spices:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80&fm=webp',
  },

  // ── Map ────────────────────────────────────────────────────────────────────
  // TODO: Replace lat/lng with real coordinates
  map: {
    lat: 51.505,
    lng: -0.09,
    embedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-0.11,51.495,-0.07,51.515&layer=mapnik&marker=51.505,-0.09',
  },

  // ── Full menu modal data ───────────────────────────────────────────────────
  fullMenu: [
    {
      category: 'Starters',
      items: [
        { name: 'Kimchi Pancake', price: '£7.50' },
        { name: 'Japchae Glass Noodles', price: '£8.00' },
        { name: 'Crispy Tofu Bites', price: '£6.50' },
      ],
    },
    {
      category: 'Grills',
      items: [
        { name: 'Binchotan Beef (200g)', price: '£18.00' },
        { name: 'Pork Belly Samgyeopsal', price: '£15.50' },
        { name: 'Spicy Chicken Thighs', price: '£13.00' },
      ],
    },
    {
      category: 'Sandwiches',
      items: [
        { name: 'Bulgogi Beef Sandwich', price: '£11.00' },
        { name: 'Smoked Salmon & Gochujang', price: '£10.50' },
        { name: 'Roasted Vegetable & Hummus', price: '£9.00' },
      ],
    },
    {
      category: 'Salads & Soups',
      items: [
        { name: 'Bibimbap Salad Bowl', price: '£10.00' },
        { name: 'Doenjang Jjigae Stew', price: '£9.50' },
        { name: 'Sundubu Tofu Soup', price: '£8.50' },
      ],
    },
    {
      category: 'Drinks',
      items: [
        { name: 'Barley Tea (hot/cold)', price: '£3.00' },
        { name: 'Yuzu Lemonade', price: '£4.50' },
        { name: 'Korean Sikhye Rice Punch', price: '£4.00' },
      ],
    },
  ],

  // ── Animation settings ─────────────────────────────────────────────────────
  animation: {
    duration: 800,   // ms
    stagger: 150,    // ms between siblings
    offsetLeft: -70, // px, elements entering from left
    offsetRight: 60, // px, elements entering from right
  },
}
