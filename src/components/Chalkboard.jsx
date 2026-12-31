import { useEffect, useRef, useState } from 'react';

// The Class 10 card: a blackboard that draws itself, and that visitors can draw on.
export default function Chalkboard() {
  const canvas = useRef(null);
  const last = useRef(null);
  const [used, setUsed] = useState(false);

  useEffect(() => {
    const c = canvas.current;
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      const [w, h] = [Math.round(c.clientWidth * d), Math.round(c.clientHeight * d)];
      if (w && h && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; setUsed(false); }
    };
    const ro = new ResizeObserver(size);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const at = (e) => {
    const c = canvas.current;
    const r = c.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * c.width, ((e.clientY - r.top) / r.height) * c.height];
  };
  const draw = (e) => {
    if (!last.current) return;
    const g = canvas.current.getContext('2d');
    const [x, y] = at(e);
    const [a, b] = last.current;
    const unit = canvas.current.width / 560;
    const steps = Math.max(1, Math.hypot(x - a, y - b) / unit);
    g.fillStyle = '#f6f3e6';
    // Chalk is dust: many faint specks rather than one clean line.
    for (let i = 0; i < steps; i++) for (let k = 0; k < 5; k++) {
      g.globalAlpha = 0.25 + Math.random() * 0.5;
      g.fillRect(a + ((x - a) * i) / steps + (Math.random() - 0.5) * 5 * unit, b + ((y - b) * i) / steps + (Math.random() - 0.5) * 5 * unit, 1.5 * unit, 1.5 * unit);
    }
    last.current = [x, y];
  };
  const wipe = () => { canvas.current.getContext('2d').clearRect(0, 0, canvas.current.width, canvas.current.height); setUsed(false); };

  return (
    <div className="cover chalk">
      <svg viewBox="0 0 620 400" aria-hidden="true">
        <g className="strokes">
          <path pathLength="1" d="M66 236L66 112L238 236Z" /><path pathLength="1" d="M66 218H84V236" />
          <path pathLength="1" d="M352 226V136H520V226ZM338 138L436 78L534 138M418 226V182H454V226M372 156H396V180H372ZM476 156H500V180H476ZM436 78V34M436 36L474 46L436 58" />
          <path pathLength="1" d="M320 240C390 233 470 246 560 238" />
          <path pathLength="1" className="yellow" d="M250 322C222 276 306 262 354 272C420 286 424 334 366 348C308 360 252 350 244 316" />
        </g>
        <g className="words"><text x="40" y="178">a</text><text x="142" y="262">b</text><text x="160" y="164">c</text><text x="60" y="78">a² + b² = c²</text><text className="big" x="258" y="328">93.4%</text></g>
      </svg>
      <canvas
        ref={canvas} aria-hidden="true"
        onPointerDown={(e) => { last.current = at(e); setUsed(true); e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={draw} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}
      />
      {used ? <button type="button" className="duster" onClick={wipe}>Wipe</button> : <i>go on, draw</i>}
    </div>
  );
}
