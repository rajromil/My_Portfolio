// The voiceover: one recording for each card, played once when the visitor stops on the card.
const SETTLE = 900; // how long a card has to stay in the middle before it speaks
const FADE = 350;
const told = new Set();
let now = null;
let timer = 0;

const hush = () => {
  clearTimeout(timer);
  const old = now;
  now = null;
  if (!old) return;
  const from = old.audio.volume;
  const start = performance.now();
  const fade = setInterval(() => {
    old.audio.volume = Math.max(0, from * (1 - (performance.now() - start) / FADE));
    if (!old.audio.volume) { old.audio.pause(); clearInterval(fade); }
  }, 30);
};

export const voice = {
  // `name` is the card's cover, or nothing when no card should speak.
  at(name) {
    hush();
    if (!name || told.has(name)) return;
    timer = setTimeout(() => {
      const audio = new Audio(`${import.meta.env.BASE_URL}voice/${name}.mp3`);
      now = { audio };
      audio.addEventListener('ended', () => told.add(name));
      audio.play().catch(() => { /* not allowed yet, or no recording */ });
    }, SETTLE);
  },
  // Lets every card speak again, after a Reset.
  again() { told.clear(); },
  stop: hush,
};
