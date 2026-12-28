import { useRef, useState } from 'react';
import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';

// Satu pertanyaan per halaman supaya semuanya muat tanpa menggulir.
export default function Tuduhan({ kasus, status, bukti, ubah, kunciJawaban }) {
  const judul = useRef(null);
  const [langkah, setLangkah] = useState(0);
  const soal = kasus.soal
    ? kasus.soal.map((s, i) => ({ ...s, kini: status.jawab[i], pilih: (p) => ubah({ jawab: { ...status.jawab, [i]: p } }) }))
    : [{ tanya: 'Bukti mana yang paling menjerat?', pilihan: bukti.map((b) => b.nama), kini: status.bukti, pilih: (p) => ubah({ bukti: p }) }];
  const jumlah = soal.length + 1;
  const s = soal[langkah - 1];
  const terisi = s ? s.kini : status.orang;
  const akhir = langkah === jumlah - 1;

  const pindah = (n) => {
    bunyikan('kertas');
    setLangkah(n);
    judul.current.focus({ preventScroll: true });
  };

  return (
    <main className="layar meja-polos">
      <div className="lembar">
        <div className="lembar-kepala">
          <p className="merah">Pertanyaan {langkah + 1} dari {jumlah}</p>
          <h1 ref={judul} tabIndex={-1}>{s ? s.tanya : kasus.tanya}</h1>
        </div>
        {s ? (
          <div className="pilihan-bukti">
            {s.pilihan.map((p) => (
              <button key={p} aria-pressed={s.kini === p} onClick={() => { bunyikan('klik'); s.pilih(p); }}>{p}</button>
            ))}
          </div>
        ) : (
          <div className="pilihan-orang">
            {kasus.orang.map((o) => (
              <button key={o.id} aria-pressed={status.orang === o.id} onClick={() => { bunyikan('klik'); ubah({ orang: o.id }); }}>
                <img src={`/gambar/p-${o.id}.webp`} alt="" />
                <span>{o.nama}</span>
              </button>
            ))}
          </div>
        )}
        <div className="dua-tombol">
          {langkah === 0
            ? <button className="tombol garis" onClick={() => { bunyikan('kertas'); pergi(`/kasus/${kasus.id}`); }}>Periksa bukti lagi</button>
            : <button className="tombol garis" onClick={() => pindah(langkah - 1)}>Sebelumnya</button>}
          {akhir
            ? <button className="tombol merah-isi" disabled={!terisi} onClick={kunciJawaban}>Kunci jawaban</button>
            : <button className="tombol merah-isi" disabled={!terisi} onClick={() => pindah(langkah + 1)}>Lanjut</button>}
        </div>
      </div>
    </main>
  );
}
