import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import './SmoothVideoHero.css';

const VIDEOS = [
  'https://videos.pexels.com/video-files/5136660/5136660-hd_1920_1080_30fps.mp4',
  'https://videos.pexels.com/video-files/8449554/8449554-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/6781554/6781554-uhd_2560_1440_30fps.mp4',
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

const BASE_BLUR = 4; // CSS mein bhi same value rakhna

export default function SmoothVideoHero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const videoRefs = useRef([]);
  const [active, setActive] = useState(0);

  // Agli video pehle play karo, phir fade karo
  const handleEnded = () => {
    const next = (active + 1) % VIDEOS.length;
    const nextVideo = videoRefs.current[next];
    if (!nextVideo) return;

    nextVideo.currentTime = 0;
    nextVideo
      .play()
      .then(() => setActive(next))
      .catch(() => setActive(next));
  };

  // Purani video ko fade ke baad pause karo (CPU/GPU bachane ke liye)
  useEffect(() => {
    const timers = videoRefs.current.map((v, i) =>
      i !== active && v ? setTimeout(() => v.pause(), 1400) : null
    );
    return () => timers.forEach((t) => t && clearTimeout(t));
  }, [active]);

  // Scroll: text fade/move + blur
  useEffect(() => {
    const handleScroll = () => {
      if (!textRef.current || !heroRef.current) return;

      const scrollY = window.scrollY;

      textRef.current.style.opacity = Math.max(0, 1 - scrollY / 400);
      textRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;

      const blurAmount = BASE_BLUR + Math.min(6, scrollY / 80);
      heroRef.current.style.setProperty('--hero-blur', `${blurAmount}px`);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="smooth-video-hero" ref={heroRef}>

      {/* 🎥 Background Videos (crossfade) */}
      {VIDEOS.map((src, i) => (
        <video
          key={src}
          ref={(el) => (videoRefs.current[i] = el)}
          className={`smooth-video-bg ${i === active ? 'is-active' : ''}`}
          src={src}
          muted
          playsInline
          autoPlay={i === 0}
          preload="auto"
          onEnded={handleEnded}
        />
      ))}

      {/* Vignette & Glass Overlay */}
      <div className="smooth-video-overlay" />
      <div className="smooth-video-glow" />

      {/* Front Content (Staggered Animation) */}
      <motion.div
        className="smooth-video-content"
        ref={textRef}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.p className="eyebrow" variants={itemVariants}>
          <span className="eyebrow-line" />
          THE GLOW COLLECTION
          <span className="eyebrow-line" />
        </motion.p>

        <motion.h1 variants={itemVariants}>
          Your skin, <br /><em>softly radiant.</em>
        </motion.h1>

        <motion.p className="subtext" variants={itemVariants}>
          Gentle, considered formulas that turn your daily routine into a
          moment of calm, and your skin into your best accessory.
        </motion.p>

        <motion.button
          variants={itemVariants}
          className="shop-now-btn"
          onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
        >
          SHOP THE RITUAL <ArrowUpRight size={16} />
        </motion.button>
      </motion.div>

      {/* Scroll Indicator (Bouncing Arrow) */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>

    </section>
  );
}