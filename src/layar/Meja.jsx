import { useState } from 'react';
import { FOTO } from '../data/foto.js';
import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';
import Petunjuk from '../bagian/Petunjuk.jsx';
import { BATAS_PETUNJUK } from '../pangkat.js';
import { PopupFoto, PopupIsi } from '../bagian/Popup.jsx';

const MIRING = [-3, 3, 1.5, 2.5, 2, -2, -1.5, -2.5];

function Barang({ b, i, dilihat, klik }) {
  return (
    <div className="barang" style={{ '--miring': `${MIRING[i % 8]}deg`, '--jeda': `${i * 0.05}s` }}>
      {b.jenis === 'amplop' && (
        <button className="amplop angkat" onClick={klik}>
          <span className="amplop-bayang" aria-hidden="true" />
          <span className="amplop-tutup" aria-hidden="true" />
          <span className="amplop-segel" aria-hidden="true" />
          <span className="label">{b.nama}</span>
        </button>
      )}
      {b.jenis === 'foto' && (
        <button className="polaroid angkat" onClick={klik}>
          <img src={FOTO[b.foto].src} alt="" />
          {b.nama}
        </button>
      )}
      {b.jenis === 'video' && (
        <button className="monitor angkat" onClick={klik}>
          <img src={`/gambar/l-${b.video.berkas}.webp`} alt="" />
          <span className="label">{b.nama}</span>
        </button>
      )}
      {b.jenis === 'benda' && (
        <button className="kantong angkat" onClick={klik}>
          <img src={`/gambar/o-${b.benda}.webp`} alt="" />
          <span className="label">{b.nama}</span>
        </button>
      )}
      {dilihat && <span className="diperiksa">Diperiksa</span>}
    </div>
  );
}

export default function Meja({ kasus, level, status, bukti, siap, petunjuk, ubah }) {
  const [isi, setIsi] = useState(null);
  const [foto, setFoto] = useState(null);
  const [minta, setMinta] = useState(false);

  const periksa = (b) => {
    ubah((s) => ({ dilihat: s.dilihat.includes(b.nama) ? s.dilihat : [...s.dilihat, b.nama] }));
    bunyikan({ amplop: 'amplop', foto: 'foto', video: 'monitor', benda: b.rekaman ? 'tombolKaset' : 'kantong' }[b.jenis]);
    if (b.jenis === 'foto') setFoto(b.foto);
    else setIsi(b);
  };

  return (
    <main className="meja">
      <div className="bilah">
        <button className="tombol gelap" onClick={() => { bunyikan('map'); pergi(`/level/${level.id}`); }}>Tutup berkas</button>
        <div className="hitung" role="status">{status.dilihat.length} dari {kasus.bukti.length} bukti</div>
        <button className="tombol kuning" onClick={() => { bunyikan('foto'); pergi(`/kasus/${kasus.id}/papan`); }}>Papan detektif</button>
        <button className="tombol terang" onClick={() => { bunyikan('kertas'); setMinta(true); }}>Petunjuk ({status.petunjuk} dari {BATAS_PETUNJUK})</button>
        <button className="tombol merah-isi" disabled={!siap} onClick={() => { bunyikan('kertas'); pergi(`/kasus/${kasus.id}/tuduh`); }}>Tunjuk pelaku</button>
      </div>

      <div className="meja-isi">
        <div className="meja-kiri">
          <div className="map">
            <div className="map-kertas">
              <div className="merah">Level {kasus.level.toLowerCase()}</div>
              <h1 tabIndex={-1}>{kasus.judul}</h1>
              <p className="ketik">{kasus.cerita}</p>
              <p className="tebal">{kasus.tanya}</p>
            </div>
          </div>
          <div className="notes">
            <label htmlFor="catatan">Catatan Anda</label>
            <textarea
              id="catatan"
              rows={6}
              value={status.catatan}
              placeholder="Siapa di mana, jam berapa?"
              onChange={(e) => ubah({ catatan: e.target.value })}
            />
          </div>
        </div>
        <div className="sebaran">
          {bukti.map((b, i) => (
            <Barang key={b.nama} b={b} i={i} dilihat={status.dilihat.includes(b.nama)} klik={() => periksa(b)} />
          ))}
        </div>
      </div>

      {!siap && (
        <p className="susulan">
          {bukti.length < kasus.bukti.length
            ? `Masih ada ${kasus.bukti.length - bukti.length} bukti susulan. Periksa semua yang di meja supaya bukti berikutnya datang.`
            : 'Ini semua buktinya. Periksa sampai habis sebelum menunjuk pelaku.'}
        </p>
      )}

      <div className="tersangka">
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
