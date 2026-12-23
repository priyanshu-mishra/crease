import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'crease';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="crease">
    <h1 className="sr-only">Crease</h1>
    <Room />
  </main>,
);
