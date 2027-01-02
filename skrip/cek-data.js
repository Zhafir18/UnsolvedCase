// Memeriksa kelengkapan data kasus. Dijalankan otomatis sebelum build supaya kasus yang rusak tidak ikut terbit.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { FOTO } from '../src/data/foto.js';

const akar = new URL('../', import.meta.url);
const baca = (p) => JSON.parse(readFileSync(new URL(p, akar), 'utf8'));
const ada = (p) => existsSync(new URL(`public${p}`, akar));
const jawaban = baca('src/data/jawaban.json');
const daftar = readFileSync(new URL('src/data/index.js', akar), 'utf8');
const salah = [];

for (const berkas of readdirSync(new URL('src/data/kasus/', akar))) {
  const k = baca(`src/data/kasus/${berkas}`);
  const lapor = (pesan) => salah.push(`${k.id}: ${pesan}`);
  const j = jawaban[k.id];
  const nama = k.bukti.map((b) => b.nama);
  if (`${k.id}.json` !== berkas) lapor('id tidak sama dengan nama berkas');
  if (!daftar.includes(`'${k.id}'`)) lapor('belum didaftarkan di index.js');
  if (new Set(nama).size !== nama.length) lapor('ada nama bukti yang sama');
  if (!j) lapor('belum punya jawaban');
  else {
    if (!k.orang.some((o) => o.id === j.pelaku)) lapor(`pelaku "${j.pelaku}" bukan tersangka`);
    if (j.petunjuk?.length !== 3) lapor('petunjuk harus tiga');
    if (k.soal) {
      if (j.soal?.length !== k.soal.length || k.soal.some((s, i) => !s.pilihan.includes(j.soal[i]))) lapor('jawaban soal tidak ada di pilihan');
    } else if (!nama.includes(j.kunci)) lapor(`bukti kunci "${j.kunci}" tidak ada`);
    for (const x of [...(j.jalan ?? []), ...(j.bersih ?? [])]) if (!x.bukti?.length || x.bukti.some((b) => !nama.includes(b))) lapor(`bukti kronologi salah di "${x.waktu ?? x.orang}"`);
    if (j.bersih?.length !== k.orang.length - 1) lapor('alasan tersangka lain belum lengkap');
    if (!j.jalan?.length || !j.jebak?.length) lapor('kronologi atau jebakan kosong');
  }
  for (const o of k.orang) if (!ada(`/gambar/p-${o.id}.webp`)) lapor(`potret ${o.id} tidak ada`);
  for (const b of k.bukti) {
    if (b.foto && !(FOTO[b.foto] && ada(FOTO[b.foto].src))) lapor(`foto ${b.foto} tidak ada`);
    if (b.benda && !ada(`/gambar/o-${b.benda}.webp`)) lapor(`gambar benda ${b.benda} tidak ada`);
    if (b.rekaman && !ada(b.rekaman)) lapor(`rekaman ${b.rekaman} tidak ada`);
    if (b.jenis !== 'foto' && !b.body) lapor(`"${b.nama}" tidak punya isi`);
    if (b.video) {
      const v = b.video.berkas;
      if (![`/video/${v}.webm`, `/video/${v}.mp4`, `/gambar/l-${v}.webp`].every(ada)) lapor(`video ${v} tidak lengkap`);
      if (!(b.video.durasi > 0)) lapor(`durasi video ${v} kosong`);
    }
  }
}

if (salah.length) {
  console.error(`Data kasus bermasalah:\n- ${salah.join('\n- ')}`);
  process.exit(1);
}
console.log('Data kasus lengkap.');
