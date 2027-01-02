# Berkas Buntu

Permainan detektif di browser. Pilih level, buka amplop, periksa foto dan barang bukti, lalu tunjuk pelakunya.

Dibuat dengan Vite dan React, tanpa backend. Progres dan catatan pemain disimpan di browser masing-masing (`localStorage`).

## Menjalankan di komputer

```bash
npm install
npm run dev
```

## Deploy ke Vercel

Di Vercel, pilih **Add New > Project**, impor repo ini, lalu klik **Deploy**. Vite terdeteksi otomatis, tidak ada variabel lingkungan yang perlu diisi. Setelah itu, setiap push ke `main` dideploy otomatis.

## Kalau alamat website berganti

Ubah alamat `https://unsolvedcase-silk.vercel.app` di `index.html`, supaya pratinjau link saat dibagikan tetap muncul.

## Menambah atau mengubah kasus

- `src/data/kasus/<id>.json`: cerita, tersangka, dan barang bukti. Nama bukti dalam satu kasus tidak boleh sama.
- Kasus sulit bisa memakai `tahap` di tiap bukti (bukti susulan) dan `soal` (pertanyaan tambahan, jawabannya di `jawaban.json`). `jalan` dan `bersih` di `jawaban.json` mengisi layar kronologi. `petunjuk` di `jawaban.json` berisi tiga petunjuk, dari samar ke jelas. Naikkan `versi` kalau ceritanya ditulis ulang.
- `src/data/index.js`: daftar dan urutan kasus di tiap level.
- `src/data/jawaban.json` (bocoran): pelaku, bukti kunci, kronologi, dan petunjuk jebakan.
- `src/data/foto.js`: foto beserta tulisan di baliknya.
- `npm run cek`: memeriksa kelengkapan semua kasus. Ini juga berjalan otomatis sebelum setiap build.
- `public/gambar`: `f-` untuk foto, `p-` untuk potret tersangka, `o-` untuk benda, `l-` untuk gambar awal CCTV.
- `public/video`: rekaman CCTV, masing-masing dalam MP4 dan WebM.
- `public/suara`: rekaman kaset, satu berkas per kasus. Suaranya buatan komputer.

Jenis bukti: `amplop`, `foto`, `benda` (tambahkan `rekaman` untuk kaset), dan `video` (rekaman CCTV).

Jawaban disamarkan saat build, tetapi tanpa backend tetap bisa dibongkar oleh yang berniat.

## Kredit

Tokoh di potret, foto, dan video dirender dari model 3D [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (lisensi MIT, lihat `LISENSI-ROCKETBOX.md`). Semua tokoh dan ceritanya fiksi.
