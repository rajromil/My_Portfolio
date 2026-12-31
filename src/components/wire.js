// Turns a list of points into one smooth path (Catmull-Rom, written as Bezier curves).
// Both ends run straight down, so the pieces in neighbouring sections join without a kink.
export const smooth = (pts) => {
  const f = (n) => n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b, c, e] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]];
    const drop = Math.abs(c[1] - b[1]) * 0.45;
    const out = i === 0 ? [b[0], b[1] + drop] : [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const into = i === pts.length - 2 ? [c[0], c[1] - drop] : [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += `C${[...out, ...into, ...c].map(f).join(' ')}`;
  }
  return d;
};

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Where the wire crosses from the opening into the story, as a share of the width.
export const wireExit = (w) => (w <= 820 ? 0.86 : 0.6);
