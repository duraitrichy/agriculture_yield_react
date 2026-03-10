import { useEffect, useRef } from 'react';

export default function LoadingOverlay({ active }) {
  const fillRef = useRef(null);
  const pctRef  = useRef(null);
  const startRef = useRef(null);
  const rafRef   = useRef(null);

  useEffect(() => {
    if (active) {
      startRef.current = performance.now();
      const step = (now) => {
        const elapsed = now - startRef.current;
        const pct = Math.min(100, (elapsed / 6000) * 100);
        if (fillRef.current)  fillRef.current.style.width = pct + '%';
        if (pctRef.current)   pctRef.current.textContent  = Math.floor(pct) + '%';
        if (pct < 100) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    } else {
      cancelAnimationFrame(rafRef.current);
      if (fillRef.current)  fillRef.current.style.width = '0%';
      if (pctRef.current)   pctRef.current.textContent  = '0%';
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [active]);

  return (
    <div className={`loading-overlay${active ? ' active' : ''}`}>
      <div className="loading-spinner">
        <div className="loading-text">
          <i className="fas fa-seedling" style={{ marginRight: 10 }}></i>
          Analyzing crop data<span className="loading-dots"></span>
        </div>
        <div className="progress-container">
          <div className="progress-bar">
            <div className="progress-fill" ref={fillRef}></div>
            <span className="progress-percentage" ref={pctRef}>0%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
