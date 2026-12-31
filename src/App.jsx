import { person } from './data/story';
import Journey from './components/Journey';
import { Achievements, Contact, Hobbies, Work } from './components/Sections';
import NotFound from './pages/NotFound';

const known = import.meta.env.MODE === 'preview' || ['/', '/index.html'].includes(window.location.pathname);

export default function App() {
  if (!known) return <NotFound />;
  return (
    <>
      <nav className="top" aria-label="Main">
        <a className="me" href="#journey">{person.name}</a>
        <a href="#work">Work</a>
        <a href="#achievements">Achievements</a>
        <a href="#contact">Contact</a>
      </nav>
      <main><Journey /><Work /><Achievements /><Hobbies /></main>
      <Contact />
    </>
  );
}
