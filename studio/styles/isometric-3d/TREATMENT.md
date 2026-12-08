# Treatment — 3D Isometrik, Scene 1 (tes 3 detik)

Gaya: 3D Isometrik (gaya ke-3 bank Studio). Topik: sama seperti storyboard demo Studio —
satu kalimat masuk, delapan ruangan langsung kerja. Bahasa di layar: Indonesia.
Durasi tes ini: 3 detik, 720x1280, 30fps. Tanpa suara/musik.

## Logline
Satu kalimat pesanan masuk ke lobi studio; kamera isometrik melihat seluruh
lantai studio sebagai diorama miniatur — Pak Raka di depan memegang kertas
pesanan, delapan kru berbaris di delapan petak ruangan di belakangnya.

## Tiga struktur kandidat

1. **Diorama denah (dipilih).** Satu lantai studio dilihat isometrik dari atas 3/4:
   petak-petak 8 ruangan tersusun 4x2, tiap petak 1 kru + 1 warna, Pak Raka besar
   di depan tengah memegang kertas. Kamera hanya zoom ortografik masuk.
   Kelebihan: sudut isometrik langsung terbaca, "8 ruangan" terlihat harfiah
   sebagai denah, 1 shot cukup untuk 3 detik.
2. **Turntable satu ruangan.** Kamera memutar 90° mengelilingi 1 ruangan lobi.
   Kelebihan: menunjukkan 3D-nya. Kekurangan: 8 ruangan tidak terlihat, rotasi
   90° dalam 3 detik terlalu cepat dan membingungkan.
3. **Zoom dari peta ke orang.** Mulai wide seluruh denah, zoom ortografik ke
   Pak Raka sampai close. Kelebihan: dramatis. Kekurangan: di 3 detik, zoom
   sejauh itu membuat petak ruangan tidak sempat terbaca.

Pilihan: **(1) Diorama denah**, dengan zoom ortografik pelan sebagai satu-satunya
gerakan kamera (frustum 11,5 → 9,5, easeInOutCubic, + pan lateral kecil).
Tidak ada dolly/push-in perspektif — itu melanggar isometrik.

## Shot (3 detik)
- t=0: wide — seluruh denah 8 petak + Pak Raka + dinding belakang + pintu STUDIO.
- t=1,5: zoom berjalan — petak dan kru membesar, Pak Raka makin dominan.
- t=3: close-ish — Pak Raka + 2 baris kru terbaca, dialog lengkap.
- HUD 2D (bukan bagian dunia): judul "SATU KALIMAT MASUK / DELAPAN RUANGAN
  KERJA" di plakat atas, dialog typewriter "Satu kalimat masuk, delapan
  ruangan langsung kerja." di bawah, nama "PAK RAKA".

## Set & karakter
- Set: lantai diorama 5,5 x 4 (petak kayu + petak warna), 2 dinding belakang
  dipotong rendah (tinggi 2,2) supaya tidak menutupi isi ruangan, pintu STUDIO
  di dinding belakang, 1 meja + 1 lampu + 1 tanaman sebagai properti.
- Karakter: low-poly bersih, tanpa wajah (ala isometric-picture-book: orang
  adalah diagram), badan kotak/silinder flatShading, kepala bulat, topi/rambut
  sederhana. Pak Raka: biru #1f53b8, paling tinggi (1,5), pegang kertas putih.
  8 kru: tinggi 0,9, masing-masing 1 warna berbeda, 1 per petak.
- Cahaya: 1 directional hangat + hemisphere, bayangan lembut PCFSoft.
  Material: MeshStandardMaterial flatShading, roughness ~0,9, tanpa tekstur.
