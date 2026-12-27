import { KASUS } from '../data/kasus.js';

export default function PilihLevel({ selesai, bukaKasus }) {
  return (
    <main className="ruang">
      <div className="ruang-kiri">
        <h1>Berkas Buntu</h1>
        <p>Polisi menyerah. Tarik satu laci, periksa buktinya di meja, lalu tunjuk pelakunya.</p>
        <div className="papan" aria-hidden="true">
          <img src="/gambar/f-peron.svg" alt="" />
          <img src="/gambar/f-panggung.svg" alt="" />
          <img src="/gambar/f-kamar.svg" alt="" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M25 9L76 8L50 53Z" />
          </svg>
        </div>
      </div>
      <section className="lemari" aria-labelledby="pilih-level">
        <h2 id="pilih-level">Pilih level</h2>
        {KASUS.map((k) => (
          <button key={k.id} className="laci" onClick={() => bukaKasus(k)}>
            <span className="laci-label">
              <span className="merah">{k.level}</span>
              <span className="laci-judul">{k.judul}</span>
              <span>
                {k.bukti.length} barang bukti, {k.orang.length} tersangka
              </span>
            </span>
            <span className="laci-gagang" aria-hidden="true" />
            {selesai[k.id] && <span className="laci-cap">SELESAI</span>}
          </button>
        ))}
      </section>
    </main>
  );
}
