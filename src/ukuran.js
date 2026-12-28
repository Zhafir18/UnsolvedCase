import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';

export function useMedia(tanya) {
  return useSyncExternalStore(
    (kabari) => {
      const m = window.matchMedia(tanya);
      m.addEventListener('change', kabari);
      return () => m.removeEventListener('change', kabari);
    },
    () => window.matchMedia(tanya).matches,
  );
}

// Ukuran bagian dalam sebuah elemen, ikut berubah kalau jendelanya berubah.
export function useUkuran() {
  const ref = useRef(null);
  const [ukuran, setUkuran] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const ukur = () => {
      const { clientWidth: w, clientHeight: h } = ref.current;
      setUkuran((u) => (u.w === w && u.h === h ? u : { w, h }));
    };
    ukur();
    const o = new ResizeObserver(ukur);
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, ukuran];
}

// Usapan jari ke samping untuk pindah halaman.
export function usap(pindah) {
  let awal = null;
  return {
    onTouchStart: (e) => { awal = [e.touches[0].clientX, e.touches[0].clientY]; },
    onTouchEnd: (e) => {
      if (!awal) return;
      const dx = e.changedTouches[0].clientX - awal[0];
      const dy = e.changedTouches[0].clientY - awal[1];
      awal = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) pindah(dx < 0 ? 1 : -1);
    },
  };
}
