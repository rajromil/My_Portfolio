// One photo on a chapter card. `look` decides how it is presented:
// full fills the card, print is a whole print stuck on a coloured page,
// and card, curtain and scope belong to Mesra, Ehsaas and the ECE Society.
const url = (name) => `photos/${name}.webp`;

export default function Photo({ name, alt, note, look = 'full', page, at }) {
  const img = <img src={url(name)} alt={alt} style={{ objectPosition: at }} />;
  if (look === 'print') return <div className="cover photo print" style={{ background: page }}><figure><i /><i />{img}{note && <figcaption>{note}</figcaption>}</figure></div>;
  return (
    <div className={`cover photo ${look}`}>
      {img}
      {look === 'card' && <p className="greet">Greetings from <b>Mesra</b></p>}
      {look === 'curtain' && <><div className="drape" /><div className="drape right" /></>}
      {look === 'scope' && <svg viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true"><path d={Array.from({ length: 161 }, (_, i) => `${i ? 'L' : 'M'}${i * 5} ${(50 - Math.sin(i / 4) * 34 * Math.sin(i / 51)).toFixed(1)}`).join('')} /></svg>}
      {note && <p className="note-on">{note}</p>}
    </div>
  );
}
