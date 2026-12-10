# Claymotion — Gaya ke-2 Bank Style Studio

> Figur tanah liat lembut yang dibentuk tangan, permukaan matte dengan bekas jempol, set handmade dari meja kayu dan dinding kertas, cahaya studio hangat, gerak patah-patah stop-motion: dunia mainan yang kelihatan disentuh, bukan di-render.
> Inspirasi: claymation / stop-motion tanah liat ala Wallace & Gromit dan Aardman. Gaya ini dan demonya tidak ada hubungan dengan Aardman/Wallace & Gromit; jangan pakai karakter, nama, atau properti mereka.
> Ditambahkan 7 Des 2026 — gaya ke-2 di bank, setelah 2.5D Pixel Art (lemo-hd2d). Bank sekarang berisi 7 gaya.

## 1. Essence, dan apa yang bukan

**Tanah liat yang dibentuk tangan.** Semua yang terlihat — figur, meja, dinding, lampu, layar — terbuat dari clay: bentuk bulat lembut, sudut tumpul, permukaan matte yang tidak mengkilap, dan **bekas jempol** (lekuk dan bintik halus) di permukaan. Set-nya **handmade dan sederhana**: meja kayu, dinding kertas krem, lampu studio hangat, bukan dunia 3D yang sempurna.

Kontras kuncinya: bentuknya **lembut dan bulat**, geraknya **kasar dan patah-patah** — pose melompat tiap ~0,2–0,3 detik seperti foto stop-motion, bukan meluncur halus. Cahaya tetap hangat dan stabil, seperti lampu studio di atas meja kerja.

Bukan kartun vector yang licin (tidak ada garis outline hitam tebal atau warna flat sempurna), bukan stop-motion foto beneran (tidak ada kamera fisik atau clay asli — ini clay 3D yang di-render, lihat §8).

## 2. Warna

- **Palet hangat, matte, desaturasi sedang.** Tidak ada warna neon, tidak ada hitam murni.
- Tanah liat utama:
  - Terakota `#c96f4a` — aksen utama, lampu, detail hangat
  - Krem `#f2e3c9` — dinding kertas, kulit, kertas pesanan
  - Biru lembut `#7aa5c4` — Pak Raka (hero), satu-satunya biru jenuh di set
  - Hijau sage `#9db38a` — daun / detail set
  - Mustard `#e0a83c` — lampu, bintang, aksen kecil
  - Pink clay `#d99a8c` — pipi, detail lembut
  - Abu biru `#6b7d8c` — figur "Claude sendirian" (dingin, lelah)
  - Ungu clay `#a58bb0` — salah satu kru
- Set:
  - Dinding: krem kertas `#f6e8d4` sampai `#efdcbe`, dengan garis serat kertas halus
  - Meja/lantai kayu: `#b07a4a` terang, `#9c6b3f` gelap, serat kayu berupa garis melengkung tipis
  - Bayangan: coklat hangat transparan `rgba(90,50,20,0.25)`, bukan hitam
- Tiap scene punya 1 warna dinding + 1 warna meja sendiri supaya potongan ke tempat baru langsung terbaca. Gelap di scene 2 bukan hitam — tetap coklat hangat gelap `#5a3d28` dengan lampu meja amber.
- Hero memakai biru lembut `#7aa5c4` / baju biru `#5b8db0` yang tidak dipakai set mana pun, supaya gampang ditemukan.

## 3. Tipografi

- Headline: sans-serif bulat, tebal, huruf kapital (Arial Rounded / "Trebuchet MS" / sans-serif sistem, fallback Georgia kalau tidak ada) — bentuk hurufnya ikut bulat seperti clay.
- Teks layar di atas **plakat clay**: pelat krem bulat dengan bayangan lembut, teks coklat gelap `#4a3220`, bukan teks melayang tanpa latar.
- Subtitle / dialog: sans-serif biasa, 1–2 baris, di atas **tablet clay** bawah (pelat krem, sudut sangat bulat), teks coklat gelap.
- Teks layar maksimal 6 kata. Judul besar 1 baris, sub-judul 1 baris kecil di bawahnya.

## 4. Gerak

- **Semuanya stepped, tidak ada yang meluncur.** Semua pose, posisi, dan ekspresi berubah lompat tiap **0,25 detik** (4 fps efektif untuk pose; dihitung dari `Math.floor(t*4)`). Ini yang bikin terasa stop-motion.
- Walk/idle: 2 pose bergantian (tangan naik / tangan turun, kepala miring kiri / kanan), ganti tiap 0,25–0,5 detik.
- Kedip: mata menutup 1 step tiap ~2 detik.
- Lampu: terangnya berubah lompat kecil (bukan sinus halus) — 3 tingkat terang yang bergilir.
- Benda yang "dikerjakan" (kertas, tombol, tablet) ikut melompat kecil tiap step, seolah digerakkan tangan animator.
- Jangan pakai easing, lerp, atau transisi CSS yang halus. Kalau ada yang harus bergerak dari A ke B, dia **melompat** dari A ke B dalam 1 step.
- Transisi antar scene: cut langsung, atau iris bulat (lingkaran membesar) — jangan fade halus yang panjang; maksimal fade 0,2 detik.

## 5. Kamera

- **Eye-level, dekat, seperti meja kerja.** Kamera tidak pernah dari atas jauh (itu hd-2d). Jaraknya seperti orang melihat diorama di atas meja: figur besar di frame, set terlihat di belakangnya.
- Framing: 1 figur utama ~1/4 tinggi frame di tengah; figur kecil (kru) ~1/10 tinggi frame saat berbaris.
- Set selalu punya 3 lapis: dinding belakang (kertas), meja tengah (kayu), figur di depan meja. Jangan biarkan figur melayang tanpa meja di bawahnya.
- Depth: bayangan lembut di bawah tiap figur dan di bawah meja — bayangan itu yang membuat clay terasa duduk di set, bukan ditempel.
- **Zoom-in per beat — aturan kamu 7 Des 2026 ~22:26 WIB:** tiap ganti scene — atau ganti beat narasi di dalam satu scene — kamera zoom-in ke objek yang sedang dibahas. Di gaya ini zoom-nya stepped seperti semua gerak clay: melompat tiap 0,25 detik mengikuti langkah pose, bukan meluncur halus. Zoom bertahap per beat; zoom harus terasa tapi tidak sampai objek keluar frame / pecah.
- Komposisi per scene:
  - Scene 1: Pak Raka besar di tengah, 8 kru kecil berbaris di belakang di atas meja.
  - Scene 2: 1 figur kecil sendirian di tengah meja gelap, laptop menyala, ruang kosong di sekelilingnya.
  - Scene 3: peta 8 ruangan dari depan (bukan top-down) — 8 kotak clay berdampingan, 1 kru per kotak.
  - Scene 4: layar besar di tengah, 8 kru duduk berbaris di bawahnya menghadap layar.

## 6. Native moves (pakai yang ceritanya butuh)

- **Jempol yang membentuk.** Figur atau benda "dibentuk" dengan cara muncul dari gumpalan clay yang membulat — 2-3 step membesar dari bola kecil.
- **Lampu studio menyala.** Lampu meja clay menyala dengan 3 tingkat terang, cahaya hangatnya jatuh ke meja.
- **Kertas pesanan diserahkan.** Selembar kertas krem melompat dari tangan ke tangan, 1 step per pindah.
- **Kotak kru menyala satu-satu.** Di scene 3, tiap ruangan clay menyala bergiliran (lampu kecil di atas tiap kotak).
- **Layar preview menyala.** Layar clay di scene 4 menyala terang, pantulan hangatnya jatuh ke wajah kru.

## 7. Pitfalls — jangan lakukan ini

- Terlalu halus → kalau geraknya meluncur, bukan claymotion lagi, itu kartun biasa. Semua gerak harus stepped.
- Terlalu mengkilap → clay itu matte. Jangan pakai gradient mengkilap keras atau highlight putih besar; highlight hanya bintik kecil lembut di atas.
- Terlalu banyak detail → clay itu bentuk sederhana. Jangan gambar jari, rambut helai, atau tekstur rumit; 1 figur = kepala bulat + badan bulat + 2 tangan + 2 kaki.
- Warna terlalu jenuh / neon → clay warnanya hangat dan kalem; jenuh hanya untuk 1 aksen per scene.
- Figur melayang → tiap figur wajib punya bayangan di meja/lantai di bawahnya.
- Jangan pakai karakter Wallace & Gromit atau properti Aardman — figur dan set harus dari brief kita sendiri.

## 8. Engine — PENTING

Gaya ini **dijalankan di mesin Three.js 3D clay** (Lemo `core/render`) — figur tanah liat 3D beneran: mesh clay dengan material matte + noise bekas jempol, set clay penuh, cahaya studio hangat, kamera ease in/out.

- Versi kanon: karakter v3 (kepala panjang, hidung besar, tangan mitten tanpa jari kapsul — meniru bentuk tangan clay ala Aardman) + set clay penuh (dinding, lantai, pintu, lampu, properti semua clay).
- Render: Lemo `core/render` (`video.mjs`/`still.mjs`, kontrak `window.READY` / `window.render(t)` / `window.DUR`), dengan `LEMO_ANGLE=swiftshader` dan `PLAYWRIGHT_CHROME=<path-ke-chrome-headless-shell>`.
- Biaya render: scene 1, 3 detik, ~85 detik di VM ini.
- **Batasan jujur:** gerak stepped (pose melompat tiap ~0,25 detik), detail wajah minimal, tanpa suara.
- **Versi lama (arsip, bukan kanon):** aproksimasi clay di canvas 2D (`scene.html` + `render.mjs`) — bentuk bulat + gradient matte + bintik bekas jempol. Jangan pakai versi ini untuk video baru; hanya sebagai pembanding.

## Preview yang sudah dites

- `preview-scene1.mp4` — scene 1 (0–3 detik), 720x1280, terverifikasi ffprobe (lihat laporan di bawah).
- `contact-sheet/` — 8 frame dari 15 detik penuh, dicek visual.
- `scene.html` — file scene lengkap 15 detik, 4 scene.

## Catatan render (diisi saat verifikasi)

- Render pertama 7 Des 2026 ~10:46 WIB: contact sheet 8 frame (t=0 / 2,25 / 4,5 / 6,75 / 9 / 11,25 / 13,5 / 14,985) dicek visual semua — tidak ada frame kosong/hitam, semua judul terbaca.
- `preview-scene1.mp4`: ffprobe 720x1280, H.264, 30 fps, 90 frame, tepat 3,000000 detik, 75 KB; frame tengah (n=45) dicek visual, sesuai scene 1.
- Cacat yang ditemukan dan diperbaiki saat cek visual: (1) kepala figur terlepas dari badan di semua scene — jarak kepala-badan diperkecil; (2) laptop menutupi figur + jam tertutup plakat judul di scene 2 — laptop dipindah ke kanan figur, jam diturunkan; (3) sandaran kursi di scene 4 terlalu besar dan menutupi kepala kru — kursi dihapus.
- Catatan: `styles/README.md` (indeks bank) belum di-update — masih hanya mencantumkan lemo-hd2d. Tambahkan 1 baris Claymotion ke tabel itu sebelum gaya ini ditawarkan Mbak Sasa.
