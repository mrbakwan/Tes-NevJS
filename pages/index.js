import { h, signal } from '@adityadevid/nevf';

export const head = { title: 'Beranda' };

export default function Home() {
  const count = signal(0);
  return h('section', null,
    h('h1', null, 'Halo, ini web pertama gw pakai Nev.js'),
    h('p', null, 'Tanpa build step: tulis file, jalankan, selesai.'),
    h('button', { onClick: () => count.update((n) => n + 1) },
      () => `Diklik ${count()} kali`),
  );
}
