import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'crease';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="crease">
    <h1 className="sr-only">Crease: Fold one sheet of paper by hand. It remembers every fold.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/crease">Code</a></nav>
    <Room />
  </main>,
);
