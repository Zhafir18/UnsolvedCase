import { useSyncExternalStore } from 'react';

// Efek suara dibuat langsung oleh browser (Web Audio), jadi tidak ada berkas yang diunduh.
const KUNCI = 'berkas-buntu-suara';
let nyala = true;
try {
  nyala = localStorage.getItem(KUNCI) !== 'mati';
} catch {
  /* penyimpanan diblokir */
}
const pendengar = new Set();

export function aturSuara(baru) {
  nyala = baru;
  try {
    localStorage.setItem(KUNCI, baru ? 'nyala' : 'mati');
  } catch {
    /* penyimpanan diblokir */
  }
  pendengar.forEach((f) => f());
}
export const useSuara = () =>
  useSyncExternalStore(
    (f) => {
      pendengar.add(f);
      return () => pendengar.delete(f);
    },
    () => nyala,
  );

let ctx;
let derau;
function siap() {
  const Konteks = window.AudioContext || window.webkitAudioContext;
  if (!nyala || !Konteks) return null;
  if (!ctx) {
    ctx = new Konteks();
    derau = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = derau.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// Desis pendek: dasar bunyi kertas, plastik, dan gesekan.
function desis(mulai, lama, nada, keras, akhir = nada, tajam = 0.9) {
  const t = ctx.currentTime + mulai;
  const s = ctx.createBufferSource();
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  s.buffer = derau;
  f.type = 'bandpass';
  f.Q.value = tajam;
  f.frequency.setValueAtTime(nada, t);
  f.frequency.exponentialRampToValueAtTime(akhir, t + lama);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(keras, t + lama * 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
  s.connect(f).connect(g).connect(ctx.destination);
  s.start(t, Math.random() * 0.5, lama + 0.05);
}
function nada(mulai, lama, dari, ke, keras, bentuk = 'sine') {
  const t = ctx.currentTime + mulai;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = bentuk;
  o.frequency.setValueAtTime(dari, t);
  o.frequency.exponentialRampToValueAtTime(ke, t + lama);
  g.gain.setValueAtTime(keras, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + lama + 0.02);
}

const BUNYI = {
  klik: () => nada(0, 0.05, 900, 500, 0.08, 'triangle'),
  laci: () => {
    desis(0, 0.45, 260, 0.5, 520, 1.4);
    nada(0.4, 0.14, 130, 60, 0.4);
    desis(0.4, 0.07, 1600, 0.25);
  },
  map: () => {
    desis(0, 0.18, 1400, 0.3, 700);
    desis(0.14, 0.12, 500, 0.3);
  },
  amplop: () => {
    desis(0.3, 0.28, 2200, 0.3, 4200);
    desis(0.8, 0.42, 3200, 0.28, 1500);
    desis(1.4, 0.2, 1200, 0.22, 700);
  },
  kertas: () => {
    desis(0, 0.16, 2600, 0.25, 1400);
    desis(0.1, 0.14, 1700, 0.18);
  },
  foto: () => {
    desis(0, 0.05, 4200, 0.4);
    desis(0.09, 0.07, 2600, 0.35);
  },
  balik: () => desis(0, 0.32, 700, 0.28, 2600),
  kantong: () => [0, 0.06, 0.13, 0.19, 0.27].forEach((t) => desis(t, 0.05, 4600 + Math.random() * 2400, 0.2)),
  tombolKaset: () => {
    nada(0, 0.05, 240, 90, 0.35, 'square');
    desis(0, 0.05, 2400, 0.35);
  },
  monitor: () => {
    nada(0, 0.12, 90, 1400, 0.05, 'sawtooth');
    desis(0.05, 0.25, 5200, 0.12);
  },
  cap: () => {
    nada(0.3, 0.2, 150, 45, 0.9);
    desis(0.3, 0.09, 700, 0.8);
  },
  benar: () => [392, 494, 587, 784].forEach((f, i) => nada(0.65 + i * 0.13, 0.5, f, f, 0.13, 'triangle')),
  salah: () => [220, 185].forEach((f, i) => nada(0.65 + i * 0.24, 0.45, f, f * 0.97, 0.15, 'triangle')),
};

export function bunyikan(nama) {
  try {
    if (siap()) BUNYI[nama]();
  } catch {
    /* browser tidak mendukung audio */
  }
}
