// All the drawings. Light always comes from the left.

export const Train = () => (
  <svg className="train" viewBox="0 0 1180 104" aria-hidden="true">
    {[0, 300, 600].map((x) => <Coach key={x} x={x} />)}
    <g transform="translate(900 0)">
      <path d="M150 12 L172 0 L192 0 M160 12 L182 0" fill="none" stroke="#2b2b2b" strokeWidth="3" />
      <path d="M2 14 H226 Q250 16 262 46 L270 66 V84 H2Z" fill="#f4f1ea" />
      <path d="M2 14 H226 Q236 15 243 22 H2Z" fill="#fff" />
      <path d="M2 50 H263 L270 66 V70 H2Z" fill="#b3182d" />
      <path d="M214 22 H236 Q248 28 254 46 H214Z" fill="#20303a" />
      <path d="M220 26 L230 26 L222 44 H218Z" fill="#6f8d99" />
      <rect x="182" y="24" width="22" height="20" rx="2" fill="#20303a" />
      {[20, 48, 76, 104, 132].map((x) => <path key={x} d={`M${x} 26h20M${x} 32h20M${x} 38h20`} stroke="#a9a599" strokeWidth="2.5" />)}
      <circle cx="262" cy="60" r="5" fill="#fff3b8" />
      <path d="M2 84 H270 L262 92 H2Z" fill="#33373a" />
      {[32, 66, 100, 176, 210, 244].map((x) => <Wheel key={x} x={x} />)}
    </g>
  </svg>
);

const Coach = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M4 24 Q4 14 16 14 H280 Q292 14 292 24 V84 H4Z" fill="#a3172e" />
    <path d="M4 24 Q4 14 16 14 H280 Q292 14 292 24Z" fill="#c9c7c0" />
    <rect x="4" y="34" width="288" height="26" fill="#d9d5ca" />
    <rect x="4" y="76" width="288" height="8" fill="#7d0f22" />
    {[44, 74, 104, 134, 164, 194, 224].map((w) => <g key={w}><rect className="pane" x={w} y="37" width="22" height="19" rx="2" /><path d={`M${w} 44h22M${w} 50h22`} stroke="#5d6468" /></g>)}
    {[14, 262].map((d) => <g key={d}><rect x={d} y="28" width="20" height="54" rx="2" fill="#8c1327" /><rect className="pane" x={d + 5} y="36" width="10" height="16" rx="1" /></g>)}
    <path d="M20 84 H276 V90 H20Z" fill="#33373a" /><path d="M292 80 h12" stroke="#222" strokeWidth="5" />
    {[40, 74, 222, 256].map((w) => <Wheel key={w} x={w} />)}
  </g>
);

const Wheel = ({ x }) => (
  <g transform={`translate(${x} 92)`}><g className="wheel"><circle r="11" fill="#23272a" /><circle r="7" fill="#7f868a" /><path d="M-7 0H7M0 -7V7" stroke="#23272a" strokeWidth="2.5" /></g></g>
);

export const FarHills = () => (
  <svg viewBox="0 0 1600 260" preserveAspectRatio="none"><path d="M0 170 C120 150 190 70 300 84 C390 96 430 150 540 138 C660 124 720 36 850 48 C960 58 1010 140 1130 132 C1240 124 1290 90 1390 100 C1480 110 1530 172 1600 170 V260 H0Z" fill="var(--far)" /></svg>
);

export const MidHills = () => (
  <svg viewBox="0 0 1600 260" preserveAspectRatio="none">
    <path d="M0 200 C180 130 300 150 460 186 C640 224 760 130 940 150 C1120 170 1240 220 1360 206 C1470 194 1540 210 1600 200 V260 H0Z" fill="var(--mid)" />
    {[[90, 178, 1], [128, 172, 0.7], [420, 184, 0.9], [800, 172, 1.1], [842, 166, 0.8], [1210, 200, 1], [1480, 208, 0.8]].map(([x, y, s]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="var(--near)"><path d="M-3 0h6v26h-6z" /><path d="M-34 4C-40 -14 -24 -26 -14 -24C-10 -42 16 -42 20 -26C36 -26 42 -8 32 4Z" /></g>
    ))}
  </svg>
);

export const Trackside = () => (
  <svg viewBox="0 0 800 400" className="mast"><g stroke="#4b5357" fill="none"><path d="M400 40V400" strokeWidth="7" /><path d="M400 70H330M400 110L336 70" strokeWidth="4" /><path d="M-60 92Q135 112 330 84Q540 112 860 88" strokeWidth="1.6" opacity=".7" /></g></svg>
);

const Palm = ({ x, y = 300, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0C0 -60 -6 -110 6 -160L13 -158C6 -108 12 -60 8 0Z" fill="#6b5442" /><g fill="var(--near)"><path d="M9 -160C-20 -190 -56 -178 -66 -150C-42 -168 -16 -166 9 -160Z" /><path d="M9 -160C38 -192 76 -180 84 -150C60 -168 34 -166 9 -160Z" /><path d="M9 -160C-14 -164 -44 -142 -44 -112C-28 -136 -8 -150 9 -160Z" /><path d="M9 -160C36 -164 62 -142 60 -110C46 -136 26 -150 9 -160Z" /><path d="M9 -160C2 -190 14 -212 36 -216C24 -196 20 -178 9 -160Z" /></g></g>
);

const windows = (xs, ys, w, h) => ys.flatMap((y) => xs.map((x) => <rect key={`${x}-${y}`} className="pane" x={x} y={y} width={w} height={h} />));

const landmarks = {
  school: <>
    <Palm x={36} /><path d="M70 150H350V300H70Z" fill="#e9c9a0" /><path d="M250 150H350V300H250Z" fill="#d8b184" /><path d="M60 138H360V152H60Z" fill="#a3172e" />
    <path d="M160 138L210 92L260 138Z" fill="#e9c9a0" /><path d="M210 92L260 138H210Z" fill="#d8b184" /><circle cx="210" cy="120" r="11" fill="#fff" stroke="#6b3a2a" strokeWidth="3" /><path d="M210 113V120H216" stroke="#6b3a2a" strokeWidth="2" fill="none" />
    {windows([86, 122, 272, 308], [170, 232], 24, 34)}<path d="M186 300V236Q210 208 234 236V300Z" fill="#6b3a2a" /><path d="M210 92V44" stroke="#4b5357" strokeWidth="3" /><path d="M210 46C226 38 236 54 254 46V70C236 78 226 62 210 70Z" fill="#fff" /></>,
  tank: <>
    <path d="M96 300L118 150M224 300L202 150M160 300V150M104 246H216M111 200H209M104 246L209 200M216 246L111 200" stroke="#8b8f8c" strokeWidth="9" fill="none" /><path d="M84 86H236V128Q236 156 160 156Q84 156 84 128Z" fill="#dfe3df" /><path d="M176 86H236V128Q236 150 176 155Z" fill="#bcc4c0" /><path d="M76 86Q160 40 244 86Z" fill="#3c7f8c" />
    <Palm x={300} s={1.05} /><path d="M250 232H380V300H250Z" fill="#c9785b" /><path d="M242 222H388V236H242Z" fill="#8d4a36" />{windows([266, 304, 342], [250], 24, 28)}</>,
  institute: <>
    <path d="M20 170H400V300H20Z" fill="#efe9dc" /><path d="M270 170H400V300H270Z" fill="#d6cebc" /><path d="M10 160H410V172H10Z" fill="#b7ae9a" /><path d="M150 96H270V300H150Z" fill="#b5583f" /><path d="M224 96H270V300H224Z" fill="#96452f" /><path d="M142 86H278V98H142Z" fill="#efe9dc" />
    {windows([34, 70, 106, 288, 324, 360], [188, 236], 24, 28)}{windows([168, 200, 236], [116, 156, 196], 18, 24)}<path d="M180 300V244H240V300Z" fill="#3a2a24" /><path d="M210 86V30M194 48H226M200 38H220" stroke="#4b5357" strokeWidth="3" /></>,
  stage: <>
    <path d="M40 90H380V290H40Z" fill="#2d1722" /><path d="M130 110L90 290H210Z" fill="#ffe9a8" opacity=".35" /><path d="M290 110L210 290H330Z" fill="#ffe9a8" opacity=".25" />
    <path d="M40 90H120C116 160 96 230 60 290H40Z" fill="#a3172e" /><path d="M380 90H300C304 160 324 230 360 290H380Z" fill="#7d0f22" /><path d="M30 72H390V104Q360 126 330 104Q300 126 270 104Q240 126 210 104Q180 126 150 104Q120 126 90 104Q60 126 30 104Z" fill="#c2203a" /><path d="M24 284H396V300H24Z" fill="#8a6242" />
    <g fill="#f4e6d2"><circle cx="152" cy="206" r="11" /><path d="M138 284L142 224Q152 214 162 224L190 206L194 213L166 240L168 284Z" /><circle cx="252" cy="212" r="10" /><path d="M238 284L242 230Q252 220 262 230L266 284Z" /></g></>,
  office: <>
    <path d="M40 110H150V300H40Z" fill="#7d93a3" /><path d="M110 110H150V300H110Z" fill="#647a8b" /><path d="M140 24H290V300H140Z" fill="#c3d3da" /><path d="M236 24H290V300H236Z" fill="#9fb4be" /><path d="M280 150H390V300H280Z" fill="#8b7f9a" />
    {windows([154, 180, 206, 246, 266], [42, 72, 102, 132, 162, 192, 222], 15, 18)}{windows([54, 80, 118], [130, 166, 202, 238], 15, 20)}{windows([302, 332, 362], [170, 204, 238], 16, 20)}<path d="M186 300V256H232V300Z" fill="#20303a" /></>,
  signal: <>
    <path d="M196 300V60" stroke="#4b5357" strokeWidth="10" /><rect x="172" y="20" width="48" height="112" rx="10" fill="#23272a" /><circle cx="196" cy="44" r="12" fill="#5a2020" /><circle cx="196" cy="76" r="12" fill="#5b4a1c" /><circle cx="196" cy="108" r="13" fill="#4fe08a" /><path d="M170 300V286H222V300Z" fill="#8b8f8c" /><Palm x={310} s={0.9} /></>,
};
export const Landmark = ({ kind }) => <svg className="landmark" viewBox="0 0 420 300" aria-hidden="true">{landmarks[kind]}</svg>;

export const HobbyScene = ({ kind }) => (kind === 'stage'
  ? <svg viewBox="40 92 340 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{landmarks.stage}</svg>
  : <svg viewBox="0 0 340 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M0 0H340V200H0Z" fill="#bfe0de" /><path d="M50 110L120 50L200 80L290 40M120 50L130 150L200 80L240 155L290 40M50 110L130 150L240 155" stroke="#20303a" strokeWidth="4" fill="none" /><path d="M50 110L120 50L200 80L240 155" stroke="#a3172e" strokeWidth="8" fill="none" />
    {[[50, 110], [120, 50], [200, 80], [290, 40], [130, 150], [240, 155]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="14" fill="#fff" stroke="#20303a" strokeWidth="4" />)}
  </svg>);
