import { useEffect, useState } from 'react';
import { buatKartu, jadiBerkas } from '../kartu.js';

export default function KartuHasil({ kasus, pangkat }) {
  const [kartu, setKartu] = useState(null);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    let batal = false;
    buatKartu(kasus, pangkat)
      .then(async (k) => {
        const berkas = await jadiBerkas(k, `berkas-buntu-${kasus.id}.png`);
        if (!batal) setKartu({ berkas, gambar: k.toDataURL('image/jpeg', 0.85) });
      })
      .catch(() => !batal && setGagal(true));
    return () => {
      batal = true;
    };
  }, [kasus, pangkat]);

  if (gagal) return null;
  const teks = `Saya memecahkan "${kasus.judul}" di Berkas Buntu. Bisakah Anda?`;
  const bisaBagi = kartu && navigator.canShare?.({ files: [kartu.berkas] });

  const simpan = () => {
    const url = URL.createObjectURL(kartu.berkas);
    const a = document.createElement('a');
    a.href = url;
    a.download = kartu.berkas.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  // Pemain menutup menu berbagi bukan kesalahan, jadi penolakannya diabaikan.
  const bagikan = () => navigator.share({ files: [kartu.berkas], text: `${teks} ${window.location.origin}` }).catch(() => {});

  return (
    <section className="kartu-hasil" aria-labelledby="judul-kartu">
      {kartu ? <img src={kartu.gambar} alt={`Kartu hasil kasus ${kasus.judul}`} width="1080" height="1350" /> : <div className="kartu-tunggu" />}
      <div>
        <h2 id="judul-kartu">Kartu hasil Anda</h2>
        <p>Nama pelakunya tidak ditulis, jadi aman dibagikan ke teman.</p>
        {bisaBagi && <button className="tombol merah-isi" onClick={bagikan}>Bagikan</button>}
        <button className={bisaBagi ? 'tombol garis' : 'tombol merah-isi'} disabled={!kartu} onClick={simpan}>Simpan gambar</button>
      </div>
    </section>
  );
}
