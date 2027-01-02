import { useEffect, useState } from 'react';
import { FOTO } from '../data/foto.js';
import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';
import { useMedia, usap } from '../ukuran.js';
import { Lembaran } from '../bagian/Halaman.jsx';
import GambarBukti from '../bagian/GambarBukti.jsx';
import { PopupFoto, PopupIsi } from '../bagian/Popup.jsx';

// Kejadian sebenarnya diputar langkah demi langkah, lalu alasan kenapa tersangka lain bersih.
export default function Kronologi({ kasus, kunci, keHasil }) {
  const luas = useMedia('(min-width: 1000px) and (min-height: 620px)');
  const [n, setN] = useState(0);
  const [putar, setPutar] = useState(false);
  const [isi, setIsi] = useState(null);
  const [foto, setFoto] = useState(null);

  const kejadian = kunci.jalan.map((j) => ({ tanda: j.waktu, teks: j.kejadian, bukti: j.bukti }));
  const lain = kunci.bersih.map((b) => {
    const o = kasus.orang.find((x) => x.id === b.orang);
    return { tanda: o.nama, teks: b.alasan, bukti: b.bukti, orang: o };
  });
  const semua = [...kejadian, ...lain];
  const langkah = semua[n];
  const terakhir = semua.length - 1;

  const ke = (i) => {
    const tuju = Math.min(terakhir, Math.max(0, i));
    if (tuju !== n) bunyikan('kertas');
    setN(tuju);
  };
  const pilih = (i) => {
    setPutar(false);
    ke(i);
  };

  // Lama tiap langkah mengikuti panjang teksnya supaya sempat dibaca.
  const jeda = Boolean(isi || foto);
  useEffect(() => {
    if (!putar || jeda) return undefined;
    const id = setTimeout(() => {
      if (n >= terakhir) setPutar(false);
      else {
        bunyikan('kertas');
        setN(n + 1);
      }
    }, 2600 + langkah.teks.length * 55);
    return () => clearTimeout(id);
  }, [putar, jeda, n, terakhir, langkah]);

  const buka = (b) => {
    if (b.jenis === 'foto') { bunyikan('foto'); setFoto(b.foto); } else { bunyikan('kertas'); setIsi(b); }
  };
  const tekanPutar = () => {
    bunyikan('tombolKaset');
    if (!putar && n === terakhir) setN(0);
    setPutar(!putar);
  };

  const rel = (judul, daftar, mulai) => (
    <div className="rel-bagian">
      <h2>{judul}</h2>
      <ol>
        {daftar.map((x, i) => (
          <li key={`${x.tanda}${i}`}>
            <button aria-current={n === mulai + i ? 'step' : undefined} onClick={() => pilih(mulai + i)}>{x.tanda}</button>
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <main className="layar ruang-kron">
      <div className="bilah">
        <button className="tombol gelap" onClick={() => { bunyikan('kertas'); pergi(`/kasus/${kasus.id}${keHasil ? '/hasil' : ''}`); }}>{keHasil ? 'Kembali ke hasil' : 'Kembali ke meja'}</button>
        <h1 tabIndex={-1}>Kronologi: {kasus.judul}</h1>
      </div>

      <div className="kron-isi">
        {luas && (
          <nav className="rel" aria-label="Langkah kronologi">
            {rel('Yang terjadi', kejadian, 0)}
            {rel('Kenapa bukan mereka', lain, kejadian.length)}
          </nav>
        )}
        <section key={n} className="kron-kartu" aria-live={putar ? 'off' : 'polite'} {...usap((d) => pilih(n + d))}>
          <p className="merah">{langkah.orang ? 'Kenapa bukan dia' : `Langkah ${n + 1} dari ${kejadian.length}`}</p>
          <div className="kron-atas">
            {langkah.orang && <img src={`/gambar/p-${langkah.orang.id}.webp`} alt={`Potret ${langkah.orang.nama}`} />}
            <p className="kron-waktu">{langkah.tanda}{langkah.orang && <span>{langkah.orang.kerja}</span>}</p>
          </div>
          <Lembaran><p className="kron-teks">{langkah.teks}</p></Lembaran>
          <div className="kron-bukti">
            <p className="tebal">Dibuktikan oleh</p>
            <div>
              {langkah.bukti.map((nama) => {
                const b = kasus.bukti.find((x) => x.nama === nama);
                return (
                  <button key={nama} onClick={() => buka(b)}>
                    <GambarBukti b={b} />
                    <span>{nama}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {!luas && (
        <div className="kron-titik" aria-hidden="true">
          {semua.map((x, i) => <span key={`${x.tanda}${i}`} className={`${i === n ? 'kini' : i < n ? 'lewat' : ''} ${i === kejadian.length ? 'pisah' : ''}`} />)}
        </div>
      )}
      <div className="kron-tombol">
        <button className="tombol terang" disabled={n === 0} onClick={() => pilih(n - 1)}>Sebelumnya</button>
        <button className="tombol merah-isi" onClick={tekanPutar}>{putar ? 'Jeda' : n === terakhir ? 'Ulangi' : 'Putar'}</button>
        <button className="tombol terang" disabled={n === terakhir} onClick={() => pilih(n + 1)}>Berikutnya</button>
      </div>

      {isi && <PopupIsi bukti={isi} bukaFoto={(f) => { bunyikan('foto'); setFoto(f); }} tutup={() => { bunyikan('kertas'); setIsi(null); }} />}
      {foto && <PopupFoto foto={FOTO[foto]} tutup={() => { bunyikan('kertas'); setFoto(null); }} />}
    </main>
  );
}
