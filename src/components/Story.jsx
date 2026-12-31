import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { chapters } from '../data/story';
import Cover from './Covers';
import Flight from './Flight';
import Photo from './Photo';
import Wire from './Wire';
import { sound } from './jet';
import { clamp, reduced, smooth, wireExit } from './wire';

const small = (name) => `photos/small/${name}.webp`;

// Tells the drawing where the pointer is, from 0 to 1 across and down the card.
const follow = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--px', ((e.clientX - r.left) / r.width).toFixed(3));
  e.currentTarget.style.setProperty('--py', ((e.clientY - r.top) / r.height).toFixed(3));
};

const Card = ({ c, i }) => {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const photos = (c.photos || []).map((p) => ({ key: p.name, thumb: small(p.name), label: p.alt, view: <Photo key={p.name} {...p} /> }));
  const art = { key: 'art', label: 'the drawing', view: <Cover key="art" kind={c.cover} /> };
  const slides = c.artFirst ? [art, ...photos] : [...photos, art];
  return (
    <article className="chapter" data-i={i}>
      <div className={`flip${open ? ' open' : ''}`} onPointerMove={follow}>
        <div className="front" inert={open}>{slides[at].view}<button type="button" className="read" onClick={() => setOpen(true)}>Read it</button><span>{c.year}</span></div>
        <div className="back" inert={!open}>
          {c.read?.map((t) => <p key={t}>{t}</p>)}
          {c.list && <dl>{c.list.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          <p className="ends"><button type="button" onClick={() => setOpen(false)}>Turn back</button>{c.link && <a href={c.link.href} target="_blank" rel="noopener noreferrer">{c.link.label}</a>}</p>
        </div>
      </div>
      {slides.length > 1 && (
        <div className="picks" role="group" aria-label="Pictures">
          {slides.map((s, n) => <button type="button" key={s.key} aria-label={`Show ${s.label}`} aria-pressed={n === at} onClick={() => { setOpen(false); setAt(n); }}>{s.thumb ? <img src={s.thumb} alt="" width="96" height="96" loading="lazy" /> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.5-5L16 4.5l3.5 3.5L9 18.5z" /></svg>}</button>)}
        </div>
      )}
      <h3>{c.title}</h3><p>{c.sub}</p>
    </article>
  );
};

export default function Story({ onChapter }) {
  const root = useRef(null);
  const flyer = useRef(null);
  const [wire, setWire] = useState({ before: '', after: '', w: 0, h: 0 });

  useEffect(() => {
    const el = root.current;
    const pin = el.querySelector('.pin');
    const world = el.querySelector('.world');
    const cards = [...el.querySelectorAll('.chapter')];
    const trip = el.querySelector('.flight');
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
      // The plane stays near the middle of the screen while the land moves under it.
      const from = trip.offsetLeft + trip.offsetWidth * 0.1;
      const middleX = (swipe ? pin.scrollLeft : shown) + pin.clientWidth * 0.5;
      const flown = (middleX - from) / (trip.offsetWidth * 0.8);
      flyer.current?.(reduced() ? 0.5 : clamp(flown));
      if (!reduced()) sound.fly(clamp(flown));
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.5 && top + el.offsetHeight > window.innerHeight * 0.44) {
        // The first card starts at the left, so the point to compare with starts there too.
        const middle = window.innerWidth * (0.5 - 0.3 * clamp(1 - (swipe ? pin.scrollLeft : shown) / 400));
        const d = cards.map((c) => { const r = c.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - middle); });
        onChapter(flown > 0 && flown < 1 ? -1 : d.indexOf(Math.min(...d)));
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
      // It stops at the runway and starts again where the plane lands.
      const land = cards.findIndex((c) => c.offsetLeft > trip.offsetLeft);
      const ground = trip.offsetTop + trip.offsetHeight;
      const before = [[w * wireExit(w), -1], [gap(0), mid]];
      for (let i = 1; i < land; i++) {
        before.push([x[i], i % 2 ? low : high + (i === land - 1 ? 18 : 0)]);
        if (i < land - 1) before.push([gap(i), mid]);
      }
      before.push([trip.offsetLeft - 6, top + 70], [trip.offsetLeft + trip.offsetWidth * 0.035, ground + 4]);
      const after = [[trip.offsetLeft + trip.offsetWidth * 0.965, ground + 8], [x[land] - 40, low]];
      for (let i = land; i < x.length - 1; i++) after.push([gap(i), mid], [x[i + 1], low]);
      after.push([world.scrollWidth - w * (w <= 820 ? 0.05 : 0.25), h + 1]);
      setWire({ w: world.scrollWidth, h, before: smooth(before), after: smooth(after) });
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
    ro.observe(trip);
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
  // The spark runs along the first wire, waits out the flight, then runs along the second.
  const leaving = useCallback(() => progress() / 0.66, [progress]);
  const landed = useCallback(() => (progress() - 0.8) / 0.2, [progress]);

  return (
    <section className="story" id="story" ref={root}>
      <div className="pin">
        <h2>How I got <em>wired</em></h2>
        <div className="world">
          <Wire d={wire.before} width={wire.w} height={wire.h} progress={leaving} /><Wire d={wire.after} width={wire.w} height={wire.h} progress={landed} />
          {chapters.map((c, i) => <Fragment key={c.cover}>{c.flight && <Flight {...c.flight} flyer={flyer} />}<Card c={c} i={i} /></Fragment>)}
        </div>
      </div>
    </section>
  );
}
