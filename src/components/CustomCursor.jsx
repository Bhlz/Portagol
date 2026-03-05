import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Skip entirely on touch devices — no cursor needed
    if ('ontouchstart' in window) return;

    const move = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    // Use a ref so the recursive rAF can always cancel the latest frame ID
    let rafId;

    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 20}px, ${pos.current.y - 20}px)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${target.current.x - 4}px, ${target.current.y - 4}px)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const grow   = () => cursorRef.current?.classList.add('cursor--hover');
    const shrink = () => cursorRef.current?.classList.remove('cursor--hover');

    window.addEventListener('mousemove', move, { passive: true });

    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', move);
      // Cancel the latest recursive frame — previously only the first was cancelled
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Don't render the DOM nodes on touch devices at all
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={dotRef} className="custom-cursor-dot" />
      <style>{`
        .custom-cursor {
          width: 40px;
          height: 40px;
          border: 1.5px solid rgba(245, 197, 24, 0.5);
          border-radius: 50%;
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: var(--z-cursor, 9999);
          transition: width 0.3s, height 0.3s, border-color 0.3s, background 0.3s;
          mix-blend-mode: difference;
          will-change: transform;
        }
        .custom-cursor.cursor--hover {
          width: 56px;
          height: 56px;
          border-color: rgba(245, 197, 24, 0.8);
          background: rgba(245, 197, 24, 0.08);
          transform-origin: center;
        }
        .custom-cursor-dot {
          width: 8px;
          height: 8px;
          background: var(--yellow, #F5C518);
          border-radius: 50%;
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: var(--z-cursor, 9999);
          will-change: transform;
        }
        @media (max-width: 768px) {
          .custom-cursor, .custom-cursor-dot { display: none; }
        }
      `}</style>
    </>
  );
}
