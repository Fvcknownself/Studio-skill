# DEMO.md — Pixel Engineering: reel referensi, preview, engine

> Pendamping `STYLE.md`. Berisi observasi reel referensi (apa yang terverifikasi vs belum), preview yang sudah dites, dan referensi engine. Baca setelah treatment ada.

## Reel referensi

Reel @engineeredwithin1, "How does a drill work" — 28 detik, 281,2rb likes, 27 Nov 2026: https://www.instagram.com/reel/DgNncIuxUZg/

Grammar yang dipakai dari reel ini: cara membongkar (cross-section, exploded view, x-ray), HUD (label kecepatan + grafik batang + counter digital), dan ritme potong (hard cut, 1 langkah = 1 pertanyaan = 1 angka). Jangan copy bor, angka, teks, atau tata letak reel itu, dan jangan sebut namanya di film.

> **Catatan 10 Des 2026 — gaya ini tidak lagi mengikuti hard cut reel:** transisi antar langkah diganti zoom kontinu tanpa cut, dan kamera boleh turun sampai skala mikro (STYLE.md §6). Observasi di bawah tetap apa adanya sebagai catatan reel referensi, bukan aturan yang diikuti. Film yang sudah jadi sebelum aturan ini (preview scene 1, film motor listrik) masih memakai hard cut.

### Transisi (terverifikasi dari tontonan penuh lewat browser, 8 Des 2026)
- **Hard cut / snap cut dominan antar langkah** — adegan berubah total tanpa frame peralihan (misal WHAT SPINS IT? 256x SLOW RPM 00060 langsung ke WHY GEARS? 64x SLOW RPM 00240). RPM + faktor pelambatan melonjak tidak kontinu di titik itu (240→960). Tidak pernah tertangkap frame fade/dissolve/iris/wipe antar langkah.
- **Geser horizontal / slide hanya di batas loop** kartu akhir ↔ kartu judul: di frame judul, tepi kanan selalu tampak selarik panel kartu akhir mengintip. Arah geser tidak terkonfirmasi — jangan diklaim.
- **Di dalam langkah: bukan cut, tapi animasi** komponen bergeser/terurai sepanjang sumbu. Spanduk merah interstitial ("TOO FAST TO SEE", "TOO TIGHT? IT SLIPS", "ALL TOGETHER", "256 TURNS A SECOND") dipotong keras masuk dan keluar — snappy, bukan fade.
- **Ritme: cepat dan snappy**, tiap langkah beberapa detik, potongan abrupt, tanpa fade/dissolve pelan.

### Efek visual per scene (terverifikasi)
- Judul: percikan api piksel di ujung mata bor saat menyentuh logam; busur garis putus-putus kuning; grafik batang RPM terisi + counter MOTOR RPM 15360; panel FOLLOW mengintip di tepi kanan.
- Langkah 1 (WHAT SPINS IT?): lingkaran sorotan putih pada kumparan/magnet; elips orbit putih putus-putus; label COIL + MAGNET; N merah / S biru; rotor berputar; RPM 00015→00030→00060, pelambatan 1024x→512x→256x.
- Langkah 2 (WHY GEARS?): sorotan putih pada SUN GEAR; exploded view planet carrier + planet gears + ring gear bergeser terpisah horizontal; 16x STRONGER; RPM 00120→00240.
- Langkah 3 (WHY THE NUMBERS?): cincin torsi kuning bernomor berputar; pegas; FORCE 1→3; RPM 00480, 32x SLOWER.
- Langkah 4 (WHAT HOLDS THE BIT?): close-up + spanduk TOO FAST TO SEE; chuck terurai (JAWS + BIT + cincin + pegas); TOO TIGHT? IT SLIPS — rahang selip saat FORCE 3, RPM 3840, percikan api.
- Langkah 5 (WHAT POWERS IT?): x-ray — 5 sel baterai biru, PCB hijau, kabel, motor, roda gigi; RPM 3840.
- Klimaks: komponen menyatu jadi bor utuh lalu kembali x-ray saat mengebor, RPM 1920→3840→7680; penutup: 256 TURNS A SECOND, REAL SPEED RPM 15360.
- **Ciri berulang:** percikan api tiap mata bor menyentuh logam; lingkaran sorotan / elips orbit putih tiap komponen baru diperkenalkan; HUD atas persisten; spanduk langkah bernomor 1–5 + spanduk merah momen khusus; garis putus-putus kuning penanda orbit/gerak putar.

### Audio (belum terverifikasi — jangan diklaim sebagai observasi)
Dari pemutar web tidak bisa dipastikan: tempo/BPM/instrumen musik; apakah potongan/RPM/teks jatuh di ketukan (audio mengikuti visual atau sebaliknya); SFX per aksi; perubahan tempo antar langkah. Yang pasti: ada audio ("Audio asli"), tanpa voice-over, penjelasan lewat teks di layar, transkripsi otomatis hanya "Music". Untuk memastikan butuh file audio asli / analisis waveform. Desain audio di `STYLE.md` §7 adalah rekomendasi, bukan observasi.

## Preview yang sudah dites

### Demo studio (bank preview)
- `preview-scene1.mp4` — scene 1 (0–3 detik), 720x1280, 30fps, tepat 3,000000 detik, terverifikasi ffprobe. Proyek: `pixel-engineering-3d/` (Lemo `core/render`, Three.js). Topik: storyboard demo Studio scene 1 ("Satu kalimat masuk, delapan ruangan langsung kerja."): HUD "1 KALIMAT" + counter "KRU 00000→00008", plakat hazard "SATU KALIMAT / MASUK", banner merah "8 RUANGAN: LEBIH CEPAT", 8 ruangan sebagai blok mesin yang terurai, hero Pak Raka kertas terangkat, label "RAKA — KEPALA STUDIO" + "LOBI", percikan api piksel.
- `preview-scene1-v1-flat2d.mp4` + `scene-flat2d.html` — arsip versi flat 2D (ditolak: visual harus 3D meskipun pixel).
- `checks-mp4-3d/` (`f_01..03.png`) — frame 0/45/89 dari MP4, dicek visual.
- Batasan: kacamata hero seperti kacamata hitam; label "LOBI" beat C menyentuh tepi kiri frame beberapa piksel; sepertiga bawah beat B/C cukup kosong; tanpa suara; baru scene 1.

### Test motor listrik (film penuh 15 detik)
- Proyek: `pixel-engineering-ev-motor/` — `out.mp4`, 720x1280, 30fps, 450 frame, tepat 15,000000 detik, 0 frame hitam (blackdetect). 5 langkah: (1) APA YANG MEMUTARNYA? cross-section stator/rotor, RPM→20000; (2) KENAPA TANPA GIGI? gir reduksi ~9:1, GIGI 00001; (3) DARI MANA LISTRIKNYA? x-ray baterai + inverter, VOLT 00400; (4) KENAPA BISA NGECAS SAAT NGERE? regeneratif, PULIH 25%; (5) KENAPA EFISIEN? menyatu kembali, EFISIENSI 90% vs bensin 20–30%. Angka terverifikasi via pencarian web. Detail di `TREATMENT.md` proyek itu. Total render ~40 menit + concat.
- Batasan: tanpa suara; sel baterai scene 3 sudah terlihat sejak beat A; label "REM" scene 4 menunjuk poros roda; label scene 1 (MAGNET/KUMPARAN ~0,95 dtk) di bawah aturan tahan ≥1,8 dtk.

## Engine reference

- **Mesin:** Lemo `core/render` (Three.js/WebGL + post tilt-shift/bloom), pola proyek Lemo: `window.READY`, `window.render(t)` deterministik, `window.DUR`, `window.TEXTS(t)`. HUD + plakat + banner + caption = overlay 2D screen-space (canvas `#ov`), tidak kena kamera 3D.
- **Proyek contoh:** `pixel-engineering-3d/` (`index.html`, `main.js`, `build.sh`, `TREATMENT.md`; modul `px.js`/`kit.js`/`post_ts.js`/`fx.js`/`crew.js` disalin dari proyek film lemo-hd2d).
- **Render:** `./build.sh` dari folder proyek, atau `node core/render/video.mjs <proyek> --fps 30 --workers 2 --size 720x1280 --out <file.mp4>`, dengan `LEMO_ANGLE=swiftshader` dan `PLAYWRIGHT_CHROME=<path-ke-chrome-headless-shell>`.
- **Biaya render di VM tanpa GPU:** 3 detik (90 frame) ≈ 7–9 menit (~6 detik/frame); 15 detik ≈ 40–45 menit. Di mesin bergpu jauh lebih cepat.
- **Tanpa suara/musik** di cut pertama; musik + SFX diputuskan setelah verifikasi audio (lihat di atas).
