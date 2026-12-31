import { useCallback, useEffect, useRef, useState } from 'react';
import { chapters } from '../data/story';
import Cover from './Covers';
import Wire from './Wire';
import { clamp, reduced, smooth, wireExit } from './wire';

const Card = ({ c, i }) => {
  const [open, setOpen] = useState(false);
  return (
    <article className="chapter" data-i={i}>
      <div className={`flip${open ? ' open' : ''}`}>
        <div className="front" inert={open}><Cover kind={c.cover} photo={c.photo} alt={c.sub} /><button type="button" onClick={() => setOpen(true)}>Read it</button><span>{c.year}</span></div>
        <div className="back" inert={!open}>
          {c.read?.map((t) => <p key={t}>{t}</p>)}
          {c.list && <dl>{c.list.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          <button type="button" onClick={() => setOpen(false)}>Turn back</button>
        </div>
      </div>
      <h3>{c.title}</h3><p>{c.sub}</p>
    </article>
  );
};

export default function Story({ onChapter }) {
  const root = useRef(null);
  const [wire, setWire] = useState({ d: '', w: 0, h: 0 });

  useEffect(() => {
    const el = root.current;
    const pin = el.querySelector('.pin');
    const world = el.querySelector('.world');
    const cards = [...el.querySelectorAll('.chapter')];
    let travel = 0;
    let shown = null;
    let frame = 0;
    let last = 0;
    let swipe = false;
    const step = (time) => {
      const to = swipe ? 0 : clamp(-el.getBoundingClientRect().top, 0, travel);
      // Catch up at the same speed on slow and fast screens.
      const gap = Math.min(200, time - last || 16);
      last = time;
      shown = shown === null ? to : shown + (to - shown) * (1 - Math.exp(-gap / 95));
      if (Math.abs(to - shown) < 0.4) shown = to;
      world.style.transform = swipe ? '' : `translate3d(${-shown}px,0,0)`;
      frame = shown === to ? 0 : requestAnimationFrame(step);
      if (!frame) last = NaN;
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.5 && top + el.offsetHeight > window.innerHeight * 0.44) {
        const middle = window.innerWidth * 0.5;
        const d = cards.map((c) => { const r = c.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - middle); });
        onChapter(d.indexOf(Math.min(...d)));
      }
    };
    const wake = () => { frame ||= requestAnimationFrame(step); };
    const size = () => {
      const w = pin.clientWidth;
      const h = pin.clientHeight;
      swipe = reduced() || window.innerHeight < 480;
      el.classList.toggle('swipe', swipe);
      travel = swipe ? 0 : world.scrollWidth - w;
      el.style.height = swipe ? 'auto' : `${h + travel}px`;
      // The wire drops in from the hero, runs under some cards and over others, and leaves at the bottom.
      const x = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
      const top = cards[0].offsetTop;
      const low = top + cards[0].offsetHeight + (h - top - cards[0].offsetHeight) * 0.42;
      const high = top - 26;
      const gap = (i) => (x[i] + x[i + 1]) / 2;
      const mid = (low + high) / 2;
      setWire({ w: world.scrollWidth, h, d: smooth([
        [w * wireExit(w), -1], [gap(0), mid], [x[1] - 20, low], [x[2] - 60, low - 6], [gap(2), mid], [x[3], high], [gap(3), mid], [x[4], low],
        [gap(4), mid], [x[5], high], [gap(5), mid], [x[6] - 40, low], [world.scrollWidth - w * (w <= 820 ? 0.05 : 0.25), h + 1],
      ]) });
      wake();
    };
    const focus = (e) => {
      const c = e.target.closest('.chapter');
      if (!c || swipe) return;
      pin.scrollLeft = 0;
      const r = c.getBoundingClientRect();
      if (r.left < 0 || r.right > window.innerWidth) window.scrollTo(0, el.offsetTop + clamp(c.offsetLeft - 60, 0, travel));
    };
    const ro = new ResizeObserver(size);
    ro.observe(pin);
    ro.observe(cards[0]);
    window.addEventListener('scroll', wake, { passive: true });
    pin.addEventListener('scroll', wake, { passive: true });
    pin.addEventListener('focusin', focus);
    return () => { ro.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', wake); pin.removeEventListener('scroll', wake); pin.removeEventListener('focusin', focus); };
  }, [onChapter]);

  const progress = useCallback(() => {
    const el = root.current;
    const r = el.getBoundingClientRect();
    return (window.innerHeight * 0.7 - r.top) / (r.height + window.innerHeight * 0.1);
  }, []);

  return (
    <section className="story" id="story" ref={root}>
      <div className="pin">
        <h2>How I got <em>wired</em></h2>
        <div className="world"><Wire d={wire.d} width={wire.w} height={wire.h} progress={progress} />{chapters.map((c, i) => <Card key={c.cover} c={c} i={i} />)}</div>
      </div>
    </section>
  );
}
