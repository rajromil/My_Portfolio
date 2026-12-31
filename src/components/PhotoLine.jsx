import { useEffect, useRef, useState } from 'react';
import { shots } from '../data/story';
import { reduced } from './wire';

// Visitors only see real photos. The preview build also shows what is still to come.
const prints = import.meta.env.MODE === 'preview' ? shots : shots.filter((s) => s.src);
const STEP = 270;
const TINTS = ['#e9c46a', '#b9cfe0', '#e8b4a6', '#c4d6ac', '#d8c6e2', '#e5d3b3'];

export default function PhotoLine({ children }) {
  const strip = useRef(null);
  const box = useRef(null);
  const [open, setOpen] = useState(null);

  // The prints swing a little when the line moves.
  useEffect(() => {
    const el = strip.current;
    if (!el || reduced()) return undefined;
    let last = el.scrollLeft;
    let swing = 0;
    let frame = 0;
    const step = () => {
      swing *= 0.9;
      el.style.setProperty('--swing', `${swing.toFixed(2)}deg`);
      frame = Math.abs(swing) > 0.05 ? requestAnimationFrame(step) : 0;
    };
    const move = () => {
      swing = Math.max(-9, Math.min(9, swing + (el.scrollLeft - last) * 0.12));
      last = el.scrollLeft;
      if (!frame) frame = requestAnimationFrame(step);
    };
    el.addEventListener('scroll', move, { passive: true });
    return () => { el.removeEventListener('scroll', move); cancelAnimationFrame(frame); };
  }, []);

  if (prints.length < 3) return null;
  const width = prints.length * STEP + 80;
  const slide = (n) => strip.current.scrollBy({ left: n * STEP * 2, behavior: reduced() ? 'auto' : 'smooth' });
  const line = `M-10 30${prints.map((_, i) => `Q${40 + i * STEP} 58 ${40 + (i + 0.5) * STEP} 44`).join('')}T${width + 10} 30`;
  return (
    <section className="photos" id="photos">
      {children}
      <header><h2>Moments on <em>a line</em></h2><p className="arrows"><button type="button" aria-label="Earlier photos" onClick={() => slide(-1)}>←</button><button type="button" aria-label="Later photos" onClick={() => slide(1)}>→</button></p></header>
      <div className="strip" ref={strip} tabIndex={0} role="region" aria-label="Photos, scroll sideways">
        <div style={{ width }}>
          <svg width={width} height="80" aria-hidden="true"><path d={line} /></svg>
          {prints.map((s, i) => (
            <figure key={s.caption} style={{ left: 40 + i * STEP, '--tilt': `${[-2.5, 1.8, -1, 3, -3.2, 1][i % 6]}deg` }}>
              <i className="peg" />
              {s.src
                ? <button type="button" aria-label={`Enlarge: ${s.caption}`} onClick={() => { setOpen(s); box.current.showModal(); }}><img src={s.src} alt={s.caption} loading="lazy" /></button>
                : <div className="wanted" style={{ background: TINTS[i % 6] }}>photo to come</div>}
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <dialog ref={box} aria-label={open?.caption}>{open && <img src={open.src} alt={open.caption} />}<form method="dialog"><button>Close</button></form></dialog>
    </section>
  );
}
