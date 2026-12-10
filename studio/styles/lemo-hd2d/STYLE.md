# 2.5D Pixel Art — Style Pakem Studio

> Sprite pixel buatan tangan yang berdiri seperti potongan kertas di dalam diorama 3D yang diterangi dan berkabut, diambil dari sudut atas 3/4 lewat lensa tilt-shift: dunia mainan di mana setiap lampu melempar bayangan nyata.
> Sumber aturan: `<folder-lemo-opuscar>/styles/hd-2d/STYLE.md` (Lemo-Opuscar). Gaya ini dan demonya tidak ada hubungan dengan Square Enix; jangan pakai "HD-2D" sebagai judul/brand di film, dan jangan pakai karakter/tempat/logo/musik Octopath Traveler.
> Keputusan kamu 7 Des 2026 ~10:41 WIB: 3 gaya lain (Tenang Editorial, Cepat Pop, Sinematik Kamera) DIBUANG, bank hanya berisi gaya ini.

## 1. Essence, dan apa yang bukan

**Diorama miniatur 3D** dari kotak dan silinder yang dibungkus tekstur pixel-art, dihuni **sprite pixel 2D datar yang menerima cahaya dan melempar bayangan**, dilihat dari **kamera jauh di atas** lewat **pita tilt-shift** sehingga dunia terbaca sebagai model meja. **Cahaya adalah subjeknya**: lampu praktis melempar bayangan sprite ke lantai; kabut/debu menggantung di udara; bloom kuat, vignette berat. Di atasnya ada UI RPG kecil: chapter card, dialogue box dengan teks typewriter, subtitle serif.

Kontras kuncinya: karakter tetap **datar, low-res, dan stepped** (gerak patah-patah), sementara kamera, cahaya, partikel, dan fokus bergerak halus setiap frame.

Bukan voxel game (karakter bukan kubus), bukan pixel RPG 2D datar (set-nya 3D beneran dengan cahaya beneran), bukan foto tilt-shift dari miniatur beneran (teksturnya pixel, bukan material).

## 2. Warna

- **Dua suhu**: satu ambient dingin besar (biru, pucat, atau berdebu) lawan lampu praktis kecil yang hangat/jenuh. Lampu praktis yang membawa cerita; ambient yang membawa mood.
- Nilai paling gelap adalah tinta hangat, jangan pernah hitam murni; yang paling terang adalah sumber cahayanya sendiri, yang mekar (bloom).
- Tiap set punya 1 warna kabut + 1 kunci cahaya sendiri, jadi potongan ke tempat baru langsung terbaca.
- Hero memakai 1 warna kostum jenuh yang tidak dipakai set mana pun, supaya sprite kecil itu gampang ditemukan di wide shot. Di film Studio: Pak Raka biru jenuh #1f53b8.
- UI: 1 logam (emas #c9a227) + putih kertas di atas pelat gelap transparan.
- Contoh set Studio: lobi (kabut biru, jendela amber), meja sendirian (gelap, laptop menyala), peta kantor (kabut ungu, lampu amber nyala satu-satu), bioskop (kabut hijau gelap, layar menyala).

## 3. Tipografi

- Chapter label / judul: serif kapital (Cinzel kalau ada, kalau tidak Georgia serif), tracking lebar.
- Subtitle / dialog: serif italic gaya lama (Cormorant kalau ada, kalau tidak Georgia italic).
- Narasi: subtitle italic serif, 1 baris per klip suara, di tengah bawah di atas pita gelap lembut.
- Dialog di layar: **dialogue box, bukan subtitle** — pelat gelap, border emas tipis, name plate di tepi atas, teks **diketik selama ~90% durasi suara**, kursor berkedip, ada bunyi chime saat masuk.

## 4. Gerak

- **Sprite stepped, yang lain meluncur.** Walk cycle 4 frame di 6-10 fps, idle ganti 2 frame di ~1-2 Hz, kedip tiap beberapa detik, ganti pose langsung potong (bukan transisi halus). Kamera, cahaya, partikel, dan fokus update setiap frame.
- **Lampu bernafas**: tiap api berkedip (beberapa sinus dijumlah, ±20%).
- Cuaca prosedural kalau perlu: hujan miring, petir sebagai kurva flash.
- Dunia tidak pernah goyang kecuali ada benturan; set tidak bergerak, hanya kamera dan yang hidup di dalamnya.

## 5. Kamera

Selalu lihat **ke bawah** ke dunia (jangan pernah eye level). Setiap jalur kamera adalah spline monoton dari beberapa key, tanpa overshoot; fokus dihitung ulang tiap frame dari kamera ke subjek.

- Sangat tinggi + jauh, push pelan, pita di 1 subjek kecil — untuk menetapkan tempat / skala.
- Medium-high 3/4, hampir statis — untuk percakapan / serah terima.
- Tracking lateral, kamera memimpin sedikit — untuk perjalanan / proses bertahap.
- Turun rendah dan dekat saat figur berlutut/berhenti — untuk momen personal.
- Pull-back naik, fokus pindah dari figur ke objek — untuk akibat / sistem menyala.
- Framing: karakter ~1/12–1/8 tinggi frame; pita tajam mengikuti tinggi subjek di layar (dibatasi 0,2–0,8 layar). Transisi: fade pendek ke hitam atau cut antar set; jangan pakai wipe / spin 3D.
- **Zoom-in per beat — aturan kamu 7 Des 2026 ~22:26 WIB:** tiap ganti scene — atau ganti beat narasi di dalam satu scene — kamera zoom-in (dolly / push pelan, pita fokus mengikuti) ke objek yang sedang dibahas. Zoom bertahap per beat, bukan satu zoom terus-menerus; zoom harus terasa tapi tidak sampai objek keluar frame / pecah. Di gaya ini zoom-nya halus setiap frame (bukan stepped) — beda dengan sprite yang stepped.

## 6. Native moves (pakai yang ceritanya butuh)

- **Bayangan meloncat saat lampu dinyalakan.** Lampu praktis menyala di sebelah sprite, bayangannya berayun ke lantai.
- **Lampu yang dibawa sebagai meter.** Satu lampu kecil yang dibawa karakter adalah key light sekaligus pengukur: terangnya naik-turun mengikuti yang diukur cerita.
- **Tilt-shift preciousness.** Wide ekstra lebar dengan pita di 1 subjek kecil.
- **Lampu nyala satu-satu.** Jendela/lampu menyala berurutan dengan irama tetap.
- **Grammar RPG.** Chapter card, karakter bernama di dialogue box, landmark, title card.

## 7. Pitfalls — jangan lakukan ini

- Dither terlalu lebar → checkerboard di mana-mana (batas: ~0,22 di sprite, ~0,45 di tekstur).
- Lampu membakar sprite yang memegangnya → geser lampu ~0,45 m ke arah kamera.
- Scene gelap tidak terbaca → angkat mid-tone lingkungan ~2–2,5×, kecuali 1 beat yang memang harus gelap.
- Tilt-shift tanpa karakter untuk diikuti → pakai tinggi pita tetap per shot.
- Jangan pakai karakter/demo Lemo ("The Lampbearer", Wren, Keeper, harbour/forest/cliff) — cerita, set, dan shot harus dari brief kita sendiri.

## 8. Engine — PENTING

Gaya ini **hanya jalan penuh di mesin Lemo `core/render`** (Three.js/WebGL + post tilt-shift/bloom), bukan di `render.mjs` HTML Studio.

- Proyek Lemo: `<folder-proyek>/lemo-hd2d-film/` (contoh yang sudah jadi, 15 detik).
- Render: `node core/render/still.mjs` / `video.mjs` dari `<folder-lemo-opuscar>`, `LEMO_ANGLE=swiftshader` di VM tanpa GPU, `PLAYWRIGHT_CHROME=<path-ke-chrome-headless-shell>`.
- Biaya render di VM ini: **~38 menit untuk 15 detik** (450 frame, ~5 detik/frame). Film 60 detik ≈ 2,5 jam. Di mesin bergpu jauh lebih cepat.
- Versi HTML (`style-previews/storyboard-15detik/lemo-hd2d/scene.html`) hanya **aproksimasi** grammar ini di canvas 2D — boleh dipakai untuk cek cepat, jangan diklaim sebagai Lemo beneran.
- Tanpa suara/musik di cut pertama; VO/musik butuh tier voice/music Lemo (belum dipasang).

## Preview yang sudah dites

- `preview-15detik.mp4` — film 15 detik, 720x1280, 30 fps, terverifikasi ffprobe, stills dicek visual (7 Des 2026 ~02:34 WIB).
- `still-terbaik.jpg` — scene 2, Claude sendirian di meja gelap, laptop menyala.
- `TREATMENT.md` — treatment film contoh itu (struktur "menu of places").
