import { useCallback, useEffect, useState } from 'react';
import { chapters, person } from './data/story';
import Hero from './components/Hero';
import Story from './components/Story';
import Sections from './components/Sections';
import NotFound from './pages/NotFound';

const known = import.meta.env.MODE === 'preview' || ['/', '/index.html'].includes(window.location.pathname);
const LINKS = [['home', 'Home'], ['story', 'Story'], ['work', 'Work'], ['projects', 'Projects'], ['wins', 'Wins'], ['about', 'About']];

function Site() {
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

  const c = chapters[chapter];
  const reading = { home: on ? 'POWER ON' : 'NO SIGNAL', story: c ? `${c.year} ${c.short}` : 'IXR > HYD', work: '2026 Arcesium', projects: '3 builds', wins: '194th', about: 'Romil Raj', contact: 'READY' }[place];
  return (
    <>
      <nav className="top" aria-label="Main">
        <a className="me" href="#home"><i className={on ? 'on' : ''} />{person.name}</a>
        <div>{LINKS.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={place === id ? 'true' : undefined}>{label}</a>)}</div>
        <a className="talk" href="#contact">Say hello</a>
      </nav>
      <main><Hero on={on} setOn={setOn} /><Story onChapter={onChapter} /><Sections /></main>
      <div className={`meter${place === 'home' ? ' off' : ''}`}><output aria-live="off">{reading}</output><button type="button" onClick={() => { window.scrollTo({ top: 0 }); setTimeout(() => setOn(false), 60); }}>Reset</button></div>
    </>
  );
}

export default function App() {
  return known ? <Site /> : <NotFound />;
}
