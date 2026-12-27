import { useEffect, useRef, useState } from 'react';
import { bunyikan } from '../suara.js';

const TENANG = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function letak(jalur, t) {
  if (t < jalur[0][0] || t > jalur.at(-1)[0]) return null;
  const i = Math.max(1, jalur.findIndex((p) => p[0] >= t));
  const [a, b] = [jalur[i - 1], jalur[i]];
  const r = (t - a[0]) / (b[0] - a[0] || 1);
  return { x: a[1] + (b[1] - a[1]) * r, y: a[2] ?? 120, arah: Math.sign(b[1] - a[1]) };
}

function Kepala({ jenis }) {
  const rambut = { abu: '#77746e', keriting: '#1d1715' }[jenis] ?? '#1d1715';
  if (jenis === 'tudung' || jenis === 'tudungkuning')
    return <path d="M-44 66C-46 -62 46 -62 44 66Z" fill={jenis === 'tudung' ? 'inherit' : '#e0b02c'} />;
  if (jenis === 'helm')
    return (<><rect x="-12" y="16" width="24" height="42" fill="#b98258" /><path d="M-36 22C-44 -52 44 -52 36 22Z" fill="#3a444c" /><path d="M-32 -12H32V8H-32Z" fill="#11161a" /></>);
  return (
    <>
      <rect x="-12" y="18" width="24" height="26" fill="#b98258" />
      <ellipse rx="28" ry="33" fill="#c99468" />
      <path d="M-30 0C-36 -46 36 -46 30 0C20 -18 -20 -18 -30 0Z" fill={rambut} />
      {jenis === 'keriting' && [-24, -10, 6, 21].map((x) => <circle key={x} cx={x} cy={-30 + Math.abs(x) / 3} r="12" fill={rambut} />)}
      {jenis === 'koki' && <path d="M-30 -14V-34C-54 -44 -38 -72 -16 -62C-8 -80 12 -80 18 -62C42 -70 50 -44 30 -34V-14Z" fill="#fbf7ea" />}
      {jenis === 'topi' && <path d="M-33 -12C-33 -46 33 -46 33 -12H42V-4H-36V-12Z" fill="#2b3138" />}
      {jenis === 'burung' && (<><path d="M-36 -36L-20 -26Q0 -38 20 -26L36 -36L30 8Q0 24 -30 8Z" fill="#2f7fc1" /><path d="M-9 2H9L0 34Z" fill="#e8b04b" /><circle cx="-13" cy="-8" r="5" fill="#111" /><circle cx="13" cy="-8" r="5" fill="#111" /></>)}
    </>
  );
}

const BARANG = {
  tas: <><path d="M-16 0v-22h32v22" fill="none" stroke="#3a2a1f" strokeWidth="5" /><rect x="-26" width="52" height="48" rx="6" fill="#7a5230" /></>,
  kotak: <><rect x="-38" y="-46" width="76" height="66" fill="#b98d55" /><path d="M0 -46v66M-38 -24h76" stroke="#8a6034" strokeWidth="5" /></>,
  keranjang: <><path d="M-34 0Q0 -58 34 0" fill="none" stroke="#7a5230" strokeWidth="6" /><path d="M-40 0H40L30 42H-30Z" fill="#b98d55" /><path d="M-40 0Q0 -22 40 0Z" fill="#f0d5d9" /></>,
  kaset: <><rect x="-22" y="-16" width="44" height="30" rx="3" fill="#efe6cf" stroke="#23282d" strokeWidth="5" /><path d="M-10 0h20" stroke="#b3261e" strokeWidth="5" /></>,
  tabung: <rect x="-10" y="-90" width="20" height="150" rx="6" fill="#b98d55" transform="rotate(18)" />,
  koper: <><path d="M-12 0v-12h24v12" fill="none" stroke="#23282d" strokeWidth="5" /><rect x="-32" width="64" height="42" rx="5" fill="#3a2a1f" /></>,
  ember: <><path d="M-24 0Q0 -36 24 0" fill="none" stroke="#cfd6da" strokeWidth="3" /><path d="M-26 0H26L18 44H-18Z" fill="#8fa3a6" /></>,
  karung: <path d="M-44 -96Q-10 -130 30 -100Q52 -40 24 6Q-20 24 -48 -8Q-66 -60 -44 -96Z" fill="#a08a5e" stroke="#7a6844" strokeWidth="4" />,
  map: <rect x="-24" y="-28" width="48" height="60" rx="3" fill="#0c0d10" stroke="#e8c98a" strokeWidth="2" />,
};

function Sosok({ a, t }) {
  const p = letak(a.jalur, t);
  if (!p) return null;
  if (a.kepala === 'hantu')
    return (
      <g transform={`translate(${p.x} ${p.y + 190})`}>
        <path d="M-50 -60Q0 -96 50 -60Q66 40 44 120L22 98L0 124L-22 98L-46 116Q-64 30 -50 -60Z" fill="#f4f4ee" opacity=".9" />
      </g>
    );
  const jalan = p.arah ? Math.sin(t * 7) : 0;
  const bawa = a.bawa && t >= (a.bawaDari ?? 0);
  const basah = a.bawa === 'ember';
  return (
    <g transform={`translate(${p.x} ${p.y + Math.abs(jalan) * -5}) scale(.92)`}>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 18} 155) rotate(${jalan * s * 17})`}>
          <rect x="-16" width="32" height="112" fill="#24282d" />
          {basah && <rect x="-16" y="58" width="32" height="54" fill="#0e1318" />}
        </g>
      ))}
      <path d="M-58 168C-62 84 -48 58 -18 50H18C48 58 62 84 58 168Z" fill={a.baju} />
      {a.nomor && <text y="130" textAnchor="middle" fontFamily="sans-serif" fontWeight="700" fontSize="52" fill="#fff">{a.nomor}</text>}
      <g fill={a.baju}><Kepala jenis={a.kepala} /></g>
      {bawa && <g transform={`translate(${a.bawa === 'karung' ? 0 : (p.arah || 1) * 58} ${a.bawa === 'karung' ? 80 : 150})`}>{BARANG[a.bawa]}</g>}
    </g>
  );
}

function jam(mulai, tambah) {
  const [j, m, d] = mulai.split(':').map(Number);
  const s = Math.floor(j * 3600 + m * 60 + d + tambah);
  return [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join('.');
}

export default function Cctv({ video, nama }) {
  const [t, setT] = useState(0);
  const [putar, setPutar] = useState(() => !TENANG());
  const akhir = useRef(0);

  useEffect(() => {
    if (!putar) return undefined;
    let id;
    akhir.current = performance.now();
    const langkah = (kini) => {
      const beda = Math.max(0, Math.min(0.1, (kini - akhir.current) / 1000));
      akhir.current = kini;
      setT((x) => Math.min(video.durasi, x + beda));
      id = requestAnimationFrame(langkah);
    };
    id = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(id);
  }, [putar, video.durasi]);

  const habis = t >= video.durasi;
  useEffect(() => {
    if (habis) setPutar(false);
  }, [habis]);

  const waktu = jam(video.mulai, t * video.laju);
  return (
    <div className="cctv">
      <svg viewBox="0 0 640 440" role="img" aria-label={`Rekaman ${nama}, pukul ${waktu}`}>
        <defs>
          <pattern id="garis-cctv" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.6" fill="#000" opacity=".28" /></pattern>
          <radialGradient id="tepi-cctv" r=".75"><stop offset=".55" stopOpacity="0" /><stop offset="1" stopOpacity=".6" /></radialGradient>
        </defs>
        <g className="gambar-cctv">
          <image href={`/gambar/l-${video.latar}.svg`} width="640" height="440" />
          {video.sampai > t && (
            <path d="M412 160h40q0 34-14 40v10h10v10h-32v-10h10v-10q-14-6-14-40z" fill="#e8b04b" />
          )}
          {video.aktor.map((a, i) => <Sosok key={i} a={a} t={t} />)}
        </g>
        <rect width="640" height="440" fill="url(#garis-cctv)" />
        <rect width="640" height="440" fill="url(#tepi-cctv)" />
        {putar && <rect y={(t * 130) % 470 - 30} width="640" height="26" fill="#fff" opacity=".05" />}
        <circle cx="30" cy="34" r="9" fill={putar && t % 1 > 0.5 ? '#5a1410' : '#f0382b'} />
        <g fontFamily="monospace" fontWeight="700" fontSize="24" fill="#fff">
          <text x="48" y="42">REK</text>
          <text x="618" y="42" textAnchor="end">{waktu}</text>
        </g>
      </svg>
      <div className="kendali">
        <button
          className="tombol merah-isi"
          onClick={() => {
            bunyikan('tombolKaset');
            if (habis) setT(0);
            setPutar(!putar);
          }}
        >
          {putar ? 'Jeda' : habis ? 'Ulangi' : 'Putar'}
        </button>
        <input
          type="range"
          min="0"
          max={video.durasi}
          step="0.1"
          value={t}
          aria-label="Posisi rekaman"
          aria-valuetext={`Pukul ${waktu}`}
          onChange={(e) => { setPutar(false); setT(Number(e.target.value)); }}
        />
      </div>
    </div>
  );
}
