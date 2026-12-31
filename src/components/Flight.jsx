import { useEffect, useRef } from 'react';
import { Head } from './Buddy';
import { clamp } from './wire';

// The jump between two chapters: a plane that takes off, flies and lands as the visitor scrolls.
// `flyer.current(p)` is called by the story with 0 (parked at the start) to 1 (parked at the end).
const RUN = [0.1, 0.9]; // where the plane starts and stops, as a share of the width
const ease = (t) => t * t * (3 - 2 * t);
const height = (p) => ease(clamp((p - 0.12) / 0.3)) * ease(clamp((0.88 - p) / 0.42));

const Ranchi = () => (
  <svg className="place" viewBox="0 0 300 200" aria-hidden="true">
    <path fill="#8fb08a" d="M0 200C40 150 70 96 128 84C190 72 226 140 300 200Z" /><path fill="#6f9670" d="M128 84C190 72 226 140 300 200H170C176 150 160 110 128 84Z" />
    <path fill="none" stroke="#e8e2d0" strokeWidth="5" strokeDasharray="7 4" d="M96 200C140 176 84 160 118 140C150 122 112 108 134 88" />
    <path fill="#f7f3e8" d="M112 62H158V88H112Z" /><path fill="#dcd5c3" d="M140 62H158V88H140Z" /><path fill="#d3202f" d="M116 62C118 44 128 36 135 24C142 36 152 44 154 62Z" /><path fill="#6b3a2a" d="M129 72H141V88H129Z" /><path stroke="#5b5a55" strokeWidth="2" d="M135 24V6" /><path fill="#f2a51f" d="M135 6L156 12L135 18Z" />
    {[[36, 178, 1], [60, 186, 0.8], [226, 172, 1], [252, 184, 0.85]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path fill="#5d4a3a" d="M-3 0H3V20H-3Z" /><path fill="#3f6b4a" d="M0 -40C20 -34 22 -4 0 4C-22 -4 -20 -34 0 -40Z" /></g>)}
  </svg>
);

const Minaret = ({ x, dark }) => (
  <g transform={`translate(${x} 0)`} fill={dark ? '#cbb083' : '#e6cf9f'}>
    <path d="M-9 200V52H9V200Z" /><path d="M-13 128H13V136H-13ZM-13 92H13V99H-13ZM-12 56H12V62H-12Z" fill={dark ? '#b39667' : '#cfb27c'} /><path d="M-9 52C-13 36 -4 30 0 16C4 30 13 36 9 52Z" /><path d="M0 16V6" stroke="#8d7446" strokeWidth="2" />
  </g>
);
const Hyderabad = () => (
  <svg className="place" viewBox="0 0 300 200" aria-hidden="true">
    <path fill="#eedbb1" d="M78 92H222V200H78Z" /><path fill="#d9c08c" d="M78 92H222V102H78ZM78 128H222V134H78Z" />
    <path fill="#7a6138" d="M112 200V164C112 146 134 138 150 122C166 138 188 146 188 164V200Z" /><path fill="#ebeae5" d="M120 200V168C120 152 138 146 150 134C162 146 180 152 180 168V200Z" />
    {[92, 108, 124, 140, 156, 172, 188, 204].map((x) => <path key={x} fill="#a98d5a" d={`M${x} 124V114Q${x + 4} 106 ${x + 8} 114V124Z`} />)}
    <Minaret x={78} /><Minaret x={222} dark />
  </svg>
);

const Plane = () => (
  <svg className="plane" viewBox="0 0 320 130" aria-hidden="true">
    <g className="gear" fill="#33363a"><path d="M150 88h5v24h-5zM248 86h4v24h-4z" /><circle cx="146" cy="114" r="8" /><circle cx="160" cy="114" r="8" /><circle cx="250" cy="113" r="7" /></g>
    <g className="rider" transform="translate(196 -12) scale(.68)"><Head /></g>
    <path fill="#a81a27" d="M22 8H50L92 54H40Z" /><path fill="#d3202f" d="M22 8H42L82 54H40Z" />
    <path fill="#dcdcd8" d="M176 60L132 34H116L142 62Z" />
    <path fill="#fbfbf8" d="M26 56C70 46 150 44 234 46C276 47 302 60 312 72C304 86 276 92 234 93C160 95 84 90 26 60Z" />
    <path fill="#d9d9d4" d="M46 69C120 82 220 84 311 74C302 87 276 92 234 93C160 95 90 91 46 69Z" /><path fill="#d3202f" d="M36 65C110 80 220 82 312 72L309 77C220 88 116 86 46 70Z" />
    <path fill="#26343c" d="M276 56C288 58 297 63 303 68H280C276 66 275 60 276 56Z" />
    {Array.from({ length: 15 }, (_, i) => <rect key={i} fill="#4e6672" x={92 + i * 11.6} y="57" width="6" height="8.5" rx="3" />)}
    <path fill="#c9c9c4" d="M190 76L104 118H88L132 74Z" /><path fill="#eeeeea" d="M186 74L104 112H90L132 74Z" /><path fill="#77787a" d="M146 90h32q8 0 8 7t-8 7h-32z" /><path fill="#d3202f" d="M172 90h6q8 0 8 7t-8 7h-6z" />
    <path fill="#e9e9e5" d="M58 58L18 46H8L34 62Z" />
  </svg>
);

const Cloud = ({ x, y, s, depth }) => <svg className="cloud" data-depth={depth} style={{ left: `${x}%`, top: `${y}%`, width: s }} viewBox="0 0 200 80" aria-hidden="true"><path fill="#fff" d="M30 78C-6 78 -4 42 30 42C34 12 78 2 96 28C118 10 150 22 150 46C196 40 206 78 170 78Z" /></svg>;

export default function Flight({ from, to, note, flyer }) {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    const plane = el.querySelector('.plane');
    const shade = el.querySelector('.shade');
    const trail = el.querySelector('.trail');
    const clip = el.querySelector('clipPath rect');
    const clouds = [...el.querySelectorAll('.cloud')];
    let now = 0;
    let box = { w: 0, h: 0, pw: 0, ph: 0 };
    const spot = (p) => [box.w * (RUN[0] + (RUN[1] - RUN[0]) * p), box.h - height(p) * (box.h - box.ph * 1.25)];
    const draw = (p) => {
      now = p;
      const [x, y] = spot(p);
      const [ax, ay] = spot(Math.max(0, p - 0.01));
      const [bx, by] = spot(Math.min(1, p + 0.01));
      const path = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
      // Planes climb steeply, but come down almost level and lift the nose just before touching down.
      const flare = p > 0.5 ? 9 * ease(clamp((p - 0.62) / 0.14)) * ease(clamp((0.9 - p) / 0.05)) : 0;
      const tilt = path < 0 ? Math.max(-20, path * 0.6) : path * 0.2 - flare;
      plane.style.transform = `translate3d(${x - box.pw / 2}px,${y - box.ph * 0.93}px,0) rotate(${tilt}deg)`;
      plane.classList.toggle('up', height(p) > 0.35);
      // He gets on for the flight and off again after it, so there is only ever one of him.
      plane.classList.toggle('aboard', p > 0 && p < 1);
      shade.style.transform = `translate3d(${x - box.pw / 2}px,0,0) scaleX(${1 - height(p) * 0.5})`;
      shade.style.opacity = 0.3 * (1 - height(p));
      clip.setAttribute('width', Math.max(0, x - box.pw * 0.45));
      clouds.forEach((c) => { c.style.transform = `translate3d(${(0.5 - p) * box.w * c.dataset.depth}px,0,0)`; });
    };
    const size = () => {
      box = { w: el.clientWidth, h: el.clientHeight, pw: plane.clientWidth, ph: plane.clientHeight };
      trail.setAttribute('d', Array.from({ length: 81 }, (_, i) => { const [x, y] = spot(0.17 + i / 80 * 0.64); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${(y - box.ph * 0.42).toFixed(1)}`; }).join(''));
      draw(now);
    };
    flyer.current = draw;
    const ro = new ResizeObserver(size);
    ro.observe(el);
    return () => { ro.disconnect(); flyer.current = null; };
  }, [flyer]);

  return (
    <div className="flight" ref={root} role="img" aria-label={`A plane flies from ${from.city} to ${to.city}`}>
      <Cloud x={33} y={34} s="15%" depth={0.1} /><Cloud x={63} y={10} s="10%" depth={0.06} />
      <Ranchi /><Hyderabad />
      <svg className="sky" aria-hidden="true"><defs><clipPath id="flown"><rect x="0" y="-400" height="2000" width="0" /></clipPath></defs><path className="trail" clipPath="url(#flown)" /></svg>
      <i className="strip-a" /><i className="strip-b" /><i className="shade" />
      <Plane />
      <Cloud x={46} y={52} s="12%" depth={0.32} />
      <p className="hand">{note}</p>
      <div className="stop-a"><b>{from.code}</b><span>{from.city}</span></div><div className="stop-b"><b>{to.code}</b><span>{to.city}</span></div>
    </div>
  );
}
