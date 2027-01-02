import { useEffect, useRef, useState } from 'react';
import jawaban from 'virtual:jawaban';
import { KASUS, LEVEL } from './data/index.js';
import { pergi } from './alamat.js';
import { KASUS_BARU, acak, useSimpanan } from './simpanan.js';
import { bunyikan } from './suara.js';
import TombolSuara from './bagian/TombolSuara.jsx';
import PilihLevel from './layar/PilihLevel.jsx';
import PilihKasus from './layar/PilihKasus.jsx';
import Meja from './layar/Meja.jsx';
import Kronologi from './layar/Kronologi.jsx';
import Papan from './layar/Papan.jsx';
import Tuduhan from './layar/Tuduhan.jsx';
import Hasil from './layar/Hasil.jsx';

// Alamat: #/level/<id>, #/kasus/<id>, #/kasus/<id>/papan, #/kasus/<id>/tuduh, #/kasus/<id>/hasil, #/kasus/<id>/kronologi. Tombol kembali browser ikut berfungsi.
function bacaAlamat() {
  const [, bagian, id, layar = 'meja'] = window.location.hash.split('/');
  const level = bagian === 'level' ? LEVEL.find((l) => l.id === id) : null;
  if (level) return { kasus: null, level, layar: 'laci' };
  const kasus = bagian === 'kasus' ? KASUS.find((k) => k.id === id) : null;
  return kasus ? { kasus, layar } : { kasus: null, layar: 'level' };
}


export default function App() {
  const [{ kasus, level, layar }, setAlamat] = useState(bacaAlamat);
  const { data, ubahKasus, tandaiSelesai, bocorkan, hapusSemua } = useSimpanan();

  const pindah = useRef(false);

  useEffect(() => {
    const ganti = () => setAlamat(bacaAlamat());
    window.addEventListener('hashchange', ganti);
    return () => window.removeEventListener('hashchange', ganti);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Pindahkan fokus ke judul layar baru supaya pembaca layar ikut berpindah.
    if (pindah.current) document.querySelector('main h1')?.focus({ preventScroll: true });
    pindah.current = true;
    document.title = kasus ? `${kasus.judul} | Berkas Buntu` : level ? `Level ${level.nama.toLowerCase()} | Berkas Buntu` : 'Berkas Buntu';
  }, [kasus, level, layar]);

  const bukaKasus = (k) => {
    // Susunan bukti diacak setiap laci dibuka. Kasus yang sudah dijawab dimulai dari awal.
    ubahKasus(k.id, (s) => ({ ...(s.terkunci ? KASUS_BARU : {}), urut: acak(k.bukti.length) }));
    bunyikan('map');
    pergi(`/kasus/${k.id}`);
  };

  return (
    <>
      <TombolSuara />
      {isiLayar()}
    </>
  );

  function isiLayar() {
    if (level) return <PilihKasus level={level} data={data} bukaKasus={bukaKasus} />;
    if (!kasus) return <PilihLevel data={data} hapusSemua={hapusSemua} />;

    const status = { ...KASUS_BARU, ...data.kasus[kasus.id] };
    const urutSah = status.urut?.length === kasus.bukti.length;
    const kunci = jawaban[kasus.id];
    // Kasus bertahap: bukti susulan baru datang setelah semua bukti sebelumnya diperiksa.
    const sudah = (b) => status.dilihat.includes(b.nama);
    const tahap = kasus.bukti.reduce((t, b) => (sudah(b) ? t : Math.min(t, b.tahap ?? 1)), Infinity);
    const siap = !kasus.soal || kasus.bukti.every(sudah);
    const levelKasus = LEVEL.find((l) => l.kasus.includes(kasus));
    const umum = {
      level: levelKasus,
      kasus,
      status,
      bukti: (urutSah ? status.urut : kasus.bukti.map((_, i) => i)).map((i) => kasus.bukti[i])
        .filter((b) => (b.tahap ?? 1) <= tahap)
        .sort((a, b) => (a.tahap ?? 1) - (b.tahap ?? 1)),
      siap,
      ubah: (u) => ubahKasus(kasus.id, u),
    };

    if (layar === 'tuduh' && siap) {
      const kunciJawaban = () => {
        const benar = status.orang === kunci.pelaku && (kunci.soal ?? []).every((j, i) => status.jawab[i] === j);
        // Di kasus tanpa soal, pelaku benar dengan bukti yang kurang tepat tetap menutup kasus, tapi dihitung satu kesalahan.
        const salah = status.salah + (benar && (kunci.soal || status.bukti === kunci.kunci) ? 0 : 1);
        umum.ubah({ terkunci: true, salah });
        if (benar) tandaiSelesai(kasus.id, salah, status.petunjuk);
        bunyikan('cap');
        bunyikan(benar ? 'benar' : 'salah');
        pergi(`/kasus/${kasus.id}/hasil`);
      };
      return <Tuduhan {...umum} kunciJawaban={kunciJawaban} />;
    }
    if (layar === 'hasil' && status.terkunci) return <Hasil {...umum} kunci={kunci} pangkat={data.pangkat[kasus.id]} bocorkan={() => bocorkan(kasus.id)} bukaKasus={bukaKasus} />;
    const sudahBenar = status.terkunci && (status.menyerah || (status.orang === kunci.pelaku && (kunci.soal ?? []).every((j, i) => status.jawab[i] === j)));
    const bolehKronologi = sudahBenar || data.selesai[kasus.id];
    if (layar === 'kronologi' && bolehKronologi) return <Kronologi key={kasus.id} kasus={kasus} kunci={kunci} keHasil={sudahBenar} />;
    if (layar === 'papan') return <Papan key={kasus.id} {...umum} />;
    return <Meja key={kasus.id} {...umum} petunjuk={kunci.petunjuk} selesai={Boolean(data.selesai[kasus.id])} />;
  }
}
