# Pixel Engineering — Style Prompt

> Explainer mesin pixel art 3D: satu benda dibongkar lapis demi lapis di depan mata (cross-section, exploded view, x-ray) sementara HUD menghitung angka yang sedang dibahas, live. Satu pertanyaan per langkah, satu potongan, satu angka.
> Referensi (grammar saja): reel @engineeredwithin1 "How does a drill work" (28 detik, 27 Nov 2026), https://www.instagram.com/reel/DgNncIuxUZg/ — ambil cara membongkar, HUD, dan ritme langkahnya. Jangan copy bor, angka, teks, atau tata letak reel itu, dan jangan sebut namanya di film. Detail observasi ada di DEMO.md.

## 1. Essence, and what it is not

Lima ciri yang membuat satu frame langsung terbaca sebagai gaya ini:

1. **Satu benda, dibongkar.** Subjek film (mesin, alat, sistem) digambar besar di tengah dengan shading blok sederhana; tiap langkah membuka satu lapisan.
2. **Gelap vs kuning sinyal.** Latar navy nyaris hitam, benda dan HUD kuning menyala, satu aksen merah untuk klaim paling berani.
3. **Angka adalah bukti.** HUD persisten (label kecepatan, grafik batang, counter digital) menghitung angka yang sedang dibahas dan berubah tiap langkah. Satu adegan membuktikan satu hal; angka HUD hanya tampil kalau relevan dengan hal itu dan ada dasarnya (dari brief atau terverifikasi) — bukan angka dekoratif.
4. **Pixel di ruang 3D.** Benda berupa voxel / sprite pixel bertekstur prosedural (nearest-neighbour) di adegan 3D dengan cahaya dan bayangan nyata; kamera high 3/4.
5. **Komponen bergerak.** Roda gigi berputar, blok terurai sepanjang satu sumbu, pegas meregang, percikan api piksel beterbangan.
6. **Satu take, tanpa cut.** Kamera tidak pernah memotong; tiap pergantian adegan adalah gerakan zoom (masuk, keluar, atau menembus komponen), dan detail boleh turun sampai skala mikro bila mekanismenya butuh.
7. **Detail mengikuti skala.** Dari jauh siluet dan proporsi jelas, bukan sekadar kotak dan silinder; dari dekat sambungan, ketebalan casing, material, dan titik putar kelihatan; di mikro, detail yang bekerja berupa bentuk 3D, bukan cuma tekstur.

Bukan 16-bit Pixel RPG (tanpa dialog box / PARTY / system window, tanpa framebuffer terindeks: pixel di sini adalah sprite dan tekstur di ruang 3D, bukan LUT palet). Bukan 2.5D Pixel Art / hd-2d (mesin dan kamera 3D-nya sama, tapi grammar-nya engineering: HUD + plakat hazard + banner klaim + cross-section / exploded / x-ray, bukan chapter card serif + dialogue box + PARTY). Bukan blueprint (garis biru teknik tanpa warna dan HUD). Bukan video produk nyata (semua digambar). Bukan infografik statis (komponen harus bergerak).

## 2. Materials & rendering

- **Dunia 3D.** Diorama dengan benda utama sebagai blok / voxel bertekstur pixel prosedural lewat canvas, sampling nearest-neighbour. Karakter (jika ada) sprite atau figur pixel 3D di dalam diorama, tidak pernah gambar 2D di atasnya.
- **Detail per skala** (cara membangun benda di tiap jarak kamera):
  - **Dari jauh:** siluet dan proporsi harus jelas — penonton langsung tahu bendanya apa, bukan sekadar kotak dan silinder. Bentuk keseluruhan mengikuti benda aslinya.
  - **Saat dekat:** sambungan, ketebalan casing, material, dan titik putar kelihatan. Bagian yang bergerak dibuat sebagai komponen terpisah, supaya geraknya masuk akal (berputar pada porosnya, bergeser pada jalurnya, bukan seluruh bodi yang bergerak).
  - **Saat mikro:** detail yang bekerja dibuat sebagai bentuk 3D, bukan cuma tekstur — misalnya gigi burr yang menyentuh biji kopi harus benar-benar ada sebagai geometri. Goresan halus dan keausan permukaan cukup pakai tekstur, supaya render tidak boros.
- **Cahaya.** Lampu praktis hangat vs ambient dingin, bayangan nyata. Gradasi cahaya dikuantisasi jadi blok warna atau dither.
- **Post.** Tilt-shift ringan dan grade boleh. Tanpa gradien halus, motion blur, atau bloom lebar: bloom hanya sebagai glow kecil yang dikuantisasi di sekitar percikan dan lampu.
- **Yang menempel pada dunia (3D):** benda, komponen, percikan api, lampu, garis hazard, label nama pada benda.
- **Yang screen-space (overlay 2D, tidak kena kamera):** HUD, plakat judul, banner klaim, spanduk langkah, label komponen dengan garis penunjuk, watermark.
- **Tiga pembongkaran asli gaya ini:**
  - Cross-section: panel depan merosot / dipotong, isi terlihat.
  - Exploded view: komponen meluncur keluar sepanjang SATU sumbu, tiap komponen tetap di jalurnya.
  - X-ray: bodi tembus pandang, mesin di dalam tetap jalan.

## 3. Colour logic

- Satu warna sinyal: **kuning**. Merah hanya untuk klaim / banner dan angka paling berani. Biru hanya untuk isi listrik / magnet. Hijau hanya PCB.
- Latar navy gelap dengan pola titik / grid kuning redup. Benda utama kuning-hitam-abu logam; isi mesin boleh tembaga, merah, biru, hijau sesuai peran.
- Teks dan HUD: krem / putih, kuning, merah spanduk, emas bingkai.
- Percikan api: putih + kuning + oranye, berbentuk piksel.
- Contoh palet (contoh, bukan wajib): latar `#0E1430` / `#0B0F24`, grid `#3A3416`; kuning `#F5C518` / `#FFD21F`; hitam `#111111`; logam `#8A8FA3` / `#4A4E63`; tembaga `#E86A1C`; merah `#D92B1F`; biru `#2E6FD8`; hijau `#2FA36B`; cokelat `#7A4A22`; krem `#F5EFD8`; emas `#C9A227`.

## 4. Type & subtitles

Model teks gaya ini sendiri (bukan model Isometrik: tanpa subtitle perkata, tanpa watermark pojok kanan bawah).

- **Judul:** plakat krem dengan border hazard kuning-hitam kiri-kanan, huruf pixel tebal kapital, kata kunci merah. 1 plakat, 2 baris, sepertiga atas, maksimal 6 kata.
- **Banner klaim:** spanduk merah di bawah plakat judul, teks putih kapital, 1 baris. Hanya bila ada angka yang layak dibanggakan.
- **Judul langkah:** spanduk + nomor langkah dalam lingkaran merah (1–5), selalu berbentuk pertanyaan kapital, 1 baris.
- **Label komponen:** kapital kecil + garis penunjuk / panah ke komponen.
- **HUD:** label kecepatan kotak kuning/hitam kiri atas; counter digital 5 digit kanan atas; grafik batang vertikal di tengah. Angka HUD hanya tampil kalau relevan dengan hal yang dibuktikan adegan itu dan ada dasarnya (dari brief atau terverifikasi) — jangan tempel angka dekoratif.
- **Watermark:** "@fvcknownself" kecil di area HUD, bukan di tengah frame.
- Penjelasan lewat potongan + label, bukan paragraf. Tahan teks sesuai aturan baca: ≥ 1,8 dtk.

## 5. Motion quality

- **Stepped.** Tanpa motion blur dan tanpa easing halus pada komponen: potongan langsung, langkah tegas. Percikan api: posisi stepped deterministik.
- **Yang bergerak:** roda gigi dan cincin berputar, komponen bergeser / terurai sepanjang satu sumbu, pegas meregang, counter naik / turun, grafik batang terisi sesuai angka.
- **Easing hanya milik kamera** (lihat §6), tidak pernah komponen.
- **Ritme:** cepat dan snappy, tiap langkah beberapa detik. Satu adegan, satu hal yang dibuktikan. 1 langkah = 1 pertanyaan = 1 pembongkaran = 1 angka; jangan tumpuk dua pembongkaran. Transisi antar langkah bukan potongan, melainkan zoom kamera (lihat §6).

## 6. Camera grammar

Kamera 3D high 3/4 (elevasi ~30–35°), framing vertikal 9:16. HUD, plakat, banner, caption screen-space.

**Satu take, tanpa cut.** Film ini satu pengambilan kontinu: tidak ada hard cut, snap cut, fade, dissolve, iris, atau wipe di mana pun — antar langkah maupun di dalam langkah. Setiap perpindahan adegan adalah zoom mulus yang nyambung — kamera bergerak dari adegan sebelumnya langsung ke adegan berikut tanpa putus. Zoom-nya mulus (easeInOutCubic, tanpa hentakan). Setelah zoom selesai, kamera boleh diam (hold) supaya cara kerjanya kebaca — kamera bergerak lagi hanya kalau mekanismenya memang bergerak atau perlu diikuti.

| Move | What it expresses | Can serve |
|---|---|---|
| Wide high 3/4 | benda utuh sebelum dibongkar | pembuka; "ALL TOGETHER"; penutup |
| Zoom-in ke komponen | fokus pada satu bagian yang dibahas | tiap beat baru; perkenalan komponen |
| Zoom-out dari detail | kembali ke konteks yang lebih besar | penutup langkah; transisi ke langkah berikut |
| Zoom-through komponen | menembus satu lapisan ke lapisan berikutnya | cross-section / x-ray: zoom masuk ke dalam benda sampai lapisan luar memenuhi frame, lalu lapisan dalam muncul dari baliknya |
| Pan sepanjang sumbu bongkar | mengikuti komponen yang terurai | exploded view |
| Micro close-up | detail hingga skala mikro | mekanisme kecil yang hanya terbaca dari dekat (lihat tangga skala di bawah) |

**Tangga skala.** Kamera boleh turun sampai mikro bila mekanismenya butuh — dan hanya bila butuh. Cara membangun detail di tiap skala: lihat §2.

| Skala | Isi frame | Contoh |
|---|---|---|
| 0 — Wide | benda utuh | motor utuh di meja |
| 1 — Komponen | satu komponen | rotor, gearbox, chuck |
| 2 — Mekanisme | pertemuan dua komponen | gigi yang saling mengunci, pegas yang meregang |
| 3 — Mikro | permukaan / celah / partikel | sisi gigi, serat kawat kumparan, kutub magnet, celah burr, titik gigi burr menyentuh biji kopi, partikel yang lolos |

Aturan skala mikro: voxel harus tetap terbaca sebagai pixel (nearest-neighbour, tanpa blur) — jangan zoom sampai satu voxel memenuhi frame dan gambar jadi blok warna tanpa konteks. Tiap shot mikro wajib punya penanda skala: label pembesaran di HUD (misal "ZOOM 20×") dan satu jangkar yang dikenali (tepi komponen atau label nama tetap terlihat di frame). Tahan shot mikro ≥ 1,8 dtk supaya labelnya sempat dibaca — sama seperti aturan tahan teks §4.

**Aturan transisi zoom.** Dolly / zoom sepanjang spline monoton antar key dengan easeInOutCubic, tanpa overshoot. Transisi zoom 0,8–1,2 dtk (lebih panjang dari dolly biasa, karena zoom adalah transisinya, bukan sekadar gerakan kamera); zoom harus terasa tapi objek tidak keluar frame / pecah. Pergantian lapisan disembunyikan di titik zoom terdalam — saat frame penuh oleh permukaan komponen, lapisan berikutnya muncul dari baliknya tanpa terlihat potongan. Spanduk langkah dan angka HUD berganti di titik yang sama, supaya pergantian teks tersembunyi di balik gerakan. Kartu interstitial merah masuk dan keluar lewat zoom juga (kamera zoom ke bidang merah sampai memenuhi frame, lalu zoom keluar ke adegan berikut). Loop kartu akhir ↔ kartu judul: zoom-out kembali ke wide judul, bukan geser horizontal.

## 7. Sound palette

**Tanpa voice-over.** Penjelasan sepenuhnya lewat teks di layar. Musik + SFX saja.

- Musik latar bertempo tetap sebagai alas.
- SFX per aksi, dipasang tepat di titik zoom terdalam (saat frame penuh oleh komponen / pergantian langkah): klik saat counter berubah, denting logam saat komponen terurai, deru saat mengebor / berputar, gesekan singkat saat percikan.
- Belum terverifikasi dari reel referensi (jangan diklaim sebagai observasi): tempo, instrumen, sinkronisasi potongan dengan ketukan, SFX asli. Poin di atas adalah rekomendasi desain.

## 8. Native moves

- **Cross-section.** Potong benda, tunjukkan isi. *Fits content like:* motor listrik (rotor + kumparan + magnet N/S); kopling (pegas + cincin); pompa piston; kompresor.
- **Exploded view.** Uraikan komponen sepanjang satu sumbu. *Fits content like:* gearbox planetari; chuck; katup; mesin poles (spindle, gearbox, pad).
- **X-ray.** Bodi tembus pandang, mesin tetap jalan. *Fits content like:* alat bertenaga baterai; ponsel; mesin cuci; mesin poles listrik.
- **HUD counter.** Counter 5 digit + grafik batang terisi + label kecepatan / faktor pelambatan, berubah tiap langkah. *Fits content like:* RPM; tekanan; suhu; daya; jumlah putaran per detik.
- **Satu pertanyaan per langkah.** Judul langkah selalu pertanyaan ("APA YANG MEMUTARNYA?").
- **Klaim angka.** Banner merah untuk angka yang layak dibanggakan dan ada dasarnya.
- **Sorotan.** Lingkaran sorotan putih / elips orbit putus-putus tiap kali komponen baru diperkenalkan; garis putus-putus kuning untuk orbit / gerak putar.
- **Percikan api piksel** tiap kali komponen kerja menyentuh logam / permukaan.

## 9. Pitfalls of the medium

- **Menjelaskan tanpa membongkar** → tanpa cross-section / exploded / x-ray ini cuma pixel art biasa. Fix: tiap langkah wajib punya satu pembongkaran.
- **Dua pembongkaran dalam satu langkah** → penonton bingung. Fix: 1 langkah = 1 pembongkaran = 1 angka.
- **HUD mati** (angka tidak berubah mengikuti pembahasan). Fix: tiap langkah mengubah label, counter, dan grafik.
- **Paragraf di layar.** Fix: label + garis penunjuk.
- **Gradien halus / bloom lebar / motion blur** menghancurkan pixel. Fix: blok warna atau dither.
- **Voice-over.** Gaya ini tanpa VO; teks yang menjelaskan.
- **Menyalin reel** (bor, 18V, 15360 RPM, "HOW DOES A DRILL WORK?"). Fix: benda, cerita, dan angka dari brief sendiri.
- **Cut / fade / dissolve antar langkah.** Fix: transisi zoom — pergantian adegan selalu gerakan zoom, tidak pernah potongan.
- **Zoom mikro tanpa konteks** (satu voxel memenuhi frame, penonton tidak tahu sedang melihat apa). Fix: label pembesaran di HUD + jangkar komponen di frame, tahan ≥ 1,8 dtk.
- **Siluet jauh cuma kotak dan silinder** → penonton tidak tahu bendanya apa. Fix: bentuk keseluruhan mengikuti benda aslinya, proporsi benar.
- **Bagian bergerak menyatu dengan bodi** → geraknya tidak masuk akal. Fix: komponen bergerak dibuat terpisah dengan titik putar / jalur yang jelas.
- **Detail mikro cuma tekstur** (gigi burr cuma gambar di permukaan) → saat kamera mendekat, detailnya hilang. Fix: detail yang bekerja berupa bentuk 3D.
- **Semua detail dimodel 3D** → render boros tanpa guna. Fix: goresan halus dan keausan cukup tekstur.

## 10. Engine

Jalan di mesin Three.js / WebGL (post tilt-shift) dengan pola proyek Lemo: `window.READY`, `window.render(t)` deterministik, `window.DUR`, `window.TEXTS(t)`. HUD + plakat + banner + caption = overlay 2D screen-space (canvas `#ov`). Modul, perintah render, dan biaya render: [DEMO.md § Engine reference](DEMO.md#engine-reference).

## 11. Variation space

Kamu memutuskan benda, jumlah langkah (3–5), urutan pertanyaan, angka HUD, opening, ending, jalur kamera, dan musik. Contoh, semuanya jauh dari demo:

- Structures: **bongkar dari luar ke dalam** (tiap langkah satu lapisan lebih dalam, angka makin besar); **satu angka, lima pertanyaan** (satu besaran naik terus dari langkah ke langkah); **tebak sebelum lihat** (spanduk pertanyaan dulu, jawaban terurai setelahnya).
- Openings: **benda utuh bekerja** (wide, percikan, counter sudah jalan); **hanya HUD dan plakat** (benda masuk lewat zoom-in dari plakat); **close-up bagian paling cepat** (lalu mundur ke wide).
- Endings: **menyatu kembali** (komponen kembali jadi benda utuh, counter di nilai puncak); **kembali x-ray saat bekerja** (klimaks angka tertinggi); **close-up kerja nyata** (benda melakukan tugas aslinya, banner angka); **zoom-out dari shot mikro terdalam kembali ke benda utuh**.

---

How our demo was made (reel referensi, preview, engine): [DEMO.md](DEMO.md). Read it after your treatment exists.
