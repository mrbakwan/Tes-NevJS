import { h } from '@adityadevid/nevf';

export const head = { title: 'Tentang' };

export default function About() {
  return h('section', null,
    h('h1', null, 'Tentang'),
    h('p', null, 'Web sederhana buat nyobain routing, signal, dan form di Nev.js.'),
  );
}
