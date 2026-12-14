import { h, Link } from '@adityadevid/nevf';

export default function Layout(props) {
  return h('div', { class: 'wrap' },
    h('nav', null,
      h(Link, { href: '/' }, 'Beranda'),
      h(Link, { href: '/about' }, 'Tentang'),
      h(Link, { href: '/contact' }, 'Kontak'),
    ),
    h('main', null, props.children),
  );
}
