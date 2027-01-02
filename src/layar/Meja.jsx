import { useState } from 'react';
import { FOTO } from '../data/foto.js';
import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';
import { BATAS_PETUNJUK } from '../pangkat.js';
import { useMedia } from '../ukuran.js';
import { Kisi, Lembaran } from '../bagian/Halaman.jsx';
import Petunjuk from '../bagian/Petunjuk.jsx';
import { PopupFoto, PopupIsi } from '../bagian/Popup.jsx';

const MIRING = [-2, 2, 1.5, -1.5, 2, -2, -1, 1];

function Barang({ b, i, dilihat, klik }) {
  return (
    <div className="barang" style={{ '--miring': `${MIRING[i % 8]}deg`, '--jeda': `${i * 0.03}s` }}>
      <button className={{ amplop: 'amplop', foto: 'polaroid', video: 'monitor', benda: 'kantong' }[b.jenis]} onClick={klik}>
        {b.jenis === 'amplop' && (
          <>
            <span className="amplop-bayang" aria-hidden="true" />
            <span className="amplop-tutup" aria-hidden="true" />
            <span className="amplop-segel" aria-hidden="true" />
          </>
        )}
        {b.jenis === 'foto' && <img src={FOTO[b.foto].src} alt="" />}
        {b.jenis === 'video' && <img src={`/gambar/l-${b.video.berkas}.webp`} alt="" />}
        {b.jenis === 'benda' && <img src={`/gambar/o-${b.benda}.webp`} alt="" />}
        <span className="label">{b.nama}</span>
      </button>
      {dilihat && <span className="diperiksa"><span className="diperiksa-teks">Diperiksa</span></span>}
    </div>
  );
}

function Tab({ daftar, kini, pilih, className }) {
  return (
    <div className={`tab ${className}`} role="group" aria-label="Pilih bagian meja">
      {daftar.map(([id, nama]) => (
        <button key={id} aria-pressed={kini === id} onClick={() => { bunyikan('klik'); pilih(id); }}>{nama}</button>
      ))}
    </div>
  );
}

export default function Meja({ kasus, level, status, bukti, siap, petunjuk, selesai, ubah }) {
  const [isi, setIsi] = useState(null);
  const [foto, setFoto] = useState(null);
  const [minta, setMinta] = useState(false);
  const [bagian, setBagian] = useState(status.dilihat.length ? 'bukti' : 'kasus');
  const [kiri, setKiri] = useState('kasus');
  // Layar lebar menampilkan semuanya. Layar kecil menampilkan satu bagian sekaligus.
  const luas = useMedia('(min-width: 1000px) and (min-height: 620px)');
  const tinggi = useMedia('(min-height: 840px)');
  const tampil = (id) => (luas ? id === 'bukti' || id === 'orang' || tinggi || kiri === id : bagian === id);

  const periksa = (b) => {
    ubah((s) => ({ dilihat: s.dilihat.includes(b.nama) ? s.dilihat : [...s.dilihat, b.nama] }));
    bunyikan({ amplop: 'amplop', foto: 'foto', video: 'monitor', benda: b.rekaman ? 'tombolKaset' : 'kantong' }[b.jenis]);
    if (b.jenis === 'foto') setFoto(b.foto);
    else setIsi(b);
  };
  const belum = bukti.findIndex((b) => !status.dilihat.includes(b.nama));

  return (
    <main className="layar meja">
      {!tampil('kasus') && <h1 className="sembunyi" tabIndex={-1}>{kasus.judul}</h1>}
      <div className="bilah">
        <button className="tombol gelap" onClick={() => { bunyikan('map'); pergi(`/level/${level.id}`); }}>Tutup berkas</button>
        <div className="hitung" role="status">{status.dilihat.length} dari {kasus.bukti.length} bukti</div>
        <button className="tombol kuning" onClick={() => { bunyikan('foto'); pergi(`/kasus/${kasus.id}/papan`); }}>Papan detektif</button>
        {/* Kasus yang sudah pernah selesai tidak butuh petunjuk lagi, jadi tombolnya membuka kronologi. */}
        {selesai
          ? <button className="tombol terang" onClick={() => { bunyikan('kertas'); pergi(`/kasus/${kasus.id}/kronologi`); }}>Kronologi</button>
          : <button className="tombol terang" onClick={() => { bunyikan('kertas'); setMinta(true); }}>Petunjuk ({status.petunjuk} dari {BATAS_PETUNJUK})</button>}
        <button className="tombol merah-isi" disabled={!siap} onClick={() => { bunyikan('kertas'); pergi(`/kasus/${kasus.id}/tuduh`); }}>Tunjuk pelaku</button>
      </div>

      <div className="meja-isi">
        {(tampil('kasus') || tampil('catatan')) && (
          <div className="meja-kiri">
            {luas && !tinggi && <Tab className="tab-kiri" daftar={[['kasus', 'Kasus'], ['catatan', 'Catatan']]} kini={kiri} pilih={setKiri} />}
            {tampil('kasus') && (
              <div className="map">
                <div className="map-kertas">
                  <div className="merah">Level {kasus.level.toLowerCase()}</div>
                  <h1 tabIndex={-1}>{kasus.judul}</h1>
                  <Lembaran><p className="ketik">{kasus.cerita}</p></Lembaran>
                  <p className="tebal">{kasus.tanya}</p>
                </div>
              </div>
            )}
            {tampil('catatan') && (
              <div className="notes">
                <label htmlFor="catatan">Catatan Anda</label>
                <textarea
                  id="catatan"
                  value={status.catatan}
                  placeholder="Siapa di mana, jam berapa?"
                  onChange={(e) => ubah({ catatan: e.target.value })}
                />
              </div>
            )}
          </div>
        )}
        {tampil('bukti') && (
          <div className="meja-bukti">
            <Kisi className="sebaran" jumlah={bukti.length} minW={luas ? 128 : 108} minH={106} maxW={190} maxH={150} fokus={Math.max(0, belum)}>
              {(i, urut) => {
                const b = bukti[i];
                return <Barang key={b.nama} b={b} i={urut} dilihat={status.dilihat.includes(b.nama)} klik={() => periksa(b)} />;
              }}
            </Kisi>
            {!siap && (
              <p className="susulan">
                {bukti.length < kasus.bukti.length
                  ? `${kasus.bukti.length - bukti.length} bukti susulan datang setelah semua yang di meja diperiksa.`
                  : 'Ini semua buktinya. Periksa sampai habis sebelum menunjuk pelaku.'}
              </p>
            )}
          </div>
        )}
        {!luas && tampil('orang') && <Tersangka kasus={kasus} />}
      </div>

      {luas ? <Tersangka kasus={kasus} /> : (
        <Tab className="tab-bawah" daftar={[['kasus', 'Kasus'], ['bukti', 'Bukti'], ['orang', 'Tersangka'], ['catatan', 'Catatan']]} kini={bagian} pilih={setBagian} />
      )}

      {minta && (
        <Petunjuk
          isi={petunjuk}
          terbuka={status.petunjuk}
          siap={siap}
          buka={() => ubah((s) => ({ petunjuk: Math.min(BATAS_PETUNJUK, s.petunjuk + 1) }))}
          tutup={() => setMinta(false)}
        />
      )}
      {isi && <PopupIsi bukti={isi} bukaFoto={(f) => { bunyikan('foto'); setFoto(f); }} tutup={() => { bunyikan('kertas'); setIsi(null); }} />}
      {foto && <PopupFoto foto={FOTO[foto]} tutup={() => { bunyikan('kertas'); setFoto(null); }} />}
    </main>
  );
}

function Tersangka({ kasus }) {
  return (
    <div className={`tersangka ${kasus.orang.length > 5 ? 'banyak' : ''}`}>
      {kasus.orang.map((o) => (
        <div key={o.id} className="kartu-orang">
          <img src={`/gambar/p-${o.id}.webp`} alt={`Potret ${o.nama}`} width="344" height="344" />
          <div>
            <div className="tebal">{o.nama}, {o.kerja}</div>
            <div className="alibi">{o.alibi}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
