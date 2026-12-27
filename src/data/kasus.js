// Data kasus. Jenis bukti: 'amplop' (isi teks, boleh ada foto), 'foto', dan 'benda' (kantong bukti atau kaset).
// Jawabannya ada di jawaban.json, dengan "id" yang sama.
export const KASUS = [
  {
    id: "lukisan",
    level: "Mudah",
    judul: "Tujuh Menit Gelap",
    tanya: "Siapa yang mengambil lukisan?",
    cerita: "Lukisan \"Senja di Muara\" lenyap dari gudang rumah lelang saat listrik padam, 21.00 sampai 21.07. Jadwal pemadaman sudah diumumkan ke semua staf.",
    orang: [
      {
        id: "damar",
        nama: "Damar",
        kerja: "kurator",
        alibi: "\"Saya di lobi sepanjang pemadaman.\""
      },
      {
        id: "sinta",
        nama: "Sinta",
        kerja: "juru lelang",
        alibi: "\"Saya tidak meninggalkan panggung.\""
      },
      {
        id: "bayu",
        nama: "Bayu",
        kerja: "teknisi",
        alibi: "\"Saya sudah pulang sebelum lampu mati.\""
      },
      {
        id: "wulan",
        nama: "Wulan",
        kerja: "resepsionis",
        alibi: "\"Saya tidak beranjak dari meja. Ada fotonya.\""
      }
    ],
    bukti: [
      {
        jenis: "amplop",
        nama: "Log pintu gudang",
        body: "20.14  Satpam masuk. Lukisan masih ada.\n20.16  Satpam keluar.\n20.58  Kartu KURATOR masuk.\n21.06  Kartu KURATOR keluar.\n\nKunci pintu memakai baterai cadangan."
      },
      {
        jenis: "foto",
        nama: "Panggung, 21.03",
        foto: "panggung"
      },
      {
        jenis: "amplop",
        nama: "Laporan lobi",
        body: "Kamera lobi rusak malam itu. Meja depan menyerahkan satu foto sebagai gantinya.\n\nTerlihat: satu orang di meja resepsionis.\nDamar tidak terlihat.",
        foto: "lobi"
      },
      {
        jenis: "amplop",
        nama: "Struk parkir",
        body: "Kendaraan: BAYU (TEKNISI)\nMasuk   17.02\nKeluar  20.31\n\nTidak ada catatan masuk kembali."
      },
      {
        jenis: "amplop",
        nama: "Jadwal teknisi",
        body: "16.00  Perbaiki engsel pintu gudang\n18.30  Cek mikrofon panggung\n20.08  Uji lampu darurat lobi, lampu utama dimatikan 4 menit\n20.30  Pulang"
      },
      {
        jenis: "benda",
        nama: "Kartu akses",
        benda: "kartu",
        body: "Kartu akses KURATOR.\n\nBuku titipan barang:\n20.25  dititipkan pemiliknya\n21.40  diambil pemiliknya\n\nAlasan: jas pinjaman tidak bersaku."
      },
      {
        jenis: "benda",
        nama: "Rekaman telepon",
        benda: "kaset",
        body: "Telepon umum lobi ke layanan listrik\n21.01 sampai 21.05\n\nPetugas: \"Dengan siapa?\"\nPenelepon: \"Damar, rumah lelang. Lampunya lama? Di sini gelap, tidak ada orang yang bisa saya tanyai.\""
      },
      {
        jenis: "benda",
        nama: "Obeng",
        benda: "obeng",
        body: "Ditemukan di lantai, tepat di depan pintu gudang.\nGagang bertanda \"B\".\n\nTidak ada bekas congkelan di pintu."
      },
      {
        jenis: "amplop",
        nama: "Surat tagihan",
        body: "Kepada: SINTA\n\nCicilan Anda sudah menunggak tiga bulan. Mohon dilunasi sebelum akhir pekan ini."
      },
      {
        jenis: "foto",
        nama: "Gudang, 21.15",
        foto: "gudang"
      },
      {
        jenis: "amplop",
        nama: "Pesan Damar",
        body: "Kepada seorang teman, dua hari sebelumnya:\n\n\"Aku tidak rela lukisan itu jatuh ke tangan pembeli mana pun. Kalau bisa, kubawa pulang saja.\""
      },
      {
        jenis: "amplop",
        nama: "Buku paket",
        body: "19.40  Dua kotak katalog, dari percetakan\n21.25  Payung tamu, dikirim ke hotel\n21.30  Tabung karton 90 cm, pengirim tidak ditulis, diserahkan oleh meja depan"
      }
    ]
  },
  {
    id: "kereta",
    level: "Sedang",
    judul: "Penumpang Gerbong 4",
    tanya: "Siapa yang membawa kabur permata?",
    cerita: "Harun, kurir permata, naik kereta malam pukul 22.00. Saat kereta tiba pukul 05.10, kursinya kosong dan kopernya hilang. Kereta tidak berhenti di tengah jalan.",
    orang: [
      {
        id: "harun",
        nama: "Harun",
        kerja: "kurir",
        alibi: "\"Saya korban, bukan pencuri.\""
      },
      {
        id: "rini",
        nama: "Rini",
        kerja: "kondektur",
        alibi: "\"Sejak 01.30 saya bersama masinis.\""
      },
      {
        id: "galih",
        nama: "Galih",
        kerja: "penumpang 4B",
        alibi: "\"Saya tidur. Bangun-bangun kursi sebelah kosong.\""
      },
      {
        id: "joko",
        nama: "Joko",
        kerja: "petugas restorasi",
        alibi: "\"Restorasi tutup, saya tidur sampai pagi.\""
      }
    ],
    bukti: [
      {
        jenis: "amplop",
        nama: "Daftar penumpang",
        body: "4A  Harun\n4B  Galih\n5C  \"H. Santosa\", tunai, dibeli hari itu juga\n\nPetugas loket: pembeli 5C bertopi, wajahnya tidak terlihat."
      },
      {
        jenis: "foto",
        nama: "Kursi 4A, 01.20",
        foto: "kursi"
      },
      {
        jenis: "amplop",
        nama: "Catatan kondektur",
        body: "23.40  4A terisi. 4B terisi. 5C kosong.\n01.15  4A kosong. 4B tidur. 5C terisi, bertopi.\n01.30  Rini masuk kabin masinis.\n05.20  Rini keluar kabin. Dibenarkan masinis."
      },
      {
        jenis: "amplop",
        nama: "Data kurir",
        body: "Nama: HARUN\nMasa kerja: 11 tahun\nMembawa: satu koper merah berisi permata",
        foto: "kurir"
      },
      {
        jenis: "amplop",
        nama: "Polis asuransi",
        body: "Isi: satu koper permata\nNilai: tiga kali harga pasar\nDibuat: enam hari sebelum perjalanan\nPenerima manfaat: HARUN"
      },
      {
        jenis: "foto",
        nama: "Peron tujuan, 05.10",
        foto: "peron"
      },
      {
        jenis: "foto",
        nama: "Kru malam itu",
        foto: "kru"
      },
      {
        jenis: "amplop",
        nama: "Surat pembeli",
        body: "Kepada Harun,\n\nSesuai kontrak, barang wajib diasuransikan tiga kali harga pasar atas nama pembawa. Tanpa itu, pesanan kami batalkan."
      },
      {
        jenis: "benda",
        nama: "Kesaksian Harun",
        benda: "kaset",
        body: "\"Ada yang mengetuk kursi saya, katanya ada telepon di belakang. Saya ikut. Sesudah itu gelap.\n\nWaktu pintunya dibuka orang, sudah pagi. Leher saya kedinginan.\""
      },
      {
        jenis: "benda",
        nama: "Kunci bagasi",
        benda: "kunci",
        body: "Kunci gudang bagasi, gerbong 7.\nDitemukan di bak cuci restorasi.\n\nGudang terkunci dari luar saat Harun ditemukan pukul 06.00.\nPemegang kunci: semua kru."
      },
      {
        jenis: "amplop",
        nama: "Nota restorasi",
        body: "23.10  Mi goreng, 4B\n00.10  Dua teh, 4A dan 4B\n00.40  Tutup\n05.45  Buka kembali. Seharusnya 05.00."
      },
      {
        jenis: "benda",
        nama: "Topi hitam",
        benda: "topi",
        body: "Ditemukan di tempat sampah stasiun tujuan.\n\nLabel di dalamnya:\n\"CADANGAN 2, CUCI DI DEPO\""
      },
      {
        jenis: "amplop",
        nama: "Pesan Galih",
        body: "Dikirim 22.40:\n\n\"Orang di sebelahku bawa koper permata. Nilainya gila. Kalau hilang, aku yang pertama dicurigai, haha.\""
      },
      {
        jenis: "amplop",
        nama: "Laporan stasiun",
        body: "05.10  Satu orang turun dari gerbong 5, langsung ke pintu keluar.\n05.14  Pintu gerbong 4 macet. Penumpang 4B dibantu keluar.\n05.25  Kondektur melapor ada penumpang hilang."
      }
    ]
  },
  {
    id: "hotel",
    level: "Sulit",
    judul: "Surat dari Kamar 12",
    tanya: "Siapa yang mengetik dan menaruh surat wasiat palsu?",
    cerita: "Hotel tua ditutup setelah pemiliknya wafat. Pada 13 Maret, surat wasiat ditemukan di kamar 12. Isinya memberikan hotel kepada Lukman. Anehnya, surat itu bertanggal 14 Maret.",
    orang: [
      {
        id: "lukman",
        nama: "Lukman",
        kerja: "keponakan",
        alibi: "\"Saya di luar kota saat surat itu muncul.\""
      },
      {
        id: "nira",
        nama: "Nira",
        kerja: "notaris",
        alibi: "\"Malam itu saya rapat sampai pukul 23.00.\""
      },
      {
        id: "tomo",
        nama: "Tomo",
        kerja: "penjaga malam",
        alibi: "\"Malam itu saya di gerbang.\""
      },
      {
        id: "selvi",
        nama: "Selvi",
        kerja: "mantan resepsionis",
        alibi: "\"Saya tidak pernah kembali sejak hotel tutup.\""
      },
      {
        id: "satrio",
        nama: "Satrio",
        kerja: "agen properti",
        alibi: "\"Saya cuma menjual gedung, bukan mengetik surat.\""
      }
    ],
    bukti: [
      {
        jenis: "amplop",
        nama: "Surat wasiat",
        body: "14 Maret\n\nDengan ini hotel beserta isinya saya serahkan kepada keponakan saya, Lukman.\n\n(tanda tangan)\n\nCatatan lab: setiap huruf \"a\" tercetak sedikit lebih tinggi."
      },
      {
        jenis: "foto",
        nama: "Meja resepsionis",
        foto: "kalender"
      },
      {
        jenis: "amplop",
        nama: "Log kunci kamar 12",
        body: "11 Mar  19.10 sampai 19.25  Tomo, cek pipa bocor\n12 Mar  22.05 sampai 22.20  paraf tidak terbaca\n13 Mar  09.00  surat ditemukan\n\nKode kotak kunci diketahui keluarga, staf lama, dan notaris."
      },
      {
        jenis: "amplop",
        nama: "Tiket bus Lukman",
        body: "Kursi 3A dan 3B\nBerangkat  12 Mar 18.00\nKembali    13 Mar 11.00\n\nKondektur bus: kedua kursi terisi sampai tujuan.\n\nTulisan di baliknya:\n\"Untuk S. Bagianmu 30% kalau hotel laku.\""
      },
      {
        jenis: "amplop",
        nama: "Contoh ketikan",
        body: "Mesin kantor notaris: semua huruf rata.\nMesin rumah Lukman: huruf \"e\" tersumbat tinta.\nMesin meja resepsionis: huruf \"a\" naik sedikit."
      },
      {
        jenis: "amplop",
        nama: "Agenda rapat notaris",
        body: "12 Mar, Gedung Melati\n20.00  Dibuka, daftar hadir\n21.45  Istirahat dan makan malam\n22.45  Sesi kedua\n23.00  Ditutup, daftar pulang\n\nPeserta wajib memakai tali pengenal biru.\nDari hotel tua: lima menit berjalan kaki."
      },
      {
        jenis: "amplop",
        nama: "Laporan kamar 12",
        body: "Lantai berdebu tebal. Hanya ada satu rangkaian jejak baru dari pintu ke ranjang.",
        foto: "kamar"
      },
      {
        jenis: "foto",
        nama: "Gerbang hotel, 22.10",
        foto: "gerbang"
      },
      {
        jenis: "foto",
        nama: "Pesta pernikahan",
        foto: "nikah"
      },
      {
        jenis: "benda",
        nama: "Sepatu hak",
        benda: "sepatu",
        body: "Ditemukan di loker lama milik Selvi.\nUkuran 40.\n\nAda sarang laba-laba utuh di dalamnya."
      },
      {
        jenis: "amplop",
        nama: "Nota tukang sepatu",
        body: "13 Mar, 08.10\n\nSepatu hak, ukuran 37\nBersihkan debu tebal\nGanti tumit bulat\n\nTagih ke: Jalan Kenanga 8"
      },
      {
        jenis: "amplop",
        nama: "Wasiat resmi",
        body: "Dibuat 2 Februari\nDisimpan oleh: Kantor Notaris NIRA, Jalan Kenanga 8\n\nHotel diserahkan kepada seluruh mantan karyawan.\n\nJika muncul wasiat lain, hotel dilelang sampai sengketa selesai."
      },
      {
        jenis: "amplop",
        nama: "Peserta lelang",
        body: "Objek: hotel tua\n\nPT Kenanga Delapan, uang muka dibayar 10 Maret\n\nBelum ada peserta lain."
      },
      {
        jenis: "benda",
        nama: "Lembar 13 Maret",
        benda: "lembar",
        body: "Terselip di bawah mesin ketik resepsionis.\n\nDilipat rapi, tidak kusut. Seperti disimpan, bukan dibuang."
      },
      {
        jenis: "benda",
        nama: "Kesaksian Tomo",
        benda: "kaset",
        body: "\"Sekitar pukul sepuluh ada yang lewat pintu samping. Gelap, saya tidak lihat wajahnya.\n\nSaya kira orang kantor. Ada tali biru di lehernya.\""
      },
      {
        jenis: "amplop",
        nama: "Surat Selvi",
        body: "Kepada Lukman, Januari:\n\n\"Gaji terakhirku belum dibayar. Kalau hotel itu jatuh ke tanganmu, aku akan menagih sampai ke mana pun.\""
      }
    ]
  }
];
