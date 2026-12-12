import { h, signal, computed, onMount, For } from '@adityadevid/nevf';

export const head = () => ({ title: 'Todo Nev' });

export default function Home() {
  const todos = signal([]);
  const text = signal('');
  const status = signal('Memuat…');
  const left = computed(() => todos().filter((t) => !t.done).length);

  async function call(url, method = 'GET', body) {
    try {
      const res = await fetch(url, {
        method,
        headers: body ? { 'content-type': 'application/json' } : {},
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) throw new Error(`Gagal (${res.status})`);
      todos.set((await res.json()).todos);
      status.set('');
      return true;
    } catch (e) {
      status.set(e.message);
      return false;
    }
  }

  onMount(() => { call('/api/todos'); });

  async function add(e) {
    e.preventDefault();
    const title = text().trim();
    if (title && (await call('/api/todos', 'POST', { title }))) text.set('');
  }

  return h('main', null,
    h('h1', null, 'Todo Nev'),
    h('form', { onSubmit: add },
      h('input', { value: text, maxlength: 100, placeholder: 'Mau ngapain?', 'aria-label': 'Todo baru', onInput: (e) => text.set(e.target.value) }),
      h('button', { type: 'submit' }, 'Tambah'),
    ),
    h('p', { role: 'status' }, () => status() || (todos().length ? `${left()} belum selesai` : 'Belum ada todo. Tambah satu di atas.')),
    h('ul', null,
      h(For, { each: todos }, (t) => h('li', { class: t.done ? 'done' : '' },
        h('label', null,
          h('input', { type: 'checkbox', checked: t.done, onChange: (e) => call('/api/todos', 'PATCH', { id: t.id, done: e.target.checked }) }),
          h('span', null, t.title),
        ),
        h('button', { onClick: () => call(`/api/todos?id=${t.id}`, 'DELETE') }, 'Hapus'),
      )),
    ),
  );
}
