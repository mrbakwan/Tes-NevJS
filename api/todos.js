import { v, validate } from '@adityadevid/nevjs';
import * as store from '../lib/store.server.js';

export const get = () => ({ todos: store.list() });

export const post = [
  validate({ body: v.object({ title: v.string({ min: 1, max: 100 }) }) }),
  (c) => {
    const title = c.valid.body.title.trim();
    if (!title) return c.json({ error: 'Judul kosong' }, 400);
    store.add(title);
    return c.json({ todos: store.list() }, 201);
  },
];

export const patch = [
  validate({ body: v.object({ id: v.number(), done: v.boolean() }) }),
  (c) => {
    store.toggle(c.valid.body.id, c.valid.body.done);
    return { todos: store.list() };
  },
];

export const del = (c) => {
  store.remove(Number(c.query.id));
  return { todos: store.list() };
};
