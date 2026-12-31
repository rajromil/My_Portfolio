import { useState } from 'react';

// The JEE card: an AND gate. Class 12 and JEE both have to be on before BIT Mesra lights up.
const IN = [['Class 12', 'M168 75H232V118H292'], ['JEE', 'M168 225H232V182H292']];

export default function Gate() {
  const [on, setOn] = useState([true, true]);
  const lit = on[0] && on[1];
  return (
    <div className="cover gate">
      <em>JEE, qualified</em>
      <div className="logic">
        <svg viewBox="0 0 600 300" aria-hidden="true">
          {IN.map(([name, d], i) => <g key={name}><path d={d} /><path className={`live${on[i] ? ' on' : ''}`} pathLength="1" d={d} /></g>)}
          <path d="M418 150H466" /><path className={`live out${lit ? ' on' : ''}`} pathLength="1" d="M418 150H466" />
          <path className="and" d="M292 82H350A68 68 0 0 1 350 218H292Z" /><text x="345" y="166">AND</text>
          <g className={`lamp${lit ? ' on' : ''}`}>
            <path className="rays" d="M512 92V74M553 109L566 96M570 150H588M471 109L458 96M553 191L566 204M471 191L458 204" />
            <circle cx="512" cy="150" r="44" /><path d="M481 119L543 181M543 119L481 181" />
          </g>
          <text x="512" y="244">BIT Mesra</text>
        </svg>
        {IN.map(([name], i) => <button type="button" role="switch" key={name} aria-checked={on[i]} onClick={() => setOn(on.map((v, n) => (n === i ? !v : v)))}><i />{name}</button>)}
      </div>
      <p role="status">{lit ? 'both on, and I was in' : 'nope, it needs both'}</p>
    </div>
  );
}
