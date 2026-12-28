import { pergi } from '../alamat.js';
import { bunyikan } from '../suara.js';
import { kataBintang } from '../pangkat.js';

export default function PilihKasus({ level, data, bukaKasus }) {
  return (
    <main className="layar isi-laci">
      <div className="isi-laci-atas">
        <button className="tombol gelap" onClick={() => { bunyikan('laci'); pergi('/'); }}>Tutup laci</button>
        <h1 tabIndex={-1}>Level {level.nama.toLowerCase()}</h1>
      </div>
      <div className="deret-map">
        {level.kasus.map((k, i) => {
          const s = data.kasus[k.id];
          const jalan = s && !s.terkunci && s.dilihat.length > 0;
          return (
            <button key={k.id} className="berkas" style={{ '--jeda': `${i * 0.07}s` }} onClick={() => bukaKasus(k)}>
              <span className="berkas-tab">Berkas {i + 1}</span>
              <span className="berkas-isi">
                <span className="laci-judul">{k.judul}</span>
                <span>{k.tanya}</span>
                <span className="berkas-info">
                  <span>{k.bukti.length} bukti<span className="info-orang">, {k.orang.length} tersangka</span>
                  {jalan && `, ${s.dilihat.length} sudah diperiksa`}</span>
              {data.selesai[k.id] && (
                <span className="laci-cap">
                  SELESAI
                  {data.pangkat[k.id] && <span role="img" aria-label={`, ${data.pangkat[k.id].bintang} dari 3 bintang`}> {kataBintang(data.pangkat[k.id].bintang)}</span>}
                </span>
              )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </main>
  );
}
