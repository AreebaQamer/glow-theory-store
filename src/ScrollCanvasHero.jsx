import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollVideoHero.css';

gsap.registerPlugin(ScrollTrigger);

// 👇 YAHAN 50 KI JAGAH 21 LIKHEIN 👇
const FRAME_COUNT = 21; 

const currentFrame = (index) => 
  `frames/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

export default function ScrollCanvasHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const images = useRef([]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const section = sectionRef.current;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const loadedImages = [];

    // 👇 Draw function ko pehle define kiya taake image load hote hi draw ho sake 👇
    const renderFrame = (index) => {
      const img = loadedImages[index];
      if (img && img.complete) {
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    // Images load karein
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      
      img.onload = () => {
        if (i === 1) {
          console.log("✅ Pehli image load ho gayi, canvas par draw kar rahe hain.");
          renderFrame(0); // Pehli image foran draw karein
        }
      };
      
      img.onerror = () => {
        console.error("❌ Image NOT Found:", img.src);
      };
      
      loadedImages.push(img);
    }
    images.current = loadedImages;

    // GSAP Scroll Animation
    const ctxGSAP = gsap.context(() => {
      const obj = { frame: 0 };
      gsap.to(obj, {
        frame: FRAME_COUNT - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=250%",
          pin: true,
          scrub: 0.2, 
        },
        onUpdate: () => renderFrame(Math.round(obj.frame))
      });
    }, sectionRef);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(0);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      ctxGSAP.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="scroll-video-section">
      <div className="scroll-video-sticky">
        
        <canvas ref={canvasRef} className="scroll-canvas-bg" />
        <div className="scroll-video-overlay" />

        <div className="scroll-video-content">
          <p className="eyebrow">THE ART OF GLOW</p>
          <h1>Quiet rituals,<br/><em>visible glow.</em></h1>
          <p className="subtext">
            Considered formulas for skin that feels as good as it looks.
            No noise. Just the essentials, done beautifully.
          </p>
        </div>

      </div>
    </section>
  );
}