import { useEffect, useState } from 'react';
import jawaban from 'virtual:jawaban';
import { KASUS } from './data/kasus.js';
import { pergi } from './alamat.js';
import { KASUS_BARU, acak, useSimpanan } from './simpanan.js';
import PilihLevel from './layar/PilihLevel.jsx';
import Meja from './layar/Meja.jsx';
import Tuduhan from './layar/Tuduhan.jsx';
import Hasil from './layar/Hasil.jsx';

// Alamat: #/kasus/<id>, #/kasus/<id>/tuduh, #/kasus/<id>/hasil. Tombol kembali browser ikut berfungsi.
function bacaAlamat() {
  const [, bagian, id, layar = 'meja'] = window.location.hash.split('/');
  const kasus = bagian === 'kasus' ? KASUS.find((k) => k.id === id) : null;
  return kasus ? { kasus, layar } : { kasus: null, layar: 'level' };
}


export default function App() {
  const [{ kasus, layar }, setAlamat] = useState(bacaAlamat);
  const { data, ubahKasus, tandaiSelesai } = useSimpanan();

  useEffect(() => {
    const ganti = () => setAlamat(bacaAlamat());
    window.addEventListener('hashchange', ganti);
    return () => window.removeEventListener('hashchange', ganti);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = kasus ? `${kasus.judul} | Berkas Buntu` : 'Berkas Buntu';
  }, [kasus, layar]);

  const bukaKasus = (k) => {
    // Susunan bukti diacak setiap laci dibuka. Kasus yang sudah dijawab dimulai dari awal.
    ubahKasus(k.id, (s) => ({ ...(s.terkunci ? KASUS_BARU : {}), urut: acak(k.bukti.length) }));
    pergi(`/kasus/${k.id}`);
  };

  if (!kasus) return <PilihLevel selesai={data.selesai} bukaKasus={bukaKasus} />;

  const status = { ...KASUS_BARU, ...data.kasus[kasus.id] };
  const urutSah = status.urut?.length === kasus.bukti.length;
  const kunci = jawaban[kasus.id];
  const umum = {
    kasus,
    status,
    bukti: (urutSah ? status.urut : kasus.bukti.map((_, i) => i)).map((i) => kasus.bukti[i]),
    ubah: (u) => ubahKasus(kasus.id, u),
  };

  if (layar === 'tuduh') {
    const kunciJawaban = () => {
      umum.ubah({ terkunci: true });
      if (status.orang === kunci.pelaku) tandaiSelesai(kasus.id);
      pergi(`/kasus/${kasus.id}/hasil`);
    };
    return <Tuduhan {...umum} kunciJawaban={kunciJawaban} />;
  }
  if (layar === 'hasil' && status.terkunci) return <Hasil {...umum} kunci={kunci} />;
  return <Meja {...umum} />;
}
