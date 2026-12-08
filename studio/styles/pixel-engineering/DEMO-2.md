# Pixel Engineering — Demo & Referensi

Isi ini bukan aturan gaya (itu di STYLE.md). Ini observasi reel referensi, catatan preview, dan engine. Baca setelah treatment sendiri ditulis.

## Reel referensi (observasi, JANGAN disalin)

@engineeredwithin1, "How does a drill work", 28 detik, 281,2rb likes, 27 Nov 2026. Audio asli Instagram, tanpa VO; transkrip otomatis hanya "Music"; caption `#satisfyingsounds`. Tempo, instrumen, sinkron ketukan, dan SFX tidak terverifikasi.

Pola 5 langkah + klimaks:

- **Judul:** percikan api piksel di ujung mata bor pada dinding logam cokelat berbolt; busur garis putus-putus kuning; grafik batang RPM terisi + counter MOTOR RPM 15360; panel FOLLOW mengintip di tepi kanan.
- **1 WHAT SPINS IT?** sorotan putih pada kumparan / magnet; elips orbit; label COIL + MAGNET; N merah / S biru; RPM 00015→00060; pelambatan 1024x→256x.
- **2 WHY GEARS?** sorotan pada SUN GEAR; exploded view pembawa planet merah, planet, ring gear sepanjang sumbu horizontal; 16x STRONGER; RPM 00120→00240.
- **3 (torsi)** cincin torsi kuning bernomor; pegas; counter FORCE 1→3; spanduk TIGHTER SPRING = MORE FORCE; RPM 00480, 32x SLOWER.
- **4 WHAT HOLDS THE BIT?** close-up + spanduk TOO FAST TO SEE; chuck terurai (jaws, bit, cincin oranye, pegas); TOO TIGHT? IT SLIPS; FORCE 3, RPM 3840, percikan.
- **5 WHAT POWERS IT?** x-ray: 5 sel baterai biru, PCB hijau, kabel, motor, roda gigi; label BATTERY.
- **ALL TOGETHER + klimaks:** menyatu jadi bor utuh, kembali x-ray saat mengebor; RPM 1920→3840→7680 (2x FASTER!).
- **Penutup:** close-up memasang sekrup; spanduk 256 TURNS A SECOND; REAL SPEED / MOTOR RPM 15360.
- **Transisi:** hard cut antar langkah (RPM melonjak tidak kontinu, mis. 240→960). Interstitial merah dipotong keras. Satu-satunya geser: batas loop kartu akhir ↔ judul (arah tidak terkonfirmasi).
- Label kecepatan: REAL SPEED, 512x SLOW, 128x SLOW, 32x SLOWER, 16x SLOWER, 4x SLOWER, 2x SLOWER.

## Preview scene 1 (demo storyboard, bukan aturan)

`preview-scene1.mp4`: 720x1280, 30 fps, 3,000000 dtk, 90 frame, ~2,29 MB (ffprobe). Topik: "Satu kalimat masuk, delapan ruangan langsung kerja." HUD "1 KALIMAT" + counter KRU 00000→00008; plakat "SATU KALIMAT / MASUK"; banner merah "8 RUANGAN: LEBIH CEPAT"; denah 2 kolom × 4 baris (LOBI depan-kanan) sebagai 8 blok mesin; hero Raka (biru `#1f53b8`, berkacamata, kertas terangkat) + 7 kru mini.

Kamera preview (satu contoh, bukan aturan):
- Beat A 0,0–1,0: wide — kamera (0, 14, 19), lihat (0, 0,8, 0).
- Beat B 1,0–2,0: dolly-in ke Raka + mesin, exploded view — kamera (1,5, 8,5, 16), lihat (2,0, 0,6, 4,6).
- Beat C 2,0–3,0: close-up Raka + kertas + LOBI — kamera (0,5, 5,5, 12,5), lihat (2,2, 0,9, 5,0); label "RAKA — KEPALA STUDIO" + "LOBI".

Hasil per frame: 0 wide + counter 00000; 45 zoom-in, counter 00008, atap terangkat, celah oranye, panel depan meluncur; 89 label utuh, cross-section LOBI (panel depan merosot), ruangan lain x-ray. Cek: `checks-mp4-3d/f_01..03.png`, `stills/t_0.jpg, t_1.5.jpg, t_2.9.jpg`.

Batasan yang diketahui: kacamata hero terbaca seperti kacamata hitam; label "LOBI" beat C menyentuh tepi kiri beberapa piksel; sepertiga bawah beat B/C kosong (dipakai caption); dari high 3/4 baris belakang lebih banyak terlihat atapnya; tanpa suara; baru scene 1 (2–4 belum dibuat).

## Engine reference

- Proyek: `~/workspace/frameflux-clone/pixel-engineering-3d/` (`index.html`, `main.js`, `build.sh`, `TREATMENT.md`; modul `px.js`, `kit.js`, `post_ts.js`, `fx.js`, `crew.js`).
- Dunia: 8 ruangan blok 3D bertekstur prosedural + plakat nama + garis hazard + jendela menyala; lampu praktis hangat vs ambient dingin; exploded view (blok terurai sepanjang Z, atap terangkat, panel depan maju), cross-section (panel depan merosot), x-ray (dinding tembus pandang di beat C).
- Render: `./build.sh`, atau `node core/render/video.mjs <proyek> --fps 30 --workers 2 --size 720x1280 --out styles/pixel-engineering/preview-scene1.mp4` dengan `LEMO_ANGLE=swiftshader` dan `PLAYWRIGHT_CHROME=~/workspace/tools/chrome-headless-shell-linux64/chrome-headless-shell`.
- Biaya di VM CPU: 3 dtk (90 frame) = 9 mnt 2 dtk (~6 dtk/frame, 2 workers swiftshader); film 15 dtk ≈ 45 mnt. Jauh lebih cepat di mesin bergpu.
