import { useCallback, useEffect, useRef, useState } from 'react';
import { chapters } from '../data/story';
import Cover from './Covers';
import Wire from './Wire';
import { clamp, reduced, smooth, wireExit } from './wire';

const Card = ({ c, i }) => {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const photos = (c.photos || []).map((src, n) => <img className="cover" key={src} src={src} alt={`${c.sub}, photo ${n + 1}`} />);
  const art = <Cover key="art" kind={c.cover} />;
  const slides = c.artFirst ? [art, ...photos] : [...photos, art];
  return (
    <article className="chapter" data-i={i}>
      <div className={`flip${open ? ' open' : ''}`}>
        <div className="front" inert={open}>{slides[at]}{slides.length > 1 && <button type="button" className="next" aria-label={`Next picture, ${at + 1} of ${slides.length} showing`} onClick={() => setAt((at + 1) % slides.length)}>{at + 1}/{slides.length} →</button>}<button type="button" className="read" onClick={() => setOpen(true)}>Read it</button><span>{c.year}</span></div>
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
      const pts = [[w * wireExit(w), -1], [gap(0), mid]];
      for (let i = 1; i < x.length; i++) {
        pts.push([x[i], i % 2 ? low : high]);
        if (i < x.length - 1) pts.push([gap(i), mid]);
      }
      pts.push([world.scrollWidth - w * (w <= 820 ? 0.05 : 0.25), h + 1]);
      setWire({ w: world.scrollWidth, h, d: smooth(pts) });
      wake();
    };
    const focus = (e) => {
      const c = e.target.closest('.chapter');
      if (!c || swipe) return;
      pin.scrollLeft = 0;
      const r = c.getBoundingClientRect();
      if (r.left < 0 || r.right > window.innerWidth) window.scrollTo(0, el.offsetTop + clamp(c.offsetLeft - 60, 0, travel));
    };
    const seen = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); } }), { threshold: 0.6 });
    cards.forEach((c) => seen.observe(c));
    const ro = new ResizeObserver(size);
    ro.observe(pin);
    ro.observe(cards[0]);
    window.addEventListener('scroll', wake, { passive: true });
    pin.addEventListener('scroll', wake, { passive: true });
    pin.addEventListener('focusin', focus);
    return () => { seen.disconnect(); ro.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', wake); pin.removeEventListener('scroll', wake); pin.removeEventListener('focusin', focus); };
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
