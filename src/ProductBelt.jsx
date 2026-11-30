import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react';
import './ProductBelt.css';

const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=90`;

// Same fields as your `products` array (id, name, type, price, image) so addToCart works as-is.
export const beltProducts = [
  { id: 11, name: 'Berry Satin Lip',   type: 'Lip colour',        price: 25, image: u('photo-1586495777744-4413f21062fa'), fx: 'swipe', c: '#b4566b' },
  { id: 12, name: 'Petal Press Blush', type: 'Powder blush',      price: 25, image: u('photo-1596462502278-27bfdc403348'), fx: 'puff', c: '#f0a3b0' },
  { id: 13, name: 'The Daily Dew',     type: 'Hydrating serum',   price: 34, image: u('photo-1608248543803-ba4f8c70ae0b'), fx: 'drip', c: '#efbfae' },
  { id: 14, name: 'Amber Dew Toner',   type: 'Balancing toner',   price: 24, image: u('photo-1601049541289-9b1b7bbbfe19'), fx: 'mist', c: '#e8c9a0' },
  { id: 15, name: 'Soft Reset',        type: 'Gentle gel cleanser', price: 26, image: u('photo-1556229010-6c3f2c9ca5f8'), fx: 'bubbles', c: '#bcd3b8' },
  { id: 16, name: 'Golden Hour',       type: 'Nourishing face oil', price: 38, image: u('photo-1611930022073-b7a4ba5fcccd'), fx: 'drip', c: '#e3b04b' },
];

/* Real photo -> transparent PNG, done once in the browser and cached. */
const jobs = {};
function cutout(url) {
  if (!jobs[url]) jobs[url] = removeBackground(url, { output: { format: 'image/png' } }).then((b) => URL.createObjectURL(b));
  return jobs[url];
}
function Product({ p }) {
  if (!p || !p.image) {
    console.warn('Product: bad data', p);
    return null;
  }
  return (
    <img
      className="pb-prod raw"
      src={p.image}
      alt={p.name || ''}
      draggable={false}
      loading="lazy"
      decoding="async"
      onError={(e) => console.warn('Image failed:', p.image, e)}
    />
  );
}
const ITEM_W = 210;

export default function ProductBelt({ onAdd }) {
  const track = useRef(null);
  const wrapEl = useRef(null);
  const els = useRef([]);
  const s = useRef({ x: 0, speed: 0.6, paused: false, drag: false, startX: 0, startPos: 0, moved: 0 });
  const [paused, setPaused] = useState(false);
  const loop = beltProducts.length * ITEM_W;

useEffect(() => {
  let raf;
  let wrapWidth = 0;
  const measure = () => { wrapWidth = wrapEl.current?.clientWidth || 1000; };
  measure();
  window.addEventListener('resize', measure);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    s.current.paused = true; setPaused(true);
  }

  const tick = () => {
    const v = s.current;
    if (!v.paused && !v.drag) v.x -= v.speed;
    if (v.x <= -loop) v.x += loop;
    if (v.x > 0) v.x -= loop;

    if (track.current) track.current.style.transform = `translate3d(${v.x}px,0,0)`;

    const mid = wrapWidth / 2;
    for (let i = 0; i < els.current.length; i++) {
      const el = els.current[i];
      if (!el) continue;
      const d = Math.abs(v.x + i * ITEM_W + ITEM_W / 2 - mid);
      const f = Math.max(0, 1 - d / 340);
      el.style.setProperty('--f', f.toFixed(3));
      el.classList.toggle('active', f > 0.65);
    }
    raf = requestAnimationFrame(tick);
  };
  tick();

  const move = (e) => { const v = s.current; if (!v.drag) return; v.moved = Math.abs(e.clientX - v.startX); v.x = v.startPos + (e.clientX - v.startX); };
  const up = () => { s.current.drag = false; };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', measure);
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
  };
}, [loop]);

  const down = (e) => { const v = s.current; v.drag = true; v.startX = e.clientX; v.startPos = v.x; v.moved = 0; };
  const glide = (d) => { let n = 0; const step = d / 20; (function f() { s.current.x += step; if (++n < 20) requestAnimationFrame(f); })(); };
  const toggle = () => { s.current.paused = !s.current.paused; setPaused(s.current.paused); };
const add = (p, el) => { if (s.current.moved > 6) return; onAdd && onAdd(p, el); };

  const items = [...beltProducts, ...beltProducts, ...beltProducts];

  return (
    <section className="pb-stage" aria-label="Featured products">
      <div className="pb-arch pb-a1" /><div className="pb-arch pb-a2" /><div className="pb-arch pb-a3" />
      <div className="pb-title">
        <h2>A little more <em>glow.</em></h2>
        <p>Drag the belt. Tap a product to add it to your bag.</p>
      </div>
      <div className="pb-ctrl">
        <button onClick={() => glide(ITEM_W)} aria-label="Previous"><ChevronLeft size={16} /></button>
        <button onClick={toggle} aria-label={paused ? 'Play' : 'Pause'}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>
        <button onClick={() => glide(-ITEM_W)} aria-label="Next"><ChevronRight size={16} /></button>
      </div>
      <div className="pb-wrap" ref={wrapEl} onPointerDown={down}
           onMouseEnter={() => (s.current.speed = 0.15)} onMouseLeave={() => (s.current.speed = 0.6)}>
        <div className="pb-track" ref={track}>
          {items.map((p, i) => (
          <button className="pb-item" key={i} ref={(el) => (els.current[i] = el)} onClick={(e) => add(p, e.currentTarget)} draggable={false}>              <i className="pb-sp s1" /><i className="pb-sp s2" /><i className="pb-sp s3" />
              <span className="pb-fx" data-fx={p.fx} style={{ '--c': p.c }}><i /><i /><i /><i /><i /><i /></span>
              <span className="pb-act" data-fx={p.fx}><Product p={p} /></span>
              <span className="pb-plate" />
              <span className="pb-label">
                <b>{p.name}</b><small>${p.price}.00</small>
                <span className="pb-add"><Plus size={12} /> ADD TO BAG</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="pb-counter" />
    </section>
  );
}