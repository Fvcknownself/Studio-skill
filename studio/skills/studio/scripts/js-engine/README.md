# JS Engine — mesin render Studio berbasis JS (bukan HTML)

Mesin baru Studio, permintaan kamu 7 Des 2026 ~11:33 WIB: alat kerjanya
pakai JS, dan kamera bergerak pakai ease in / ease out.

Bedanya dengan mesin lama (`../render.mjs` + `scene.html`):
- Mesin lama: scene-nya HTML/DOM + CSS, `render.mjs` screenshot `scene.html?t=`.
- Mesin baru: scene-nya **JS murni di Canvas 2D** (`scene.js`), kamera di
  `camera.js`, `player.html` hanya wadah `<canvas>` — tidak ada gambar,
  teks, warna, atau animasi di HTML. `render-js.mjs` screenshot
  `player.html?t=` per frame, lalu ffmpeg jadi MP4. Pola cari Chrome dan
  rangkai ffmpeg-nya sama dengan mesin lama, supaya gampang dipahami.
- `render.mjs` lama **tidak diubah** dan masih bisa dipakai.

## Isi folder

| File | Isi |
|---|---|
| `camera.js` | Easing + keyframe kamera. Tanpa dependensi. |
| `scene.js` | Contoh scene: Claymotion scene 1 (0-3 detik). Canvas 2D murni. |
| `player.html` | Wadah tipis: `<canvas>` + load `camera.js` + `scene.js` + baca `?t=`. |
| `render-js.mjs` | Screenshot per frame via headless Chrome, ffmpeg jadi MP4. |
| `out.mp4` | Hasil render contoh (720x1280, 30fps, 3,0 detik, terverifikasi). |
| `checks/` | Frame awal/tengah/akhir dari `out.mp4` yang sudah dicek visual. |

## Cara pakai

```bash
cd studio/skills/studio/scripts/js-engine
CHROME_PATH=<path-ke-chrome-headless-shell> \
  node render-js.mjs --duration 3 --fps 30 --width 720 --height 1280 --out out.mp4
```

Opsi: `--scene player.html` (default: `player.html` di folder ini),
`--duration` (detik, default 3), `--fps` (default 30), `--width` /
`--height` (default 720x1280), `--out`, `--frames-only` (contact sheet
8 frame), `--audio voice.mp3`, `--chrome /path/ke/chrome`.
Tanpa `CHROME_PATH`, script cari Chrome di PATH, lalu Playwright
(hanya kalau browser-nya benar-benar terdownload) — sama seperti
`render.mjs` lama.

## Cara nambah keyframe kamera

Kamera didefinisikan di `scene.js` sebagai daftar key. Ease ditulis di
key **awal** segmen (berlaku dari key itu ke key berikutnya):

```js
var CAM_KEYS = [
  { t: 0, x: -30, y: -50, zoom: 0.85, ease: "easeInOutCubic" },
  { t: 3, x: 30, y: 10, zoom: 1.15, ease: "easeInOutCubic" },
];
var cam = window.Camera.camera(t, CAM_KEYS);
window.Camera.applyToContext(ctx, cam, 720, 1280);
// ... gambar dunia ...
ctx.restore(); // tutup transform kamera
```

- `x, y`: titik yang dilihat kamera (px dunia). `x` naik = dunia tampak
  geser ke kiri (pan kanan).
- `zoom`: `<1` wide, `1` pas, `>1` close.
- Di luar rentang key (t < key pertama / t > key terakhir), kamera diam
  di nilai key terdekat — tidak error, tidak lompat.

Contoh lain — push-in lalu hold, lalu pull-back:

```js
var CAM_KEYS = [
  { t: 0, x: 0, y: 0, zoom: 1.0, ease: "easeInOutCubic" },  // mulai
  { t: 2, x: 0, y: 0, zoom: 1.3, ease: "easeInOutSine" },   // close, tahan
  { t: 4, x: 0, y: 0, zoom: 1.3, ease: "easeOutCubic" },    // hold 2 detik
  { t: 6, x: 0, y: 0, zoom: 0.9, ease: "easeOutCubic" },    // pull-back lembut
];
```

## Easing yang tersedia (`camera.js`, global `Camera`)

| Nama | Artinya | Cocok untuk |
|---|---|---|
| `easeInQuad` | Pelan di awal, cepat di akhir | Kamera "masuk" / berangkat |
| `easeOutCubic` | Cepat di awal, pelan di akhir | Kamera "mendarat" lembut |
| `easeInOutCubic` | Pelan di awal dan akhir, cepat di tengah | Push-in / pull-back (paling sering dipakai) |
| `easeInOutSine` | Sama halusnya, kurva lebih lembut | Pan pelan / gerakan melayang |
| `linear` | Laju tetap (fallback kalau nama ease salah) | Jarang dipakai untuk kamera |

Semuanya menerima `u` 0..1 dan mengembalikan 0..1. `Camera.easeByName(nama, u)`
dipakai `camera()` untuk tiap segmen; nama yang tidak dikenal jatuh ke
`linear` (bukan error).

## Aturan yang sengaja dibedakan di contoh scene ini

- **Figur clay tetap STEPPED** (pose melompat tiap 0.25 detik,
  `Math.floor(t*4)`) — itu ciri stop-motion Claymotion.
- **Kamera justru SMOOTH dengan ease** — itu permintaan kamu.
  Jangan samakan keduanya: kalau kamera ikut stepped, gerakannya
  jadi sentak-sentak dan tidak terasa seperti kamera beneran.
- **HUD tidak ikut kamera**: plakat judul, tablet dialog, dan progress
  bar digambar setelah `ctx.restore()`, supaya teks selalu terbaca
  walaupun dunia di-zoom. Dunia (dinding, pintu, lampu, figur) yang
  ikut kamera.

## Batasan jujur

- Masih butuh **headless Chrome** untuk screenshot canvas (sama seperti
  mesin lama). Yang berubah adalah *apa* yang di-screenshot (JS canvas,
  bukan DOM HTML), bukan cara rendernya.
- Ini **Canvas 2D, bukan WebGL 3D**: tidak ada cahaya/bayangan 3D
  beneran, tidak ada model 3D. "Clay"-nya tetap aproksimasi 2D
  (bentuk bulat + gradient matte + bintik jempol), seperti di
  `styles/claymotion/scene.html`.
- `scene.js` contoh ini hanya scene 1 (0-3 detik). Scene 2-4 belum
  dipindah ke JS — polanya sama: tambah keyframe kamera + gambar
  dunia per scene, lalu `window.DUR` disesuaikan.
