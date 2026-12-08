# Swiss Motion — Gaya ke-4 Bank Style Studio

> International Typographic Style dalam gerak: grid modular, satu typeface,
> satu warna sinyal, dan gerak setepat mesin cetak. Kertas datar, tinta hitam,
> dan satu warna sinyal — sisanya adalah grid.
> Inspirasi grammar: Lemo `swiss-motion` (grid modular, flush-left, kontras
> skala ekstrem, snap di ketukan, tanpa bounce/gradien/bayangan). Jangan copy
> komposisi poster historis tertentu, jangan pakai file font Helvetica/Akzidenz,
> jangan sebut institusi nyata. Cerita, susunan, dan angka dari brief kita.
> Ditambahkan 7 Des 2026 atas permintaan kamu — gaya ke-4 di bank, setelah
> 2.5D Pixel Art (lemo-hd2d), Claymotion, dan 3D Isometrik.

## 1. Essence, dan apa yang bukan

**Grafis 2D murni yang dianimasikan di atas grid.** Kertas datar, tinta hitam
dan bar, abu-abu sangat terang, dan **satu** warna sinyal jenuh. Setiap elemen
menempel di grid, setiap gerak mendarat di ketukan, tidak ada yang memantul.
Ketelitian dengan satu pengecualian: seluruh frame patuh pada sistem, sehingga
satu elemen yang tidak patuh menjadi karakter.

Kontras kuncinya: **kontras skala ekstrem** — angka raksasa di samping catatan
teknis kecil, bar tebal di samping garis tipis 1 px.

Bukan keynote (tanpa gradien, glow, atau render perangkat), bukan kinetic
typography video lirik (kata tidak terbang, berputar, atau memantul), bukan
visualisasi data (bar punya massa sebagai bentuk grafis, bukan sebagai jumlah
yang di-chart — kecuali grid yang memberi arti itu), bukan pastiche Bauhaus
dari bentuk primer, bukan clay (tanpa tekstur tanah liat / bekas jempol),
bukan pixel art (tanpa sprite / diorama 3D), bukan isometrik (tanpa kamera
ortografik / denah 3D).

## 2. Warna

- **Kertas, tinta, abu-abu, dan satu warna sinyal.** Hanya satu hal yang
  membawa warna sinyal; itu membuatnya jadi protagonis. Hanya dia yang boleh
  tidak tepat.
- Kertas: `#F2F0EA` (kertas hangat terang); kertas putih: `#FFFFFF`;
  tinta: `#111111`; abu-abu grid: `#D8D5CE` (garis) dan `#8A877F` (catatan kecil).
- **Warna sinyal (Studio): biru ultramarine `#1F3FFF`** — dipilih dari
  palet Lemo yang diizinkan (merah/oranye/ultramarine/hijau) supaya nyambung
  dengan biru Studio `#1f53b8`, tapi lebih jenuh sebagai satu-satunya sinyal.
  Jangan tambah warna sinyal kedua. Overprint diizinkan: tinta hitam di atas
  warna sinyal, teks putih di atas warna sinyal.
- Hero Pak Raka: namanya / nomornya yang membawa sinyal, dan figur
  biru sinyalnya — di gaya ini orang adalah angka dan label, TAPI
  tetap berupa figur (lihat §3a di bawah, koreksi kamu 7 Des 2026).

## 3a. Karakter — figur flat geometris di dalam sel grid

Koreksi kamu 7 Des 2026 ~22:16 WIB: visual harus menceritakan narasi,
jadi gaya ini TIDAK BOLEH tanpa karakter. Karakter Swiss adalah figur
flat geometris: kepala lingkaran kulit, rambut setengah lingkaran tinta,
badan kotak, lengan/kaki garis tebal (lineCap round), tangan lingkaran
kecil — tanpa bayangan, tanpa gradien, tanpa tekstur, tanpa wajah detail
(hanya 2 titik mata; Raka berkacamata 2 lingkaran).
- Tiap kru ada figur-nya di dalam sel grid 01-08 (bukan cuma nomor +
  nama): figur di kanan sel, nomor + nama di kiri sel.
- Warna beda per kru (pengecualian dari aturan 1 warna sinyal — hanya
  untuk membedakan orang): Raka biru sinyal `#1F3FFF` (paling menonjol),
  Sasa terakota, Dimas sage, Nala mustard, Ojan ungu, Tari pink,
  Gun teal gelap, Rini coklat.
- Pak Raka hero: figur besar (skala ~1.9) di kanan bawah, di depan,
  memegang kertas pesanan putih terangkat — dia yang menerima pesanan
  di scene 1, 8 kru di belakangnya di dalam grid.
- Gerakan karakter: snap dengan kurva yang sama seperti elemen lain
  (masuk snap di ketukan bersama isi selnya / bersama blok bawah),
  pose sederhana yang terbaca (Raka mengangkat kertas, kru berdiri).

## 3. Tipografi

- **Satu family untuk seluruh film**, neo-grotesque sans geometris
  (Archivo / Inter / sans-serif sistem), beberapa weight. Letter-spacing
  ~−2% pada ukuran ≥ 90 px. Headline boleh lowercase. Flush-left,
  ragged-right; semua di garis grid; white space besar adalah bagian layout.
- Angka raksasa **optically flush-left** (kurangi bearing kiri glyph).
- **Model teks gaya ini BELUM ditetapkan — 4 jenis teks Isometrik tidak
  berlaku di sini.** Koreksi kamu 7 Des 2026 ~22:10 WIB: 4 jenis teks
  (Judul nempel di scene, Callout card ease, Subtitle perkata MarginL/R=140
  maks 20 karakter MarginV=465, Watermark pojok bawah kanan) itu HANYA
  untuk gaya 3D Isometrik, BUKAN untuk semua gaya. Jangan terapkan model
  itu ke Swiss Motion. Model teks Swiss Motion yang beneran akan ditentukan
  kamu nanti, terpisah.
- Sementara itu, teks di preview ini memakai yang natural buat gaya Swiss:
  tipografi besar di grid, teks grafis datar sebagai bagian layout
  (judul flush-left, label sel grid, catatan teknis kecil) — tanpa subtitle
  perkata, tanpa callout card, tanpa watermark.
- Teks layar maksimal 6 kata untuk Judul.

## 4. Gerak

- **Hanya dua kurva:** snap presisi `cubic-bezier(.7,0,.2,1)` untuk semua
  kedatangan; linear untuk garis yang digambar dan untuk pengecualian.
  **Tanpa overshoot, tanpa spring, tanpa bounce.**
- **Durasi adalah nilai not** pada tempo film. Sebuah snap mulai satu nilai
  not lebih awal dan **mendarat di ketukan**.
- **Entrance adalah wipe atau clip-reveal, bukan fade:** kata naik keluar
  dari clip rect dari bawah baseline dan keluar ke atas; garis tumbuh
  sepanjang panjangnya; kertas muncul lewat wipe; angka besar naik dalam
  langkah eased ("satu modul sekali").
- **Penghapusan adalah knife cut:** garis tipis menyilang elemen, lalu elemen
  runtuh ke garis tengahnya.
- **Ripples berurutan menurut jarak** dari penyebabnya.
- **Pengecualian bergerak berbeda:** linear, tidak snap, mungkin berhenti
  di tengah jalan.
- Halus 30 fps, tanpa stepping — presisi digital, bukan handmade (kebalikan
  Claymotion yang stepped).

## 5. Kamera

- **Kamera 2D datar (matriks centre/scale/rotation), bukan kamera 3D.**
  Gerak hanya dengan ease snap dan hanya di ketukan.
- **Zoom-in per beat — aturan baru kamu 7 Des 2026 ~22:26 WIB:**
  "Setiap ganti scene beri gerakan zoom in ke objek. Contoh misal jelasin
  kerjanya Raka, kamera zoom in ke Raka." Aturan lama (locked spread +
  snap skala kecil 1,00→1,04 di akhir) DIGANTI aturan ini. Tiap ganti
  scene — atau ganti beat narasi di dalam satu scene — kamera zoom-in
  dengan snap curve ke objek yang sedang dibahas. Zoom bertahap per beat,
  bukan satu zoom terus-menerus; zoom harus terasa tapi tidak sampai objek
  keluar frame / pecah. Fokus zoom boleh digeser dari tengah objek supaya
  elemen penting lain (misal judul) tetap utuh di frame.
- Tabel zoom scene 1 (3 detik, diterapkan di `scene.html` via keyframe
  `camKeys`, transisi 0,35 detik snap curve):
  - Beat A 0,0–1,0: wide, seluruh grid (scale 1,00, fokus (360,640)).
  - Beat B 1,0–2,0: zoom ke sel 01 Raka (scale 1,50, fokus (250,425) —
    sengaja bukan tengah sel, supaya judul "SATU KALIMAT / MASUK" tetap
    utuh; sel 01 di sepertiga kiri, sel 02 Sasa ikut terlihat).
  - Beat C 2,0–3,0: zoom lebih dekat ke hero Raka + kertasnya (scale
    1,90, fokus (540,950) — di atas hero supaya dia duduk di 2/3 bawah
    frame, kaki tidak terpotong, kertas terangkat tetap di frame).
  - Transisi B→C adalah pan cepat (snap) melintasi frame — diizinkan
    sebagai hard pan. Bar sinyal bawah digeser masuknya dari 1,6 ke
    2,0 detik supaya muncul bersamaan dengan beat C (selama beat B area
    bawah ada di luar frame).
- Gerakan yang BOLEH: locked spread (sebab kiri → akibat kanan); hard pan
  satu halaman/kolom; rotasi 90° lalu berhenti; pull-out ke dinding artefak;
  push ke satu modul (zoom skala 2D); grid meluas melewati halaman; split
  frame ke sel-sel sama besar; scroll vertikal lewat satu kolom.
- Gerakan yang DILARANG: perspektif / dolly 3D, tilt / orbit bebas,
  dissolve / fade panjang, bounce.
- Framing: semua di garis grid; elemen sinyal boleh di luar grid hanya saat
  dia menjadi pengecualian. Transisi adalah wipe, knife cut, gerak kamera,
  dan re-flow — bukan dissolve.

## 6. Native moves (pakai yang ceritanya butuh)

- **Grid berarti sesuatu.** Kolom dan baris menjadi kuantitas (ruangan,
  jam, lantai, langkah). Di Studio: 8 sel grid = 8 ruangan/kru.
- **Snap = ketukan.** Setiap kedatangan adalah bunyi perkusi. Cocok untuk
  daftar langkah / hitung mundur.
- **Programme.** Aturan diterapkan satu-satu ke satu artefak, lalu programme
  yang sama menghasilkan banyak artefak.
- **Kontras skala ekstrem.** Elemen raksasa sebagai chapter card di samping
  catatan kecil. Cocok untuk angka / statistik.
- **Pengecualian.** Satu elemen melanggar grid, linear dan tidak snap.
- **Knife cut.** Elemen dihapus oleh garis. Cocok untuk pemotongan / revisi.
- **Re-flow.** Yang lain mengatur ulang di sekitar perubahan, yang terdekat
  dulu.

## 7. Pitfalls — jangan lakukan ini

- Terlalu banyak kolom tipis → terlihat seperti chart; pakai modul lebih
  sedikit dan lebih lebar.
- Komposisi "lebih bagus" yang tidak jelas lebih bagus → satu diagonal kuat,
  elemen sinyal lebih besar, bleeds, type di atas warna. Sekadar miring saja
  tidak cukup.
- Rotasi dan pelabelan sekaligus → terlihat seperti noise; putar, tahan,
  baru tambah label.
- Bar yang bergabung menunjukkan sambungan setelah rotasi → overdraw 1 px.
- Elemen yang berbagi matriks kamera bocor ke shot lain → gambar hanya saat
  di layar.
- Onset visual jatuh di antara frame → flicker; letakkan onset visual di
  frame utuh.
- Gradien, bayangan, glow, partikel, grain → dilarang di gaya ini.
- Bounce / overshoot / spring → dilarang; hanya snap curve dan linear.
- Dua warna sinyal → hanya satu. Warna kedua membunuh protagonis.

## 8. Engine — PENTING

Gaya ini **jalan di mesin 2D Studio (Canvas JS + `render.mjs`)**, BUKAN
Three.js/WebGL — karena Swiss Motion adalah grafis datar 2D, bukan dunia 3D.
Itu keputusan sadar, bukan keterbatasan: kamera 3D / bayangan / tekstur
justru melanggar gaya ini.

- Proyek: `root repostyles/swiss-motion/scene.html`
  (canvas 2D murni, deterministik fungsi `?t=`, tanpa `Date.now()`).
- Render: `node studio/skills/studio/scripts/render.mjs --scene
  styles/swiss-motion/scene.html --out styles/swiss-motion/preview-scene1.mp4
  --fps 30 --duration 3 --width 720 --height 1280`, dengan
  `CHROME_PATH=<path-ke-chrome-headless-shell>`.
- Biaya render di VM ini: ringan (canvas 2D, tanpa WebGL) — scene 1
  (3 detik, 90 frame) sekitar 1 menit.
- Tanpa suara/musik di cut pertama; VO/musik butuh tier voice/music Lemo
  (belum dipasang).

## Preview yang sudah dites

- `preview-scene1.mp4` — scene 1 (0–3 detik), 720x1280, terverifikasi ffprobe.
- `stills/` — frame awal/tengah/akhir, dicek visual.

## Catatan render (diisi saat verifikasi)

- Render pertama 7 Des 2026 ~22:10 WIB: preview 3 detik ter-render (ffprobe
  720x1280, 30 fps, tepat 3,000000 detik) — TAPI memakai model teks
  Isometrik secara keliru (callout card "8 KRU", subtitle perkata
  MarginV=465, watermark). Koreksi kamu 22:10 WIB: model teks itu HANYA
  untuk Isometrik.
- Render ulang 7 Des 2026 ~22:12 WIB (terkoreksi): callout card, subtitle
  perkata, dan watermark DIHAPUS dari scene; teks hanya tipografi besar di
  grid (judul, label sel 01-08, catatan teknis). ffprobe: 720x1280, H.264,
  30 fps, 90 frame, tepat 3,000000 detik, 92 KB; render ~45 detik (canvas
  2D, tanpa WebGL). Frame 0/45/89 diekstrak dari MP4 dan dicek visual:
  frame 0 grid + header sudah ada (bukan kertas kosong), frame tengah
  judul penuh + sel 01-05 snap satu-satu, frame akhir 8 sel lengkap
  (08 biru sinyal) + bar sinyal + angka "8" raksasa, tidak ada frame
  hitam/kosong, tidak ada lagi subtitle/callout/watermark Isometrik.
- Cacat yang ditemukan dan diperbaiki saat cek: (1) callout card tertutup
  strip subtitle — sudah tidak relevan, keduanya dihapus; (2) sel yang baru
  mulai snap terbaca sebagai garis tipis — border sel kini digambar utuh
  dulu, isinya yang di-wipe; (3) subjudul + elemen bawah muncul di t=0 —
  diberi timing snap 0,55 / 1,6 / 2,0 detik; (4) frame 0 hampir kosong —
  grid kini penuh dari t=0 (grid adalah sistem, bukan entrance).
- Batasan jujur: frame tengah (t=1,5) area bawah masih kosong (elemen bawah
  baru masuk 1,6-2,0 detik) — itu ritme snap yang disengaja, tapi 0,5 detik
  pertama bagian bawah memang sepi. Bar hitam atas penuh dari t=0 (dipakai
  gridP yang kini = 1) — seharusnya wipe 0-0,4 detik, tapi terbaca sebagai
  garis header, jadi dibiarkan. Tanpa suara/musik; baru scene 1 (3 detik).
- Render ulang 7 Des 2026 ~22:20 WIB (karakter ditambahkan, koreksi kamu):
  tiap sel grid kini berisi figur flat kru-nya (kepala lingkaran, badan
  kotak, lengan/kaki garis tebal, warna beda per kru, Raka biru sinyal +
  kacamata + kertas terangkat) + Pak Raka hero besar di kanan bawah
  memegang kertas. Preview lama di-backup ke
  `preview-scene1-v1-tanpa-karakter.mp4`. ffprobe: 720x1280, 30 fps,
  tepat 3,000000 detik. Frame 0/45/89 dicek visual: karakter ada di
  tiap frame (sel 01-05 di tengah, 8 sel + hero di akhir), narasi
  scene 1 terbaca (Raka + kertas + 8 kru di belakangnya), tetap datar
  geometris Swiss. Typo "SATU PROGRAMME" diperbaiki jadi "SATU PROGRAM".
  Batasan: figur sel kecil (~50 px, mata hanya 2 titik — terbaca
  sebagai orang, bukan wajah detail); kacamata hero Raka di skala besar
  menyatu seperti kacamata hitam (2 lingkaran berdempetan).
- Render ulang 7 Des 2026 ~22:30 WIB (zoom-in per beat, aturan kamu):
  kamera 2D kini zoom bertahap per beat — Beat A wide scale 1,00;
  Beat B zoom ke sel 01 Raka scale 1,50 fokus (250,425); Beat C zoom ke
  hero Raka + kertas scale 1,90 fokus (540,950); transisi 0,35 detik snap
  curve; bar sinyal digeser masuknya 1,6→2,0 detik (bersamaan beat C).
  Preview lama (tanpa zoom) di-backup ke
  `preview-scene1-v2-karakter-tanpa-zoom.mp4`. ffprobe: 720x1280, H.264,
  30 fps, 90 frame, tepat 3,000000 detik. Frame 0/45/89 (`checks-mp4-v3/`)
  dicek visual: frame 0 wide grid + header (judul/sel baru masuk 0,4);
  frame tengah zoom terasa — sel 01 Raka besar di sepertiga kiri, judul
  "SATU KALIMAT / MASUK" utuh, sel 02 Sasa + 05 Ojan terlihat; frame akhir
  hero Raka besar di 2/3 bawah frame, kertas terangkat terbaca, kaki utuh,
  bar sinyal melintang. Tidak ada frame hitam/kosong.
  Cacat yang ditemukan dan diperbaiki saat cek: render pertama beat B
  fokus di tengah sel 01 (scale 1,55) memotong judul di kanan ("KALI" /
  "MASU" terpotong) — fokus digeser ke (250,425), scale 1,50, judul utuh.
  Batasan jujur: frame tengah sel 03 Dimas terpotong di tepi kanan (sel
  tetangga, bukan subjek — wajar saat zoom); frame akhir hampir seluruhnya
  kertas kosong di atas/bawah hero (angka "8" raksasa + catatan teknis
  keluar frame kiri — beat C memang hanya tentang Raka + kertas); transisi
  B→C adalah pan cepat melintasi frame (snap 0,35 detik) — terasa seperti
  lompatan, bukan gerakan halus, tapi itu hard pan yang diizinkan gaya ini.

- Render scene 2, 7 Des 2026 ~23:03 WIB (kamu: "Lanjut 3 detik lagi"):
  `scene2.html` + `preview-scene2.mp4` terpisah (scene 1 tidak ditimpa).
  Grid 8 sel: hanya sel 01 menyala berisi Claude membungkuk di meja +
  laptop layar biru; sel 02-08 kosong abu-abu gelap (nomor + nama abu-abu
  + "—", tanpa figur). Bawah: angka "1" raksasa + "ORANG SENDIRIAN" +
  jam dinding 02:00. Kamera: Beat A wide 0,0–1,4 (diperpanjang dari 1,0
  supaya judul "CLAUDE SENDIRIAN" terbaca utuh — cek visual pertama
  menunjukkan judul tidak pernah utuh kalau zoom mulai 1,0), Beat B
  1,4–2,3 zoom sel 01 scale 1,55, Beat C 2,3–3,0 zoom Claude scale 2,10.
  ffprobe: 720x1280, H.264, 30 fps, 90 frame, tepat 3,000000 detik.
  Frame n=0/30/45/89 dicek visual: narasi "sendirian" terbaca (1 sel
  menyala vs 7 kosong, angka "1", jam 02:00), zoom terasa, tidak ada
  frame hitam/kosong. Batasan: frame t=0 hampir kosong (seperti scene 1);
  judul terpotong di beat B/C (sengaja); gerakan mengetik statis.
