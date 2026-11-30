import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, ShoppingCart, X } from 'lucide-react';
import ProductBelt from './ProductBelt';
import SmoothVideoHero from './SmoothVideoHero';
import PhilosophySection from './PhilosphySection';
import { TestimonialSection, NewsletterSection } from './CommunitySections';
import './Navbar.css';
import './Logo.css';
import './Footer.css';
import './LogoTweak.css';
import './Basket.css';
import './HeroSize.css';
import './MobileSub.css';
import './Responsive.css';


/* ============ PRODUCTS (20 items) ============ */
const products = [
  // --- Cleansers ---
  { id: 1,  name: 'Soft Reset',        type: 'Gentle gel cleanser',         category: 'Cleansers',    concerns: ['Sensitivity', 'Oil Control'],  routines: ['Morning', 'Evening'], price: 26, tag: '',                tone: 'sage',  image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=600&q=75' },
  { id: 2,  name: 'Pure Balance',      type: 'Clarifying foaming wash',     category: 'Cleansers',    concerns: ['Oil Control'],                 routines: ['Morning', 'Evening'], price: 28, tag: '',                tone: 'sage',  image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 3,  name: 'Citrus Cleanse',    type: 'Brightening gel cleanser',    category: 'Cleansers',    concerns: ['Oil Control', 'Brightening'],  routines: ['Morning'],            price: 24, tag: 'NEW',             tone: 'peach', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=75' },

  // --- Serums ---
  { id: 4,  name: 'The Daily Dew',     type: 'Hydrating serum',             category: 'Serums',       concerns: ['Hydration', 'Brightening'],    routines: ['Morning', 'Evening'], price: 34, tag: 'BESTSELLER',      tone: 'peach', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 5,  name: 'Glow Drops',        type: 'Vitamin C brightening serum', category: 'Serums',       concerns: ['Brightening'],                 routines: ['Morning'],            price: 44, tag: 'BESTSELLER',      tone: 'peach', image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=75' },
  { id: 6,  name: 'Retinol Renewal',   type: 'Night renewal serum',         category: 'Serums',       concerns: ['Fine Lines'],                  routines: ['Evening'],            price: 52, tag: 'NEW',             tone: 'rose',  image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=75' },

  // --- Moisturizers ---
  { id: 7,  name: 'Cloud Cream',       type: 'Barrier moisturizer',         category: 'Moisturizers', concerns: ['Hydration', 'Sensitivity'],    routines: ['Morning', 'Evening'], price: 42, tag: 'DAILY ESSENTIAL', tone: 'sand',  image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 8,  name: 'Barrier Balm',      type: 'Calming repair balm',         category: 'Moisturizers', concerns: ['Sensitivity', 'Hydration'],    routines: ['Evening'],            price: 36, tag: '',                tone: 'sand',  image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=75' },
  { id: 9,  name: 'Eye Bright Cream',  type: 'Brightening eye cream',       category: 'Moisturizers', concerns: ['Fine Lines', 'Brightening'],   routines: ['Morning', 'Evening'], price: 38, tag: '',                tone: 'sand',  image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=75' },
  { id: 10, name: 'Sun Veil SPF 30',   type: 'Daily mineral sunscreen',     category: 'Moisturizers', concerns: ['Hydration', 'Fine Lines'],     routines: ['Morning'],            price: 28, tag: 'BESTSELLER',      tone: 'peach', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=75' },

  // --- Masks ---
  { id: 11, name: 'Velvet Night Mask', type: 'Overnight hydration mask',    category: 'Masks',        concerns: ['Hydration', 'Fine Lines'],     routines: ['Weekly', 'Evening'],  price: 46, tag: 'NEW',             tone: 'sand',  image: 'https://images.unsplash.com/photo-1617396900799-f4ec2b43c7ae?auto=format&fit=crop&w=600&q=75' },
  { id: 12, name: 'Clarifying Clay',   type: 'Detoxifying clay mask',       category: 'Masks',        concerns: ['Oil Control'],                 routines: ['Weekly'],             price: 32, tag: '',                tone: 'sage',  image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=600&q=75' },

  // --- Toners ---
  { id: 13, name: 'Rose Mist Toner',   type: 'Soothing hydrating mist',     category: 'Toners',       concerns: ['Hydration', 'Sensitivity'],    routines: ['Morning', 'Evening'], price: 22, tag: '',                tone: 'rose',  image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=600&q=75' },
  { id: 14, name: 'Hydra Essence',     type: 'Hydrating essence toner',     category: 'Toners',       concerns: ['Hydration'],                   routines: ['Morning', 'Evening'], price: 30, tag: 'NEW',             tone: 'sage',  image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=75' },

  // --- Oils ---
  { id: 15, name: 'Golden Hour',       type: 'Nourishing face oil',         category: 'Oils',         concerns: ['Brightening', 'Fine Lines'],   routines: ['Evening'],            price: 38, tag: 'NEW',             tone: 'rose',  image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=75' },
  { id: 16, name: 'Midnight Oil',      type: 'Restorative night oil',       category: 'Oils',         concerns: ['Fine Lines', 'Hydration'],     routines: ['Evening'],            price: 48, tag: '',                tone: 'rose',  image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=75' },

  // --- Travel Minis ---
  { id: 17, name: 'Daily Dew Mini',    type: 'Hydrating serum · 10ml',      category: 'Serums',       concerns: ['Hydration', 'Brightening'],    routines: ['Travel', 'Morning'],  price: 14, tag: 'TRAVEL',          tone: 'peach', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 18, name: 'Cloud Cream Mini',  type: 'Barrier moisturizer · 15ml',  category: 'Moisturizers', concerns: ['Hydration', 'Sensitivity'],    routines: ['Travel', 'Evening'],  price: 18, tag: 'TRAVEL',          tone: 'sand',  image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 19, name: 'Rose Mist Mini',    type: 'Soothing mist · 30ml',        category: 'Toners',       concerns: ['Hydration', 'Sensitivity'],    routines: ['Travel'],             price: 10, tag: 'TRAVEL',          tone: 'rose',  image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=600&q=75' },
  { id: 20, name: 'Golden Hour Mini',  type: 'Face oil · 10ml',             category: 'Oils',         concerns: ['Brightening', 'Fine Lines'],   routines: ['Travel', 'Evening'],  price: 16, tag: 'TRAVEL',          tone: 'rose',  image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=75' },

  // --- More cleansers, serums, moisturizers, masks, toners ---
  { id: 21, name: 'Oat Cleansing Balm', type: 'Melting makeup-removing balm', category: 'Cleansers', concerns: ['Sensitivity', 'Hydration'], routines: ['Evening'], price: 32, tag: '', tone: 'sage', image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=75' },
  { id: 22, name: 'Green Tea Foam', type: 'Daily purifying foam cleanser', category: 'Cleansers', concerns: ['Oil Control', 'Redness'], routines: ['Morning', 'Evening'], price: 22, tag: '', tone: 'sage', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=600&q=75' },
  { id: 23, name: 'Clear Ten', type: 'Niacinamide 10% serum', category: 'Serums', concerns: ['Oil Control', 'Dark Spots'], routines: ['Morning', 'Evening'], price: 29, tag: 'BESTSELLER', tone: 'peach', image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=75' },
  { id: 24, name: 'Peptide Lift', type: 'Firming peptide serum', category: 'Serums', concerns: ['Fine Lines'], routines: ['Morning', 'Evening'], price: 56, tag: 'NEW', tone: 'rose', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=75' },
  { id: 25, name: 'Calm Centella', type: 'Soothing centella serum', category: 'Serums', concerns: ['Sensitivity', 'Redness'], routines: ['Morning', 'Evening'], price: 36, tag: '', tone: 'sage', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 26, name: 'Dark Spot Fade', type: 'Tranexamic acid serum', category: 'Serums', concerns: ['Dark Spots', 'Brightening'], routines: ['Evening'], price: 48, tag: 'NEW', tone: 'peach', image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=75' },
  { id: 27, name: 'Gel Cloud', type: 'Oil-free gel moisturizer', category: 'Moisturizers', concerns: ['Oil Control', 'Hydration'], routines: ['Morning', 'Evening'], price: 34, tag: '', tone: 'sage', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 28, name: 'Rich Night Cream', type: 'Deep overnight moisturizer', category: 'Moisturizers', concerns: ['Fine Lines', 'Hydration'], routines: ['Evening'], price: 54, tag: '', tone: 'sand', image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=75' },
  { id: 29, name: 'Tinted Sun Veil', type: 'Tinted mineral SPF 40', category: 'Moisturizers', concerns: ['Dark Spots', 'Hydration'], routines: ['Morning'], price: 32, tag: 'NEW', tone: 'peach', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=75' },
  { id: 30, name: 'Lactic Glow Peel', type: 'Gentle weekly exfoliating mask', category: 'Masks', concerns: ['Brightening', 'Dark Spots'], routines: ['Weekly'], price: 38, tag: '', tone: 'peach', image: 'https://images.unsplash.com/photo-1617396900799-f4ec2b43c7ae?auto=format&fit=crop&w=600&q=75' },
  { id: 31, name: 'Calm Sheet Mask', type: 'Soothing 5-pack sheet masks', category: 'Masks', concerns: ['Sensitivity', 'Redness'], routines: ['Weekly'], price: 24, tag: '', tone: 'sage', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=600&q=75' },
  { id: 32, name: 'Witch Hazel Toner', type: 'Pore-refining toner', category: 'Toners', concerns: ['Oil Control'], routines: ['Morning', 'Evening'], price: 20, tag: '', tone: 'sage', image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=75' },
  // --- Eye care, lip & body, sets, gifts ---
  { id: 33, name: 'Eye Revive Gel', type: 'Cooling de-puffing eye gel', category: 'Eye Care', concerns: ['Fine Lines', 'Brightening'], routines: ['Morning'], price: 34, tag: '', tone: 'sand', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=75' },
  { id: 34, name: 'Peptide Eye Serum', type: 'Firming eye serum', category: 'Eye Care', concerns: ['Fine Lines'], routines: ['Evening'], price: 42, tag: 'NEW', tone: 'rose', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=75' },
  { id: 35, name: 'Lip Barrier Balm', type: 'Overnight lip treatment', category: 'Lip & Body', concerns: ['Hydration', 'Sensitivity'], routines: ['Evening'], price: 14, tag: '', tone: 'rose', image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=75' },
  { id: 36, name: 'Body Glow Lotion', type: 'Brightening body lotion', category: 'Lip & Body', concerns: ['Hydration', 'Brightening'], routines: ['Morning', 'Evening'], price: 26, tag: '', tone: 'sand', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 37, name: 'The Starter Set', type: 'Cleanser, serum and cream', category: 'Sets', concerns: ['Hydration', 'Sensitivity'], routines: ['Morning', 'Evening'], price: 89, tag: 'SET', tone: 'sand', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=75' },
  { id: 38, name: 'The Glow Set', type: 'Vitamin C, essence and SPF', category: 'Sets', concerns: ['Brightening', 'Dark Spots'], routines: ['Morning'], price: 98, tag: 'SET', tone: 'peach', image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=75' },
  { id: 39, name: 'Gift Card $50', type: 'Digital gift card', category: 'Gifts', concerns: [], routines: [], price: 50, tag: 'GIFT', tone: 'sand', image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=600&q=75' },
  { id: 40, name: 'Gift Card $100', type: 'Digital gift card', category: 'Gifts', concerns: [], routines: [], price: 100, tag: 'GIFT', tone: 'sand', image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=600&q=75' },
];

const CATEGORIES = ['All', 'Cleansers', 'Serums', 'Moisturizers', 'Masks', 'Toners', 'Oils', 'Eye Care', 'Lip & Body', 'Sets', 'Gifts'];

/* ============ COLLECTIONS (navbar) ============ */
const COLLECTIONS = [
  { label: 'Glow Edit',          match: (p) => [3, 4, 5, 9, 15, 23, 26, 30, 38].includes(p.id) },
  { label: 'Barrier Repair',     match: (p) => [1, 7, 8, 13, 21, 25, 31, 35].includes(p.id) },
  { label: 'Starter Kit',        match: (p) => [1, 4, 7, 10, 37].includes(p.id) },
  { label: 'Night Reset',        match: (p) => [2, 6, 8, 11, 16, 28, 34].includes(p.id) },
  { label: 'Clear Skin Edit',    match: (p) => [2, 12, 22, 23, 27, 32].includes(p.id) },
  { label: 'Age-Well Edit',      match: (p) => [6, 9, 16, 24, 28, 34].includes(p.id) },
  { label: 'Travel Essentials',  match: (p) => p.routines?.includes('Travel') },
  { label: 'Gifts under $30',    match: (p) => p.price <= 30 && p.tag !== 'GIFT' },
  { label: 'Under $50',          match: (p) => p.price <= 50 && p.tag !== 'GIFT' },
  { label: 'Luxury Picks',       match: (p) => p.price >= 50 && p.tag !== 'GIFT' },
];

const CURATED_EDITS = ['Glow Edit', 'Barrier Repair', 'Clear Skin Edit', 'Age-Well Edit', 'Night Reset', 'Starter Kit'];

const NAV_SKIN_TYPES = [
  { label: 'Dry Skin',         concern: 'Hydration' },
  { label: 'Oily Skin',        concern: 'Oil Control' },
  { label: 'Sensitive Skin',   concern: 'Sensitivity' },
  { label: 'Mature Skin',      concern: 'Fine Lines' },
  { label: 'Dull / Uneven',    concern: 'Dark Spots' },
];

const CONCERN_LIST = ['Hydration', 'Brightening', 'Fine Lines', 'Sensitivity', 'Oil Control', 'Dark Spots', 'Redness'];

const ROUTINE_LIST = [
  { label: 'Morning Ritual',    value: 'Morning' },
  { label: 'Evening Ritual',    value: 'Evening' },
  { label: 'Weekly Treatments', value: 'Weekly'  },
  { label: 'Travel Minis',      value: 'Travel'  },
];

const FEATURED_LIST = ['Bestsellers', 'New Arrivals', 'Bundles & Sets', 'Gift Cards'];

const PRICE_PICKS = ['Gifts under $30', 'Under $50', 'Luxury Picks'];

const GIFT_IDEAS = [
  { label: 'Gift Sets',         type: 'featured',   value: 'Bundles & Sets' },
  { label: 'Travel Minis',      type: 'collection', value: 'Travel Essentials' },
  { label: 'Starter Kit',       type: 'collection', value: 'Starter Kit' },
  { label: 'Gift Cards',        type: 'featured',   value: 'Gift Cards' },
];

/* mobile accordion groups */
const MOBILE_GROUPS = [
  { key: 'shop', label: 'SHOP', items: [
    ...CATEGORIES.map((c) => ({ label: c === 'All' ? 'All Products' : c, type: 'category', value: c })),
    ...FEATURED_LIST.map((l) => ({ label: l, type: 'featured', value: l })),
  ]},
  { key: 'concerns', label: 'CONCERNS', items: [
    ...CONCERN_LIST.map((l) => ({ label: l, type: 'concern', value: l })),
    ...ROUTINE_LIST.map((r) => ({ label: r.label, type: 'routine', value: r.value })),
  ]},
  { key: 'collections', label: 'COLLECTIONS', items: [
    ...CURATED_EDITS.map((l) => ({ label: l, type: 'collection', value: l })),
    ...NAV_SKIN_TYPES.map((s) => ({ label: s.label, type: 'concern', value: s.concern })),
  ]},
  { key: 'gifts', label: 'GIFTS', items: [
    ...PRICE_PICKS.map((l) => ({ label: l, type: 'collection', value: l })),
    ...GIFT_IDEAS.map((g) => ({ label: g.label, type: g.type, value: g.value })),
  ]},
];

/* ---------- Brand logo ---------- */


function LogoMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
      <linearGradient id="shinghar-gold" x1="8" y1="8" x2="56" y2="56">
  <stop offset="0%" stopColor="#C49A61" />
  <stop offset="50%" stopColor="#A8793F" />
  <stop offset="100%" stopColor="#B88A50" />
</linearGradient>
      </defs>

      {/* Outer circle */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="url(#shinghar-gold)"
        strokeWidth="1.2"
      />

      {/* Inner decorative circle */}
      <circle
        cx="32"
        cy="32"
        r="25"
        stroke="url(#shinghar-gold)"
        strokeWidth="0.5"
        opacity="0.5"
      />

      {/* Elegant S monogram */}
      <path
        d="M42 20C38 14 25 14 21 21C16 30 42 29 42 39C42 49 26 52 20 43"
        stroke="url(#shinghar-gold)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Botanical leaf */}
      <path
        d="M39 16C42 9 50 9 53 11C52 19 46 23 39 21"
        stroke="#A8793F"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M39 21C43 17 47 14 51 12"
        stroke="#D7B58A"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Small decorative accent */}
      <circle cx="32" cy="56" r="1.2" fill="#E8C69B" />
    </svg>
  );
}



function Logo({ variant = 'dark' }) {
  return (
    <span className={`brand-lockup brand-${variant}`}>
      <img
        className="brand-image"
        src="/images/glow-logo.png"
        alt="Glow Theory"
      />
    </span>
  );
}

/* ---------- THE RITUAL ---------- */
const ritualData = {
  Morning: [
    { n: '01', step: 'Cleanse',  product: 'Soft Reset',        id: 1,  why: 'A gentle start. Never strips.' },
    { n: '02', step: 'Treat',    product: 'Glow Drops',        id: 5,  why: 'Brightening before the day begins.' },
    { n: '03', step: 'Hydrate',  product: 'Cloud Cream',       id: 7,  why: 'Barrier support that holds moisture in.' },
    { n: '04', step: 'Protect',  product: 'Sun Veil SPF 30',   id: 10, why: 'The one step you cannot skip.' },
  ],
  Evening: [
    { n: '01', step: 'Cleanse',  product: 'Pure Balance',      id: 2,  why: 'Wash the day off, gently.' },
    { n: '02', step: 'Treat',    product: 'Retinol Renewal',   id: 6,  why: 'Renewal happens while you sleep.' },
    { n: '03', step: 'Repair',   product: 'Barrier Balm',      id: 8,  why: 'Calm any redness overnight.' },
    { n: '04', step: 'Seal',     product: 'Midnight Oil',      id: 16, why: 'Lock it all in. Wake up soft.' },
  ],
  Weekly: [
    { n: '01', step: 'Detox',    product: 'Clarifying Clay',   id: 12, why: 'Sunday reset — draw out buildup.' },
    { n: '02', step: 'Treat',    product: 'Velvet Night Mask', id: 11, why: 'One night, once a week. That’s it.' },
    { n: '03', step: 'Rehydrate', product: 'Hydra Essence',    id: 14, why: 'Flood it back with hydration.' },
  ],
};

function RitualSection({ onAdd, scrollTo }) {
  const [tab, setTab] = useState('Morning');
  return (
    <section className="ritual-section section-pad" id="ritual">
      <div className="ritual-head">
        <p className="eyebrow">THE RITUAL</p>
        <h2>
          You don’t need eleven steps.<br />
          <em>You need the right four.</em>
        </h2>
        <p className="ritual-lede">
          A ritual isn’t a to-do list. It’s a pause. Here’s ours — tested, pared down,
          and made to fit into a real morning and a real night.
        </p>
      </div>

      <div className="ritual-tabs">
        {Object.keys(ritualData).map((t) => (
          <button
            key={t}
            className={tab === t ? 'active' : ''}
            onClick={() => setTab(t)}
          >
            {t} {t === 'Weekly' ? 'Treatments' : 'Ritual'}
          </button>
        ))}
      </div>

      <div className="ritual-steps">
        {ritualData[tab].map((s, i) => (
          <motion.div
            key={s.id}
            className="ritual-step"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <span className="ritual-num">{s.n}</span>
            <div className="ritual-body">
              <p className="ritual-step-name">{s.step}</p>
              <h3>{s.product}</h3>
              <p className="ritual-why">{s.why}</p>
              <button className="ritual-add" onClick={() => scrollTo('shop')}>
                SHOP THIS STEP →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- JOURNAL ---------- */
const journalPosts = [
  { cat: 'FOUNDER NOTES', read: '3 MIN', title: 'The three-ingredient rule', blurb: 'If we can’t name what it does, it doesn’t go in.' },
  { cat: 'SKIN SCIENCE',  read: '6 MIN', title: 'What actually causes breakouts', blurb: 'Hint: it’s rarely the chocolate.' },
  { cat: 'RITUALS',       read: '5 MIN', title: 'A 10-minute evening wind-down', blurb: 'The routine that lowered our screen time by accident.' },
  { cat: 'INGREDIENTS',   read: '7 MIN', title: 'Inside the lab: how we test', blurb: 'Forty volunteers, four weeks, one blind test.' },
];

function JournalSection() {
  return (
    <section className="journal-section section-pad" id="journal">
      <div className="journal-head">
        <div>
          <p className="eyebrow">THE JOURNAL</p>
          <h2>
            Notes on skin, <em>and everything under it.</em>
          </h2>
        </div>
        {/* "ALL ENTRIES" button hata diya gaya hai (koi alag page nahi hai abhi) */}
      </div>

      {/* Featured */}
      <motion.a
        className="journal-feature"
        href="#journal"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="journal-feature-body">
          <span className="journal-cat">INGREDIENTS · 4 MIN READ</span>
          <h3>Why we stopped using the word <em>"anti-aging."</em></h3>
          <p>
            Aging isn’t a problem to solve. It’s what skin does when it’s been alive for a
            while. Here’s what we look for instead — and why our labels changed in 2024.
          </p>
          <span className="journal-cta">READ THE STORY →</span>
        </div>
      </motion.a>

      {/* Grid */}
      <div className="journal-grid">
        {journalPosts.map((p, i) => (
          <motion.a
            key={p.title}
            href="#journal"
            className="journal-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <span className="journal-cat">{p.cat} · {p.read}</span>
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
            <span className="journal-cta">READ →</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* ---------- SVG Basket (horizontal) ---------- */
const BasketBack = () => (
  <svg viewBox="0 0 130 84" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="bk-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d4b483"/>
        <stop offset="1" stopColor="#8a6f47"/>
      </linearGradient>
    </defs>
    {/* handle */}
    <path d="M24 38 Q24 4 65 4 Q106 4 106 38" fill="none" stroke="#3a2f1f" strokeWidth="4.5" strokeLinecap="round"/>
    <path d="M24 38 Q24 4 65 4 Q106 4 106 38" fill="none" stroke="#a88858" strokeWidth="1.6" strokeLinecap="round" opacity=".8"/>
    {/* body */}
    <path d="M8 36 L122 36 L112 76 Q111 82 105 82 L25 82 Q19 82 18 76 Z" fill="url(#bk-body)" stroke="#3a2f1f" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* inside of the basket */}
    <ellipse cx="65" cy="36" rx="57" ry="8" fill="#5a4530" stroke="#3a2f1f" strokeWidth="2.5"/>
  </svg>
);

const BasketFront = () => (
  <svg viewBox="0 0 130 84" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="bk-front" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dcbc8a"/>
        <stop offset="1" stopColor="#8a6f47"/>
      </linearGradient>
    </defs>
    {/* front face (covers the bottom of the items) */}
    <path d="M8 36 Q65 52 122 36 L112 76 Q111 82 105 82 L25 82 Q19 82 18 76 Z" fill="url(#bk-front)" stroke="#3a2f1f" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* weave lines */}
    <path d="M11 48 Q65 63 119 48" stroke="#6b553a" strokeWidth="1.5" fill="none" opacity=".8"/>
    <path d="M13 59 Q65 73 117 59" stroke="#6b553a" strokeWidth="1.5" fill="none" opacity=".8"/>
    <path d="M16 69 Q65 82 114 69" stroke="#6b553a" strokeWidth="1.5" fill="none" opacity=".8"/>
    {/* rim highlight */}
    <path d="M9 37 Q65 53 121 37" stroke="#f0d4a0" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".9"/>
  </svg>
);

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);

  /* unified filter: { type: 'category' | 'concern' | 'routine' | 'collection' | 'featured', value: string } */
  const [activeFilter, setActiveFilter] = useState({ type: 'category', value: 'All' });

  const [favorites, setFavorites] = useState([]);
  const [notice, setNotice] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [flyers, setFlyers] = useState([]);
  const [basketVisible, setBasketVisible] = useState(false);
  const basketControls = useAnimationControls();
  const hideTimerRef = useRef(null);
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---------- Filtering ---------- */
  const filtered = useMemo(() => {
    const { type, value } = activeFilter;
    if (type === 'collection') {
      const col = COLLECTIONS.find((c) => c.label === value);
      return col ? products.filter(col.match) : products;
    }
    if (type === 'concern') return products.filter((p) => p.concerns?.includes(value));
    if (type === 'routine') return products.filter((p) => p.routines?.includes(value));
    if (type === 'featured') {
      if (value === 'Bestsellers')    return products.filter((p) => p.tag === 'BESTSELLER');
      if (value === 'New Arrivals')   return products.filter((p) => p.tag === 'NEW');
      if (value === 'Bundles & Sets') return products.filter((p) => p.tag === 'SET');
      if (value === 'Gift Cards')     return products.filter((p) => p.tag === 'GIFT');
      return products;
    }
    return value === 'All' ? products : products.filter((p) => p.category === value);
  }, [activeFilter]);

  const count = cart.reduce((n, item) => n + item.qty, 0);
  const subtotal = cart.reduce((n, item) => n + item.price * item.qty, 0);

  const addToCart = (product, sourceEl) => {
    setCart((current) => {
      const found = current.find((i) => i.id === product.id);
      return found
        ? current.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...current, { ...product, qty: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
    clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setNotice(''), 2200);

    const img = sourceEl?.querySelector?.('img') || sourceEl;
    if (img && typeof img.getBoundingClientRect === 'function') {
      const rect = img.getBoundingClientRect();
      if (rect.width > 4 && rect.height > 4) {
        const BW = 130, BH = 84, B_R = 28, B_B = 28;
        const toX = window.innerWidth - B_R - BW / 2;
        const toY = window.innerHeight - B_B - BH + (36 / 84) * BH;
        const fromX = rect.left + rect.width / 2;
        const fromY = rect.top + rect.height / 2;
        const midX = (fromX + toX) / 2;
        const midY = Math.min(fromY, toY) - 160;
        const size = Math.min(Math.max(Math.max(rect.width, rect.height), 80), 150);

        const flyer = { id: Date.now() + Math.random(), image: product.image, fromX, fromY, midX, midY, toX, toY, size };
        setFlyers((f) => [...f, flyer]);
        setBasketVisible(true);
        clearTimeout(hideTimerRef.current);

        window.setTimeout(() => {
          setFlyers((f) => f.filter((x) => x.id !== flyer.id));
          basketControls.start({
            rotate: [0, -6, 5, -3, 0],
            scale: [1, 1.08, 1.04, 1.02, 1],
            transition: { duration: 0.6, ease: 'easeOut' },
          });
          hideTimerRef.current = window.setTimeout(() => setBasketVisible(false), 2000);
        }, 900);
      }
    }
  };

  const updateQty = (id, delta) =>
    setCart((current) => current.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
  const removeItem = (id) => setCart((current) => current.filter((i) => i.id !== id));
  const toggleFavorite = (id) =>
    setFavorites((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const applyFilter = (type, value) => {
    setActiveFilter({ type, value });
    scrollTo('shop');
  };

  /* filter chip label */
  const filterLabel =
    activeFilter.type === 'concern'    ? 'CONCERN'    :
    activeFilter.type === 'routine'    ? 'ROUTINE'    :
    activeFilter.type === 'collection' ? 'COLLECTION' :
    activeFilter.type === 'featured'   ? 'FEATURED'   : '';

  return (
    <>
      <div className="site-shell">
<div className="announcement">
  <div className="announcement-track">
    {[1, 2].map((item) => (
      <div className="announcement-group" key={item}>
        <span>A little ritual goes a long way.</span>
        <span> Complimentary shipping over $75.</span>
        <span>Discover your beauty ritual.</span>
        <span>Thoughtfully curated skincare.</span>
        <span>Luxury in every little detail.</span>
        <span>Your glow, your ritual.</span>
      </div>
    ))}
  </div>
</div>
        {/* ===== NAVBAR ===== */}
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
          <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <Menu size={21} />
          </button>

          <a
            className="brand"
            href="#top"
            aria-label="Aurelle home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('top');
            }}
          >
            <Logo />
          </a>

          <nav className="nav-left" onMouseLeave={() => setOpenDropdown(null)}>
            {/* ===== SHOP dropdown ===== */}
            <div className="nav-item has-dropdown" onMouseEnter={() => setOpenDropdown('shop')}>
              <button onClick={() => scrollTo('shop')}>
                SHOP <ChevronDown size={13} />
              </button>
              <AnimatePresence>
                {openDropdown === 'shop' && (
                  <motion.div
                    className="mega-menu"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="mega-grid">
                      <div>
                        <p className="mega-eyebrow">BY CATEGORY</p>
                        {CATEGORIES.map((cat) => (
                          <button key={cat} onClick={() => applyFilter('category', cat)}>
                            {cat === 'All' ? 'All Products' : cat}
                          </button>
                        ))}
                      </div>

                      <div>
                        <p className="mega-eyebrow">FEATURED</p>
                        {FEATURED_LIST.map((label) => (
                          <button key={label} onClick={() => applyFilter('featured', label)}>
                            {label}
                          </button>
                        ))}
                      </div>

                      <div className="mega-feature">
                        <p className="mega-eyebrow">BESTSELLER</p>
                        <p className="mega-desc">The Daily Dew — hydration that lasts all day, morning to night.</p>
                        <button className="mega-cta" onClick={() => applyFilter('featured', 'Bestsellers')}>
                          SHOP THE DEW <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ===== CONCERNS dropdown ===== */}
            <div className="nav-item has-dropdown" onMouseEnter={() => setOpenDropdown('concerns')}>
              <button onClick={() => scrollTo('shop')}>
                CONCERNS <ChevronDown size={13} />
              </button>
              <AnimatePresence>
                {openDropdown === 'concerns' && (
                  <motion.div
                    className="mega-menu mega-menu--compact"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="mega-grid mega-grid--two">
                      <div>
                        <p className="mega-eyebrow">SKIN GOALS</p>
                        {CONCERN_LIST.map((label) => (
                          <button key={label} onClick={() => applyFilter('concern', label)}>
                            {label}
                          </button>
                        ))}
                      </div>
                      <div>
                        <p className="mega-eyebrow">ROUTINES</p>
                        {ROUTINE_LIST.map(({ label, value }) => (
                          <button key={value} onClick={() => applyFilter('routine', value)}>
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ===== COLLECTIONS dropdown ===== */}
            <div className="nav-item has-dropdown" onMouseEnter={() => setOpenDropdown('collections')}>
              <button onClick={() => scrollTo('shop')}>
                COLLECTIONS <ChevronDown size={13} />
              </button>
              <AnimatePresence>
                {openDropdown === 'collections' && (
                  <motion.div
                    className="mega-menu"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="mega-grid">
                      <div>
                        <p className="mega-eyebrow">CURATED EDITS</p>
                        {CURATED_EDITS.map((label) => (
                          <button key={label} onClick={() => applyFilter('collection', label)}>
                            {label}
                          </button>
                        ))}
                      </div>
                      <div>
                        <p className="mega-eyebrow">BY SKIN TYPE</p>
                        {NAV_SKIN_TYPES.map((t) => (
                          <button key={t.label} onClick={() => applyFilter('concern', t.concern)}>
                            {t.label}
                          </button>
                        ))}
                      </div>
                      <div>
                        <p className="mega-eyebrow">BY PRICE</p>
                        {PRICE_PICKS.map((label) => (
                          <button key={label} onClick={() => applyFilter('collection', label)}>
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ===== GIFTS dropdown ===== */}
            <div className="nav-item has-dropdown" onMouseEnter={() => setOpenDropdown('gifts')}>
              <button onClick={() => applyFilter('collection', 'Gifts under $30')}>
                GIFTS <ChevronDown size={13} />
              </button>
              <AnimatePresence>
                {openDropdown === 'gifts' && (
                  <motion.div
                    className="mega-menu mega-menu--compact"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="mega-grid mega-grid--two">
                      <div>
                        <p className="mega-eyebrow">BY BUDGET</p>
                        {PRICE_PICKS.map((label) => (
                          <button key={label} onClick={() => applyFilter('collection', label)}>
                            {label}
                          </button>
                        ))}
                      </div>
                      <div>
                        <p className="mega-eyebrow">GIFT IDEAS</p>
                        {GIFT_IDEAS.map((g) => (
                          <button key={g.label} onClick={() => applyFilter(g.type, g.value)}>
                            {g.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => scrollTo('story')}>OUR STORY</button>
            <button onClick={() => scrollTo('ritual')}>THE RITUAL</button>
            <button onClick={() => scrollTo('journal')}>JOURNAL</button>
          </nav>

          <div className="nav-right">
            <button className="icon-btn search-button" aria-label="Search" onClick={() => setSearchOpen((v) => !v)}>
              <Search size={19} />
            </button>
            <button
    className={`bag-button ${count > 0 ? 'has-items' : ''}`}
    aria-label={`Open cart, ${count} items`}
    onClick={() => setCartOpen(true)}
  >
    <ShoppingCart size={22} strokeWidth={1.6} />
    <span>{count}</span>
  </button>
          </div>
        </header>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className="search-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <div className="search-inner">
                <Search size={18} />
                <input
                  autoFocus
                  placeholder="Search your next skin ritual..."
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setSearchOpen(false);
                  }}
                />
                <button onClick={() => setSearchOpen(false)}>
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main id="top">
          <div className="hero-wrap">
            <SmoothVideoHero />
          </div>

          <ProductBelt onAdd={addToCart} />

          <section className="ticker" aria-label="Brand values">
            <div className="ticker-track">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i}>
                  SKIN FIRST <b>✳</b> SIMPLE BY NATURE <b>✳</b> MADE TO FEEL GOOD <b>✳</b>{' '}
                </span>
              ))}
            </div>
          </section>

          <PhilosophySection onNavigate={scrollTo} />

          {/* ===== OUR STORY ===== */}
          <section className="story-section section-pad" id="story">
            <div className="story-hero">
              <p className="eyebrow">OUR STORY</p>
              <h2>
                Born from a shelf <em>we couldn't fit on.</em>
              </h2>
              <p className="story-lede">
                Aurelle started in a small kitchen in Lisbon when two friends — a formulator and a
                designer — got tired of the eleven-step routines they were sold. Between them they
                owned 47 skincare products. Their skin had never felt worse. So they started over:
                one cleanser, one serum, one cream. Everything else had to earn its place.
              </p>
            </div>

            <div className="story-acts">
              <article>
                <span className="story-num">01</span>
                <h3>Fewer bottles. Better bottles.</h3>
                <p>
                  Every formula starts with a question — does this do something <em>real</em>? If it
                  can't be explained in one sentence, it doesn't ship. We publish every percentage,
                  every ingredient, every reason it's there. And we keep the line small on purpose —
                  because a bathroom shelf isn't a museum.
                </p>
              </article>

              <article>
                <span className="story-num">02</span>
                <h3>Tested on people, never on animals.</h3>
                <p>
                  Our formulas are tested on real volunteers, in real weather — not on mice in a lab.
                  We're Leaping Bunny certified, and we publish our test results right alongside every
                  product page. Transparency isn't a feature. It's the floor.
                </p>
              </article>

              <article>
                <span className="story-num">03</span>
                <h3>The name, if you're curious.</h3>
                <p>
                  Aurelle — from <em>aura</em>, the glow around a person, and <em>elle</em>, the French
                  for her. Because good skin isn't a mask. It's what you look like when you feel like
                  yourself.
                </p>
              </article>
            </div>

            <blockquote className="story-quote">
              <p>
                "We're not here to sell you a new face. We're here to help you keep the one you have."
              </p>
              <cite>— Ines &amp; Margot, founders</cite>
            </blockquote>
          </section>

          <section className="shop-section section-pad" id="shop">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR ROUTINE, REFINED</p>
                <h2>
                  Meet your <em>essentials.</em>
                </h2>
              </div>
              <button
                className="text-link desktop-link"
                onClick={() => setActiveFilter({ type: 'category', value: 'All' })}
              >
                VIEW ALL PRODUCTS <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="filters">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={activeFilter.type === 'category' && activeFilter.value === c ? 'active' : ''}
                  onClick={() => setActiveFilter({ type: 'category', value: c })}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Active concern / routine / collection / featured chip */}
            {activeFilter.type !== 'category' && (
              <motion.div
                className="active-filter-bar"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span>
                  {filterLabel} — <strong>{activeFilter.value}</strong>
                </span>
                <button onClick={() => setActiveFilter({ type: 'category', value: 'All' })}>
                  CLEAR <X size={12} />
                </button>
              </motion.div>
            )}

            <div className="product-grid">
              {filtered.map((p, i) => (
                <motion.article
                  className="product-card"
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                 <div className={`product-image ${p.tone}`}>
  <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
  {p.tag && <span className="product-tag">{p.tag}</span>}
  <button
    className={`favorite ${favorites.includes(p.id) ? 'selected' : ''}`}
    onClick={() => toggleFavorite(p.id)}
    aria-label="Add to wishlist"
  >
    <Heart size={17} fill={favorites.includes(p.id) ? 'currentColor' : 'none'} />
  </button>

  <button
    className="quick-add"
    onClick={(e) => addToCart(p, e.currentTarget.closest('.product-image') || e.currentTarget)}
  >
    ADD TO BAG <Plus size={14} />
  </button>
</div>
                  <div className="product-info">
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.type}</p>
                    </div>
                    <strong>${p.price}</strong>
                  </div>
                </motion.article>
              ))}

              {filtered.length === 0 && (
                <div className="empty-grid">
                  <p>Nothing matches this filter yet — but good things are coming.</p>
                  <button onClick={() => setActiveFilter({ type: 'category', value: 'All' })}>
                    BROWSE ALL PRODUCTS <ArrowRight size={13} />
                  </button>
                </div>
              )}
            </div>

            <div className="shop-bottom">
              <span>GOOD THINGS, IN GOOD COMPANY.</span>
              <span>01 — {String(filtered.length).padStart(2, '0')}</span>
            </div>
          </section>

          <RitualSection onAdd={addToCart} scrollTo={scrollTo} />
          <JournalSection />

          <TestimonialSection />
          <NewsletterSection />
        </main>

        {/* ===== FOOTER ===== */}
        <footer className="ft">
          <div className="ft-inner">
            <div className="ft-brand">
              <a className="footer-brand" href="#top" aria-label="Aurelle home">
                <Logo variant="light" />
              </a>
              <p className="ft-tagline">Less, but better. Always.</p>
              <p className="ft-blurb">
                Considered skincare, made in small batches in Lisbon. Fewer bottles, better bottles.
              </p>
              <div className="ft-social">
                <a href="#top">INSTAGRAM</a>
                <a href="#top">PINTEREST</a>
                <a href="#top">TIKTOK</a>
              </div>
            </div>

            <div className="ft-col">
              <h4>SHOP</h4>
              <ul>
                <li><button onClick={() => applyFilter('category', 'All')}>All Products</button></li>
                <li><button onClick={() => applyFilter('featured', 'Bestsellers')}>Bestsellers</button></li>
                <li><button onClick={() => applyFilter('featured', 'New Arrivals')}>New Arrivals</button></li>
                <li><button onClick={() => applyFilter('routine', 'Travel')}>Travel Minis</button></li>
              </ul>
            </div>

            <div className="ft-col">
              <h4>DISCOVER</h4>
              <ul>
                <li><button onClick={() => scrollTo('story')}>Our Story</button></li>
                <li><button onClick={() => scrollTo('ritual')}>The Ritual</button></li>
                <li><button onClick={() => scrollTo('journal')}>The Journal</button></li>
              </ul>
            </div>

            <div className="ft-col ft-contact">
              <h4>SAY HELLO</h4>
              <p>Questions about your routine? We read every message.</p>
              <a href="mailto:hello@aurelle.example">hello@aurelle.example</a>
            </div>
          </div>

          <div className="ft-bottom">
            <span>© 2025 AURELLE. A CONCEPT STORE.</span>
            <span>MADE WITH INTENTION.</span>
            <button className="ft-top-btn" onClick={() => scrollTo('top')}>
              BACK TO TOP <span><ArrowUp size={14} /></span>
            </button>
          </div>
        </footer>

        {/* ===== Cart drawer ===== */}
        <AnimatePresence>
          {cartOpen && (
            <>
              <motion.div
                className="drawer-scrim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCartOpen(false)}
              />
              <motion.aside
                className="cart-drawer"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.35 }}
              >
                <div className="drawer-head">
                  <div>
                    <p className="eyebrow">YOUR LITTLE RITUAL</p>
                    <h2>
                      Your bag <span>({count})</span>
                    </h2>
                  </div>
                  <button className="icon-btn" onClick={() => setCartOpen(false)}>
                    <X />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="empty-cart">
                    <ShoppingBag size={32} />
                    <h3>Your bag is taking a breather.</h3>
                    <p>Find something lovely.</p>
                    <button
                      className="dark-cta"
                      onClick={() => {
                        setCartOpen(false);
                        scrollTo('shop');
                      }}
                    >
                      EXPLORE THE SHOP <ArrowRight size={15} />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="cart-items">
                      {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                          <img src={item.image} alt={item.name} />
                          <div className="cart-item-info">
                            <h3>{item.name}</h3>
                            <p>{item.type}</p>
                            <strong>${item.price}</strong>
                            <div className="qty-control">
                              <button onClick={() => updateQty(item.id, -1)}>
                                <Minus size={12} />
                              </button>
                              <span>{item.qty}</span>
                              <button onClick={() => updateQty(item.id, 1)}>
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>
                          <button className="remove-item" onClick={() => removeItem(item.id)}>
                            REMOVE
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="cart-summary">
                      <div>
                        <span>Subtotal</span>
                        <strong>${subtotal.toFixed(2)}</strong>
                      </div>
                      <p>Shipping and taxes calculated at checkout.</p>
                      <button className="dark-cta checkout-btn" onClick={() => setNotice('Checkout demo')}>
                        CONTINUE TO CHECKOUT <ArrowRight size={16} />
                      </button>
                      <span className="secure-note">SECURE CHECKOUT · DEMO STORE</span>
                    </div>
                  </>
                )}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* ===== Mobile menu ===== */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <button className="icon-btn close-menu" onClick={() => setMenuOpen(false)}>
                <X />
              </button>
              <a
                className="brand"
                href="#top"
                aria-label="Aurelle home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('top');
                }}
              >
                <Logo />
              </a>
              {MOBILE_GROUPS.map((g) => (
                <div className="m-group" key={g.key}>
                  <button
                    className="m-group-btn"
                    aria-expanded={mobileSub === g.key}
                    onClick={() => setMobileSub(mobileSub === g.key ? null : g.key)}
                  >
                    {g.label}
                    <ChevronDown size={15} className={mobileSub === g.key ? 'm-chev open' : 'm-chev'} />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSub === g.key && (
                      <motion.div
                        className="m-sub"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        {g.items.map((it) => (
                          <button key={g.key + it.type + it.value} onClick={() => applyFilter(it.type, it.value)}>
                            {it.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <button onClick={() => scrollTo('story')}>OUR STORY</button>
              <button onClick={() => scrollTo('ritual')}>THE RITUAL</button>
              <button onClick={() => scrollTo('journal')}>JOURNAL</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== Toast ===== */}
        <AnimatePresence>
          {notice && (
            <motion.div
              className="toast"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
            >
              <Check size={16} />
              {notice}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ===== Flying product images ===== */}
      <AnimatePresence>
        {flyers.map((f) => (
          <motion.img
            key={f.id}
            src={f.image}
            alt=""
            initial={{
              left: f.fromX,
              top: f.fromY,
              x: '-50%',
              y: '-50%',
              width: f.size,
              height: f.size,
              scale: 1,
              rotate: 0,
              opacity: 1,
            }}
            animate={{
              left: [f.fromX, f.midX, f.toX],
              top: [f.fromY, f.midY, f.toY],
              scale: [1, 1.12, 0.2],
              rotate: [0, -18, 25],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.9, times: [0, 0.55, 1], ease: 'easeInOut' }}
            style={{
              position: 'fixed',
              pointerEvents: 'none',
              objectFit: 'contain',
              zIndex: 9999,
              filter: 'drop-shadow(0 12px 18px rgba(0,0,0,.28))',
            }}
          />
        ))}
      </AnimatePresence>

      {/* ===== Woven basket ===== */}
      <AnimatePresence>
        {basketVisible && (
          <motion.div
            className="fly-basket"
            initial={{ opacity: 0, y: 40, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            onClick={() => setCartOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setCartOpen(true);
            }}
            aria-label={`Open bag, ${count} items`}
          >
            <motion.div className="fly-basket-inner" animate={basketControls}>
              <div className="fly-basket-svg fly-basket-back">
                <BasketBack />
              </div>
              <div className="fly-basket-items">
                {cart.slice(-3).map((it, i) => (
                  <img key={it.id} src={it.image} alt="" className="fly-basket-inside-item" style={{ '--i': i }} />
                ))}
              </div>
              <div className="fly-basket-svg fly-basket-front">
                <BasketFront />
              </div>
            </motion.div>
            <motion.span
              key={count}
              className="fly-basket-count"
              initial={{ scale: 1.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 16 }}
            >
              {count}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;