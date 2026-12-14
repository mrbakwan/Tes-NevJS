import { defineConfig } from '@adityadevid/nevjs';

export default defineConfig({
  title: 'Web Nev',
  titleTemplate: '%s · Web Nev',
  lang: 'id',
  head: { links: [{ rel: 'stylesheet', href: '/style.css' }] },
});
