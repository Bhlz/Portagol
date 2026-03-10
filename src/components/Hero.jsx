import { useEffect, useRef, lazy, Suspense } from 'react';
import gsap from 'gsap';

// Lazy-load the 3D scene so Three.js doesn't block the initial text render
const SoccerBall3D = lazy(() => import('./SoccerBall3D'));

export default function Hero() {
  const sectionRef  = useRef(null);
  const h1Ref       = useRef(null);
  const subRef      = useRef(null);
  const bulletsRef  = useRef(null);
  const ctaRef      = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Removed filter:'blur()' — blur animations force expensive GPU compositing
      // on every frame. Pure transform+opacity is fully GPU-accelerated with zero
      // layout/paint cost, which is identical visually at landing-page speeds.
      tl.from(h1Ref.current, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        force3D: true,
      })
        .from(subRef.current, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          force3D: true,
        }, '-=0.5')
        .from(bulletsRef.current?.children || [], {
          y: 25,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: 'expo.out',
          force3D: true,
        }, '-=0.4')
        .from(ctaRef.current?.children || [], {
          y: 20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: 'expo.out',
          force3D: true,
        }, '-=0.3')
        .from('.hero-3d', {
          scale: 0.85,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          force3D: true,
        }, '-=0.9');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="hero" id="hero">
      {/* Soccer Pitch 3D Background */}
      <div className="hero-pitch" aria-hidden="true">
        <div className="hero-pitch-bg" />
        <div className="hero-pitch-glow" />
      </div>

      {/* Removed messy glows for a cleaner premium look */}
      
      <div className="hero-inner">
        <div className="hero-content">
          <h1 ref={h1Ref} className="hero-title">
            <span className="hero-title-brand">PORTAGOL</span>
            <span className="hero-title-sep">—</span>
            <span className="hero-title-tagline">La mesa se vuelve estadio.</span>
          </h1>

          <p ref={subRef} className="hero-sub">
            Portavasos edición <strong>Mundial 2026</strong>. Antiderrame, premium, listos para cada partido.
          </p>

          <div ref={bulletsRef} className="hero-bullets">
            <div className="hero-bullet">
              <span className="hero-bullet-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
              Antideslizante + impermeable
            </div>
            <div className="hero-bullet">
              <span className="hero-bullet-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
              Hechos para durar toda la temporada
            </div>
            <div className="hero-bullet">
              <span className="hero-bullet-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>
              Personalizables (nombre, número, frase)
            </div>
          </div>

          <div ref={ctaRef} className="hero-ctas">
            <button className="btn btn-primary hero-btn" data-hover onClick={() => scrollTo('#personaliza')}>
              Ordena tu set 2026
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="btn btn-secondary" data-hover onClick={() => scrollTo('#producto')}>
              Ver el diseño
            </button>
          </div>
        </div>

        <div className="hero-3d">
          <div className="hero-3d-container">
            {/* Suspense boundary: text renders immediately; canvas streams in after */}
            <Suspense fallback={<div className="hero-3d-placeholder" aria-hidden="true" />}>
              <SoccerBall3D height="100%" />
            </Suspense>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding: calc(var(--header-height) + var(--space-3xl)) var(--space-xl) var(--space-3xl);
          overflow: hidden;
          background: #020804;
        }
        .hero-pitch {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }
        .hero-pitch-bg {
          position: absolute;
          inset: 0;
          background-image: url('/images/background cancha.jpg.webp');
          background-size: cover;
          background-position: center bottom;
          opacity: 0.8;
        }
        .hero-pitch-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(2, 8, 4, 0.4) 0%, rgba(2, 8, 4, 0.9) 100%);
          z-index: 1;
          pointer-events: none;
        }
        .hero-inner {
          max-width: var(--max-width);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: center;
          position: relative;
          z-index: 2;
          width: 100%;
        }
        /* will-change promotes animated elements to their own GPU layer */
        .hero-title,
        .hero-sub,
        .hero-bullets,
        .hero-ctas {
          will-change: transform, opacity;
        }
        .hero-title {
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-bottom: var(--space-lg);
        }
        .hero-title-brand {
          font-size: clamp(3rem, 7vw, 6rem);
          font-weight: 900;
          letter-spacing: 0.08em;
          color: #ffffff;
          line-height: 1;
        }
        .hero-title-sep {
          font-size: clamp(1.5rem, 3vw, 2.5rem);
          color: rgba(255, 255, 255, 0.4);
          line-height: 1.2;
        }
        .hero-title-tagline {
          font-size: clamp(1.5rem, 3vw, 2.5rem);
          color: #ffffff;
          line-height: 1.2;
        }
        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          z-index: 1;
          will-change: transform;
        }
        .hero-glow--yellow {
          width: 500px; height: 500px;
          background: rgba(245, 197, 24, 0.12);
          top: 10%; right: 15%;
        }
        .hero-glow--white {
          width: 400px; height: 400px;
          background: rgba(255, 255, 255, 0.08);
          bottom: 15%; left: 10%;
        }
        .hero-glow--green {
          width: 350px; height: 350px;
          background: rgba(27, 138, 74, 0.15);
          top: 40%; left: 35%;
        }
        .hero-sub {
          font-size: clamp(1rem, 1.5vw, 1.2rem);
          color: rgba(255, 255, 255, 0.85);
          margin-bottom: var(--space-xl);
          max-width: 500px;
          line-height: 1.7;
        }
        .hero-sub strong { color: var(--green); }
        .hero-bullets {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
          margin-bottom: var(--space-2xl);
        }
        .hero-bullet {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.85);
        }
        .hero-bullet-icon {
          color: #D4AF37;
          font-size: 0.6rem;
        }
        .hero-ctas {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }
        .hero-btn svg {
          transition: transform 0.3s;
        }
        .hero-btn:hover svg {
          transform: translateX(4px);
        }
        .hero-3d {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          will-change: transform, opacity;
        }
        .hero-3d-container {
          width: 100%;
          max-width: 600px;
          height: 550px;
          position: relative;
        }
        .hero-3d-placeholder {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle at 50% 40%, rgba(27,138,74,0.08), transparent 70%);
        }

        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-sub {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-bullets { align-items: center; }
          .hero-ctas    { justify-content: center; }
          .hero-3d-container {
            max-width: 380px;
            height: 350px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
