import { useEffect, useRef, useState } from 'react';
import { FOTO } from '../data/foto.js';
import { bunyikan } from '../suara.js';
import { Lembaran } from './Halaman.jsx';
import Cctv from './Cctv.jsx';
import Kaset from './Kaset.jsx';

// <dialog> bawaan browser sudah mengurus fokus dan tombol Escape.
export function Dialog({ label, tutup, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="popup"
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        e.stopPropagation();
        tutup();
      }}
      onClick={(e) => e.target === ref.current && tutup()}
    >
      {children}
    </dialog>
  );
}

export function PopupIsi({ bukti, bukaFoto, tutup }) {
  const amplop = bukti.jenis === 'amplop';
  const foto = bukti.foto && FOTO[bukti.foto];
  return (
    <Dialog label={bukti.nama} tutup={tutup}>
      {amplop && (
        <div className="buka" aria-hidden="true">
          <div className="buka-belakang" />
          <div className="buka-kertas" />
          <div className="buka-depan" />
          <div className="buka-tutup" />
        </div>
      )}
      <div className={`dokumen ${amplop ? 'dari-amplop' : 'bermedia'}`}>
        {!amplop && (
        <div className="dok-media">
        {bukti.video && <Cctv video={bukti.video} nama={bukti.nama} />}
        {bukti.rekaman && <Kaset src={bukti.rekaman} />}
        {bukti.benda && !bukti.rekaman && (
          <div className="dokumen-benda">
            <img src={`/gambar/o-${bukti.benda}.webp`} alt="" width="640" height="430" />
          </div>
        )}
        </div>
        )}
        <div className="dok-teks">
        <h2>{bukti.nama}</h2>
        <Lembaran><div className="ketik baris">{bukti.body}</div></Lembaran>
        {foto && (
          <button className="lampiran angkat" onClick={() => bukaFoto(bukti.foto)}>
            <img src={foto.src} alt="" width="960" height="660" />
            Perbesar foto
          </button>
        )}
        <button className="tombol gelap" onClick={tutup}>{amplop ? 'Kembalikan ke amplop' : bukti.video ? 'Matikan layar' : 'Letakkan kembali'}</button>
        </div>
      </div>
    </Dialog>
  );
}

export function PopupFoto({ foto, tutup }) {
  const [balik, setBalik] = useState(false);
  return (
    <Dialog label={foto.judul} tutup={tutup}>
      <div className="foto-besar">
        <div className={balik ? 'kartu-foto terbalik' : 'kartu-foto'}>
          <div className="foto-depan" aria-hidden={balik}>
            <img src={foto.src} alt={foto.alt} width="960" height="660" />
            <div>{foto.judul}</div>
          </div>
          <div className="foto-belakang" aria-hidden={!balik}>{foto.back}</div>
        </div>
        <div className="dua-tombol">
          <button className="tombol kuning" onClick={() => { bunyikan('balik'); setBalik(!balik); }}>{balik ? 'Lihat bagian depan' : 'Balik foto'}</button>
          <button className="tombol terang" onClick={tutup}>Letakkan foto</button>
        </div>
      </div>
    </Dialog>
  );
}
