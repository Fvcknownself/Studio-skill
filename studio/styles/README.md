# Bank Style Studio

Bank ini berisi gaya video yang sudah dites dan bisa dipakai. Per video hanya dipakai **1 gaya**.

Keputusan kamu 7 Des 2026 ~10:41 WIB: 3 gaya lain (Tenang Editorial, Cepat Pop, Sinematik Kamera) DIBUANG. Bank sempat hanya berisi 1 gaya, lalu kamu menambah Claymotion 7 Des 2026 ~10:46 WIB, 3D Isometrik 7 Des 2026 ~21:40 WIB, Swiss Motion 7 Des 2026 ~22:13 WIB, 16-bit Pixel RPG 7 Des 2026 ~23:17 WIB, Cartoon 8 Des 2026 ~09:04 WIB, dan Pixel Engineering 8 Des 2026 ~11:12 WIB. Bank sekarang berisi 7 gaya:

| Gaya | 1 kalimat | Cocok buat | Mesin |
|---|---|---|---|
| [lemo-hd2d](lemo-hd2d/STYLE.md) — 2.5D Pixel Art | Sprite pixel di diorama 3D, lampu amber lawan kabut dingin, UI RPG | Film pendek, storytelling, demo produk, jasa foto | Lemo `core/render` (Three.js) — ~38 menit / 15 detik di VM ini |
| [claymotion](claymotion/STYLE.md) — Claymotion | Figur tanah liat stop-motion, permukaan matte bekas jempol, set handmade, cahaya studio hangat | Film pendek, cerita hangat / lucu, demo produk yang ramah | Lemo `core/render` (Three.js) — scene 1 3 detik ~85 detik; versi HTML 2D ada sebagai aproksimasi |
| [isometric-3d](isometric-3d/STYLE.md) — 3D Isometrik | Diorama denah isometrik, kamera Orthographic sudut tetap, orang sebagai diagram, petak menyala satu-satu | Penjelasan sistem / alur kerja, denah, demo produk | Lemo `core/render` (Three.js) — scene 1 3 detik ~53 detik, 15 detik penuh ~4-5 menit |
| [swiss-motion](swiss-motion/STYLE.md) — Swiss Motion | Grafis datar di grid, satu typeface, satu warna sinyal, snap di ketukan | Penjelasan, iklan, demo produk yang bersih/cepat | HTML/JS 2D Studio (`render.mjs`, cepat) — scene 1 3 detik ~45 detik |
| [pixel-16bit](pixel-16bit/STYLE.md) — 16-bit Pixel RPG | Pixel RPG 16-bit datar 2D penuh, framebuffer terindeks 180×320, dither Bayer, dialog box + PARTY + system window ala game | Cerita / game / demo yang mau terasa RPG | Lemo `core/render` (Canvas 2D terindeks) — scene 1 3 detik ~20 detik, 15 detik penuh ~1,5-2 menit |
| [cartoon](cartoon/STYLE.md) — Cartoon | Kartun flat 50s ala UPA (Lemo midcentury-toon): warna flat cerah, garis tinta tebal, isi warna meleset off-register, gerak on twos | Cerita ringan / penjelasan yang mau terasa kartun, ekspresif | HTML/JS 2D Studio (`render.mjs`) — scene 1 3 detik ~34 detik, aproksimasi grammar Lemo `toon.js` |
| [pixel-engineering](pixel-engineering/STYLE.md) — Pixel Engineering | Explainer mesin pixel art ala @engineeredwithin1: cross-section, exploded view, x-ray, HUD counter RPM + grafik batang, hard cut, 1 langkah = 1 pertanyaan = 1 angka | Penjelasan cara kerja mesin / sistem, demo produk | HTML/JS 2D Studio (`render.mjs`, Canvas 2D offscreen 180×320) — scene 1 3 detik ~30 detik |

## Cara pakai

1. Mbak Sasa menawari 7 gaya di bank (2.5D Pixel Art vs Claymotion vs 3D Isometrik vs Swiss Motion vs 16-bit Pixel RPG vs Cartoon vs Pixel Engineering), user pilih 1.

## Model teks — per gaya, bukan universal

Koreksi kamu 7 Des 2026 ~22:10 WIB: model 4 jenis teks ditentukan PER GAYA, disimpan di `<gaya>/TEXT-MODELS.md` masing-masing. Saat ini hanya Isometrik yang sudah punya (`isometric-3d/TEXT-MODELS.md`); gaya lain belum ditetapkan — jangan pakai model Isometrik untuk gaya lain.
2. Bang Dimas membaca `STYLE.md` gaya yang dipilih + menonton preview-nya sebelum mendesain storyboard.
3. Kak Tari / tim Lemo mengeksekusi mengikuti STYLE.md itu. Kalau mesinnya Lemo, render lewat `core/render`, bukan `render.mjs` HTML.

## Cara nambah gaya baru

Buat 1 folder baru di sini, isi `STYLE.md` + 1 preview yang sudah dites, lalu tambah 1 baris ke tabel di atas. Skill tidak perlu diubah.
