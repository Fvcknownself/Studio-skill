# Model Teks — KHUSUS Gaya 3D Isometrik Saja

Keputusan kamu 7 Des 2026 ~21:50 WIB: bedakan jenis teks yang ada di video dan tentukan modelnya masing-masing. Model final per jenis ditetapkan kamu 7 Des 2026 ~21:56 WIB (di bawah ini).
**PENTING — koreksi kamu 7 Des 2026 ~22:10 WIB: 4 jenis teks ini HANYA untuk gaya 3D Isometrik, BUKAN untuk seluruh style. Gaya lain (hd-2d, Claymotion, Swiss Motion, dst) punya model 4 jenis teksnya sendiri-sendiri, ditentukan terpisah nanti. Jangan pakai file ini untuk gaya lain.**

Aturan utama: **1 scene = maksimal 2 jenis teks di layar bersamaan** (biasanya Judul + Subtitle, atau Callout + Subtitle). Jangan tampilkan keempatnya sekaligus.

## 1. Teks Judul & Subjudul — Title / Lower Third
**Model (keputusan kamu): teks nempel di scene.**
- Judul/subjudul bukan overlay HUD yang melayang — dia menempel di scene itu sendiri: jadi papan/sign/plakat di dinding, di meja, atau di objek denah, mengikuti perspektif/kamera scene.
- Muncul: hanya di awal segmen / saat pembicara baru muncul. Bukan di tiap scene.
- Tipografi: headline, 1 baris judul + 1 baris subjudul kecil (nama + jabatan / topik).
- Animasi: muncul bersama scene (bukan slide-in HUD terpisah).
- Durasi: 2-3 detik, lalu hilang (atau tetap sebagai bagian set selama segmen itu).
- Contoh Studio: "SATU KALIMAT MASUK" sebagai papan di dinding denah; "PAK RAKA — Kepala Studio" sebagai name plate di meja/di dekat karakter.

## 2. Teks Penjelas / Poin Kunci — Callout / Bullet Text
**Model (keputusan kamu): model card variatif dengan ease in-out.**
- Callout tampil sebagai **card** — bukan teks polos. Bentuk card-nya variatif per poin (bisa beda bentuk/posisi/ukuran antar callout, jangan 1 template yang sama terus).
- Muncul: di tengah scene, tepat saat kata itu diucapkan di VO.
- Posisi: di dekat objek/karakter yang dibahas, atau tengah layar kalau itu angka/kutipan besar.
- Tipografi: kata kunci BESAR, maksimal 6 kata, 1 kata diberi warna aksen.
- Animasi: **ease in-out** — card masuk dengan ease (mulai pelan, ngebut, berhenti pelan), dan keluar juga dengan ease. Jangan linear, jangan pop mendadak.
- Durasi: selama kalimat itu diucapkan, lalu hilang saat scene berganti. Kalau ada langkah (1, 2, 3), card muncul berurutan dengan ease masing-masing.
- Contoh Studio: card "8 KRU" di atas denah; card "1 KALIMAT" di dekat kertas pesanan.

## 3. Teks Takarir / Subtitle
**Model (keputusan kamu): subtitle perkata dengan safezone MarginL=140 / MarginR=140 (maksimal ~20 karakter per baris agar tidak over ke pinggir) dan posisi dinaikkan ke MarginV=465.**
- Subtitle **perkata** — kata muncul/highlight satu-satu mengikuti ucapan (bukan 1 kalimat penuh sekaligus, bukan typewriter per huruf).
- Safezone: MarginL=140, MarginR=140 — teks tidak boleh melewati 140 px dari tepi kiri/kanan (untuk canvas 720 lebar).
- Per baris maksimal **~20 karakter** — kalau kalimat lebih panjang, pecah jadi 2 baris (atau ganti lebih cepat), jangan dipaksakan 1 baris panjang sampai ke pinggir.
- Posisi: **MarginV=465** — subtitle dinaikkan (bukan nempel di bawah layar), supaya tidak menutupi dialogue box / area bawah scene.
- Tipografi: sans biasa, ukuran lebih kecil dari Judul dan Callout, warna putih/krem di atas pita gelap tipis.
- Durasi: sinkron VO, ganti per kalimat.
- Contoh Studio: "Satu kalimat masuk," / "delapan ruangan" / "langsung kerja." — muncul perkata, maksimal 20 karakter per baris, MarginV=465.

## 4. Teks Keterangan Tambahan — Caption / Watermark / Credit
**Model (keputusan kamu): kalau ada, kecil di pojok bawah kanan.**
- Hanya kalau ada — kalau tidak ada sumber/credit, jenis ini tidak tampil sama sekali.
- Posisi: **pojok bawah kanan**, kecil, 1 baris.
- Tipografi: paling kecil dari semua jenis, warna muted/transparan 60-70%, tanpa latar, tanpa animasi, statis.
- Durasi: watermark sepanjang video; sumber data 2-3 detik saat datanya muncul; credit 2-3 detik di akhir.
- Contoh Studio: "@fvcknownself" (pojok bawah kanan, sepanjang video); "published by @fvcknownself" (layar akhir).

## Ringkas — cara bedainnya di storyboard

Saat Bang Dimas menulis storyboard, tiap teks layar harus diberi label jenisnya + modelnya:

```
- Judul: "SATU KALIMAT MASUK" (Title, nempel di scene — papan di dinding, 0-2 detik)
- Callout: "8 KRU" (Callout, card variatif ease in-out, saat VO bilang "delapan kru")
- Subtitle: "Satu kalimat masuk, delapan ruangan langsung kerja." (Subtitle perkata, MarginL/R=140, maks ~20 karakter/baris, MarginV=465, sinkron VO)
- Caption: "@fvcknownself" (Watermark, kecil pojok bawah kanan, sepanjang video — kalau ada)
```

Kalau di storyboard tertulis "Teks layar: ..." tanpa label jenis, storyboard itu belum lengkap — kembalikan ke Bang Dimas.
