import { useEffect, useRef, useState } from 'react';
import { reduced } from './wire';

// A small cartoon of Romil who walks along the story as the visitor scrolls.
// What he says and wears at each chapter, by the chapter's `cover`.
const SAYS = {
  chalk: 'Class 10. Yes, I wore the beret.', exam: 'Go on, pick an answer.', gate: 'Flip a switch and see what happens.',
  postcard: 'I got in! This is Mesra.', ticks: '900, and still counting.', stage: 'Shine a light on the stage.',
  nss: 'New shirt, same me.', dc180: 'Turn the dial. I dare you.', scope: 'Electronics society, software job.',
  arcesium: 'My first office T-shirt!', socket: 'I saved this one for your team.', contact: 'That was the tour. Say hello?',
};
const MORE = ['Hi, I’m the small Romil.', 'Keep scrolling, I’ll keep walking.', 'No, I don’t take the glasses off.', 'You scroll, I get the exercise.'];
const WEARS = { chalk: 'school', stage: 'kurta', nss: 'polo', arcesium: 'tee' };

const Curls = () => [[34, 28, 11], [42, 18, 12], [55, 12, 13], [69, 12, 13], [82, 18, 12], [89, 29, 10], [48, 26, 12], [62, 22, 13], [76, 27, 11], [31, 38, 7], [91, 39, 7]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />);
export const Head = () => (
  <g className="head">
    <path fill="#a86f49" d="M30 48a7 8 0 0 0 4 14M92 48a7 8 0 0 1 -4 14" /><path fill="#bd8259" d="M34 36C34 24 88 24 89 36V58C89 80 76 90 62 90S34 80 34 58Z" />
    <path fill="#2a1f1c" d="M33 50C36 62 42 66 49 66Q62 60 75 66C82 66 87 62 90 50V62C90 84 77 95 62 95S33 84 33 62Z" />
    <path className="mouth" fill="#fff" d="M50 72Q62 76 75 72Q72 83 62 83T50 72Z" />
    <path fill="#a86f49" d="M59 56q3 5 8 1l-3 -9z" />
    <g className="shades"><path fill="none" stroke="#1d1a22" strokeWidth="3" d="M34 46h56" /><path fill="#4c3566" stroke="#1d1a22" strokeWidth="2.6" d="M38 43h20q2 0 2 3v7q-1 8 -10 8h-4q-9 0 -10 -9v-6q0 -3 2 -3zM67 43h20q2 0 2 3v6q-1 9 -10 9h-4q-9 0 -10 -8v-7q0 -3 2 -3z" /><path stroke="#fff9" strokeWidth="2.4" strokeLinecap="round" d="M42 48l4 -2M71 48l4 -2" /></g>
    <g fill="#2a1f1c"><Curls /></g>
    <g className="beret"><path fill="#c21f3a" d="M28 26C26 2 92 -8 96 20C94 28 40 34 28 26Z" /><path fill="#8f1229" d="M30 25C48 31 82 27 95 19L94 26C80 33 46 36 31 30Z" /><path fill="#ff5470" d="M40 10q-6 -14 4 -16q-1 6 6 6q-2 8 -10 10z" /></g>
  </g>
);

const Leg = ({ side }) => (
  <g className={`leg ${side}`} style={{ translate: side === 'far' ? '7px' : '-6px' }}><path fill={side === 'far' ? '#c9b087' : '#dcc49a'} d="M50 146H70L68 172H53Z" /><g className="shin"><path fill={side === 'far' ? '#c9b087' : '#dcc49a'} d="M53 169H68L67 196H54Z" /><path fill="#2b2a2d" d="M53 194H67Q80 198 80 206H52Q50 200 53 194Z" /><path fill="#f4f2ea" d="M52 203H80V207H52Z" /></g></g>
);
const Arm = ({ side }) => (
  <g className={`arm ${side}`}><path className="cloth" d={side === 'far' ? 'M74 100Q86 98 89 110L90 124H77Z' : 'M50 100Q38 98 35 110L34 124H47Z'} /><path fill={side === 'far' ? '#a86f49' : '#bd8259'} d={side === 'far' ? 'M78 123H89L87 146Q84 153 79 146Z' : 'M35 123H46L45 146Q40 153 37 146Z'} />{side === 'near' && <path fill="#f4f2ea" d="M35 137h11v5h-11z" />}</g>
);

export default function Buddy({ spot }) {
  const root = useRef(null);
  const [text, setText] = useState('');
  const [line, setLine] = useState('');
  const [asked, setAsked] = useState(0);
  const here = Boolean(SAYS[spot]);

  // His steps follow the scrolling, and he turns around when the visitor goes back.
  useEffect(() => {
    if (reduced()) return undefined;
    const el = root.current;
    let last = window.scrollY;
    let phase = 0;
    let rest = 0;
    const walk = () => {
      const by = window.scrollY - last;
      last = window.scrollY;
      if (!by) return;
      phase += Math.min(0.55, Math.abs(by) / 46);
      const swing = Math.sin(phase);
      el.style.setProperty('--swing', swing.toFixed(3));
      el.style.setProperty('--near', Math.max(0, -Math.cos(phase)).toFixed(3));
      el.style.setProperty('--far', Math.max(0, Math.cos(phase)).toFixed(3));
      el.style.setProperty('--face', by > 0 ? 1 : -1);
      el.classList.add('walking');
      clearTimeout(rest);
      rest = setTimeout(() => { el.classList.remove('walking'); ['--swing', '--near', '--far'].forEach((v) => el.style.setProperty(v, 0)); el.style.setProperty('--face', 1); }, 180);
    };
    window.addEventListener('scroll', walk, { passive: true });
    return () => { window.removeEventListener('scroll', walk); clearTimeout(rest); };
  }, []);

  useEffect(() => { setLine(SAYS[spot] || ''); setAsked(0); }, [spot]);

  // He says the line one letter at a time.
  useEffect(() => {
    if (!line || reduced()) { setText(line); return undefined; }
    const start = performance.now();
    setText('');
    const timer = setInterval(() => { const n = Math.ceil((performance.now() - start) / 34); setText(line.slice(0, n)); if (n >= line.length) clearInterval(timer); }, 32);
    return () => clearInterval(timer);
  }, [line]);

  const poke = () => { setLine(asked ? MORE[(asked - 1) % MORE.length] : SAYS[spot]); setAsked(asked + 1); };
  return (
    <div className={`buddy ${WEARS[spot] || 'shirt'}${here ? ' here' : ''}${asked ? ' asked' : ''}${text && text !== line ? ' talking' : ''}${spot === 'contact' || asked ? ' waving' : ''}`} ref={root} inert={!here}>
      <button type="button" aria-label="Talk to the small Romil" onClick={poke}>
        <svg viewBox="0 -8 124 218" aria-hidden="true">
          <Arm side="far" /><Leg side="far" /><Leg side="near" />
          <g className="body"><path className="cloth" d="M46 96Q62 90 78 96Q84 124 82 152Q62 158 42 152Q40 124 46 96Z" /><path className="line" d="M62 98V153" /><path className="pocket" d="M67 112h10v11h-10z" />
            <path className="sash" d="M44 100L52 95L82 142V152L78 153Z" /><path className="belt" d="M42 133Q62 139 82 133V140Q62 146 42 140ZM74 138l8 24l-9 -3z" />
            <path className="logo" d="M53 124L64 111V125L59 119M54 111L58 116" /><circle className="badge" cx="72" cy="112" r="4.5" />
            <path className="collar" d="M50 95L62 107L74 95L68 91H56Z" /></g>
          <Head /><Arm side="near" />
        </svg>
      </button>
      <p role="status">{text}</p>
    </div>
  );
}
