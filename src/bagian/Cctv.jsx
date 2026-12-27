import { useEffect, useRef, useState } from 'react';
import { bunyikan } from '../suara.js';

function jam(mulai, tambah) {
  const [j, m, d] = mulai.split(':').map(Number);
  const s = Math.floor(j * 3600 + m * 60 + d + tambah);
  return [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join('.');
}

// video: { berkas, mulai: 'jj:mm:dd', laju, durasi }. Jam di layar dihitung dari posisi video.
export default function Cctv({ video, nama }) {
  const ref = useRef(null);
  const [t, setT] = useState(0);
  const [putar, setPutar] = useState(false);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (!putar) return undefined;
    let id;
    const langkah = () => {
      if (ref.current) setT(ref.current.currentTime);
      id = requestAnimationFrame(langkah);
    };
    id = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(id);
  }, [putar]);

  const habis = t >= video.durasi - 0.05;
  const waktu = jam(video.mulai, t * video.laju);

  const tekan = () => {
    const v = ref.current;
    bunyikan('tombolKaset');
    if (putar) {
      v.pause();
      return;
    }
    if (habis) v.currentTime = 0;
    v.play().catch((e) => e.name !== 'AbortError' && setGagal(true));
  };

  return (
    <div className="cctv">
      <div className="layar-cctv">
        <video
          ref={ref}
          muted
          playsInline
          preload="auto"
          poster={`/gambar/l-${video.berkas}.webp`}
          aria-label={`Rekaman ${nama}`}
          onPlay={() => { setPutar(true); setGagal(false); }}
          onPause={() => setPutar(false)}
          onSeeked={(e) => setT(e.target.currentTime)}
        >
          <source src={`/video/${video.berkas}.webm`} type="video/webm" />
          <source src={`/video/${video.berkas}.mp4`} type="video/mp4" onError={() => setGagal(true)} />
        </video>
        <div className="info-cctv" aria-hidden="true">
          <span className={putar ? 'rek berkedip' : 'rek'}>REK</span>
          <span>{waktu}</span>
        </div>
      </div>
      {gagal && <p className="cctv-gagal" role="alert">Video tidak bisa diputar. Isinya tertulis di bawah.</p>}
      <div className="kendali">
        <button className="tombol merah-isi" onClick={tekan}>{putar ? 'Jeda' : habis ? 'Ulangi' : 'Putar'}</button>
        <input
          type="range"
          min="0"
          max={video.durasi}
          step="0.05"
          value={Math.min(t, video.durasi)}
          aria-label="Posisi rekaman"
          aria-valuetext={`Pukul ${waktu}`}
          onChange={(e) => {
            const v = ref.current;
            v.pause();
            v.currentTime = Number(e.target.value);
            setT(Number(e.target.value));
          }}
        />
      </div>
    </div>
  );
}
