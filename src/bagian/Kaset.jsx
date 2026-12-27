import { useEffect, useRef, useState } from 'react';
import { aturSuara, bunyikan, useSuara } from '../suara.js';

export default function Kaset({ src }) {
  const ref = useRef(null);
  const nyala = useSuara();
  const [putar, setPutar] = useState(false);
  const [maju, setMaju] = useState(0);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    ref.current.muted = !nyala;
  }, [nyala]);

  const tekan = () => {
    const a = ref.current;
    if (putar) {
      bunyikan('tombolKaset');
      a.pause();
      return;
    }
    aturSuara(true);
    bunyikan('tombolKaset');
    a.muted = false;
    a.play().catch((e) => e.name !== 'AbortError' && setGagal(true));
  };

  return (
    <div className="pemutar">
      <svg className={putar ? 'kaset berputar' : 'kaset'} viewBox="0 0 240 160" aria-hidden="true">
        <rect x="24" y="8" width="192" height="138" rx="10" fill="#23282d" />
        <rect x="40" y="22" width="160" height="78" rx="4" fill="#efe6cf" />
        <path d="M50 38H190" stroke="#b3261e" strokeWidth="6" />
        <rect x="62" y="52" width="116" height="40" rx="20" fill="#23282d" />
        {[84, 156].map((x) => (
          <g key={x} className="gulungan" style={{ transformOrigin: `${x}px 72px` }}>
            <circle cx={x} cy="72" r="15" fill="#efe6cf" />
            <path d={`M${x} 59v26M${x - 13} 72h26`} stroke="#23282d" strokeWidth="4" />
          </g>
        ))}
        <path d="M70 146l10-30h80l10 30z" fill="#3a4148" />
      </svg>
      <div className="garis-maju" aria-hidden="true"><span style={{ width: `${maju * 100}%` }} /></div>
      <button className="tombol merah-isi" onClick={tekan}>{putar ? 'Jeda kaset' : 'Putar kaset'}</button>
      {gagal && <p role="alert">Rekaman tidak bisa diputar. Isinya tertulis di bawah.</p>}
      <audio
        ref={ref}
        src={src}
        preload="none"
        onPlay={() => { setPutar(true); setGagal(false); }}
        onPause={() => setPutar(false)}
        onEnded={() => { setPutar(false); setMaju(0); bunyikan('tombolKaset'); }}
        onTimeUpdate={(e) => setMaju(e.target.duration ? e.target.currentTime / e.target.duration : 0)}
      />
    </div>
  );
}
