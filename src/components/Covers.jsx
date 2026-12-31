// Drawn covers for chapters that have no photo yet.
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

const Marks = () => (
  <div className="cover marks">
    <p>Name: <i>Romil Raj</i></p><p>Class: <i>10</i></p><p>School: <i>Carmel Convent</i></p>
    <b>93.4%<svg viewBox="0 0 200 120" aria-hidden="true"><path d="M30 66C18 26 82 6 128 16C182 26 196 66 160 92C120 118 34 112 22 74C16 50 52 22 104 12" /></svg></b>
  </div>
);

// The filled circles draw the year, one 3 by 5 digit at a time.
const DIGITS = { 2: '111001111100111', 0: '111101101101111' };
const Omr = () => {
  const dots = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 21; c++) {
    const d = Math.floor((c - 2) / 4.5);
    const x = c - 2 - Math.round(d * 4.5);
    const on = r > 1 && r < 7 && d >= 0 && d < 4 && x >= 0 && x < 3 && DIGITS['2022'[d]][(r - 2) * 3 + x] === '1';
    dots.push(<g key={`${r}-${c}`}><circle cx={c * 20 + 14} cy={r * 20 + 14} r="7" className={on ? 'on' : ''} />{!on && <text x={c * 20 + 14} y={r * 20 + 17}>{'ABCD'[c % 4]}</text>}</g>);
  }
  return <div className="cover omr"><p>Use HB pencil only. Darken one circle completely.</p><svg viewBox="0 0 428 188" aria-hidden="true">{dots}</svg><i>90.4%</i></div>;
};

const wave = (f) => Array.from({ length: 161 }, (_, i) => `${i ? 'L' : 'M'}${i * 5} ${200 - f(i / 160) * 92}`).join('');
const Scope = () => (
  <div className="cover scope">
    <svg viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true">
      <path className="grid" d={`${Array.from({ length: 11 }, (_, i) => `M${i * 80} 0V400`).join('')}${Array.from({ length: 6 }, (_, i) => `M0 ${i * 80}H800`).join('')}`} />
      <path className="trace" d={wave((t) => Math.sin(t * 31.4) * (0.55 + 0.45 * Math.sin(t * 6.283)))} />
    </svg>
    <em>Mesra</em>
  </div>
);

const Ticks = () => {
  const rnd = seeded(9);
  const cells = Array.from({ length: 900 }, (_, i) => <rect key={i} x={(i % 45) * 10} y={Math.floor(i / 45) * 10} width="8" height="8" rx="1.6" opacity={0.28 + rnd() * 0.72} />);
  return <div className="cover ticks"><svg viewBox="0 0 448 198" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{cells}</svg><b>900+</b><i>one square each, go on, count</i></div>;
};

const Stage = () => (
  <div className="cover stage">
    <div className="beam" /><div className="drape" /><div className="drape right" />
    <em>Ehsaas</em>
    <p><img src="ece-society-logo.webp" alt="" /><img src="180degrees-logo.jpg" alt="" /><img src="nss-logo.webp" alt="" /></p>
  </div>
);

const Hyderabad = () => (
  <div className="cover hyd">
    <em>Hyderabad</em>
    <pre>{'- 30 minutes, by hand\n'}<ins>{'+ 1 command, a few seconds'}</ins></pre>
    <i>that was my summer</i>
  </div>
);

const Socket = () => (
  <div className="cover socket">
    <svg viewBox="0 0 520 220" aria-hidden="true">
      <rect x="60" y="50" width="400" height="120" rx="6" /><rect className="well" x="86" y="88" width="348" height="44" rx="3" />
      <path className="notch" d="M60 94a16 16 0 0 1 0 32z" />
      {Array.from({ length: 10 }, (_, i) => [62, 144].map((y) => <rect className="lead-pin" key={`${i}${y}`} x={88 + i * 36.6} y={y} width="16" height="14" rx="2" />))}
      <text x="260" y="122">your team here?</text>
    </svg>
    <em>2027</em>
  </div>
);

const covers = { marks: Marks, omr: Omr, scope: Scope, ticks: Ticks, stage: Stage, hyderabad: Hyderabad, socket: Socket };
export default function Cover({ kind, photo, alt }) {
  if (photo) return <img className="cover" src={photo} alt={alt} />;
  const Art = covers[kind];
  return <Art />;
}

const Node = ({ x, y, children }) => <g transform={`translate(${x} ${y})`}><rect x="-64" y="-22" width="128" height="44" rx="6" /><text y="6">{children}</text></g>;
export const ProjectArt = ({ kind }) => {
  if (kind === 'forge') return (
    <svg className="art forge" viewBox="0 0 420 420" aria-hidden="true">
      <path d="M210 70V120Q210 140 180 140H130Q110 140 110 165V255Q110 280 130 280H190Q210 280 210 305V360M210 120Q210 140 240 140H290Q310 140 310 165V255Q310 280 290 280H230Q210 280 210 305" />
      <Node x={210} y={62}>Resume</Node><Node x={110} y={210}>Role fit</Node><Node x={310} y={210}>Skill gap</Node><Node x={210} y={358}>Roadmap</Node>
    </svg>);
  if (kind === 'learn') return (
    <svg className="art learn" viewBox="0 0 420 420" aria-hidden="true">
      <rect className="screen" x="50" y="70" width="320" height="190" rx="12" /><path className="play" d="M188 130L250 165L188 200Z" />
      <rect className="bar" x="70" y="234" width="280" height="6" rx="3" /><rect className="done" x="70" y="234" width="186" height="6" rx="3" /><circle className="done" cx="256" cy="237" r="8" />
      {[296, 328, 360].map((y, i) => <g key={y}><path className={i < 2 ? 'tick' : 'todo'} d={`M58 ${y}l6 7l12 -14`} /><rect className="bar" x="94" y={y - 5} width={[236, 190, 214][i]} height="10" rx="5" /></g>)}
    </svg>);
  const rnd = seeded(23);
  let v = 290;
  return (
    <svg className="art coins" viewBox="0 0 420 420" aria-hidden="true">
      {Array.from({ length: 15 }, (_, i) => {
        const next = v + (rnd() - 0.57) * 60;
        const up = next < v;
        const bar = <g key={i} className={up ? 'up' : 'down'}><path d={`M${40 + i * 24} ${Math.min(v, next) - 16}V${Math.max(v, next) + 18}`} /><rect x={32 + i * 24} y={Math.min(v, next)} width="16" height={Math.max(5, Math.abs(next - v))} /></g>;
        v = next;
        return bar;
      })}
    </svg>);
};
