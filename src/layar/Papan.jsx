import { useRef, useState } from 'react';
import { FOTO } from '../data/foto.js';
import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';
import { PopupFoto, PopupIsi } from '../bagian/Popup.jsx';

const KOLOM = 7;
const jepit = (n, a, b) => Math.min(b, Math.max(a, n));
const kunciBukti = (b) => `b:${b.nama}`;
const samaBenang = (t, a, b) => (t.a === a && t.b === b) || (t.a === b && t.b === a);

// Slot kosong pertama di bawah deretan tersangka.
function slotKosong(letak) {
  const isi = Object.values(letak);
  for (let i = 0; i < 28; i++) {
    const x = (i % KOLOM + 0.5) / KOLOM;
    const y = 0.33 + Math.floor(i / KOLOM) * 0.193;
    if (!isi.some(([px, py]) => Math.abs(px - x) < 0.07 && Math.abs(py - y) < 0.09)) return [x, y];
  }
  return [0.5, 0.6];
}

function Gambar({ b }) {
  if (b.jenis === 'foto') return <img src={FOTO[b.foto].src} alt="" draggable="false" />;
  if (b.jenis === 'video') return <img src={`/gambar/l-${b.video.berkas}.webp`} alt="" draggable="false" />;
  if (b.jenis === 'benda') return <img className="utuh" src={`/gambar/o-${b.benda}.webp`} alt="" draggable="false" />;
  return <span className="pin-amplop" aria-hidden="true" />;
}

export default function Papan({ kasus, status, bukti, ubah }) {
  const kotak = useRef(null);
  const geser = useRef(null);
  const [seret, setSeret] = useState(null);
  const [pilih, setPilih] = useState(null);
  const [hubung, setHubung] = useState(false);
  const [isi, setIsi] = useState(null);
  const [foto, setFoto] = useState(null);

  const { letak, benang } = status.papan;
  const orang = kasus.orang.map((o, i) => ({ kunci: `o:${o.id}`, nama: o.nama, orang: o, awal: [(i + 0.5) / kasus.orang.length, 0.115] }));
  const terbuka = bukti.filter((b) => status.dilihat.includes(b.nama));
  const tertempel = terbuka.filter((b) => letak[kunciBukti(b)]);
  const sisa = terbuka.filter((b) => !letak[kunciBukti(b)]);
  const kartu = [...orang, ...tertempel.map((b) => ({ kunci: kunciBukti(b), nama: b.nama, bukti: b }))];
  const cari = (k) => kartu.find((x) => x.kunci === k);
  const posisi = (k) => (seret?.kunci === k ? seret.di : letak[k] ?? cari(k)?.awal);
  const tali = benang.filter((t) => cari(t.a) && cari(t.b));
  const terpilih = pilih && cari(pilih);

  const ubahPapan = (f) => ubah((s) => ({ papan: { ...s.papan, ...f(s.papan) } }));
  const taruh = (k, di) => ubahPapan((p) => ({ letak: { ...p.letak, [k]: di } }));

  const tempel = (daftar) => {
    bunyikan('foto');
    ubahPapan((p) => {
      const baru = { ...p.letak };
      for (const b of daftar) baru[kunciBukti(b)] = slotKosong(baru);
      return { letak: baru };
    });
  };
  const lepas = (k) => {
    bunyikan('kertas');
    setPilih(null);
    setHubung(false);
    ubahPapan((p) => ({
      letak: Object.fromEntries(Object.entries(p.letak).filter(([x]) => x !== k)),
      benang: p.benang.filter((t) => t.a !== k && t.b !== k),
    }));
  };
  const putus = (a, b) => ubahPapan((p) => ({ benang: p.benang.filter((t) => !samaBenang(t, a, b)) }));

  const klik = (k) => {
    if (hubung && pilih && pilih !== k) {
      const ada = benang.some((t) => samaBenang(t, pilih, k));
      bunyikan('klik');
      if (ada) putus(pilih, k);
      else ubahPapan((p) => ({ benang: [...p.benang, { a: pilih, b: k, ket: '' }] }));
      setHubung(false);
      return;
    }
    setHubung(false);
    setPilih(pilih === k ? null : k);
  };

  const mulai = (e, k) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    geser.current = { kunci: k, x: e.clientX, y: e.clientY, dari: posisi(k), di: null };
  };
  const jalan = (e) => {
    const g = geser.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (!g.di && Math.hypot(dx, dy) < 6) return;
    const r = kotak.current.getBoundingClientRect();
    g.di = [jepit(g.dari[0] + dx / r.width, 0.05, 0.95), jepit(g.dari[1] + dy / r.height, 0.08, 0.93)];
    setSeret({ kunci: g.kunci, di: g.di });
  };
  const usai = () => {
    const g = geser.current;
    geser.current = null;
    setSeret(null);
    if (g?.di) {
      taruh(g.kunci, g.di);
      // Klik yang menyusul seretan tidak ikut memilih kartu.
      geser.current = 'baru';
      setTimeout(() => { if (geser.current === 'baru') geser.current = null; }, 0);
    }
  };
  const tombolPanah = (e, k) => {
    const arah = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!arah) return;
    e.preventDefault();
    const [x, y] = posisi(k);
    taruh(k, [jepit(x + arah[0] * 0.02, 0.05, 0.95), jepit(y + arah[1] * 0.03, 0.08, 0.93)]);
  };

  const lihat = (b) => {
    if (b.jenis === 'foto') { bunyikan('foto'); setFoto(b.foto); } else { bunyikan('kertas'); setIsi(b); }
  };

  return (
    <main className="ruang-papan">
      <div className="bilah">
        <button className="tombol gelap" onClick={() => { bunyikan('kertas'); pergi(`/kasus/${kasus.id}`); }}>Kembali ke meja</button>
        <h1 tabIndex={-1}>Papan detektif</h1>
      </div>

      <div className="papan-gulung" tabIndex={-1}>
        <div className="gabus" ref={kotak}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {tali.map((t) => {
              const [a, b] = [posisi(t.a), posisi(t.b)];
              return <line key={`${t.a}|${t.b}`} x1={a[0] * 100} y1={a[1] * 100} x2={b[0] * 100} y2={b[1] * 100} />;
            })}
          </svg>
          {kartu.map((k) => {
            const [x, y] = posisi(k.kunci);
            return (
              <button
                key={k.kunci}
                className={`pin ${k.orang ? 'pin-orang' : ''} ${seret?.kunci === k.kunci ? 'diseret' : ''}`}
                style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
                aria-pressed={pilih === k.kunci}
                onPointerDown={(e) => mulai(e, k.kunci)}
                onPointerMove={jalan}
                onPointerUp={usai}
                onPointerCancel={usai}
                onKeyDown={(e) => tombolPanah(e, k.kunci)}
                onClick={() => geser.current !== 'baru' && klik(k.kunci)}
              >
                {k.orang ? <img src={`/gambar/p-${k.orang.id}.webp`} alt="" draggable="false" /> : <Gambar b={k.bukti} />}
                <span>{k.nama}</span>
              </button>
            );
          })}
          {tali.filter((t) => t.ket).map((t) => {
            const [a, b] = [posisi(t.a), posisi(t.b)];
            return <span key={`${t.a}|${t.b}`} className="ket-tali" style={{ left: `${(a[0] + b[0]) * 50}%`, top: `${(a[1] + b[1]) * 50}%` }}>{t.ket}</span>;
          })}
        </div>
      </div>

      <div className="papan-aksi" role="status">
        {!terpilih && <p>Geser kartu untuk menyusunnya. Pilih satu kartu untuk melihat isinya atau menghubungkannya dengan benang merah.</p>}
        {terpilih && hubung && <p>Sekarang pilih kartu yang ingin dihubungkan dengan <strong>{terpilih.nama}</strong>.</p>}
        {terpilih && !hubung && (
          <p><strong>{terpilih.nama}</strong>{terpilih.orang && `, ${terpilih.orang.kerja}: ${terpilih.orang.alibi}`}</p>
        )}
        {terpilih && (
          <div className="papan-tombol">
            {terpilih.bukti && !hubung && <button className="tombol terang" onClick={() => lihat(terpilih.bukti)}>Lihat isinya</button>}
            <button className="tombol merah-isi" onClick={() => setHubung(!hubung)}>{hubung ? 'Batal' : 'Hubungkan'}</button>
            {terpilih.bukti && !hubung && <button className="tombol terang" onClick={() => lepas(pilih)}>Lepas dari papan</button>}
          </div>
        )}
      </div>

      <div className="papan-bawah">
        <section aria-labelledby="belum-tempel">
          <h2 id="belum-tempel">Bukti yang belum ditempel</h2>
          {terbuka.length === 0 && <p>Periksa bukti di meja dulu. Bukti yang sudah diperiksa akan muncul di sini.</p>}
          {terbuka.length > 0 && sisa.length === 0 && <p>Semua bukti yang sudah diperiksa ada di papan.</p>}
          {sisa.length > 0 && (
            <div className="belum">
              {sisa.length > 1 && <button className="tombol kuning" onClick={() => tempel(sisa)}>Tempel semua</button>}
              {sisa.map((b) => <button key={b.nama} className="tombol terang" onClick={() => tempel([b])}>{b.nama}</button>)}
            </div>
          )}
        </section>
        <section aria-labelledby="daftar-tali">
          <h2 id="daftar-tali">Benang merah</h2>
          {tali.length === 0 && <p>Belum ada kartu yang dihubungkan.</p>}
          <ul className="tali">
            {tali.map((t) => {
              const nama = `${cari(t.a).nama} dan ${cari(t.b).nama}`;
              return (
                <li key={`${t.a}|${t.b}`}>
                  <strong>{nama}</strong>
                  <div>
                    <input
                      type="text"
                      maxLength={40}
                      value={t.ket}
                      placeholder="Apa hubungannya?"
                      aria-label={`Hubungan ${nama}`}
                      onChange={(e) => {
                        const ket = e.target.value;
                        ubahPapan((p) => ({ benang: p.benang.map((q) => (samaBenang(q, t.a, t.b) ? { ...q, ket } : q)) }));
                      }}
                    />
                    <button className="tombol terang" aria-label={`Putuskan benang ${nama}`} onClick={() => { bunyikan('klik'); putus(t.a, t.b); }}>Putuskan</button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {isi && <PopupIsi bukti={isi} bukaFoto={(f) => { bunyikan('foto'); setFoto(f); }} tutup={() => { bunyikan('kertas'); setIsi(null); }} />}
      {foto && <PopupFoto foto={FOTO[foto]} tutup={() => { bunyikan('kertas'); setFoto(null); }} />}
    </main>
  );
}
