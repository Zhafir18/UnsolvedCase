import { Dialog } from './Popup.jsx';
import { Lembaran } from './Halaman.jsx';
import { BATAS_PETUNJUK } from '../pangkat.js';
import { bunyikan } from '../suara.js';

export default function Petunjuk({ isi, terbuka, siap, buka, tutup }) {
  const habis = terbuka >= BATAS_PETUNJUK;
  return (
    <Dialog label="Petunjuk" tutup={tutup}>
      <div className="dokumen">
        <h2>Petunjuk</h2>
        {!siap ? (
          <p>Petunjuk baru bisa diminta setelah semua bukti di kasus ini Anda periksa.</p>
        ) : (
          <>
            <p>Ada tiga petunjuk, dari yang paling samar sampai yang paling jelas. Setiap petunjuk menurunkan pangkat Anda.</p>
            {terbuka > 0 && (
              <Lembaran>
                <ol className="daftar-petunjuk" aria-live="polite">
                  {isi.slice(0, terbuka).map((x) => <li key={x}>{x}</li>)}
                </ol>
              </Lembaran>
            )}
            {!habis && (
              <button className="tombol merah-isi" onClick={() => { bunyikan('kertas'); buka(); }}>
                Buka petunjuk {terbuka + 1} dari {BATAS_PETUNJUK}
              </button>
            )}
          </>
        )}
        <button className="tombol gelap" onClick={tutup}>Kembali ke meja</button>
      </div>
    </Dialog>
  );
}
