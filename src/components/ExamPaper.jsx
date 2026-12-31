import { useState } from 'react';

// The Class 12 card: one question, four circles, and a pencil that fills in the visitor's answer.
const OPTIONS = [['Sleep', 'nice try'], ['Chai', 'always, but no'], ['Panic', 'not on the syllabus'], ['BIT Mesra', 'correct!']];

export default function ExamPaper() {
  const [pick, setPick] = useState(null);
  const right = pick === 3;
  return (
    <div className="cover exam">
      <p className="rule">Use HB pencil only. Darken one circle.</p>
      <p className="ask"><b>Q.</b> After Class 12, what comes next?</p>
      <div className="options" role="group" aria-label="After Class 12, what comes next?">
        {OPTIONS.map(([name], i) => (
          <button type="button" key={name} className={pick === i ? 'on' : ''} aria-pressed={pick === i} onClick={() => setPick(i)}><i>{'ABCD'[i]}</i>{name}</button>
        ))}
      </div>
      <svg className="pencil" style={{ '--n': pick ?? 1.2 }} data-down={pick !== null} viewBox="0 0 40 220" aria-hidden="true">
        <path fill="#d3202f" d="M8 0h24v14H8z" /><path fill="#b9bcbe" d="M8 14h24v14H8z" /><path fill="#e9a90c" d="M8 28h24v146H8z" /><path fill="#c98d06" d="M24 28h8v146h-8z" /><path fill="#e8c9a0" d="M8 174h24L20 210z" /><path fill="#2c2b2e" d="M16.5 199h7L20 211z" />
      </svg>
      <p className={`mark${right ? ' right' : ''}`} role="status">{pick !== null && <span key={pick}>{right ? '✓ ' : '✗ '}{OPTIONS[pick][1]}</span>}</p>
      <strong>90.4%</strong>
    </div>
  );
}
