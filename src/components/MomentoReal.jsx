import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dirtyTableImg from '../assets/images/dirty-table.jpg';
import cleanTableImg from '../assets/images/clean-table.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function MomentoReal() {
  const [sliderPos, setSliderPos] = useState(50);
  const sectionRef = useRef(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.momento-title', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });
      gsap.from('.momento-text', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 30, opacity: 0, duration: 0.8, ease: 'expo.out', delay: 0.2,
      });
      gsap.from('.momento-slider-wrap', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        scale: 0.9, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.3,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMove = (clientX, rect) => {
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  };

  const onMouseMove = (e) => {
    // No click required - just follow mouse
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  const onTouchMove = (e) => {
    // Touch still needs drag logic usually, but here we just follow touch
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  return (
    <section ref={sectionRef} className="section momento" id="producto">
      <div className="section-inner">
        <h2 className="section-title momento-title">
          La emoción sube. La mesa no tiene por qué sufrir.
        </h2>
        <p className="section-subtitle momento-text">
          Goles, gritos, brindis… y el vaso sudando. PORTAGOL mantiene tu mesa limpia con agarre antideslizante y acabado sellado.
        </p>

        <div
          className="momento-slider-wrap"
          onMouseMove={onMouseMove}
          onTouchMove={onTouchMove}
        /* onMouseLeave can be optional: snap back or stay? "Stay" is standard for this UI. */
        >
          {/* Before: Messy table */}
          <div className="momento-before">
            <div className="momento-scene momento-scene--before">
              <div
                className="momento-table"
                style={{ backgroundImage: `url(${dirtyTableImg})` }}
              >
                <span className="momento-label">Sin PORTAGOL</span>
              </div>
            </div>
          </div>

          {/* After: Clean table */}
          <div className="momento-after" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
            <div className="momento-scene momento-scene--after">
              <div
                className="momento-table momento-table--clean"
                style={{ backgroundImage: `url(${cleanTableImg})` }}
              >
                <div className="momento-coaster-preview">
                  <div className="momento-coaster-ring" />
                  <span className="momento-coaster-label">P</span>
                </div>
                <span className="momento-label momento-label--good">Con PORTAGOL ✓</span>
              </div>
            </div>
          </div>

          {/* Slider control */}
          <div className="momento-slider-line" style={{ left: `${sliderPos}%` }}>
            <div className="momento-ball">
              <svg viewBox="0 0 32 32" width="40" height="40">
                <circle cx="16" cy="16" r="14" fill="var(--carbon-700)" stroke="var(--yellow)" strokeWidth="2" />
                {/* Pentagon pattern for soccer ball */}
                <path d="M16 4 L20 12 L28 12 L22 18 L24 26 L16 22 L8 26 L10 18 L4 12 L12 12Z"
                  fill="none" stroke="var(--white)" strokeWidth="0.8" opacity="0.5" />
                <circle cx="16" cy="16" r="3" fill="var(--white)" opacity="0.8" />
              </svg>
            </div>
          </div>

          {/* Ripple effect */}
          <div className="momento-ripple" style={{ left: `${sliderPos}%` }} />
        </div>
      </div>

      <style>{`
        .momento {
          background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F7 50%, #FFFFFF 100%);
        }
        .momento-slider-wrap {
          position: relative;
          width: 100%;
          max-width: 800px;
          aspect-ratio: 16/9;
          margin: 0 auto;
          border-radius: var(--radius-lg);
          overflow: hidden;
          cursor: ew-resize;
          border: 1px solid rgba(0,0,0,0.08); /* Light theme border */
          user-select: none;
        }
        .momento-before, .momento-after {
          position: absolute;
          inset: 0;
        }
        .momento-scene {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .momento-scene--before {
          background: linear-gradient(135deg, #1a1410 0%, #2a1f15 100%);
        }
        .momento-scene--after {
          background: linear-gradient(135deg, #0d1a12 0%, #0a1510 100%);
        }
        .momento-table {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        .momento-table--clean {
          box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 60px rgba(27, 138, 74, 0.05);
        }
        /* Removed .momento-stain and .momento-glass-ring styles as they are now in the image */

        .momento-coaster-preview {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--green), #145c32);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(27, 138, 74, 0.3);
          position: relative;
        }
        .momento-coaster-ring {
          position: absolute;
          inset: 6px;
          border: 2px solid var(--yellow);
          border-radius: 50%;
          opacity: 0.6;
        }
        .momento-coaster-label {
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 1.5rem;
          color: var(--white);
        }
        .momento-label {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--red);
          white-space: nowrap;
          padding: 4px 12px;
          background: rgba(220, 38, 38, 0.9);
          color: white;
          border-radius: var(--radius-full);
          border: 1px solid rgba(220, 38, 38, 0.2);
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }
        .momento-label--good {
          color: white;
          background: rgba(27, 138, 74, 0.9);
          border-color: rgba(27, 138, 74, 0.2);
        }
        .momento-slider-line {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--yellow);
          transform: translateX(-50%);
          z-index: 5;
          box-shadow: 0 0 12px rgba(245, 197, 24, 0.4);
        }
        .momento-ball {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          cursor: ew-resize;
          filter: drop-shadow(0 2px 8px rgba(0,0,0,0.5));
          transition: transform 0.2s;
        }
        .momento-ball:hover {
          transform: translate(-50%, -50%) scale(1.15);
        }
        .momento-ripple {
          position: absolute;
          top: 50%;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(245, 197, 24, 0.15);
          transform: translate(-50%, -50%) scale(1);
          pointer-events: none;
          animation: rippleOut 2s ease infinite;
        }
        @keyframes rippleOut {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.4; }
          100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
        }

        @media (max-width: 768px) {
          .momento-slider-wrap {
            aspect-ratio: 4/3;
          }
        }
      `}</style>
    </section>
  );
}
