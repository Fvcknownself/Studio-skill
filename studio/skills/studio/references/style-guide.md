# Style Guide — Bank Style Studio (7 gaya)

Bank berisi 7 gaya yang sudah dites. Per video hanya dipakai **1 gaya**.

**Aturan lengkap tiap gaya ada di `../../styles/<gaya>/STYLE.md` — file ini hanya pengarah, jangan pakai aturan lama di bawah ini sebagai pengganti.**

| Gaya | File aturan | Mesin |
|---|---|---|
| 2.5D Pixel Art | `../../styles/lemo-hd2d/STYLE.md` | Lemo `core/render` (Three.js) — ~38 menit / 15 detik di VM tanpa GPU |
| Claymotion | `../../styles/claymotion/STYLE.md` | Three.js 3D clay (Lemo `core/render`) — scene 1, 3 detik, ~85 detik; aproksimasi HTML 2D hanya untuk preview awal |
| 3D Isometrik | `../../styles/isometric-3d/STYLE.md` | Lemo `core/render` (Three.js, kamera ortografik) — scene 1, 3 detik, ~53 detik |
| Swiss Motion | `../../styles/swiss-motion/STYLE.md` | HTML Studio (`render.mjs`, Canvas 2D) — scene 1, 3 detik, ~45 detik |
| 16-bit Pixel RPG | `../../styles/pixel-16bit/STYLE.md` | Lemo `core/render` (Canvas 2D terindeks) — scene 1, 3 detik, ~20 detik |
| Cartoon | `../../styles/cartoon/STYLE.md` | HTML Studio (`render.mjs`, Canvas 2D) untuk preview bank; film penuh pakai Lemo `core/render` + `toon.js` |
| Pixel Engineering | `../../styles/pixel-engineering/STYLE.md` | Lemo `core/render` (Three.js 3D pixel) — scene 1, 3 detik, ~9 menit |

**Cara menentukan mesin dari gaya yang dipilih (aturan pemutus — baca sebelum tahap 7):**
- Kalau gaya yang dipilih mesinnya **Lemo `core/render`** (2.5D Pixel Art, Claymotion 3D, 3D Isometrik, 16-bit Pixel RPG, Pixel Engineering): animator TIDAK membuat `scene.html`. Dia membuat proyek Lemo (`main.js` + `index.html` mengikuti kontrak Lemo `window.READY` / `window.render(t)` / `window.DUR`) dan operator-render me-render lewat `core/render`, bukan `render.mjs`. Ikuti bagian Engine di `STYLE.md` gaya itu.
- Kalau gaya yang dipilih mesinnya **HTML Studio** (Swiss Motion, Cartoon preview bank): animator membuat `project/scene.html` mandiri dan operator-render me-render lewat `render.mjs`, mengikuti `references/render-guide.md`.

## Aturan umum (tetap berlaku, dari semua project)

- Bahasa: Indonesia, kalimat pendek, nada percakapan.
- Hook di 0-5 detik, pakai angka spesifik kalau ada.
- 1 scene = 1 ide = 1 kalimat. Teks layar maksimal 6 kata.
- Jangan pakai emoji sebagai ikon UI. Pakai teks / bentuk sederhana.
- Logo/nama brand hanya di awal atau akhir, bukan di tiap scene.
- Visual harus menceritakan narasi — harus ada karakter, bukan cuma teks/poster.
- Tiap ganti scene/beat, kamera zoom-in ke objek yang dibahas.
