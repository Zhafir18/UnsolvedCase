// Urutan kasus di tiap laci. Isi kasus ada di folder kasus/, jawabannya di jawaban.json.
const berkas = import.meta.glob('./kasus/*.json', { eager: true, import: 'default' });
const ambil = (id) => berkas[`./kasus/${id}.json`];

export const LEVEL = [
  { id: 'mudah', nama: 'Mudah', kasus: ['lukisan', 'resep', 'piala', 'kucing', 'siaran'].map(ambil) },
  { id: 'sedang', nama: 'Sedang', kasus: ['kereta', 'topeng', 'peta', 'vila', 'brankas'].map(ambil) },
  { id: 'sulit', nama: 'Sulit', kasus: ['hotel', 'mercusuar', 'partitur', 'anggrek', 'undian'].map(ambil) },
  { id: 'berat', nama: 'Berat', ket: 'Pembunuhan, 13 tahun ke atas', kasus: ['makanmalam', 'pendaki', 'tebusan', 'kopi', 'kembali'].map(ambil) },
  { id: 'mustahil', nama: 'Mustahil', khusus: true, kasus: ['nirmala'].map(ambil) },
];
export const KASUS = LEVEL.flatMap((l) => l.kasus);
