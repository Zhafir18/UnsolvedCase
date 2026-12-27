import { useEffect, useState } from 'react';

const KUNCI = 'berkas-buntu-v1';
export const KASUS_BARU = { urut: null, dilihat: [], catatan: '', orang: null, bukti: null, terkunci: false, menyerah: false };

function baca() {
  try {
    const isi = JSON.parse(localStorage.getItem(KUNCI));
    return { kasus: isi?.kasus ?? {}, selesai: isi?.selesai ?? {} };
  } catch {
    return { kasus: {}, selesai: {} };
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
      return { ...d, kasus: { ...d.kasus, [id]: { ...lama, ...baru } } };
    });
  const tandaiSelesai = (id) => setData((d) => ({ ...d, selesai: { ...d.selesai, [id]: true } }));
  const hapusSemua = () => setData({ kasus: {}, selesai: {} });
  return { data, ubahKasus, tandaiSelesai, hapusSemua };
}

export function acak(n) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
