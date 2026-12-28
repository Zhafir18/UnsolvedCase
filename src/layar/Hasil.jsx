import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';
import { useMedia } from '../ukuran.js';
import { Lembaran } from '../bagian/Halaman.jsx';
import KartuHasil from '../bagian/KartuHasil.jsx';
import { NAMA_PANGKAT, catatan, kataBintang } from '../pangkat.js';

export default function Hasil({ kasus, level, status, kunci, pangkat, bocorkan, ubah, bukaKasus }) {
  const luas = useMedia('(min-width: 640px)');
  const benar = status.orang === kunci.pelaku && (kunci.soal ?? []).every((j, i) => status.jawab[i] === j);
  const tepat = benar && (kunci.soal || status.bukti === kunci.kunci);
  const terbuka = benar || status.menyerah;
  const berikut = level.kasus[level.kasus.indexOf(kasus) + 1];
  const pelaku = kasus.orang.find((o) => o.id === kunci.pelaku);

  let judul = 'Bukan dia pelakunya';
  let teks = 'Cocokkan lagi alibi setiap orang dengan jam di barang bukti.';
  if (tepat) [judul, teks] = ['Tepat sekali', kunci.soal ? 'Semua kesimpulan Anda cocok.' : 'Pelaku dan bukti kuncinya cocok.'];
  else if (benar) [judul, teks] = ['Pelakunya benar', 'Tapi ada bukti lain yang lebih menjerat.'];
  else if (terbuka) [judul, teks] = ['Ini jawabannya', 'Pelakunya lolos dari tuduhan Anda kali ini.'];
  else if (kunci.soal) [judul, teks] = ['Kesimpulan belum cocok', `Setidaknya satu jawaban keliru, tapi kami tidak memberi tahu yang mana. Percobaan gagal: ${status.salah}.`];

  return (
    <main className="layar meja-polos">
      <div className="lembar lebar">
        <div className="hasil-atas">
          <div role="status">
            <h1 tabIndex={-1}>{judul}</h1>
            <p>{teks}</p>
          </div>
          <div className={benar ? 'cap hijau' : 'cap'}>{benar ? 'KASUS DITUTUP' : 'BELUM TERBUKTI'}</div>
        </div>
        {terbuka && (
          <Lembaran kolom={luas ? 2 : 1} className="hasil-lembaran">
        {benar && (pangkat ? (
          <div className="pangkat">
            <span className="bintang" role="img" aria-label={`${pangkat.bintang} dari 3 bintang`}>{kataBintang(pangkat.bintang)}</span>
            <div>
              <h2>{NAMA_PANGKAT[pangkat.bintang]}</h2>
              <p>{catatan(pangkat)}. Pangkat diambil dari percobaan pertama Anda.</p>
            </div>
          </div>
        ) : <p className="pangkat">Tanpa pangkat, karena jawaban kasus ini pernah Anda buka.</p>)}
        {terbuka && (
          <div className="hasil-isi">
            <div className="hasil-pelaku">
              <img src={`/gambar/p-${pelaku.id}.webp`} alt={`Potret ${pelaku.nama}`} />
              <h2>{pelaku.nama}, {pelaku.kerja}</h2>
              {kunci.soal
                ? kunci.soal.map((j, i) => <p key={kasus.soal[i].tanya}><strong>{kasus.soal[i].tanya}</strong> {j}</p>)
                : <p><strong>Bukti kunci:</strong> {kunci.kunci}</p>}
            </div>
            <div className="hasil-cerita">
              <h2>Yang sebenarnya terjadi</h2>
              <ol>
                {kunci.jalan.map((j) => (
                  <li key={j.waktu}><span>{j.waktu}</span><p>{j.kejadian}</p></li>
                ))}
              </ol>
              <h2>Petunjuk yang menjebak</h2>
              <ul>{kunci.jebak.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        )}
        {benar && pangkat && <KartuHasil kasus={kasus} pangkat={pangkat} />}
          </Lembaran>
        )}
        <div className="dua-tombol">
          {terbuka ? (
            <>
              <button className="tombol garis" onClick={() => { bunyikan('map'); pergi(`/level/${level.id}`); }}>Pilih kasus lain</button>
              {berikut && <button className="tombol gelap" onClick={() => bukaKasus(berikut)}>Kasus berikutnya</button>}
            </>
          ) : (
            <>
              <button className="tombol merah-isi" onClick={() => { bunyikan('kertas'); ubah({ terkunci: false }); pergi(`/kasus/${kasus.id}`); }}>Periksa bukti lagi</button>
              <button className="tombol garis" onClick={() => { bunyikan('kertas'); bocorkan(); ubah({ menyerah: true }); }}>Menyerah, lihat jawaban</button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
