import { useCallback, useEffect, useRef, useState } from 'react';
import Wire from './Wire';
import { clamp, reduced, smooth, wireExit } from './wire';

const DOWN = ['ArrowDown', 'PageDown', 'End', ' '];

export default function Hero({ on, setOn }) {
  const root = useRef(null);
  const canvas = useRef(null);
  const board = useRef(null);
  const [asked, setAsked] = useState(0);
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

  // The page stays put until the circuit is lit. Trying to move on shakes it and asks for the button.
  useEffect(() => {
    setAsked(0);
    if (on) return undefined;
    const page = document.documentElement;
    page.classList.add('locked');
    let last = -Infinity;
    let from = 0;
    const ask = () => {
      const now = performance.now();
      if (now - last < 1000) return;
      last = now;
      setAsked((n) => n + 1);
      navigator.vibrate?.([70, 50, 70]);
      if (!reduced()) root.current.animate({ transform: [0, -14, 12, -9, 7, -4, 0].map((x) => `translateX(${x}px)`) }, { duration: 480, easing: 'ease-out' });
    };
    const watch = {
      wheel: (e) => { if (e.deltaY > 0 && !e.ctrlKey) ask(); },
      touchstart: (e) => { from = e.touches[0].clientY; },
      touchmove: (e) => { if (e.touches.length === 1 && from - e.touches[0].clientY > 8) { if (e.cancelable) e.preventDefault(); ask(); } },
      keydown: (e) => { if (DOWN.includes(e.key) && !(e.key === ' ' && e.target.closest?.('button, a'))) ask(); },
      click: (e) => { const link = e.target.closest?.('a[href^="#"]'); if (link && link.hash !== '#home') { e.preventDefault(); ask(); } },
    };
    Object.entries(watch).forEach(([name, run]) => window.addEventListener(name, run, { passive: false }));
    return () => { page.classList.remove('locked'); Object.entries(watch).forEach(([name, run]) => window.removeEventListener(name, run)); };
  }, [on]);

  useEffect(() => {
    const el = root.current;
    const still = reduced();
    const point = (e) => { if (!still) board.current?.point((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1); };
    const scroll = () => {
      // A reload further down the page lands past the circuit, so it is lit already.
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
    <header className={`hero${asked ? ' asked' : ''}`} id="home" ref={root}>
      <Wire d={wire.d} width={wire.w} height={wire.h} progress={progress} />
      <button type="button" className={`board${ready ? ' live' : ''}`} aria-pressed={on} aria-label="Power button on the circuit board" onClick={() => setOn(!on)}>
        <img src={on ? 'board-on.webp' : 'board-off.webp'} alt="" /><canvas ref={canvas} aria-hidden="true" />
      </button>
      <h1>I’m <em>Romil.</em><br />I build software,<br />curious about AI.</h1>
      <p className="how">Press the red button.<br />Then follow the wire.<br />It goes all the way back to school.</p>
      <p className="hand note" data-on={on} key={`${on}${asked}`} role="status">{on ? 'it works! now scroll' : asked ? 'light it up first!' : 'press the red one'}
        <svg viewBox="0 0 90 60" aria-hidden="true"><path d={on ? 'M45 4C58 18 32 32 45 54M34 43L45 55L56 42' : 'M86 40C62 56 30 48 6 22M8 42L5 20L27 24'} /></svg>
      </p>
    </header>
  );
}
