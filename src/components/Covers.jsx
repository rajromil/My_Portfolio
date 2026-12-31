import Chalkboard from './Chalkboard';
import ExamPaper from './ExamPaper';
import Gate from './Gate';

// Drawn covers for chapters that have no photo yet.
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

const wave = (f) => Array.from({ length: 161 }, (_, i) => `${i ? 'L' : 'M'}${i * 5} ${200 - f(i / 160) * 92}`).join('');
const Scope = () => (
  <div className="cover scope">
    <svg viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true">
      <path className="grid" d={`${Array.from({ length: 11 }, (_, i) => `M${i * 80} 0V400`).join('')}${Array.from({ length: 6 }, (_, i) => `M0 ${i * 80}H800`).join('')}`} />
      <path className="second" d={wave((t) => Math.sin(t * 62.8) * 0.5)} />
      <path className="trace" d={wave((t) => Math.sin(t * 31.4) * (0.55 + 0.45 * Math.sin(t * 6.283)))} />
    </svg>
    <u /><em>Tech-A-Thon</em><span className="ping"><img src="ece-society-logo.webp" alt="" /></span>
  </div>
);

const Ticks = () => {
  const rnd = seeded(9);
  const cells = Array.from({ length: 900 }, (_, i) => <rect key={i} x={(i % 45) * 10} y={Math.floor(i / 45) * 10} width="8" height="8" rx="1.6" opacity={0.28 + rnd() * 0.72} />);
  return <div className="cover ticks"><svg viewBox="0 0 448 198" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{cells}</svg><b>900+</b><i>one square each, go on, count</i></div>;
};

// Moving over the card carries a spotlight, and the light finds a scene on the dark stage.
const Stage = () => (
  <div className="cover stage">
    <img className="scene" src="photos/stage-duo.webp" alt="" loading="lazy" />
    <div className="beam" /><div className="drape" /><div className="drape right" />
    <em>Ehsaas</em>
    <img className="mask" src="ehsaas-dramatics-logo.jpg" alt="" />
  </div>
);

const Postcard = () => (
  <div className="cover postcard">
    <svg className="mark" viewBox="0 0 200 110" aria-hidden="true"><circle cx="52" cy="55" r="44" /><circle cx="52" cy="55" r="31" /><text x="52" y="53">MESRA</text><text x="52" y="68">2023</text><path d="M100 30q12 -9 24 0t24 0t24 0t24 0M100 48q12 -9 24 0t24 0t24 0t24 0M100 66q12 -9 24 0t24 0t24 0t24 0" /></svg>
    <div className="stamp"><svg viewBox="0 0 80 92" aria-hidden="true"><path fill="#1f6b4d" d="M0 0h80v92H0z" /><circle fill="#f2a51f" cx="56" cy="24" r="10" /><path fill="#134a35" d="M0 62L24 38L42 58L58 44L80 66V92H0z" /><path fill="#f4efdf" d="M22 62h36v18H22zM34 50h12v30H34z" /></svg></div>
    <p>I got in!<br />Love,<br /><b>Romil</b></p>
    <address>To<span>Home</span><span /><span /></address>
  </div>
);

const Nss = () => (
  <div className="cover nss">
    <svg viewBox="-100 -100 200 200" aria-hidden="true"><g className="push"><g className="turn"><circle r="92" /><circle className="hub" r="18" />{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M-4 -18L-7 -84H7L4 -18Z" />)}{Array.from({ length: 24 }, (_, i) => <circle className="stud" key={i} r="2.6" transform={`rotate(${i * 15}) translate(0 -92)`} />)}</g></g></svg>
    <em><span>Not me,</span><span>but you</span></em><img src="nss-logo.webp" alt="" />
  </div>
);

const Dc180 = () => (
  <div className="cover dc">
    <svg viewBox="-100 -100 200 200" aria-hidden="true">{Array.from({ length: 72 }, (_, i) => <path key={i} transform={`rotate(${i * 5})`} d={`M0 -96V${i % 6 ? -90 : -82}`} />)}</svg>
    <div className="dial"><b><span>180°</span></b></div><i>same thing, other way up</i><img src="180degrees-logo.jpg" alt="" />
  </div>
);

// The Arcesium card: the logo draws itself, and a slow manual job turns into one command.
const digits = seeded(41);
const FEED = Array.from({ length: 9 }, () => Array.from({ length: 26 }, () => String(Math.floor(digits() * 9000) + 1000)).join('\n'));
const Arcesium = () => (
  <div className="cover arc">
    <div className="feed" aria-hidden="true">{FEED.map((f, i) => <pre key={i} style={{ '--n': i }}>{f}{'\n'}{f}</pre>)}</div>
    <div className="brand">
      <svg viewBox="30 24 290 280" aria-hidden="true"><path className="a" pathLength="1" d="M58 276L262 60Q288 38 288 72V258Q288 292 262 268L190 193" /><path className="glint" pathLength="1" d="M58 276L262 60Q288 38 288 72V258Q288 292 262 268L190 193" /><path className="bar" d="M63 52L138 133" /></svg>
      <strong>{[...'Arcesium'].map((l, i) => <span key={i} style={{ '--n': i }}>{l}</span>)}</strong>
    </div>
    <div className="job-was"><s>30 minutes, by hand</s><b>1 command, a few seconds</b><i /></div>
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

const covers = { chalk: Chalkboard, exam: ExamPaper, gate: Gate, postcard: Postcard, scope: Scope, ticks: Ticks, stage: Stage, nss: Nss, dc180: Dc180, arcesium: Arcesium, socket: Socket };
export default function Cover({ kind }) {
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
