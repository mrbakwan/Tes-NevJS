import { h } from '@adityadevid/nevf';

export const head = { title: 'Kontak' };

export default function Contact({ actionData }) {
  return h('section', null,
    h('h1', null, 'Kirim pesan'),
    h('form', { method: 'post' },
      h('label', null, 'Nama', h('input', { name: 'nama', required: true, maxlength: 40 })),
      h('label', null, 'Pesan', h('textarea', { name: 'pesan', required: true, rows: 4 })),
      h('button', { type: 'submit' }, 'Kirim pesan'),
    ),
    actionData?.error ? h('p', { class: 'error' }, actionData.error) : null,
    actionData?.nama ? h('p', { class: 'ok' }, `Pesan terkirim. Makasih, ${actionData.nama}!`) : null,
  );
}
