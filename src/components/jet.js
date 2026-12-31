// The sound of the plane, made in the browser instead of played from a file.
// `fly(p)` follows the flight from 0 (parked in Ranchi) to 1 (parked in Hyderabad).
const DOWN = 0.88; // where the wheels touch the runway
// Engine power along the way: spool up, climb, cruise, ease off, reverse thrust, stop.
const POWER = [[0, 0.12], [0.1, 0.95], [0.3, 1], [0.48, 0.6], [0.7, 0.42], [0.87, 0.34], [0.92, 0.8], [0.96, 0.4], [1, 0.05]];
export const power = (p) => {
  const i = Math.max(1, POWER.findIndex(([at]) => at >= p));
  const [[a, from], [b, to]] = [POWER[i - 1], POWER[i]];
  return from + ((to - from) * (p - a)) / (b - a);
};

const noise = (ctx, soft) => {
  const size = ctx.sampleRate * 4;
  const over = Math.floor(ctx.sampleRate / 10);
  let last = 0;
  const raw = Float32Array.from({ length: size + over }, () => {
    const white = Math.random() * 2 - 1;
    last = soft ? (last + 0.02 * white) / 1.02 : white;
    return soft ? last * 3.5 : white;
  });
  // Mix what would have come next into the start, so that the loop has no gap or click.
  for (let i = 0; i < over; i++) raw[i] = raw[i] * Math.sqrt(i / over) + raw[size + i] * Math.sqrt(1 - i / over);
  const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
  buffer.copyToChannel(raw.subarray(0, size), 0);
  return buffer;
};

export function engine(ctx) {
  const out = ctx.createGain();
  const limit = ctx.createDynamicsCompressor();
  out.gain.value = 0;
  out.connect(limit).connect(ctx.destination);
  const layer = (source, type, hz, q) => {
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    Object.assign(filter, { type });
    filter.frequency.value = hz;
    filter.Q.value = q;
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(out);
    source.start();
    return { hz: filter.frequency, gain: gain.gain };
  };
  const loop = (buffer) => Object.assign(ctx.createBufferSource(), { buffer, loop: true });
  const white = noise(ctx, false);
  const rumble = layer(loop(noise(ctx, true)), 'lowpass', 200, 0.5);
  const air = layer(loop(white), 'bandpass', 700, 0.6);
  const fans = [1, 1.012].map((ratio) => { const tone = new OscillatorNode(ctx, { type: 'triangle', frequency: 500 }); return { ratio, pitch: tone.frequency, ...layer(tone, 'lowpass', 3000, 0.5) }; });
  let was = 0;
  let loud = false;

  const tyres = (t) => [0, 0.13].forEach((wait) => {
    const hit = new AudioBufferSourceNode(ctx, { buffer: white });
    const band = new BiquadFilterNode(ctx, { type: 'bandpass', frequency: 1500, Q: 5 });
    const gain = new GainNode(ctx, { gain: 0 });
    gain.gain.setValueAtTime(0, t + wait);
    gain.gain.linearRampToValueAtTime(0.9, t + wait + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + wait + 0.22);
    hit.connect(band).connect(gain).connect(out);
    hit.start(t + wait, 0, 0.3);
  });

  return (p, t = ctx.currentTime) => {
    const flying = p > 0 && p < 1;
    if (!flying && !loud) { was = p; return; }
    const go = power(Math.min(1, Math.max(0, p)));
    const set = (param, value, speed = 0.12) => param.setTargetAtTime(value, t, speed);
    set(rumble.hz, 110 + go * 420);
    set(rumble.gain, 0.5 + go * 0.7);
    set(air.hz, 350 + go * 1100);
    set(air.gain, 0.05 + go * 0.2);
    fans.forEach((f) => { set(f.pitch, (420 + go * 900) * f.ratio, 0.25); set(f.gain, 0.008 + go * 0.014); });
    // Fades by itself when the visitor stops scrolling, so it never drones on.
    out.gain.cancelScheduledValues(t);
    set(out.gain, flying ? 0.55 : 0, flying ? 0.15 : 0.3);
    if (flying) out.gain.setTargetAtTime(0, t + 0.6, 0.8);
    if (flying && was < DOWN && p >= DOWN) tyres(t);
    was = p;
    loud = flying;
  };
}

// Browsers only allow sound after a click, a tap or a key, so the engine is built then.
let ctx = null;
let play = null;
export const sound = {
  start() {
    if (!ctx) { ctx = new AudioContext(); play = engine(ctx); }
    ctx.resume();
  },
  stop() { ctx?.suspend(); },
  fly(p) { if (ctx?.state === 'running') play(p); },
};
