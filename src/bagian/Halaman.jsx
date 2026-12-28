import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usap, useUkuran } from '../ukuran.js';
import { bunyikan } from '../suara.js';

const JARAK = 32;
const TINGGI_NAVIGASI = 52;

function Navigasi({ ref, kini, jumlah, pindah, tersembunyi }) {
  return (
    <div ref={ref} className="navigasi" style={tersembunyi ? { display: 'none' } : undefined}>
      <button type="button" aria-label="Halaman sebelumnya" disabled={kini === 0} onClick={() => pindah(-1)}>‹</button>
      <span role="status">{kini + 1} dari {jumlah}</span>
      <button type="button" aria-label="Halaman berikutnya" disabled={kini >= jumlah - 1} onClick={() => pindah(1)}>›</button>
    </div>
  );
}

// Isi yang lebih tinggi dari ruangnya dibagi menjadi halaman memakai kolom CSS, jadi tidak perlu digulir.
export function Lembaran({ kolom = 1, className = '', children }) {
  const luar = useRef(null);
  const jendela = useRef(null);
  const isi = useRef(null);
  const nav = useRef(null);
  const [{ jumlah, langkah }, setUkur] = useState({ jumlah: 1, langkah: 0 });
  const [halaman, setHalaman] = useState(0);
  const kini = Math.min(halaman, jumlah - 1);

  useLayoutEffect(() => {
    const ukur = () => {
      const [j, i, n] = [jendela.current, isi.current, nav.current];
      n.style.display = 'none';
      i.style.height = '';
      i.style.columnFill = 'balance';
      const w = j.clientWidth;
      let hasil = { jumlah: 1, langkah: w + JARAK };
      if (i.offsetHeight > j.clientHeight + 1) {
        n.style.display = '';
        i.style.columnFill = 'auto';
        i.style.height = `${Math.max(40, j.clientHeight)}px`;
        hasil = { jumlah: Math.max(1, Math.ceil((i.scrollWidth + JARAK - 4) / (w + JARAK))), langkah: w + JARAK };
      }
      setUkur((u) => (u.jumlah === hasil.jumlah && u.langkah === hasil.langkah ? u : hasil));
    };
    ukur();
    const o = new ResizeObserver(ukur);
    o.observe(luar.current);
    o.observe(luar.current.parentElement);
    const gambar = (e) => e.target.tagName === 'IMG' && ukur();
    const l = luar.current;
    l.addEventListener('load', gambar, true);
    let hidup = true;
    document.fonts?.ready.then(() => hidup && ukur());
    return () => {
      hidup = false;
      o.disconnect();
      l.removeEventListener('load', gambar, true);
    };
  }, [children, kolom]);

  const pindah = (d) => {
    const ke = Math.min(jumlah - 1, Math.max(0, kini + d));
    if (ke !== kini) bunyikan('kertas');
    setHalaman(ke);
  };

  return (
    <div ref={luar} className={`lembaran ${className}`} {...usap(pindah)}>
      <div
        ref={jendela}
        className="lembaran-jendela"
        onFocus={(e) => {
          // Tab ke tombol di halaman lain ikut membuka halamannya.
          jendela.current.scrollLeft = 0;
          const x = e.target.getBoundingClientRect().left - isi.current.getBoundingClientRect().left;
          if (jumlah > 1) setHalaman(Math.floor(x / langkah + 0.01));
        }}
      >
        <div ref={isi} className="lembaran-isi" style={{ columnCount: kolom, columnGap: JARAK, transform: kini ? `translateX(${-kini * langkah}px)` : undefined }}>
          {children}
        </div>
      </div>
      <Navigasi ref={nav} kini={kini} jumlah={jumlah} pindah={pindah} />
    </div>
  );
}

function susun(n, w, h, minW, minH) {
  let baik = null;
  for (let k = 1; k <= n; k++) {
    const [cw, ch] = [w / k, h / Math.ceil(n / k)];
    if (cw < minW || ch < minH) continue;
    const nilai = Math.min(cw / minW, ch / minH);
    if (!baik || nilai > baik.nilai) baik = { nilai, cw, ch, k, per: n };
  }
  if (baik) return baik;
  const k = Math.max(1, Math.floor(w / minW));
  const b = Math.max(1, Math.floor((h - TINGGI_NAVIGASI) / minH));
  return { k, per: k * b, cw: w / k, ch: (h - TINGGI_NAVIGASI) / b };
}

// Menyusun barang sebesar mungkin supaya muat di ruangnya. Kalau terlalu banyak, dibagi per halaman.
export function Kisi({ jumlah: n, minW, minH, maxW, maxH, fokus = 0, className, children }) {
  const [ref, { w, h }] = useUkuran();
  const [halaman, setHalaman] = useState(0);
  const { k, per, cw, ch } = susun(Math.max(1, n), w, h, minW, minH);
  const total = Math.max(1, Math.ceil(n / per));
  const kini = Math.min(halaman, total - 1);
  const pindah = (d) => {
    const ke = Math.min(total - 1, Math.max(0, kini + d));
    if (ke !== kini) bunyikan('kertas');
    setHalaman(ke);
  };

  // Barang susulan yang baru datang langsung diperlihatkan.
  useEffect(() => {
    if (w) setHalaman(Math.floor(fokus / per));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, per, w > 0]);

  const lebar = Math.min(maxW, cw - 14);
  const tinggi = Math.min(maxH, ch - 16);
  return (
    <div ref={ref} className={className} {...usap(pindah)}>
      {w > 0 && (
        <div className="kisi" style={{ gridTemplateColumns: `repeat(${Math.min(k, n)}, ${Math.min(cw, maxW + 34)}px)`, gridAutoRows: `${Math.min(ch, maxH + 30)}px`, '--lebar': `${lebar}px`, '--tinggi': `${tinggi}px` }}>
          {Array.from({ length: Math.min(per, n - kini * per) }, (_, i) => children(kini * per + i, i))}
        </div>
      )}
      {total > 1 && <Navigasi kini={kini} jumlah={total} pindah={pindah} />}
    </div>
  );
}
