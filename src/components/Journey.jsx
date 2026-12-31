import { useEffect, useRef, useState } from 'react';
import { person, stops } from '../data/story';
import { FarHills, Landmark, MidHills, Trackside, Train } from './Art';
import Photo from './Photo';

// Sky and land from dawn to night: sky top, sky bottom, far hills, near hills, trees, ground.
const DAY = [
  ['#f3b6a0', '#fde3c3', '#d9a3a0', '#a98a86', '#5f6f5c', '#b99a78'],
  ['#9fd0e0', '#fbeccb', '#a9c0b8', '#7fa07f', '#4b7350', '#c2a878'],
  ['#6fb9d8', '#d8eff0', '#93bcc0', '#6d9f76', '#3f6f48', '#c4ad7c'],
  ['#7cc0d6', '#f4efcf', '#9dbfae', '#7ba168', '#456f40', '#c9ad74'],
  ['#e9a35d', '#fbdc9a', '#c99572', '#8d7f58', '#56603c', '#b38a5a'],
  ['#8b4a6b', '#ef9a72', '#87506a', '#5b3f56', '#38324a', '#755564'],
  ['#1d2747', '#4a4f7c', '#2f3560', '#232a4c', '#171e38', '#2b2f4b'],
].map((row) => row.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))));
const VARS = ['--sky-a', '--sky-b', '--far', '--mid', '--near', '--ground'];

// Distance of a stop from the start of the world, whatever the world's current offset.
const milestone = (panel) => panel.getBoundingClientRect().left - panel.closest('.world').getBoundingClientRect().left;

const tiles = (n, Tile) => Array.from({ length: n }, (_, i) => <Tile key={i} />);

export default function Journey() {
  const root = useRef(null);
  const [stacked, setStacked] = useState(false);
  const [current, setCurrent] = useState(-1);

  // Lay the stops out sideways only when each one fits the screen and motion is welcome.
  useEffect(() => {
    const el = root.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    const measure = () => {
      // Phone address bars change the height a little while scrolling; ignore that.
      if (window.innerWidth === width && Math.abs(window.innerHeight - height) < 120) return;
      width = window.innerWidth;
      height = window.innerHeight;
      el.classList.remove('stacked');
      // Content sits on the ground and grows upwards, so look for anything reaching under the top bar.
      const tooTall = [...el.querySelectorAll('.stop > *')].some((c) => c.offsetTop < 54 || c.offsetTop + c.offsetHeight > c.parentElement.clientHeight + 2);
      const next = calm.matches || tooTall;
      el.classList.toggle('stacked', next);
      setStacked(next);
    };
    const force = () => { width = 0; measure(); };
    measure();
    document.fonts?.ready.then(force);
    window.addEventListener('resize', measure);
    calm.addEventListener('change', force);
    return () => {
      window.removeEventListener('resize', measure);
      calm.removeEventListener('change', force);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    const pin = el.querySelector('.pin');
    const world = el.querySelector('.world');
    const train = el.querySelector('.train');
    const orb = el.querySelector('.orb');
    const layers = [...el.querySelectorAll('[data-speed]')];
    const wheels = [...el.querySelectorAll('.wheel')];
    const panels = [...el.querySelectorAll('[data-stop]')];
    let milestones = [];
    let shown = null;
    let frame = 0;
    let travel = 0;

    const draw = (x) => {
      const p = travel ? x / travel : 0;
      const vw = pin.clientWidth;
      world.style.transform = `translate3d(${-x}px,0,0)`;
      layers.forEach((l) => { l.style.transform = `translate3d(${-x * l.dataset.speed}px,0,0)`; });
      const front = vw * (0.5 + p * 0.42);
      train.style.transform = `translate3d(${front - train.clientWidth}px,0,0)`;
      wheels.forEach((w) => { w.style.transform = `rotate(${(x + front) * 2.2}deg)`; });
      const night = p > 0.86;
      const arc = Math.min(1, p / 0.86);
      orb.style.transform = `translate3d(${vw * (0.08 + arc * 0.84)}px,${pin.clientHeight * (0.5 - Math.sin(arc * Math.PI) * 0.42)}px,0)`;
      pin.classList.toggle('night', night);
      const t = p * (DAY.length - 1);
      const i = Math.min(DAY.length - 2, Math.floor(t));
      VARS.forEach((name, v) => {
        const mix = DAY[i][v].map((c, k) => Math.round(c + (DAY[i + 1][v][k] - c) * (t - i)));
        pin.style.setProperty(name, `rgb(${mix})`);
      });
      let near = -1;
      milestones.forEach((m, n) => { if (m < x + vw * 0.55) near = n - 1; });
      setCurrent(near);
    };

    const step = () => {
      const target = stacked ? 0 : Math.min(travel, Math.max(0, -el.getBoundingClientRect().top));
      shown = shown === null ? target : shown + (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.4) shown = target;
      draw(shown);
      frame = shown === target ? 0 : requestAnimationFrame(step);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(step); };
    const size = () => {
      travel = stacked ? 0 : world.scrollWidth - pin.clientWidth;
      milestones = panels.map(milestone);
      el.style.height = stacked ? 'auto' : `${travel + pin.clientHeight}px`;
      wake();
    };
    // Tabbing to something off screen moves the train there.
    const focus = (e) => {
      const panel = e.target.closest('.stop');
      if (!panel || stacked) return;
      pin.scrollLeft = 0;
      const box = e.target.getBoundingClientRect();
      if (box.left < 0 || box.right > window.innerWidth) window.scrollTo(0, el.offsetTop + milestone(panel));
    };

    const ro = new ResizeObserver(size);
    ro.observe(world);
    ro.observe(pin);
    size();
    window.addEventListener('scroll', wake, { passive: true });
    pin.addEventListener('focusin', focus);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      pin.removeEventListener('focusin', focus);
    };
  }, [stacked]);

  const go = (id) => {
    const panel = root.current.querySelector(`[data-stop="${id}"]`);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (stacked) panel.scrollIntoView({ behavior });
    else window.scrollTo({ top: root.current.offsetTop + milestone(panel), behavior });
  };

  return (
    <section className={`journey${stacked ? ' stacked' : ''}`} id="journey" ref={root} aria-label="My journey">
      <div className="pin">
        <div className="scene" aria-hidden="true">
          <div className="stars" /><div className="orb" /><div className="moon" />
          <div className="layer far" data-speed="0.08">{tiles(3, FarHills)}</div>
          <div className="layer mid" data-speed="0.25">{tiles(5, MidHills)}</div>
          <div className="ground" />
          <div className="layer masts" data-speed="1">{tiles(24, Trackside)}</div>
          <div className="rails"><div className="sleepers" data-speed="1" /></div>
          <Train />
        </div>

        <div className="world">
          <header className="stop hero" data-stop="start">
            <div className="intro">
              <h1>{person.name}</h1>
              <p>I went to college for electronics and became a software engineer on the way. This is the route I took.</p>
              <div className="actions">
                <button type="button" onClick={() => go(stops[0].id)}>Start the journey</button>
                <a href="#work">Go straight to my work</a>
              </div>
            </div>
            <Photo src={person.photo} caption="Romil, the passenger" className="portrait" />
          </header>

          {stops.map((s) => (
            <div className="leg" key={s.id}>
              <article className="stop" data-stop={s.id}>
                <div className="board">
                  {s.local.map((l) => <span key={l} className="local" lang={/[\u0c00-\u0c7f]/.test(l) ? 'te' : 'hi'}>{l}</span>)}
                  <strong>{s.name}</strong>
                  <small>{s.foot}</small>
                </div>
                <div className="sheet">
                  <time>{s.year}</time>
                  <h2>{s.title}</h2>
                  {s.text.map((t) => <p key={t}>{t}</p>)}
                  {s.missing && <p className="missing">{s.missing}</p>}
                </div>
                {s.photos && <div className="photos">{s.photos.map((p) => <Photo key={p.caption} {...p} />)}</div>}
              </article>
              {s.clubs && (
                <div className="stop extra clubs">
                  {s.clubs.map((c) => (
                    <div className="sheet" key={c.name}>
                      <img src={c.logo} alt="" /><h3>{c.name}</h3><b>{c.role}</b><p>{c.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {s.work && (
                <div className="stop extra">
                  <dl className="sheet work">
                    {s.work.map((w) => (
                      <div key={w.after}><dt><s>{w.before}</s> {w.after}</dt><dd>{w.text}</dd></div>
                    ))}
                  </dl>
                </div>
              )}
              <Landmark kind={s.landmark} />
            </div>
          ))}
        </div>

        <nav className="route" aria-label="Stops on the journey">
          {stops.map((s, i) => (
            <button type="button" key={s.id} className={i < current ? 'past' : ''} aria-current={i === current ? 'step' : undefined} onClick={() => go(s.id)}>
              <i /><span>{s.nav}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
