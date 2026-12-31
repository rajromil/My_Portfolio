import { useCallback, useEffect, useRef, useState } from 'react';
import Wire from './Wire';
import { clamp, reduced, smooth, wireExit } from './wire';

export default function Hero({ on, setOn }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const board = useRef(null);
  const [ready, setReady] = useState(false);
  const [wire, setWire] = useState({ d: '', w: 0, h: 0 });

  useEffect(() => {
    let gone = false;
    import('./board3d').then(async ({ default: create }) => {
      await document.fonts?.ready;
      if (gone) return;
      board.current = create(canvas.current);
      setReady(true);
    }).catch(() => { /* No WebGL: the still picture stays. */ });
    return () => { gone = true; board.current?.dispose(); };
  }, []);

  useEffect(() => { board.current?.power(on); }, [on, ready]);

  useEffect(() => {
    const el = root.current;
    const still = reduced();
    const point = (e) => { if (!still) board.current?.point((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1); };
    const scroll = () => {
      if (window.scrollY > 30) setOn(true);
      if (!still) board.current?.scroll(clamp(window.scrollY / el.offsetHeight));
    };
    const size = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const exit = wireExit(w);
      const b = canvas.current.getBoundingClientRect();
      const e = el.getBoundingClientRect();
      const x = b.left - e.left + b.width * 0.56;
      const y = b.top - e.top + b.height * 0.6;
      setWire({ w, h, d: smooth([[x, y], [w * exit, h + 1]]) });
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    window.addEventListener('pointermove', point);
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener('pointermove', point); window.removeEventListener('scroll', scroll); };
  }, [setOn]);

  const progress = useCallback(() => (window.scrollY / window.innerHeight) * 1.6, []);

  return (
    <header className="hero" id="home" ref={root}>
      <Wire d={wire.d} width={wire.w} height={wire.h} progress={progress} />
      <button type="button" className={`board${ready ? ' live' : ''}`} aria-pressed={on} aria-label="Power button on the circuit board" onClick={() => setOn(!on)}>
        <img src={on ? 'board-on.webp' : 'board-off.webp'} alt="" /><canvas ref={canvas} aria-hidden="true" />
      </button>
      <h1>I’m <em>Romil.</em><br />I study circuits,<br />and I build software.</h1>
      <p className="how">Press the red button.<br />Then follow the wire.<br />It goes all the way back to school.</p>
      <p className="hand note" data-on={on} key={on}>{on ? 'it works! now scroll' : 'press the red one'}
        <svg viewBox="0 0 90 60" aria-hidden="true"><path d={on ? 'M45 4C58 18 32 32 45 54M34 43L45 55L56 42' : 'M86 40C62 56 30 48 6 22M8 42L5 20L27 24'} /></svg>
      </p>
    </header>
  );
}
