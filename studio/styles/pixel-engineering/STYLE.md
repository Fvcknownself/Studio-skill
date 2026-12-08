# Pixel Engineering

> Explainer mesin pixel art ala @engineeredwithin1 ("How does a drill work",
> reel 28 detik, 281,2rb likes, 27 Nov 2026): benda dibongkar lapis demi
> lapis — cross-section, exploded view, x-ray — sambil HUD menghitung
> angkanya live. Satu pertanyaan per langkah, satu jawaban per potongan.
>
> Sumber grammar: reel Instagram
> https://www.instagram.com/reel/DgNncIuxUZg/ (thumbnail dilihat langsung +
> tontonan penuh lewat browser). Jangan copy bor, angka, atau teks reel
> itu — grammar-nya saja yang dipakai; benda, cerita, dan angka dari
> brief sendiri.

## 1. Essence

**Satu mesin, dibongkar di depan mata.** Latar navy gelap, benda utama
digambar pixel besar dengan shading blok sederhana, dan di setiap langkah
satu lapisan dibuka: potongan melintang memperlihatkan isi, exploded view
menguraikan komponen sepanjang satu sumbu, x-ray membuat bodi tembus
pandang sementara mesinnya tetap jalan. HUD di atas layar tidak pernah
pergi: label kecepatan, grafik batang, dan counter digital menghitung
angka yang sedang dibahas — angka adalah buktinya, bukan hiasan.

Kontras kuncinya: **gelap vs kuning sinyal** — latar navy nyaris hitam,
benda dan HUD kuning menyala, satu aksen merah untuk klaim paling berani.

**Visualnya 3D meskipun pixel.** Denah studio adalah diorama 3D:
8 ruangan sebagai blok 3D bertekstur pixel (voxel / sprite pixel di
ruang 3D, tekstur pixel-art prosedural via canvas, nearest-neighbour),
karakter sebagai sprite/figur pixel 3D di dalam diorama, cahaya dan
bayangan nyata (lampu praktis hangat vs ambient dingin), kamera high 3/4
yang dolly-in per beat. Cross-section / exploded view / x-ray terasa 3D:
blok terurai sepanjang satu sumbu, panel depan merosot, dinding jadi
tembus pandang.

Bukan 16-bit Pixel RPG (tanpa dialog box / PARTY / system window game,
tanpa framebuffer terindeks — pixel di sini adalah sprite dan tekstur
pixel di ruang 3D, bukan di LUT palet), bukan blueprint (garis biru
teknik tanpa warna dan tanpa HUD), bukan video produk nyata (tidak ada
rekaman — semua adegan digambar), bukan infografik statis (komponen
harus bergerak: berputar, terurai, mengebor).

**Bedanya dari hd-2d (2.5D Pixel Art):** mesin dan kamera 3D-nya sama
(diorama + sprite pixel + cahaya nyata + tilt-shift ringan), tapi
grammar-nya engineering, bukan RPG: HUD atas (label kecepatan + grafik
batang + counter digital) + plakat hazard + banner klaim merah +
cross-section / exploded view / x-ray — BUKAN chapter card serif +
dialogue box + PARTY.

## 2. Warna

- **Latar:** navy gelap `#0E1430` (utama), navy lebih gelap `#0B0F24`
  (sudut/bawah), pola titik/grid kuning redup `#3A3416` di atasnya.
- **Benda utama:** kuning sinyal `#F5C518`, hitam `#111111`, abu-abu
  logam `#8A8FA3` (terang) / `#4A4E63` (gelap).
- **Isi mesin:** tembaga/oranye `#E86A1C`, merah motor/planet `#D92B1F`,
  biru magnet S + sel baterai `#2E6FD8`, hijau PCB `#2FA36B`,
  cokelat dinding/balok logam `#7A4A22`.
- **Teks/HUD:** putih/krem `#F5EFD8`, kuning `#FFD21F`, merah spanduk
  `#D92B1F`, emas bingkai industrial `#C9A227`.
- **Percikan api:** putih `#FFFFFF` + kuning `#FFD21F` + oranye `#E86A1C`,
  berbentuk piksel.
- Satu warna sinyal utama (kuning); merah hanya untuk klaim/banner,
  biru hanya untuk isi listrik/magnet.

## 3. Tipografi

Model teks gaya ini ditentukan per gaya — **bukan** model teks Isometrik
(Judul nempel di scene, Callout card ease, Subtitle perkata MarginL/R=140
maks 20 karakter MarginV=465, Watermark pojok bawah kanan hanya untuk
Isometrik). Yang berlaku di sini adalah model teks natural reel ini:

- **Judul:** plakat krem `#F5EFD8` dengan border garis hazard
  kuning-hitam di kiri-kanan, huruf pixel tebal kapital, kata kunci
  merah. 1 plakat, 2 baris, di sepertiga atas.
- **Banner klaim:** spanduk merah `#D92B1F` di bawah plakat judul,
  teks putih kapital 1 baris. Hanya saat ada angka yang layak dibanggakan.
- **Judul langkah:** spanduk tiap langkah + nomor langkah dalam lingkaran
  merah (1–5): selalu berbentuk pertanyaan kapital, 1 baris.
- **Label komponen:** huruf kapital kecil + garis penunjuk/panah ke
  komponen ("MAGNET", "SUN GEAR", "PLANETS", "JAWS", "BIT", "BATTERY").
- **HUD:** label kecepatan kotak kuning/hitam kiri atas, counter digital
  5 digit kanan atas, grafik batang vertikal di tengah.
- **Watermark:** kecil "@fvcknownself", di area HUD, bukan di tengah frame.
- Teks layar maksimal 6 kata untuk Judul, 1 baris untuk banner klaim.

## 4. Gerak

- **Komponen bergerak, kamera 3D dolly-in per beat.** Roda gigi
  berputar, cincin torsi berputar, komponen bergeser/terurai sepanjang
  satu sumbu, pegas meregang, percikan api beterbangan (piksel, posisi
  stepped deterministik).
- **Angka bergerak:** counter digital naik/turun mengikuti yang dibahas;
  grafik batang vertikal terisi sesuai angka.
- **Gerakan stepped ala pixel:** tidak ada motion blur, tidak ada easing
  halus pada komponen — potongan langsung, langkah tegas.
- **Ritme:** tiap langkah = 1 pertanyaan, 1 potongan, 1 angka. Jangan
  tumpuk 2 potongan dalam 1 langkah.

## 5. Kamera

- **Kamera 3D high 3/4, dolly/pan per beat — bukan scale 2D.** Kamera
  melihat ke bawah ke diorama (elevasi ~30–35°), bergerak sepanjang
  spline monoton antar key dengan easeInOutCubic, tanpa overshoot.
  Framing vertikal 720x1280.
- **Zoom-in per beat:** tiap ganti scene/beat, kamera zoom-in (dolly)
  ke objek yang dibahas. Transisi 0,35 detik. Zoom harus terasa tapi
  tidak sampai objek keluar frame / pecah.
- Tabel zoom preview scene 1 (3 detik) — denah 2 kolom × 4 baris
  (LOBI di depan-kanan) supaya komposisi vertikal terisi:
  - Beat A 0,0–1,0: wide, seluruh diorama — kamera (0, 14, 19),
    lihat (0, 0,8, 0).
  - Beat B 1,0–2,0: dolly-in ke Raka + mesin, exploded view jalan —
    kamera (1,5, 8,5, 16), lihat (2,0, 0,6, 4,6).
  - Beat C 2,0–3,0: close-up Raka + kertas + ruangan LOBI —
    kamera (0,5, 5,5, 12,5), lihat (2,2, 0,9, 5,0),
    label penunjuk "RAKA — KEPALA STUDIO" + "LOBI".
- HUD + plakat + banner + caption adalah screen-space: tidak kena
  kamera 3D.

## 6. Native moves

- **Cross-section.** Potong benda, perlihatkan isi: motor (rotor +
  kumparan + magnet N/S), kopling (pegas + cincin bernomor).
- **Exploded view.** Uraikan komponen keluar dari bodi sepanjang satu
  sumbu: roda gigi planet + pembawa + ring gear; chuck (jaws + bit +
  cincin + pegas). Tiap komponen tetap di jalurnya, tidak beterbangan acak.
- **X-ray.** Bodi tembus pandang sementara mesinnya tetap jalan:
  sel baterai, PCB, kabel, motor, roda gigi — semua terlihat sekaligus.
- **HUD counter.** Counter digital 5 digit + grafik batang vertikal yang
  terisi sesuai angka; label kecepatan kiri ("REAL SPEED", "512x SLOW",
  "128x SLOW", "32x SLOWER", "16x SLOWER", "4x SLOWER", "2x SLOWER").
  Angka naik = bukti, bukan hiasan.
- **Satu pertanyaan per langkah.** Judul langkah selalu berbentuk
  pertanyaan ("WHAT SPINS IT?" → "APA YANG MEMUTARNYA?").
- **Klaim angka.** Banner merah untuk angka yang layak dibanggakan.

## 7. Transisi + Efek Visual

- **Hard cut / snap cut dominan antar langkah** — adegan berubah total
  tanpa frame peralihan (misal WHAT SPINS IT? 256x SLOW RPM 00060
  langsung ke WHY GEARS? 64x SLOW RPM 00240; WHY GEARS? langsung ke
  WHAT HOLDS THE BIT? 16x SLOW RPM 00960; WHAT POWERS IT?/ALL TOGETHER
  langsung ke klimaks x-ray RPM 7680). RPM + faktor pelambatan melonjak
  tidak kontinu di titik itu (240→960). Tidak pernah tertangkap frame
  fade/dissolve/iris/wipe antar langkah.
- **Geser horizontal / slide hanya di batas loop** kartu akhir ↔ kartu
  judul: di frame judul, tepi kanan selalu tampak selarik panel kartu
  akhir mengintip (panel navy berbingkai kuning, potongan teks "FO… /
  CON… / LIK…" dari FOLLOW FOR MORE CONTENT LIKE THIS). Arah geser
  tidak terkonfirmasi — jangan diklaim.
- **Di dalam langkah: bukan cut, tapi animasi** komponen bergeser/terurai
  sepanjang sumbu. Spanduk merah interstitial ("TOO FAST TO SEE",
  "TOO TIGHT? IT SLIPS", "ALL TOGETHER", "256 TURNS A SECOND") muncul
  sebagai kartu yang dipotong keras, lalu dipotong keras kembali ke
  mekanisme — snappy, bukan fade.
- **Ritme: cepat dan snappy**, tiap langkah beberapa detik, potongan
  abrupt, tanpa fade/dissolve pelan. Satu-satunya gerakan yang relatif
  mengalir adalah geser horizontal di batas loop, itu pun singkat.

**Efek visual per scene (reel):**

- Judul: percikan api piksel kuning-putih di ujung mata bor saat
  menyentuh dinding logam cokelat berbolt; busur garis putus-putus
  kuning; grafik batang RPM terisi + counter MOTOR RPM 15360; panel
  FOLLOW mengintip di tepi kanan.
- Langkah 1: lingkaran sorotan putih muncul pada kumparan/magnet saat
  komponen diperkenalkan; elips orbit putih putus-putus mengelilingi
  motor; label COIL + MAGNET garis penunjuk; N merah / S biru; rotor
  berputar; RPM 00015→00030→00060, pelambatan 1024x→512x→256x.
- Langkah 2: lingkaran sorotan putih pada SUN GEAR; exploded view —
  pembawa planet merah, roda gigi planet, ring gear bergeser terpisah
  sepanjang sumbu horizontal; pembawa planet X/Y merah berputar; label
  PLANETS, SUN GEAR, RING GEAR; 16x STRONGER; RPM 00120→00240.
- Langkah 3: cincin torsi kuning bernomor berputar; pegas melingkar di
  sekitar poros; counter FORCE 1→3 garis penunjuk; spanduk TIGHTER
  SPRING = MORE FORCE; RPM 00480, 32x SLOWER.
- Langkah 4: close-up bor + spanduk TOO FAST TO SEE; chuck terurai —
  JAWS menjepit BIT, cincin oranye, pegas; chuck berputar/zoom-in
  virtual memenuhi frame; adegan TOO TIGHT? IT SLIPS — rahang
  membuka/selip saat FORCE 3, RPM 3840, percikan api.
- Langkah 5: x-ray seluruh bor — 5 sel baterai biru, PCB hijau, kabel
  merah/hijau/kuning, motor pink/abu-abu, roda gigi; label BATTERY;
  RPM 3840.
- ALL TOGETHER + klimaks: komponen menyatu jadi bor utuh kuning-hitam,
  lalu kembali x-ray saat mengebor, percikan api beterbangan, RPM 1920
  (8x SLOWER)→3840→7680 (2x FASTER!), grafik batang RPM terisi makin tinggi.
- Penutup: close-up mata bor memasang sekrup ke balok kuning berbolt,
  spanduk 256 TURNS A SECOND, REAL SPEED / MOTOR RPM 15360.

**Efek berulang jadi ciri khas:** (a) percikan api tiap kali mata bor
menyentuh logam; (b) lingkaran sorotan putih / elips orbit putih tiap
kali komponen baru diperkenalkan; (c) HUD atas persisten (label
kecepatan + grafik batang RPM + counter digital yang terus naik seiring
langkah); (d) spanduk judul langkah bernomor 1–5 + spanduk merah momen
khusus; (e) garis putus-putus kuning sebagai penanda orbit/gerakan putar.

## 8. Audio

**Terverifikasi:** ada audio, dilabeli Instagram "Audio asli". **Tanpa
voice-over / tanpa narasi lisan** — seluruh penjelasan disampaikan lewat
teks di layar. Musik + efek suara saja (transkripsi otomatis 28 detik
hanya mendeteksi "Music"). Caption reel: `#satisfyingsounds`.

**Belum terverifikasi — jangan diklaim:** tempo/BPM/instrumen musik;
apakah potongan adegan / perubahan RPM / munculnya teks jatuh tepat di
ketukan musik (audio mengikuti visual) atau gerakan visual yang mengikuti
irama musik (visual mengikuti audio); efek suara per aksi (bunyi bor saat
mengebor, klik saat angka berubah, denting saat komponen terurai);
perubahan tempo/energi antar langkah. Untuk memastikan butuh file audio
asli / analisis waveform.

**Rekomendasi desain audio untuk gaya ini (bukan observasi reel):**
musik latar bertempo tetap sebagai alas + SFX per aksi yang sinkron
dengan potongan hard cut (klik saat counter berubah, denting logam saat
komponen terurai, deru saat bor mengebor, gesekan singkat saat percikan).
Karena ritme visualnya hard cut yang snappy, SFX dipasang tepat di titik
potong.

## 9. Pitfalls

- Menjelaskan tanpa membongkar: kalau tidak ada cross-section /
  exploded view / x-ray, ini bukan gaya ini — itu cuma pixel art biasa.
- Dua potongan dalam satu langkah → penonton bingung; 1 langkah =
  1 pertanyaan = 1 potongan = 1 angka.
- Angka di HUD tidak berubah mengikuti yang dibahas → HUD jadi hiasan mati.
- Teks penjelasan panjang di layar → penjelasan lewat potongan + label,
  bukan paragraf.
- Gradien halus / bloom / motion blur → hancurkan pixel-nya; semua
  gradasi harus blok warna / dither.
- Voice-over → gaya ini tanpa VO; teks di layar yang menjelaskan.
- Copy bor / angka / teks reel (18V, 15360 RPM, "HOW DOES A DRILL
  WORK?") → benda, cerita, dan angka dari brief sendiri.

## 10. Engine

Gaya ini **jalan di mesin Lemo `core/render` (Three.js/WebGL + post
tilt-shift/bloom)**, bukan di mesin 2D Studio — visualnya 3D meskipun
pixel (diorama 3D, sprite pixel di ruang 3D, cahaya/bayangan nyata).

- Proyek: `<folder-proyek>/pixel-engineering-3d/`
  (`index.html`, `main.js`, `build.sh`, `TREATMENT.md`; modul
  `px.js`/`kit.js`/`post_ts.js`/`fx.js`/`crew.js` — pola proyek Lemo:
  `window.READY`, `window.render(t)` deterministik, `window.DUR`,
  `window.TEXTS(t)`). HUD + plakat + banner + caption = overlay 2D
  screen-space (canvas `#ov`), tidak kena kamera 3D.
- Dunia 3D: denah 2 kolom × 4 baris (LOBI depan-kanan), 8 ruangan blok
  3D bertekstur pixel prosedural (nearest-neighbour) + plakat nama +
  garis hazard + jendela menyala; karakter hero sprite pixel 3D
  (biru `#1f53b8`, berkacamata, kertas terangkat tangan kiri) + 7 kru
  mini di dalam ruangan; lampu praktis hangat vs ambient dingin;
  exploded view (blok terurai sepanjang sumbu Z, atap terangkat, panel
  depan meluncur maju), cross-section (panel depan LOBI merosot ke
  lantai), x-ray (dinding ruangan lain tembus pandang di beat C).
- Render: `./build.sh` dari folder proyek (atau
  `node core/render/video.mjs <proyek> --fps 30 --workers 2
  --size 720x1280 --out styles/pixel-engineering/preview-scene1.mp4`),
  dengan `LEMO_ANGLE=swiftshader`,
  `PLAYWRIGHT_CHROME=<path-ke-chrome-headless-shell>`.
- Biaya render di VM ini: **3 detik (90 frame) = 9 menit 2 detik**
  (2 workers swiftshader, ~6 detik/frame). Film 15 detik ≈ 45 menit
  di VM ini; di mesin bergpu jauh lebih cepat.
- Tanpa suara/musik di cut pertama; musik + SFX diputuskan setelah
  verifikasi audio (§8).

## Preview

- `preview-scene1.mp4` — scene 1 (0–3 detik), 720x1280, 30 fps, tepat
  3,000000 detik, 90 frame, ~2,29 MB, terverifikasi ffprobe.
- `checks-mp4-3d/` (`f_01..03.png`) — frame 0/45/89 diekstrak dari MP4
  dan dicek visual langsung. `stills/` di folder proyek
  (`t_0.jpg`, `t_1.5.jpg`, `t_2.9.jpg`).
- Topik preview: storyboard demo scene 1 ("Satu kalimat masuk, delapan
  ruangan langsung kerja.") dalam grammar reel: HUD "1 KALIMAT" + grafik
  batang + counter "KRU 00000→00008", plakat hazard "SATU KALIMAT /
  MASUK", banner merah "8 RUANGAN: LEBIH CEPAT", 8 ruangan sebagai blok
  mesin yang terurai (exploded view) di beat B, karakter hero memegang
  kertas terangkat, label penunjuk "RAKA — KEPALA STUDIO" + "LOBI",
  percikan api piksel, caption bawah 2 baris.
- Frame 0: plakat + HUD counter 00000 + wide diorama, 8 ruangan +
  plakat nama terbaca, kedalaman + bayangan nyata terasa. Frame 45:
  zoom-in terasa, counter 00008, exploded view (atap terangkat, celah
  antar baris menyala oranye, panel depan meluncur maju), karakter hero
  kertas terangkat + mini karakter mengintip di LOBI + percikan api.
  Frame 89: label "LOBI" + "RAKA / KEPALA STUDIO" utuh + garis
  penunjuk, karakter close-up kertas utuh, cross-section (panel depan
  LOBI merosot, mini karakter + meja + lampu hangat di dalam terlihat),
  ruangan lain x-ray (dinding tembus pandang). Tidak ada frame
  hitam/kosong.
- Batasan: kacamata karakter hero masih terbaca seperti kacamata hitam
  (2 lensa kotak berdempetan); label "LOBI" beat C menyentuh tepi kiri
  frame beberapa piksel (teksnya utuh terbaca); sepertiga bawah frame
  beat B/C cukup kosong (platform + tanah gelap — caption menempati
  area itu); dari sudut high 3/4, baris belakang lebih banyak terlihat
  atapnya daripada dinding depannya; tanpa suara/musik (audio gaya ini
  belum terverifikasi, lihat §8); baru scene 1, scene 2–4 belum dibuat.
