
import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollVideoHero.css';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 50;

// Image paths
const currentFrame = (index) =>
  `/frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

export default function ScrollCanvasHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const images = useRef([]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const section = sectionRef.current;

    let animation;

    const loadedImages = [];
    let currentIndex = 0;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const renderFrame = (index) => {
      const img = images.current[index];

      if (!img || !img.complete || !img.naturalWidth) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      const canvasRatio = canvasWidth / canvasHeight;
      const imgRatio = img.width / img.height;

      // Bigger video size
      const zoom = 1.25;

      let drawWidth;
      let drawHeight;

      if (canvasRatio > imgRatio) {
        drawWidth = canvasWidth * zoom;
        drawHeight = drawWidth / imgRatio;
      } else {
        drawHeight = canvasHeight * zoom;
        drawWidth = drawHeight * imgRatio;
      }

      // Center the image
      const offsetX = (canvasWidth - drawWidth) / 2;
      const offsetY = (canvasHeight - drawHeight) / 2;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      ctx.drawImage(
        img,
        offsetX,
        offsetY,
        drawWidth,
        drawHeight
      );

      currentIndex = index;
    };

    // Load all frames
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();

      img.src = currentFrame(i);

      img.onload = () => {
        if (i === 1) renderFrame(0);
      };

      img.onerror = () => {
        console.log('Image not found:', img.src);
      };

      loadedImages.push(img);
    }

    images.current = loadedImages;

    // GSAP Scroll Animation
    const gsapContext = gsap.context(() => {

      const obj = { frame: 0 };

      animation = gsap.to(obj, {
        frame: FRAME_COUNT - 1,

        snap: 'frame',

        ease: 'none',

        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },

        onUpdate: () => {
          renderFrame(Math.round(obj.frame));
        },

      });

    }, sectionRef);

    // Resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      renderFrame(currentIndex);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      gsapContext.revert();
      window.removeEventListener('resize', handleResize);
      images.current = [];
    };

  }, []);

  return (
    <section ref={sectionRef} className="scroll-video-section">

      <div className="scroll-video-sticky">

        <canvas
          ref={canvasRef}
          className="scroll-canvas-bg ready"
        />

        <div className="scroll-video-overlay" />

        <div className="scroll-video-content">

          <p className="eyebrow">THE ART OF GLOW</p>

          <h1>
            Quiet rituals,
            <br />
            <em>visible glow.</em>
          </h1>

          <p className="subtext">
            Considered formulas for skin that feels as good as it looks.
            No noise. Just the essentials, done beautifully.
          </p>

        </div>

      </div>

    </section>
  );
}
