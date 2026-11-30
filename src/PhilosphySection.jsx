import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './PhilosphySection.css';

const reveal = {
  hidden: { opacity: 0, y: 36 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const STATS = [
  { num: '03', label: 'Simple steps' },
  { num: '05', label: 'Quiet minutes' },
  { num: '01', label: 'Radiant you' },
];

export default function PhilosophySection({ onNavigate }) {
  return (
    <section className="phil" id="story">
      <span className="phil-ghost" aria-hidden="true">01</span>

      <div className="phil-inner">
        {/* ---------- Text side ---------- */}
        <div className="phil-text">
          <motion.div
            className="phil-kicker"
            variants={reveal}
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <span className="phil-kicker-line" />
            OUR PHILOSOPHY
          </motion.div>

          <motion.h2
            variants={reveal}
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            Good skincare should feel like <em>coming home</em> to yourself.
          </motion.h2>

          <motion.p
            className="phil-lead"
            variants={reveal}
            custom={2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            We believe in considered ingredients, uncomplicated routines and
            products that earn their place on your shelf. Less noise, more
            glow, every single day.
          </motion.p>

          <motion.div
            className="phil-stats"
            variants={reveal}
            custom={3}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {STATS.map((s) => (
              <div className="phil-stat" key={s.label}>
                <strong>{s.num}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.button
            className="phil-cta"
            variants={reveal}
            custom={4}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            onClick={() => onNavigate && onNavigate('ritual')}
          >
            <span>GET TO KNOW US</span>
            <i><ArrowUpRight size={16} /></i>
          </motion.button>
        </div>

        {/* ---------- Image side ---------- */}
        <motion.div
          className="phil-visual"
          variants={reveal}
          custom={1}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="phil-frame" />

         <div className="phil-arch">
  <motion.img
    src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1000&q=80"
    alt="Skincare products"
    initial={{ opacity: 0, scale: 1.15 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
  />
</div>

          <motion.div
            className="phil-badge"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          >
            <small>THE ART OF</small>
            <strong>Less.</strong>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}