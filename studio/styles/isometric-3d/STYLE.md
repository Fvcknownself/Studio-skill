# 3D Isometrik — Gaya ke-3 Bank Style Studio

> Satu lantai studio dilihat sebagai diorama miniatur dari atas 3/4: kamera
> ortografik, sudut tetap, garis sejajar tetap sejajar — dunia mainan yang
> dibaca seperti denah, bukan seperti foto.
> Inspirasi grammar: Lemo `isometric-picture-book` (orang sebagai diagram,
> dinding dipotong supaya isi ruangan terlihat) dan `lowpoly-island`
> (low-poly flatShading, kamera ortografik, zoom sebagai skala). Jangan copy
> karakter, layout, atau demo mereka; denah, kru, dan cerita dari brief kita.
> Ditambahkan 7 Des 2026 atas permintaan kamu — gaya ke-3 di bank, setelah
> 2.5D Pixel Art (lemo-hd2d) dan Claymotion.

## 1. Essence, dan apa yang bukan

**Diorama miniatur yang dibaca sebagai denah.** Dunia adalah 1 lantai
(ruangan / studio / kota kecil) yang dilihat dari atas 3/4 lewat kamera
**ortografik**: tidak ada titik hilang, tidak ada perspektif — benda jauh
sama besarnya dengan benda dekat, garis sejajar tetap sejajar. Yang terlihat
adalah **tata letak**: petak-petak ruangan, jalur orang, siapa di mana.
Orang adalah **diagram**: figur low-poly kecil tanpa wajah, warnanya yang
membedakan mereka, bukan ekspresinya.

Kontras kuncinya: dunia **kecil dan rapi** (semua muat dalam 1 denah),
kamera **tenang dan tetap** (sudut tidak pernah berubah, hanya zoom/pan).

Bukan foto tilt-shift (itu perspektif + blur, bukan ortografik), bukan game
voxel (bukan kubus-kubus piksel), bukan kartun 3D biasa (tidak ada kamera
perspektif, tidak ada close-up muka dengan ekspresi), bukan infografik
(bukan papan terapung dengan label pin — denahnya adalah tempat beneran,
bukan diagram di atas papan).

## 2. Warna

- **Kertas hangat + pastel bersih, kontras rendah.** Latar dunia: kertas
  hangat `#f1e8d8`; lantai kayu terang `#d9b48a` / `#c99a6b`; dinding krem
  `#f6e8d4`; tinta `#2a2e29` untuk teks.
- Aksen persimmon `#d0573a` — hanya untuk 1 hal yang penting per scene
  (pintu STUDIO, kata kunci, panah jalur). Jangan dipakai sebagai warna set.
- Hero Pak Raka: biru `#1f53b8` (satu-satunya biru jenuh, supaya gampang
  ditemukan di denah). 8 kru: masing-masing 1 warna pastel berbeda
  (terakota `#c96f4a`, sage `#9db38a`, mustard `#e0a83c`, ungu `#a58bb0`,
  pink `#d99a8c`, teal `#5b8db0`, coklat `#8a5a30`, abu `#6b7d8c`).
- Bayangan: coklat hangat transparan, bukan hitam. Tidak ada outline hitam
  tebal; sisi gelap sebuah kotak adalah warnanya yang digelapkan ke arah
  umber hangat, bukan ke abu-abu/ungu.
- Tiap petak ruangan punya 1 warna lantai sendiri supaya denah terbaca
  sekilas: petak yang sedang "aktif" lebih terang, petak lain lebih pucat.

## 3. Tipografi

- Headline: sans-serif geometris, kapital, tracking lebar (Josefin Sans /
  sans-serif sistem) — bersih seperti denah.
- Teks layar di atas **plakat** (bukan melayang): pelat krem dengan bayangan
  lembut, teks tinta `#2a2e29`, kata kunci aksen persimmon.
- Model teks final (keputusan kamu 7 Des 2026 ~21:56 WIB), mengikuti `TEXT-MODELS.md` di folder gaya ini (4 jenis, KHUSUS Isometrik — jangan dipakai gaya lain):
  - **Title / Lower Third — teks NEMPEL di scene:** "SATU KALIMAT MASUK" + "DELAPAN RUANGAN KERJA" sebagai papan di dinding utara denah (bukan HUD overlay atas). Pop-in ease 0-0,4 detik, fade-out ease 2,0-2,4 detik. Papan harus utuh di dinding — jangan sampai huruf terakhir mepet sudut dinding.
  - **Callout — model CARD variatif dengan ease in-out:** card "8 KRU" (krem, border persimmon, segitiga penunjuk, bentuk beda dari papan judul), muncul saat VO menyebut "delapan" (t ~1,16), masuk easeInOutCubic 1,10-1,45, keluar ease 2,55-2,90. Jangan linear, jangan pop mendadak.
  - **Subtitle — PERKATA, MarginL=140 / MarginR=140, maks ~20 karakter/baris, MarginV=465:** kata muncul satu-satu mengikuti VO (tiap kata ~0,386 detik), kata yang sedang diucapkan di-highlight, strip gelap tipis dengan bawah strip di H-465 (= y 815 untuk canvas 720x1280 — dinaikkan, tidak nempel bawah layar). Baris: "Satu kalimat masuk," / "delapan ruangan" / "langsung kerja."
  - **Caption / Watermark — kecil pojok bawah kanan:** "@fvcknownself", 18px, muted, statis, sepanjang video (kalau ada).
- Teks layar maksimal 6 kata untuk Judul/Callout. Judul besar 1 baris, sub-judul 1 baris kecil.
- Jangan taruh teks di atas denah (menutupi petak/orang) — kecuali subtitle (strip-nya memang menutupi sebagian denah tengah pada MarginV=465; itu konsekuensi spesifikasi, dicatat di sini) dan callout card di area HUD atas.

## 4. Gerak

- **Halus, tenang, on ones (30 fps).** Semua gerak pakai easing halus
  (easeInOut), tidak ada yang stepped/patah — ini kebalikan Claymotion.
- Orang bergerak hanya kalau ceritanya butuh: jalan pelan menyusuri petak
  (~1,5 m/detik di dunia), kaki bergantian, lengan berayun berlawanan.
  Orang yang tidak bergerak diam saja — denah yang hidup adalah denah yang
  tenang.
- Benda muncul dengan **pop lembut**: scale naik dari 0,9 → 1 dengan
  overshoot kecil, atau naik dari bawah (rise) dengan ease-out. Satu benda
  per ketukan, jangan sekaligus.
- Lampu/petak menyala bergiliran: petak yang aktif menyala lebih terang,
  lalu redup saat giliran pindah ke petak berikutnya.
- Transisi antar scene: cut keras di ketukan, atau zoom ortografik ke
  petak berikutnya. Jangan fade/dissolve panjang, jangan wipe.

## 5. Kamera — INTINYA

- **OrthographicCamera, SELALU.** `THREE.OrthographicCamera`, bukan
  PerspectiveCamera. Frustum height = zoom (kecil = close, besar = wide).
- **Sudut tetap, tidak pernah berubah:** elevasi ~30–35°, azimuth 45°.
  Kamera ditaruh di arah (1, 1, ~0,7) dari target, lookAt ke tengah denah.
  Jarak kamera ≥ 3× frustum height supaya tidak ada distorsi tepi.
- **Gerakan yang BOLEH:** pan lateral (geser target di bidang lantai),
  zoom ortografik (ubah frustum height), rotasi 90° antar sisi (potong,
  bukan putar halus).
- **Gerakan yang DILARANG:** dolly / push-in perspektif, perubahan FOV,
  tilt / orbit bebas, whip-pan perspektif. Kalau terasa seperti kamera
  film biasa, itu salah.
- Framing: seluruh denah muat dalam frame di wide; di close, 1 petak +
  1 figur mengisi frame. Teks HUD dan subjek tidak boleh terpotong di
  kedua ujung gerakan kamera.
- Dinding: dinding yang menghalangi kamera **dipotong rendah** atau
  dihilangkan — kamera harus selalu bisa melihat isi ruangan. Dinding
  belakang boleh penuh, dinding depan tidak boleh ada.

## 6. Native moves (pakai yang ceritanya butuh)

- **Denah menyala satu-satu.** Petak ruangan menyala bergiliran sesuai
  urutan cerita (lampu kecil / lantai lebih terang per petak).
- **Zoom skala murni.** Satu petak memenuhi frame, lalu zoom keluar sampai
  seluruh denah jadi setitik — skala tanpa perspektif.
- **Turntable 90°.** Diorama diputar 90° (potong, bukan putar halus) untuk
  melihat sisi lain denah.
- **Jalur di lantai.** Panah / garis aksen tumbuh di lantai mengikuti orang
  yang berjalan dari petak ke petak.
- **Pop-in.** Properti / kru muncul dengan pop lembut, satu per ketukan.

## 7. Pitfalls — jangan lakukan ini

- Pakai PerspectiveCamera → langsung bukan isometrik lagi. Ini kesalahan
  paling fatal dan paling gampang terjadi.
- Ubah sudut kamera di tengah scene → denah "miring" dan membingungkan.
- Dinding depan menutupi isi ruangan → potong atau hilangkan dinding depan.
- Orang berjalan ke arah kamera → dari sudut isometrik, punggungnya
  terlihat salah; jalan menyusuri sumbu dunia (ke kiri/kanan atas).
- Terlalu banyak properti → denah harus terbaca sekilas; kalau butuh
  2 detik untuk menemukan subjek, terlalu ramai.
- Warna terlalu jenuh / neon → pastel bersih, jenuh hanya untuk aksen.
- Teks di atas denah → teks menutupi petak; teks hanya di HUD.
- Bayangan hitam keras → bayangan lembut, coklat hangat.

## 8. Engine — PENTING

Gaya ini **jalan di mesin Lemo `core/render`** (Three.js/WebGL), sama seperti
film hd-2d — bukan mesin HTML Studio.

- Proyek: `<folder-proyek>/isometric-3d/` (index.html + main.js,
  Three.js 0.170, OrthographicCamera, flatShading).
- Render: `node core/render/still.mjs` / `video.mjs` dari
  `<folder-lemo-opuscar>`, `LEMO_ANGLE=swiftshader`,
  `PLAYWRIGHT_CHROME=<path-ke-chrome-headless-shell>`.
- Biaya render di VM ini: ringan (tanpa post-processing tilt-shift/bloom) —
  scene 1 (3 detik, 90 frame) sekitar 2–3 menit, perkiraan 15 detik penuh
  ~10–15 menit. Jauh lebih cepat dari hd-2d (~38 menit / 15 detik).
- Tanpa suara/musik di cut pertama; VO/musik butuh tier voice/music Lemo
  (belum dipasang).

## Preview yang sudah dites

- `preview-scene1.mp4` — scene 1 (0–3 detik), 720x1280, terverifikasi ffprobe.
- `stills/` — frame awal/tengah/akhir, dicek visual.

## Catatan render (diisi saat verifikasi)

- Render 7 Des 2026 ~21:40 WIB: `preview-scene1.mp4` ffprobe 720x1280, H.264,
  30 fps, 90 frame, tepat 3,000000 detik, 1,1 MB; render 53 detik (2 worker,
  SwiftShader) — jauh lebih cepat dari hd-2d karena tanpa post-processing.
- Frame awal/tengah/akhir diekstrak dari MP4 dan dicek visual: sudut isometrik
  TERBACA (garis sejajar tetap sejajar, tanpa perspektif), seluruh denah 8
  petak + Pak Raka + pintu STUDIO terlihat, zoom ortografik 12,5 → 9,0 terasa,
  judul + dialog lengkap di frame akhir, tidak ada frame hitam/kosong.
- Cacat yang ditemukan dan diperbaiki saat cek still: (1) kertas Pak Raka
  melayang seperti tongkat putih — dijadikan anak grup raka + diputar
  menghadap kamera; (2) meja menutupi kru petak kanan-depan — dipindah ke
  tepi depan lantai; (3) plakat STUDIO hampir tidak terbaca — dipindah ke
  tengah daun pintu, ukuran menyesuaikan pintu.
- Render ulang 7 Des 2026 ~22:00 WIB dengan model teks final kamu: judul
  nempel di dinding (papan 3D, fade-out 2,0-2,4), callout card "8 KRU" ease
  in-out, subtitle perkata MarginL/R=140 maks 20 karakter/baris MarginV=465,
  watermark "@fvcknownself" pojok bawah kanan. ffprobe: 720x1280, H.264,
  30 fps, 90 frame, tepat 3,000000 detik, 1,1 MB; render 51 detik.
  Frame MP4 dicek: judul utuh di dinding (setelah perbaikan — huruf "K"
  sempat mepet sudut dinding di render pertama, papan digeser ke kiri +
  dikecilkan), callout penuh di tengah dan hilang di akhir, subtitle 1→2→3
  baris perkata dengan kata terakhir di-highlight, strip di y bawah 815.
  Batasan: strip subtitle menutupi sebagian denah tengah (meja + 1 kru +
  lampu) — konsekuensi MarginV=465; teks papan judul miring karena sudut
  iso 45° (terbaca, tapi bukan tegak lurus kamera).
