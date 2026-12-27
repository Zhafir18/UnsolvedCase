import { useState } from 'react';
import { bunyikan } from '../suara.js';
import { Dialog } from './Popup.jsx';

export default function HapusProgres({ hapus }) {
  const [tanya, setTanya] = useState(false);
  return (
    <>
      <button className="tautan" onClick={() => setTanya(true)}>Hapus semua progres</button>
      {tanya && (
        <Dialog label="Hapus semua progres" tutup={() => setTanya(false)}>
          <div className="dokumen">
            <h2>Hapus semua progres?</h2>
            <p>Catatan, bukti yang sudah diperiksa, dan kasus yang selesai akan hilang dari browser ini. Ini tidak bisa dibatalkan.</p>
            <div className="dua-tombol">
              <button className="tombol garis" onClick={() => setTanya(false)}>Batal</button>
              <button className="tombol merah-isi" onClick={() => { bunyikan('kertas'); hapus(); setTanya(false); }}>Hapus progres</button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
