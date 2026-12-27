import { Fragment } from 'react';
import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';

export default function Tuduhan({ kasus, status, bukti, ubah, kunciJawaban }) {
  const lengkap = status.orang && (kasus.soal ? kasus.soal.every((_, i) => status.jawab[i]) : status.bukti);
  return (
    <main className="meja-polos">
      <div className="lembar">
        <h1 tabIndex={-1}>{kasus.tanya}</h1>
        <div className="pilihan-orang">
          {kasus.orang.map((o) => (
            <button key={o.id} aria-pressed={status.orang === o.id} onClick={() => { bunyikan('klik'); ubah({ orang: o.id }); }}>
              <img src={`/gambar/p-${o.id}.webp`} alt="" />
              {o.nama}
            </button>
          ))}
        </div>
        {kasus.soal ? kasus.soal.map((s, i) => (
          <Fragment key={s.tanya}>
            <h2>{s.tanya}</h2>
            <div className="pilihan-bukti">
              {s.pilihan.map((p) => (
                <button key={p} aria-pressed={status.jawab[i] === p} onClick={() => { bunyikan('klik'); ubah({ jawab: { ...status.jawab, [i]: p } }); }}>
                  {p}
                </button>
              ))}
            </div>
          </Fragment>
        )) : (
          <>
            <h2>Bukti mana yang paling menjerat?</h2>
            <div className="pilihan-bukti">
              {bukti.map((b) => (
                <button key={b.nama} aria-pressed={status.bukti === b.nama} onClick={() => { bunyikan('klik'); ubah({ bukti: b.nama }); }}>
                  {b.nama}
                </button>
              ))}
            </div>
          </>
        )}
        <div className="dua-tombol">
          <button className="tombol garis" onClick={() => { bunyikan('kertas'); pergi(`/kasus/${kasus.id}`); }}>Periksa bukti lagi</button>
          <button className="tombol merah-isi" disabled={!lengkap} onClick={kunciJawaban}>
            {lengkap ? 'Kunci jawaban' : kasus.soal ? 'Jawab semua pertanyaan' : 'Pilih pelaku dan bukti'}
          </button>
        </div>
      </div>
    </main>
  );
}
