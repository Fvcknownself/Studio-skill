# Render Guide — scene.html harus deterministik

> Panduan ini HANYA untuk gaya bermesin HTML Studio (Swiss Motion, Cartoon preview bank). Untuk gaya bermesin Lemo `core/render`, jangan pakai panduan ini — ikuti bagian Engine di `STYLE.md` gaya itu. Path `scripts/...` di bawah berarti di dalam SKILL_DIR yang dikirim orchestrator.

## Aturan 1: waktu dari `?t=`, bukan dari jam asli

`scene.html` membaca detik dari query:

```js
const params = new URLSearchParams(location.search);
const t = parseFloat(params.get("t") || "0"); // detik, 0 sampai durasi
```

Jangan pakai `Date.now()` / `performance.now()` sebagai sumber waktu utama.
Kalau butuh animasi berjalan di browser saat preview, boleh pakai jam asli HANYA untuk preview, tapi saat `?t=` ada, `t` itu yang menang.

Alasannya: render mengambil screenshot per frame (`t = 0, 1/30, 2/30, ...`). Kalau waktu dari jam asli, tiap render hasilnya beda dan frame bisa loncat.

## Aturan 2: 1 file mandiri

- HTML + CSS + JS inline dalam 1 file `scene.html`.
- Tanpa dependensi internet: jangan load font/CDN/JS dari luar. Font sistem (`system-ui`, Georgia, serif) atau font yang dibundel lokal.
- Gambar: inline SVG / CSS saja. Jangan pakai URL eksternal, jangan pakai foto.

## Aturan 3: ukuran tetap

- Vertikal Shorts: 720x1280 (render default). Horizontal: 1280x720.
- Jangan ubah ukuran canvas di tengah video.
- Teks layar: besar, kontras tinggi, maksimal 6 kata per layar, jangan sampai terpotong di tepi (beri padding minimal 48px).

## Aturan 4: cek sebelum render full

Jalankan contact sheet dulu (3 frame: awal, tengah, akhir):

```
node $SKILL_DIR/scripts/render.mjs --frames-only --scene project/scene.html --out project/contact-sheet --duration 15
```

Perbaiki kalau: teks terpotong, elemen keluar canvas, frame hitam/kosong, atau frame di `t=0` dan `t=akhir` tidak masuk akal.

Perhatian: jangan fade opacity ke 0 di awal scene. Frame di `t` = awal scene harus sudah terlihat penuh — kalau opacity mulai dari 0, frame pertama jadi kosong/hitam. Animasikan posisi (translateY) saja, opacity tetap 1.

Contact sheet ini cek sendiri oleh animator — BUKAN persetujuan user. Setelah 3 frame beres, langsung render full (kalau output = export):

```
node $SKILL_DIR/scripts/render.mjs --scene project/scene.html --audio project/voice.mp3 --out project/out.mp4 --fps 30 --duration 15 --width 720 --height 1280
```

## Contoh pola animasi (fungsi dari t)

```js
function draw(t) {
  // t dalam detik. Contoh: teks masuk 0-0.5 dtk (geser naik), diam, lalu keluar 2.5-3 dtk (geser turun).
  // Opacity SELALU 1 — jangan pernah dianimasikan ke 0 (lihat Aturan 4).
  const masuk = Math.min(1, Math.max(0, t / 0.5));       // 0 -> 1
  const keluar = Math.min(1, Math.max(0, (t - 2.5) / 0.5));
  const opacity = 1;
  const y = 100 - masuk * 20 + keluar * 20;
  // ... gambar dengan opacity & y ini
}
```

Semua gerak harus bisa ditulis sebagai fungsi `t` seperti di atas. Kalau gerakmu tidak bisa ditulis begitu, ubah desainnya sampai bisa.
