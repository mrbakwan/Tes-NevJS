import { fail } from '@adityadevid/nevjs';

export async function action(c) {
  const body = await c.body();
  const nama = String(body?.nama ?? '').trim();
  const pesan = String(body?.pesan ?? '').trim();
  if (!nama || !pesan) return fail(400, { error: 'Isi nama dan pesan dulu.' });

  console.log('Pesan masuk:', { nama, pesan }); // ganti dengan database kalau perlu
  return { nama };
}
