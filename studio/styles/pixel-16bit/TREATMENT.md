# Treatment — Studio 8 Kru, gaya 16-bit Pixel RPG (scene 1, 3 detik)

Gaya: Lemo `pixel-rpg` (16-bit Pixel RPG). Bukan demo "The Last Save Point" — cerita, set, dan shot dari brief Studio sendiri.

## Tiga struktur kandidat

1. **Overworld tour** — peta kantor top-down, tiap ruangan dimasuki lewat pintu (transisi mosaic). Cocok untuk film panjang, terlalu berat untuk 3 detik.
2. **Menu / save file** — cerita diceritakan lewat menu PARTY dan save file (8 kru = 8 slot). Kuat sebagai bahasa game, tapi butuh penonton paham menu.
3. **Dialog box + party di lobi (DIPILIH)** — satu ruangan lobi, Pak Raka di depan menerima kertas pesanan, 7 kru di belakangnya; kamera zoom-in per beat ke Raka; dialog box RPG mengetik kalimatnya. Paling langsung: narasi scene 1 ("satu kalimat masuk") diceritakan lewat sistem game yang paling dikenal — dialog box + portrait.

## Scene 1 (0–3 detik) — "Satu kalimat masuk"

| Beat | Waktu | Gambar | Kamera |
|---|---|---|---|
| A — wide | 0,0–1,0 | Lobi studio: pintu STUDIO, 2 lampu amber (cahaya = dither), jendela malam + bintang, Pak Raka di depan memegang kertas, 7 kru berbaris di belakang, title card pixel "SATU KALIMAT MASUK" | Wide, seluruh framebuffer |
| B — zoom ke Raka | 1,0–2,0 | Raka hop maju (acting ala game), kertas terangkat, system window atas: "PAK RAKA MENERIMA PESANAN!" | Zoom 1,5× ke Raka |
| C — dialog | 2,0–3,0 | Dialog box RPG bawah: portrait Raka + teks mengetik "SATU KALIMAT MASUK, DELAPAN RUANGAN LANGSUNG KERJA." + ▼ berkedip | Zoom 2,0× ke Raka + kertas |

## Kompleksitas 16-bit (yang membedakan dari hd-2d)

- Framebuffer terindeks 180×320, palet ~28 warna (bukan gradasi bebas); gradasi = dither Bayer 4×4.
- 4 lapis parallax (jendela/bintang, dinding, lantai, kru) + partikel debu + lampu berkedip stepped.
- 8 sprite kru berbeda warna + portrait Raka 16×16 + UI game (title card, system window, dialog box, HP bar).
- Palet lindung: biru Raka #1f53b8 tidak pernah kena efek palet — benang merah film.
- Gerak stepped 8 fps (sprite), kamera integer-pixel, transisi snap — tanpa alpha fade, tanpa bloom, tanpa DOF.

## Model teks gaya ini (per gaya, bukan Isometrik)

- Judul: pixel font 2×, Bayer-dissolve masuk/keluar, tengah atas.
- Callout: system window tipis di atas ("PAK RAKA MENERIMA PESANAN!").
- Subtitle: dialog box RPG bawah + portrait, mengetik ~38 karakter/detik.
- Caption: "© FVCKNOWSELF" kecil pojok bawah kanan (beat A saja).

Tanpa suara/musik di preview ini. Satu gaya per video; gaya ini bukan hd-2d.
