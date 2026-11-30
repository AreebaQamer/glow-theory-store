import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Star } from 'lucide-react';
import './CommunitySections.css';

/* =========================================
   TESTIMONIALS
   ========================================= */
const TESTIMONIALS = [
  {
    quote: 'It’s the first routine that feels less like a task and more like a little gift to myself.',
    name: 'Sara M.',
    note: 'Verified buyer',
  },
  {
    quote: 'My skin looks calmer, softer and genuinely brighter. I never thought three steps could do this.',
    name: 'Hira A.',
    note: 'Verified buyer',
  },
  {
    quote: 'Simple, beautiful and it actually works. My mornings finally have a little ritual of their own.',
    name: 'Zainab R.',
    note: 'Verified buyer',
  },
];

export function TestimonialSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6500);
    return () => clearInterval(id);
  }, [index]);

  const t = TESTIMONIALS[index];

  return (
    <section className="testi">
      <span className="testi-mark" aria-hidden="true">“</span>

      <motion.div
        className="testi-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="testi-eyebrow">
          <span className="testi-line" />
          KIND WORDS, REAL FEELINGS
          <span className="testi-line" />
        </p>

        <div className="testi-stars" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
          ))}
        </div>

        <div className="testi-stage">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p>“{t.quote}”</p>
              <footer>
                <span className="testi-avatar">{t.name.charAt(0)}</span>
                <span className="testi-who">
                  <strong>{t.name}</strong>
                  <small>{t.note}</small>
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="testi-dots">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={i === index ? 'active' : ''}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>

        <div className="testi-rating">
          <strong>4.9</strong> / 5 &nbsp;·&nbsp; LOVED BY THE GLOW COMMUNITY
        </div>
      </motion.div>
    </section>
  );
}

/* =========================================
   NEWSLETTER
   ========================================= */
const PERKS = ['10% off your first order', 'Early access to new launches', 'Quiet skincare notes, no spam'];

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.includes('@')) setDone(true);
  };

  return (
    <section className="news">
      <motion.div
        className="news-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="news-glow" />

        <motion.div
          className="news-sparkle"
          animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        >
          <Sparkles size={44} />
        </motion.div>

        <div className="news-copy">
          <p className="news-eyebrow">THE GLOW LETTER</p>
          <h2>
            A little good<br />
            <em>in your inbox.</em>
          </h2>
          <ul className="news-perks">
            {PERKS.map((p) => (
              <li key={p}>
                <Check size={15} /> {p}
              </li>
            ))}
          </ul>
        </div>

        <form className="news-form" onSubmit={submit}>
          <label htmlFor="news-email">Join the list and get 10% off your first order.</label>

          <div className="news-field">
            <input
              id="news-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
            />
            <button type="submit">
              SUBSCRIBE <ArrowRight size={16} />
            </button>
          </div>

          <AnimatePresence>
            {done ? (
              <motion.p
                className="news-success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Check size={15} /> You’re on the list. Welcome to the glow.
              </motion.p>
            ) : (
              <p className="news-fine">No spam. Unsubscribe anytime.</p>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </section>
  );
}