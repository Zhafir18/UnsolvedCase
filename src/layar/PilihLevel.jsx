import { LEVEL } from '../data/index.js';
import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';
import HapusProgres from '../bagian/HapusProgres.jsx';

export default function PilihLevel({ data, hapusSemua }) {
  const { selesai } = data;
  const adaProgres = Object.keys(selesai).length > 0 || Object.keys(data.kasus).length > 0;
  return (
    <main className="layar ruang">
      <div className="ruang-kiri">
        <h1 tabIndex={-1}>Berkas Buntu</h1>
        <p>Polisi menyerah. Tarik satu laci, periksa buktinya di meja, lalu tunjuk pelakunya.</p>
        <div className="papan" aria-hidden="true">
          <img src="/gambar/f-peron.webp" alt="" />
          <img src="/gambar/f-sulap.webp" alt="" />
          <img src="/gambar/f-jalur.webp" alt="" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M25 9L76 8L50 53Z" />
          </svg>
        </div>
      </div>
      <section className="lemari" aria-labelledby="pilih-level">
        <h2 id="pilih-level">Pilih level</h2>
        {LEVEL.map((l) => {
          const n = l.kasus.filter((k) => selesai[k.id]).length;
          const jumlah = l.kasus.map((k) => k.bukti.length);
          return (
            <button key={l.id} className={l.khusus ? 'laci laci-khusus' : 'laci'} onClick={() => { bunyikan('laci'); pergi(`/level/${l.id}`); }}>
              <span className="laci-label">
                <span className="laci-baris">
                  <span className="laci-judul">{l.nama}</span>
                  {n === l.kasus.length
                    ? <span className="laci-cap">TUNTAS</span>
                    : <span className="merah">{n} dari {l.kasus.length} terpecahkan</span>}
                </span>
                <span>{l.kasus.length} kasus, {[...new Set([Math.min(...jumlah), Math.max(...jumlah)])].join(' sampai ')} bukti</span>
                {l.ket && <span>{l.ket}</span>}
              </span>
              <span className="laci-gagang" aria-hidden="true" />
            </button>
          );
        })}
        {adaProgres && <HapusProgres hapus={hapusSemua} />}
      </section>
    </main>
  );
}
