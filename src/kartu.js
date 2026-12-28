import { NAMA_PANGKAT, catatan, kataBintang } from './pangkat.js';

const muatGambar = (src) =>
  new Promise((ya, tidak) => {
    const g = new Image();
    g.onload = () => ya(g);
    g.onerror = tidak;
    g.src = src;
  });

function bungkus(c, teks, lebar) {
  const baris = [];
  let kini = '';
  for (const kata of teks.split(' ')) {
    const coba = kini ? `${kini} ${kata}` : kata;
    if (kini && c.measureText(coba).width > lebar) {
      baris.push(kini);
      kini = kata;
    } else kini = coba;
  }
  return [...baris, kini];
}

// Kartu hasil 1080 x 1350. Tidak pernah memuat nama pelaku supaya aman dibagikan.
export async function buatKartu(kasus, pangkat) {
  const potret = await Promise.all(kasus.orang.map((o) => muatGambar(`/gambar/p-${o.id}.webp`)));
  await Promise.all(['600 60px Oswald', "600 34px 'IBM Plex Sans'", '600 50px Caveat'].map((f) => document.fonts.load(f)));
  const k = document.createElement('canvas');
  k.width = 1080;
  k.height = 1350;
  const c = k.getContext('2d');
  c.fillStyle = '#4a2f1d';
  c.fillRect(0, 0, 1080, 1350);
  c.fillStyle = '#a87a48';
  c.fillRect(36, 36, 1008, 1278);
  c.fillStyle = 'rgba(120, 78, 40, .5)';
  for (let y = 46; y < 1310; y += 18) for (let x = 46; x < 1040; x += 18) c.fillRect(x, y, 3, 3);

  c.save();
  c.translate(540, 690);
  c.rotate(-0.012);
  c.shadowColor = 'rgba(0, 0, 0, .5)';
  c.shadowBlur = 40;
  c.shadowOffsetY = 18;
  c.fillStyle = '#faf5e8';
  c.fillRect(-440, -560, 880, 1130);
  c.shadowColor = 'transparent';

  c.textAlign = 'center';
  c.fillStyle = '#8c1c13';
  c.font = "600 32px 'IBM Plex Sans'";
  c.fillText(`Berkas Buntu, level ${kasus.level.toLowerCase()}`, 0, -475);
  c.fillStyle = '#221d15';
  c.font = '600 74px Oswald';
  const judul = bungkus(c, kasus.judul, 780);
  judul.forEach((b, i) => c.fillText(b, 0, -375 + i * 88));

  const n = potret.length;
  const s = Math.min(170, 800 / n - 16);
  const y0 = -165;
  potret.forEach((g, i) => {
    const x = (i - (n - 1) / 2) * (s + 14);
    c.fillStyle = '#fff';
    c.fillRect(x - s / 2 - 7, y0 - 7, s + 14, s + 14);
    c.drawImage(g, x - s / 2, y0, s, s);
  });

  c.save();
  c.translate(0, 130);
  c.rotate(-0.07);
  c.strokeStyle = c.fillStyle = '#1f5c36';
  c.lineWidth = 9;
  c.strokeRect(-240, -58, 480, 112);
  c.font = '600 66px Oswald';
  c.fillText('KASUS DITUTUP', 0, 23);
  c.restore();

  c.fillStyle = '#b3261e';
  c.font = '92px sans-serif';
  c.fillText(kataBintang(pangkat.bintang), 0, 300);
  c.fillStyle = '#221d15';
  c.font = '600 64px Oswald';
  c.fillText(NAMA_PANGKAT[pangkat.bintang], 0, 385);
  c.font = "400 34px 'IBM Plex Sans'";
  c.fillText(catatan(pangkat), 0, 438);
  c.fillStyle = '#1f2f57';
  c.font = '600 54px Caveat';
  c.fillText('Bisakah Anda memecahkannya?', 0, 515);
  c.restore();

  c.lineWidth = 5;
  c.strokeStyle = c.fillStyle = '#c4271b';
  c.beginPath();
  c.moveTo(110, 100);
  c.lineTo(975, 90);
  c.stroke();
  for (const [x, y] of [[110, 100], [975, 90]]) {
    c.beginPath();
    c.arc(x, y, 17, 0, 7);
    c.fill();
  }
  c.fillStyle = '#fff';
  c.textAlign = 'center';
  c.font = "600 30px 'IBM Plex Sans'";
  c.fillText(window.location.host, 540, 1303);
  return k;
}

export const jadiBerkas = (kanvas, nama) =>
  new Promise((ya, tidak) => kanvas.toBlob((b) => (b ? ya(new File([b], nama, { type: 'image/png' })) : tidak(new Error('kartu kosong'))), 'image/png'));
