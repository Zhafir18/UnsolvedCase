import { FOTO } from '../data/foto.js';

export default function GambarBukti({ b }) {
  if (b.jenis === 'foto') return <img src={FOTO[b.foto].src} alt="" draggable="false" />;
  if (b.jenis === 'video') return <img src={`/gambar/l-${b.video.berkas}.webp`} alt="" draggable="false" />;
  if (b.jenis === 'benda') return <img className="utuh" src={`/gambar/o-${b.benda}.webp`} alt="" draggable="false" />;
  return <span className="pin-amplop" aria-hidden="true" />;
}
