import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  { text: 'No se movieron ni con el gol del final.', author: 'Carlos M.', rating: 5 },
  { text: 'Se ven premium, como de marca grande.', author: 'Andrea L.', rating: 5 },
  { text: 'Personalización quedó perfecta, parecía jersey.', author: 'Roberto G.', rating: 5 },
  { text: 'Llegaron rápido y la caja está bonita.', author: 'Sofía P.', rating: 5 },
  { text: 'Los usé toda la temporada y siguen como nuevos.', author: 'Diego H.', rating: 5 },
  { text: 'Perfecto para regalos, quedaron todos felices.', author: 'Mariana R.', rating: 4 },
  { text: 'El material se siente de muy buena calidad.', author: 'Javier T.', rating: 5 },
  { text: 'Los pedí para mi cantina y mis clientes los aman.', author: 'Fernando V.', rating: 5 },
];

export default function Reviews() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reviews-title', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });

      document.querySelectorAll('.review-card').forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
          },
          y: 40 + (i % 3) * 10,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.08,
          ease: 'expo.out',
        });

      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const renderStars = (count) => (
    <span style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < count ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </span>
  );

  return (
    <section ref={sectionRef} className="section reviews" id="resenas">
      <div className="section-inner">
        <h2 className="section-title reviews-title" style={{ textAlign: 'center' }}>
          La mesa se ve más pro. Y sí funcionan.
        </h2>

        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div key={i} className="review-card card">
              <div className="review-stars" style={{ color: '#F5C518' }}>
                {renderStars(r.rating)}
              </div>
              <p className="review-text">"{r.text}"</p>
              <div className="review-author">{r.author}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .reviews {
          background: #FFFFFF;
          overflow: visible;
        }
        .reviews-title {
          margin-bottom: var(--space-3xl);
        }
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }
        .review-card {
          padding: var(--space-lg);
          transition: all 0.5s var(--ease-out-expo);
        }
        .review-card:hover {
          z-index: 2;
          transform: translateY(-6px) scale(1.03);
          border-color: rgba(245, 197, 24, 0.15);
        }
        .review-card:hover ~ .review-card,
        .reviews-grid:hover .review-card:not(:hover) {
          opacity: 0.5;
          filter: blur(1px);
        }
        .reviews-grid:hover .review-card:hover {
          opacity: 1;
          filter: none;
        }
        .review-stars {
          font-size: 0.8rem;
          letter-spacing: 2px;
          margin-bottom: var(--space-sm);
        }
        .review-text {
          font-size: 0.95rem;
          color: var(--text-primary);
          font-style: italic;
          line-height: 1.6;
          margin-bottom: var(--space-md);
        }
        .review-author {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .reviews-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .reviews-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
