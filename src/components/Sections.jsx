import { useCallback, useEffect, useRef, useState } from 'react';
import { about, achievements, internship, letter, person, profiles, projects, skills } from '../data/story';
import { ProjectArt } from './Covers';
import Wire from './Wire';
import { smooth } from './wire';

const Out = ({ href, label }) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
// A point the wire passes through, as percentages of the section around it. mx and my apply on phones.
const Via = ({ x, y, mx = x, my = y }) => <i className="via" style={{ '--x': `${x}%`, '--y': `${y}%`, '--mx': `${mx}%`, '--my': `${my}%` }} />;

const Internship = () => (
  <section className="job" id="work">
    <Via x={75} y={0} mx={95} /><Via x={95} y={40} mx={98} my={18} /><Via x={96} y={75} mx={98} /><Via x={90} y={100} mx={96} />
    <h2>One summer at <em>Arcesium</em></h2>
    <p className="lead">Hyderabad, 18 May to 10 July 2026. Mostly, I made slow things quick.</p>
    <p className="proof">My project was the Production-Inferred Data Enrichment and Simulation Platform. <Out {...letter} /></p>
    <ul>
      {internship.map(([was, is, name, text]) => (
        <li key={name}><p className="change"><s>{was}</s><strong>{is}</strong></p><div><h3>{name}</h3><p>{text}</p></div></li>
      ))}
    </ul>
  </section>
);

const Projects = () => (
  <section className="builds" id="projects">
    <Via x={86} y={9} mx={97} my={6} /><Via x={50} y={19} my={15} /><Via x={4} y={36} mx={2} /><Via x={3} y={64} mx={2} /><Via x={24} y={98} />
    <h2>Things I made <em>on purpose</em></h2>
    {projects.map((p, i) => (
      <article key={p.name} className={p.art} style={{ '--i': i }}>
        <div className="picture"><ProjectArt kind={p.art} /></div>
        <div className="words">
          <h3>{p.name}</h3><p className="big">{p.text}</p>{p.detail && <p>{p.detail}</p>}
          <p className="tech">{p.tech}</p><p className="links">{p.links.map((l) => <Out key={l.label} {...l} />)}</p>
        </div>
      </article>
    ))}
  </section>
);

const Achievements = () => {
  const box = useRef(null);
  const [open, setOpen] = useState(null);
  return (
    <section className="wins" id="wins">
      <Via x={72} y={6} /><Via x={95} y={26} mx={98} /><Via x={96} y={70} mx={98} /><Via x={80} y={99} />
      <h2>Small <em>victories</em></h2>
      <ul>
        {achievements.map((a) => (
          <li key={a.name}><strong>{a.figure}</strong><div><h3>{a.name}</h3><p>{a.text}</p></div>
            {a.certificate && <button type="button" onClick={() => { setOpen(a); box.current.showModal(); }}>See the certificate</button>}</li>
        ))}
      </ul>
      <p className="links">{profiles.map((l) => <Out key={l.label} {...l} />)}</p>
      <dialog ref={box} aria-label={open?.name}>{open && <img src={open.certificate} alt={`Certificate: ${open.name}`} />}<form method="dialog"><button>Close</button></form></dialog>
    </section>
  );
};

const About = () => (
  <section className="about" id="about">
    <Via x={34} y={9} mx={55} my={5} /><Via x={22} y={35} mx={60} my={20} /><Via x={24} y={72} mx={98} my={40} /><Via x={26} y={86} mx={97} my={84} />
    <figure><img src={person.photo} alt="Romil in sunglasses and a maroon shirt, arms crossed, smiling on campus" /><figcaption className="hand">me, not debugging</figcaption></figure>
    <div>
      <h2>Mostly software, <em>some drama</em></h2>
      {about.map((t) => <p key={t}>{t}</p>)}
      <h3>Parts list</h3>
      <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div>
  </section>
);

const Contact = () => {
  const [note, setNote] = useState('');
  const copy = () => navigator.clipboard.writeText(person.email).then(() => setNote('copied!'), () => setNote('copying is blocked here, select it instead'));
  return (
    <footer id="contact">
      <Via x={50} y={0} />
      <span className="jack" aria-hidden="true" />
      <h2>That’s the wire so far.<br /><em>Plug me in?</em></h2>
      <p className="open-to">I’m looking for software developer roles, and for work where I can explore AI and its research.</p>
      <a className="email" href={`mailto:${person.email}`}>{person.email}</a>
      <p className="links"><button type="button" onClick={copy}>Copy address</button>{person.links.map((l) => <Out key={l.label} {...l} />)}</p>
      <p className="hand" role="status">{note}</p>
    </footer>
  );
};

export default function Sections() {
  const root = useRef(null);
  const [wire, setWire] = useState({ d: '', w: 0, h: 0 });
  useEffect(() => {
    const el = root.current;
    const size = () => {
      const o = el.getBoundingClientRect();
      const pts = [...el.querySelectorAll('.via')].map((v) => { const r = v.getBoundingClientRect(); return [r.left - o.left, r.top - o.top]; });
      setWire({ w: el.clientWidth, h: el.clientHeight, d: smooth(pts) });
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const progress = useCallback(() => {
    const r = root.current.getBoundingClientRect();
    return (window.innerHeight * 0.6 - r.top) / (r.height - window.innerHeight * 0.4);
  }, []);
  return <div className="rest" ref={root}><Wire d={wire.d} width={wire.w} height={wire.h} progress={progress} /><Internship /><Projects /><Achievements /><About /><Contact /></div>;
}
