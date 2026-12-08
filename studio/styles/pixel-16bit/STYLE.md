# 16-bit Pixel RPG — Style Pakem Studio (gaya ke-5 di bank)

> Film yang terlihat, terdengar, dan *berperilaku* seperti game RPG konsol pertengahan 90-an: framebuffer 180×320, palet terindeks ~28 warna, dialog box yang mengetik, menu PARTY, status bar — sistem game dipakai sebagai bahasa cerita.
> Sumber aturan: `<folder-lemo-opuscar>/styles/pixel-rpg/STYLE.md` (Lemo-Opuscar). Grammar-nya saja yang dipakai; jangan pakai nama game, karakter, UI, font, logo, atau musik game yang sudah ada. Jangan pakai demo Lemo ("The Last Save Point") — cerita, set, dan shot dari brief kita sendiri.
> Keputusan kamu 7 Des 2026 ~23:10 WIB: "Aku mau gaya 16bit yang kompleks."

## 1. Essence, dan apa yang bukan

**Semua yang ada di layar hidup di dalam framebuffer terindeks** (180×320 native, di-scale ×4 nearest-neighbour ke 720×1280). Gradasi adalah **dither Bayer 4×4**, bukan blend. Sprite ~12×18 px (hero 2×) beranimasi stepped 8 fps; wajah berakting di **portrait** 16×16. Cerita diceritakan seperti game menceritakan: dialog box + portrait, system window, menu PARTY + HP bar, title card.

**Bedanya dari 2.5D Pixel Art (hd-2d) — jangan sampai ketukar:**
| | 2.5D Pixel Art (bank) | 16-bit Pixel RPG (gaya ini) |
|---|---|---|
| Dunia | Diorama 3D beneran, cahaya + bayangan nyata, bloom, tilt-shift | Datar 2D penuh, tidak ada 3D sama sekali |
| Cahaya | Lampu praktis, bayangan, kabut | Index stepping + cincin dither, tanpa bloom/DOE |
| Kamera | Tinggi 3/4, spline halus | Integer-pixel, zoom stepped per beat |
| Teks | Serif italic, dialogue box emas | Pixel font 5×7, dialog box biru + portrait |
| Narasi | Chapter card, suasana | Sistem game: dialog, menu, PARTY, save file |
| Mesin | Lemo `core/render` Three.js, ~5 detik/frame | Framebuffer Canvas 2D, ~0,2 detik/frame |

Bukan CRT nostalgia (tanpa scanline/grain), bukan parodi game, bukan voxel.

## 2. Warna

- **Palet terindeks ~28 warna**; satu warna = satu perasaan. Gradasi hanya dither.
- **Palet lindung (protected):** biru Raka #1f53b8 tidak pernah kena efek palet — benang merah film, hero selalu ketemu di wide shot.
- Nilai paling gelap tinta hangat, bukan hitam murni; paling terang sumber cahaya (lampu amber #e8a83c / #f5d76e).
- UI: biru dialog #25355e + emas #c9a227 + putih kertas.
- Contoh set Studio scene 1: lobi krem + pintu STUDIO kayu + 2 lampu amber + karpet + lantai papan catur.

## 3. Tipografi — model teks gaya ini (per gaya, BUKAN Isometrik)

- **Judul:** pixel font 5×7 ukuran 2×, Bayer-dissolve masuk/keluar, tengah atas, 2 baris + 1 baris subjudul emas.
- **Callout:** system window tipis di atas layar ("RAKA MENERIMA PESANAN!").
- **Subtitle:** dialog box RPG di seperempat bawah + portrait 16×16 + name plate emas, teks mengetik ~38 karakter/detik, ▼ berkedip saat selesai, maksimal 3 baris × ~19 karakter.
- **Caption:** "(C) FVCKNOWSELF" kecil pojok bawah kanan (beat A saja).

## 4. Gerak

- **Sprite stepped, UI snap.** Walk/idle 2 frame di ~2 Hz, kedip stepped; ganti pose langsung potong. Jendela UI slide-in ~0,3 detik (ease-out, integer px).
- **Acting ala game:** hop maju saat menerima tugas, kertas terangkat, napas = bahu naik 1 px.
- **Lampu bernafas:** flicker stepped ±15%. Partikel debu deterministik.
- Transisi: mosaic / palette step fade — jangan pernah alpha fade.

## 5. Kamera

Zoom-in per beat ke objek yang dibahas (aturan kamu 22:26 WIB), transisi snap 0,35 detik, fokus integer-pixel:

| Beat | Waktu | Kamera | Target |
|---|---|---|---|
| A — wide | 0,0–1,0 | scale 1,00 | Seluruh lobi + 8 kru |
| B — zoom ke Raka | 1,0–2,0 | scale 1,50 | Raka + kertas |
| C — zoom lebih dekat | 2,0–3,0 | scale 2,00 | Raka + kertas + dialog box |

UI (party window, system window, dialog box) adalah screen-space: tidak kena zoom kamera.

## 6. Native moves (pakai yang ceritanya butuh)

- **Palette = feeling.** Palet bisa di-swap satu frame: kenangan = warna lebih sedikit, harapan = palet penuh kembali lewat gelombang dither.
- **Protected colour match cut.** Biru Raka yang tidak pernah pudar menghubungkan dua scene.
- **Game UI sebagai narasi.** Nama greyed-out di PARTY = kru yang pergi; item description = penjelasan produk; level-up = pencapaian.
- **Save files sebagai memori.** Daftar file = bab-bab cerita; NEW FILE = menolak menimpa.
- **Encounter swirl.** Crash ke bahaya (deadline, masalah).

## 7. Pitfalls — jangan lakukan ini

- Gradasi halus / blend / bloom → hancurkan gaya ini; semua gradasi harus dither.
- Teks di luar framebuffer (font sistem halus) → semua teks harus pixel font 5×7.
- Koordinat pecahan saat menggambar piksel → piksel hilang (typed array menolak indeks pecahan); selalu bulatkan.
- UI digambar di dunia (kena zoom kamera) → UI harus screen-space, terpisah dari scene.
- Dialog box menutupi lantai tempat karakter berdiri → garis lantai harus di atas tepi atas dialog box.
- Sprite terlalu halus / banyak detail → 12×18 px, 3 tone shading, outline 1 px.
- Jangan pakai karakter/demo Lemo — cerita, set, dan shot dari brief kita sendiri.

## 8. Engine — PENTING

- Proyek: `<folder-proyek>/pixel-16bit/` (`index.html`, `main.js`, `TREATMENT.md`, `build.sh`).
- Mesin: **framebuffer terindeks Canvas 2D** yang ditulis untuk film ini mengikuti teknik `px.js` Lemo (LUT palet, Bayer, sprite stepped) — bukan Three.js, bukan copy demo. Render lewat **Lemo `core/render`** (`video.mjs`/`still.mjs`, kontrak `window.render(t)` / `window.DUR` / `window.READY`).
- Biaya render di VM ini: **~20 detik untuk 3 detik** (90 frame, ~0,2 detik/frame) — jauh lebih cepat dari hd-2d (~5 detik/frame) karena tanpa WebGL. 15 detik penuh ≈ 1,5–2 menit.
- Tanpa suara/musik di preview; chiptune + text blip butuh tier music Lemo (belum dipasang) atau dibuat terpisah.

## Preview yang sudah dites

- `preview-scene1.mp4` — scene 1, 3 detik, 720x1280, 30 fps, tepat 3,000000 detik, terverifikasi ffprobe + frame MP4 dicek visual (7 Des 2026 ~23:16 WIB).
- `stills/t_0.5.jpg` (title card + PARTY 8/8), `t_1.5.jpg` (zoom Raka + system window), `t_2.9.jpg` (dialog box + portrait).
- `TREATMENT.md` — treatment film ini (struktur "dialog box + party di lobi").
- Cacat yang ditemukan & diperbaiki saat build: baris ke-3 title hilang (koordinat x pecahan), system window + dialog overflow (ambang wrap salah), UI ikut ter-zoom (dipisah ke layer screen-space), jendela malam tertutup title card (dihapus).
- Batasan jujur: kacamata Raka terbaca seperti kacamata hitam (2 lensa kotak); kertas terlihat mengambang di samping kepala (tanpa lengan yang digambar); tanaman berbentuk blob hijau; gerakan mengetik tidak ada (sprite statis + bob stepped).
