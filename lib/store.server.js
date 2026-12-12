// Disimpan di memori: hilang saat restart. Di Vercel juga bisa beda antar-instance.
let nextId = 1;
let todos = [];

export const list = () => todos;
export const add = (title) => { todos = [...todos, { id: nextId++, title, done: false }]; };
export const toggle = (id, done) => { todos = todos.map((t) => (t.id === id ? { ...t, done } : t)); };
export const remove = (id) => { todos = todos.filter((t) => t.id !== id); };
