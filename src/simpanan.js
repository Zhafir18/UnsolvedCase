import { useEffect, useState } from 'react';
import { KASUS } from './data/index.js';
import { hitungPangkat } from './pangkat.js';

const KUNCI = 'berkas-buntu-v1';
export const KASUS_BARU = { urut: null, dilihat: [], catatan: '', orang: null, bukti: null, jawab: {}, salah: 0, petunjuk: 0, papan: { letak: {}, benang: [] }, terkunci: false, menyerah: false };

const KOSONG = { kasus: {}, selesai: {}, pangkat: {}, dibocorkan: {} };

function baca() {
  try {
    const isi = JSON.parse(localStorage.getItem(KUNCI));
    const kasus = isi?.kasus ?? {};
    const selesai = isi?.selesai ?? {};
    const pangkat = isi?.pangkat ?? {};
    const dibocorkan = isi?.dibocorkan ?? {};
    // Kasus yang ceritanya sudah ditulis ulang dimulai dari awal.
    for (const k of KASUS) {
      if (k.versi && kasus[k.id]?.versi !== k.versi) {
        delete kasus[k.id];
        delete selesai[k.id];
        delete pangkat[k.id];
        delete dibocorkan[k.id];
      }
    }
    return { kasus, selesai, pangkat, dibocorkan };
  } catch {
    return KOSONG;
  }
}

// Progres disimpan di browser pemain. Kalau penyimpanan diblokir, permainan tetap jalan.
export function useSimpanan() {
  const [data, setData] = useState(baca);
  useEffect(() => {
    try {
      localStorage.setItem(KUNCI, JSON.stringify(data));
    } catch {
      /* penyimpanan penuh atau diblokir */
    }
  }, [data]);
  const ubahKasus = (id, ubahan) =>
    setData((d) => {
      const lama = { ...KASUS_BARU, ...d.kasus[id] };
      const baru = typeof ubahan === 'function' ? ubahan(lama) : ubahan;
      return { ...d, kasus: { ...d.kasus, [id]: { ...lama, ...baru, versi: KASUS.find((k) => k.id === id).versi } } };
    });
  // Pangkat hanya dari percobaan pertama, dan tidak diberikan kalau jawabannya pernah dibuka.
  const tandaiSelesai = (id, salah, petunjuk) =>
    setData((d) => ({
      ...d,
      selesai: { ...d.selesai, [id]: true },
      pangkat: d.pangkat[id] || d.dibocorkan[id] ? d.pangkat : { ...d.pangkat, [id]: hitungPangkat(salah, petunjuk) },
    }));
  const bocorkan = (id) => setData((d) => ({ ...d, dibocorkan: { ...d.dibocorkan, [id]: true } }));
  const hapusSemua = () => setData(KOSONG);
  return { data, ubahKasus, tandaiSelesai, bocorkan, hapusSemua };
}

export function acak(n) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
