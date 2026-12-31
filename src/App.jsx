import { useCallback, useEffect, useState } from 'react';
import { chapters, person } from './data/story';
import Hero from './components/Hero';
import Story from './components/Story';
import Sections from './components/Sections';
import { sound } from './components/jet';
import { voice } from './components/voice';
import NotFound from './pages/NotFound';

const known = import.meta.env.MODE === 'preview' || ['/', '/index.html'].includes(window.location.pathname);
const LINKS = [['home', 'Home'], ['story', 'Story'], ['work', 'Work'], ['projects', 'Projects'], ['wins', 'Wins'], ['about', 'About']];

const QUIET = 'romil-quiet';
const keep = (quiet) => { try { localStorage.setItem(QUIET, quiet ? '1' : ''); } catch { /* storage can be blocked */ } };
const wasQuiet = () => { try { return !!localStorage.getItem(QUIET); } catch { return false; } };

function Site() {
  const [heard, setHeard] = useState(false);
  const [on, setOn] = useState(false);
  const [place, setPlace] = useState('home');
  const [chapter, setChapter] = useState(0);
  const onChapter = useCallback((i) => setChapter(i), []);

  useEffect(() => {
    const ids = [...LINKS.map(([id]) => id), 'contact'];
    const look = () => setPlace(ids.filter((id) => document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.45).pop() || 'home');
    look();
    window.addEventListener('scroll', look, { passive: true });
    return () => window.removeEventListener('scroll', look);
  }, []);

  // Sound is ready after the first click, tap or key anywhere, unless the visitor turned it off before.
  useEffect(() => {
    if (wasQuiet()) return undefined;
    const events = ['click', 'keydown'];
    const off = () => events.forEach((e) => window.removeEventListener(e, first));
    const first = (e) => { off(); if (!e.target.closest?.('.sound')) { sound.start(); setHeard(true); } };
    events.forEach((e) => window.addEventListener(e, first));
    return off;
  }, []);
  const toggle = () => { if (heard) sound.stop(); else sound.start(); keep(heard); setHeard(!heard); };

  const c = chapters[chapter];
  const telling = heard && place === 'story' ? c?.cover : undefined;
  useEffect(() => {
    const say = () => voice.at(document.hidden ? undefined : telling);
    say();
    document.addEventListener('visibilitychange', say);
    return () => { document.removeEventListener('visibilitychange', say); voice.stop(); };
  }, [telling]);
  const reading = { home: on ? 'POWER ON' : 'NO SIGNAL', story: c ? `${c.year} ${c.short}` : 'IXR > HYD', work: '2026 Arcesium', projects: '3 builds', wins: '194th', about: 'Romil Raj', contact: 'READY' }[place];
  return (
    <>
      <nav className="top" aria-label="Main">
        <a className="me" href="#home"><i className={on ? 'on' : ''} />{person.name}</a>
        <div>{LINKS.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={place === id ? 'true' : undefined}>{label}</a>)}</div>
        <a className="talk" href="#contact">Say hello</a>
      </nav>
      <main><Hero on={on} setOn={setOn} /><Story onChapter={onChapter} /><Sections /></main>
      <div className={`meter${place === 'home' ? ' off' : ''}`}><output aria-live="off">{reading}</output>{place === 'story' && <button type="button" className={`sound${!c && !heard ? ' call' : ''}`} aria-pressed={heard} aria-label="Sound" title={heard ? 'Sound is on' : 'Sound is off'} onClick={toggle}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9h4l6-5v16l-6-5H3z" /><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d={heard ? 'M16.5 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13' : 'M17 9.5l5 5M22 9.5l-5 5'} /></svg></button>}<button type="button" onClick={() => { voice.again(); window.scrollTo({ top: 0 }); setTimeout(() => setOn(false), 60); }}>Reset</button></div>
    </>
  );
}

export default function App() {
  return known ? <Site /> : <NotFound />;
}
