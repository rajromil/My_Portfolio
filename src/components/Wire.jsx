import { useEffect, useRef } from 'react';
import { clamp } from './wire';

// The red wire. `progress` returns 0 to 1 and places the spark along it.
export default function Wire({ d, width, height, progress }) {
  const svg = useRef(null);
  useEffect(() => {
    const [line, spark] = [svg.current.querySelector('.core'), svg.current.querySelector('.spark')];
    if (!d) return undefined;
    const length = line.getTotalLength();
    spark.style.strokeDasharray = `90 ${length}`;
    const move = () => { spark.style.strokeDashoffset = 90 - clamp(progress()) * (length + 90); };
    move();
    window.addEventListener('scroll', move, { passive: true });
    return () => window.removeEventListener('scroll', move);
  }, [d, progress]);
  return (
    <svg ref={svg} className="wire" width={width} height={height} aria-hidden="true">
      <path className="cast" d={d} /><path className="edge" d={d} /><path className="core" d={d} /><path className="shine" d={d} /><path className="spark" d={d} />
    </svg>
  );
}
