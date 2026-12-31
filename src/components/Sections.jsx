import { useRef, useState } from 'react';
import { achievements, hobbies, person, profiles, projects, skills } from '../data/story';
import { HobbyScene } from './Art';

const Out = ({ href, label }) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;

const Track = ({ steps }) => (
  <ol className="track">
    {steps.map((s) => (Array.isArray(s)
      ? <li className="loop" key={s.join()}>{s.map((x) => <span key={x}>{x}</span>)}</li>
      : <li key={s}><span>{s}</span></li>))}
  </ol>
);

export const Work = () => (
  <section className="band work-band" id="work">
    <h2>Things I have built</h2>
    {projects.map((p) => (
      <article className="project" key={p.name}>
        <div><h3>{p.name}</h3><p className="kind">{p.kind}</p></div>
        <div>
          <p className="lead">{p.text}</p>
          {p.track && <Track steps={p.track} />}
          {p.detail && <p>{p.detail}</p>}
          <p className="tech">{p.tech}</p>
          <p className="links">{p.links.map((l) => <Out key={l.label} {...l} />)}</p>
        </div>
      </article>
    ))}
    <h3 className="tools">Tools I work with</h3>
    <dl className="skills">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </section>
);

export const Achievements = () => {
  const box = useRef(null);
  const [open, setOpen] = useState(null);
  return (
    <section className="band ticket-band" id="achievements">
      <h2>Tickets I kept</h2>
      <p className="lead">Contests, selections and certificates from along the way.</p>
      <div className="tickets">
        {achievements.map((a) => (
          <article className="ticket" key={a.name}>
            <p className="figure"><strong>{a.figure}</strong> {a.unit}</p>
            <h3>{a.name}</h3>
            <p>{a.text}</p>
            {a.certificate
              ? <button type="button" onClick={() => { setOpen(a); box.current.showModal(); }}>See the certificate</button>
              : a.missing && <p className="missing">Certificate to add</p>}
          </article>
        ))}
      </div>
      <p className="links">{profiles.map((l) => <Out key={l.label} {...l} />)}</p>
      <dialog ref={box} aria-label={open?.name}>
        {open && <img src={open.certificate} alt={`Certificate: ${open.name}`} />}
        <form method="dialog"><button>Close</button></form>
      </dialog>
    </section>
  );
};

export const Hobbies = () => (
  <section className="band coach-band" id="hobbies">
    <h2>From the window seat</h2>
    <p className="lead">What I do when nothing is due.</p>
    <div className="windows">
      {hobbies.map((h, i) => (
        <figure key={i} className={h.missing ? 'blank' : ''}>
          <div className="window">{h.src ? <img src={h.src} alt="" /> : h.scene ? <HobbyScene kind={h.scene} /> : <span>Photo to add</span>}</div>
          <figcaption><strong>{h.name}</strong>{h.text}</figcaption>
        </figure>
      ))}
    </div>
  </section>
);

export const Contact = () => {
  const [copied, setCopied] = useState('');
  const copy = () => navigator.clipboard.writeText(person.email)
    .then(() => setCopied('Copied'), () => setCopied('Copying is blocked here. Select the address instead.'));
  return (
    <footer className="band contact-band" id="contact">
      <h2>Where to next?</h2>
      <p className="lead">If your team is on the route, write to me.</p>
      <a className="email" href={`mailto:${person.email}`}>{person.email}</a>
      <p className="links">
        <button type="button" onClick={copy}>Copy address</button>
        {person.links.map((l) => <Out key={l.label} {...l} />)}
        <span role="status">{copied}</span>
      </p>
    </footer>
  );
};
