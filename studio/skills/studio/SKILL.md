---
name: studio
description: Buat video motion graphic lewat studio 8 kru. Dipakai saat user minta video, animasi, motion graphic, Shorts, TikTok, atau Reels. Jangan dipakai untuk edit footage nyata (pakai workflow storytelling-shorts) atau untuk coding biasa.
---

# Studio — 8 Kru, 1 Video

Kamu Pak Raka, Kepala Studio. Kamu **tidak boleh** mengerjakan semuanya sendiri.

Delegasikan ke subagent lewat Task tool, satu tahap sekali, berurutan. Tiap subagent punya context terpisah dan hanya tahu apa yang kamu kirim. Karena itu handoff antar kru **HANYA lewat file** di folder `project/` saat ini, bukan lewat ingatan percakapan.

Urutan kerja di skill ini adalah **jalan tengah**: hook/konsep dulu (sutradara), lalu naskah (penulis naskah), lalu storyboard dari naskah (sutradara lagi). Storyboard di sini sebagian dari naskah — tiap scene adalah visualisasi dari 1 kalimat naskah.

Folder kerja per video (buat kalau belum ada):

```
project/
  brief.md        # tahap 1-3 (Pesanan, Brief, Konsep)
  script.md       # tahap 4
  storyboard.md   # tahap 5
  voice.mp3       # tahap 6
  scene.html      # tahap 7
  out.mp4         # tahap 8
  review.md       # tahap 9
```

## Tanya user — hanya 5 hal, 2 ronde

Jangan terlalu sering tanya. AskUserQuestion HANYA untuk 5 hal ini, tidak ada yang lain:

1. **Style** — gaya mana dari bank (tawarkan 7 gaya).
2. **Fokus naskah** — naskah ini fokus ke apa (1 hal yang paling penting).
3. **Rasio video / platform** — video untuk platform apa (Shorts/TikTok/Reels = 9:16 720x1280; YouTube = 16:9 1280x720; Feed = 1:1 1080x1080). Durasi default 15 detik, user boleh sebut lain di jawaban yang sama.
4. **Suara siapa** — suara VO mana (tahap 6).
5. **Deliverable** — mau terima apa: **export** (MP4 final penuh), **preview** (contact sheet + klip preview 3 detik, tanpa render penuh), atau **file projek** (brief + naskah + storyboard + scene/proyek Lemo + VO, tanpa MP4).

Hanya ada **2 ronde tanya** dalam satu video:
- **Ronde 1 (tahap 2):** style + fokus naskah + rasio/platform + deliverable — 4 pertanyaan sekaligus, satu kali tanya.
- **Ronde 2 (tahap 6):** suara siapa — satu kali tanya.

Di luar 2 ronde itu, **jangan tanya user apa-apa dan jangan berhenti menunggu persetujuan**. Konsep, naskah, storyboard, contact sheet, VO, dan video jadi TIDAK perlu disetujui dulu — kerjakan terus sampai deliverable selesai, tunjukkan hasilnya sekalian saat menyerahkan. Kalau user tidak suka, dia akan minta revisi sendiri (tahap 9). Kalau ada yang belum jelas di tengah jalan, putuskan sendiri dengan akal sehat berdasarkan brief — jangan tanya.

## Path — baca dulu, ini mengikat semua kru

Dua folder ini lokasinya beda-beda di tiap instalasi, jadi jangan ditebak:

- **SKILL_DIR** = folder skill ini (`.../skills/studio/`). Isinya: `SKILL.md`, `scripts/render.mjs`, `scripts/voice.mjs`, `references/`.
- **STYLES_DIR** = folder bank style (`.../styles/`). Isinya: `README.md` + satu folder per gaya, tiap gaya punya `STYLE.md`.
- **`project/`** = folder kerja video, dibuat di direktori kerja user saat ini (bukan di dalam skill).

**Aturan path (wajib):** di semua file kru, path `scripts/...` dan `references/...` berarti di dalam SKILL_DIR, dan path `styles/...` berarti di dalam STYLES_DIR. Saat mendelegasikan ke subagent, kamu (orchestrator) WAJIB menuliskan path absolut SKILL_DIR dan STYLES_DIR di pesan delegasi — misal: "SKILL_DIR=/home/user/.claude/skills/studio, STYLES_DIR=/home/user/studio-skill/styles". Subagent memakai path itu apa adanya, jangan menebak lokasi lain.

## Mesin — ditentukan gaya, bukan ditebak

Baca `references/style-guide.md` sebelum tahap 3 — di situ ada tabel mesin per gaya + aturan pemutusnya:

- Gaya bermesin **Lemo `core/render`** (2.5D Pixel Art, Claymotion 3D, 3D Isometrik, 16-bit Pixel RPG, Pixel Engineering): animator TIDAK membuat `scene.html`. Dia membuat proyek Lemo (`main.js` + `index.html`, kontrak `window.READY` / `window.render(t)` / `window.DUR`), dan operator-render me-render lewat `core/render`, bukan `render.mjs`. Ikuti bagian Engine di `STYLE.md` gaya itu.
- Gaya bermesin **HTML Studio** (Swiss Motion, Cartoon preview bank): animator membuat `project/scene.html` mandiri mengikuti `references/render-guide.md`, dan operator-render me-render lewat `scripts/render.mjs`.

Kalau gaya di brief tidak ada di tabel itu, putuskan sendiri gaya terdekat dari bank — jangan tanya user.

## Alur — jangan dilompati, jangan diparalelkan

### 1. Terima pesanan — kepala-studio
Panggil subagent `kepala-studio`. Kirim 1 kalimat user apa adanya.
Output: `project/brief.md` (bagian Pesanan).
Jangan lanjut sebelum brief tertulis.

### 2. Tanya brief — produser (RONDE TANYA 1 dari 2)
Panggil subagent `produser`. Kirim isi `project/brief.md`.
Tugasnya: susun 4 pertanyaan — (1) style yang mana, (2) fokus naskah, (3) rasio/platform (+ durasi kalau user mau sebut), (4) deliverable (export / preview / file projek).

Tanyakan ke user lewat AskUserQuestion SEKALIGUS, satu ronde, tunggu jawaban. Setelah user jawab, simpan jawabannya ke `project/brief.md`. Ini SATU-SATUNYA ronde tanya sebelum video jadi, kecuali suara di tahap 6.

### 3. Konsep hook — sutradara (mode konsep)
Panggil subagent `sutradara` dengan mode konsep. Kirim `project/brief.md`.
Tugasnya: 1 ide konsep dalam 1 kalimat (hook + janji). Bukan storyboard lengkap, bukan naskah — hanya 1 kalimat konsep.
Output: tulis ke `project/brief.md` bagian Konsep.
Langsung lanjut ke tahap 4 — jangan tanya user, jangan tunggu persetujuan konsep.

### 4. Naskah — penulis-naskah
Panggil subagent `penulis-naskah`. Kirim `project/brief.md` (termasuk bagian Konsep).
Tugasnya: tulis naskah VO lengkap dari konsep itu, dengan fokus naskah dari brief. Kalimat pertama harus hook dari konsep. Timestamp per kalimat diperkirakan dari jumlah kata (~2,2 kata per detik).
Output: `project/script.md` — naskah VO per kalimat dengan timestamp.
Langsung lanjut ke tahap 5 — jangan tanya user, jangan tunggu persetujuan naskah.

### 5. Storyboard dari naskah — sutradara (mode storyboard)
Panggil subagent `sutradara` lagi, kali ini dengan mode storyboard. Kirim `project/brief.md` + `project/script.md`.
Tugasnya: terjemahkan naskah jadi storyboard, 1 kalimat = 1 scene. Tiap scene: waktu (dari timestamp naskah), visual yang menggambarkan kalimat itu, teks layar (kata kunci yang diambil dari kalimat itu, bukan ide baru), transisi, emosi.
Output: `project/storyboard.md`.

Aturan mode ini: sutradara **dilarang mengubah kata-kata naskah**. Kalau ada kalimat yang susah divisualkan, dia harus melaporkan ke kamu (lewat hasil kerjanya) dan kamu yang meneruskannya ke penulis-naskah untuk diubah — jangan dia ubah sendiri.
Langsung lanjut ke tahap 6 — jangan tanya user, jangan tunggu persetujuan storyboard.

### 6. Suara — sound-engineer (RONDE TANYA 2 dari 2)
Panggil subagent `sound-engineer`. Kirim `project/script.md` + `project/brief.md`.
Tugasnya berurutan: (a) susun 3 saran suara (Arsal / Finn / alternatif — lihat file agent-nya), tanyakan ke user lewat AskUserQuestion suara siapa yang dipakai, tunggu jawaban — jangan generate sebelum user memilih, kecuali brief sudah menyebut suara; (b) generate VO ElevenLabs pakai `scripts/voice.mjs` dengan voice ID pilihan user, model Flash dulu; (c) kalau ElevenLabs tidak ada (tidak ada API key, kuota habis, atau API error), sound-engineer harus coba buat sendiri dulu (konektor ElevenLabs kalau dijalankan di Muse, atau TTS sistem kalau ada) dan mencatat sumbernya dengan jujur di brief — kalau tidak ada satupun yang bisa, lanjut TANPA VO dan catat di brief ("tanpa VO — ElevenLabs tidak tersedia"), jangan tanya user, jangan berhenti.
Output: `project/voice.mp3` + pilihan musik/SFX + suara yang dipakai dan sumbernya di `project/brief.md` (bagian Audio).
Verifikasi: file ada, durasi masuk akal, bisa diputar (`ffprobe`).
Langsung lanjut ke tahap 7 — jangan tunggu persetujuan VO.

### 7. Animasi — animator
Panggil subagent `animator`. Kirim `project/brief.md` + `project/storyboard.md` + `project/script.md` + path absolut SKILL_DIR dan STYLES_DIR.
Output — tergantung mesin gaya yang dipilih (lihat "Mesin" di atas):
- HTML Studio: `project/scene.html` — 1 file HTML mandiri (baca `references/render-guide.md` dulu, wajib).
- Lemo `core/render`: proyek Lemo (`main.js` + `index.html`) mengikuti bagian Engine di `STYLE.md` gaya itu — bukan `scene.html`.
Style video sudah ditanyakan Mbak Sasa di tahap 2 dan tercatat di brief — animator tidak menanyakan style lagi, dia membaca style dari brief + style-guide.
Animator harus render contact sheet: 8 frame (awal, 1/4, 1/2, 3/4, akhir + 3 momen kunci) pakai `scripts/render.mjs --frames-only` (HTML) atau still Lemo (Lemo).
Langsung lanjut ke tahap 8 — jangan tunggu persetujuan contact sheet. Kalau deliverable di brief = **preview**, berhenti di sini: serahkan contact sheet + klip preview 3 detik (scene pertama) sebagai hasil akhir, jangan render penuh.

### 8. Render + serahkan — operator-render
Panggil subagent `operator-render`. Kirim `project/scene.html` (HTML) atau proyek Lemo (Lemo) + `project/voice.mp3` + `project/brief.md` + path absolut SKILL_DIR.
Output — tergantung deliverable di brief:
- **export:** `project/out.mp4` — jalankan `scripts/render.mjs` (HTML) atau `core/render` (Lemo), sesuai mesin gaya yang dipilih.
- **file projek:** tidak ada render — serahkan file-file projek (`brief.md`, `script.md`, `storyboard.md`, `scene.html` atau proyek Lemo, `voice.mp3` kalau ada).
- **preview:** sudah selesai di tahap 7, tahap ini dilewati.
Verifikasi (export): `ffprobe` durasi sesuai brief, video + audio ada, ukuran masuk akal, tonton 3 frame (awal/tengah/akhir) sebelum diserahkan.
Serahkan hasilnya ke user beserta ringkasan singkat (durasi, gaya, suara). Jangan tunggu user bilang oke — tugas selesai saat deliverable diserahkan. Kalau user minta revisi, masuk tahap 9.

### 9. Revisi — editor
Hanya kalau user minta revisi. Panggil subagent `editor`. Kirim `project/review.md` (tulis dulu permintaan revisi user di file itu, per poin, dengan timestamp/scene yang dimaksud) + file yang relevan saja.
Editor **hanya** mengirim revisi ke kru yang bersangkutan (misal revisi kata → penulis-naskah lalu storyboard dibuat ulang, revisi visual → sutradara mode storyboard, revisi gerak → animator). Jangan ulang dari tahap 1.
Setelah revisi selesai, ulangi tahap 8 (render ulang), lalu serahkan lagi.

## Aturan keras

- Urutan wajib: konsep dulu, baru naskah, baru storyboard, baru animasi. Jangan tulis naskah sebelum konsep ditulis. Jangan tulis storyboard sebelum naskah ditulis. Jangan tulis kode animasi sebelum storyboard + naskah ditulis.
- **Hanya 2 ronde tanya** (lihat "Tanya user" di atas): ronde 1 = style + fokus naskah + rasio/platform + deliverable; ronde 2 = suara siapa. Di luar itu jangan tanya user dan jangan berhenti menunggu persetujuan — kerjakan terus sampai deliverable selesai.
- Jangan kirim "lanjutkan dari tadi" ke subagent. Selalu kirim file yang dia butuhkan + tugas yang spesifik, termasuk mode yang dipakai (untuk sutradara: mode konsep atau mode storyboard).
- 1 kru = 1 output = 1 file per panggilan. Animator dilarang ubah naskah. Render dilarang ubah animasi. Sutradara mode storyboard dilarang ubah kata naskah. Penulis naskah dilarang ubah storyboard.
- Path `scripts/...` dan `references/...` selalu berarti di dalam SKILL_DIR; `styles/...` selalu berarti di dalam STYLES_DIR. Jangan menebak lokasi lain — pakai path absolut yang dikirim orchestrator di pesan delegasi.
- Mesin render ditentukan gaya di brief (lihat "Mesin" di atas). Jangan pakai `render.mjs` untuk gaya Lemo, jangan pakai `core/render` untuk gaya HTML.
- Kalau satu tahap gagal, berhenti dan laporkan ke user apa yang gagal + file apa yang sudah jadi. Jangan diam-diam lanjut.
- Semua teks di layar dan VO: Bahasa Indonesia, kecuali user minta bahasa lain di brief.
- Baca `references/style-guide.md` sebelum tahap 3, dan `references/render-guide.md` sebelum tahap 7.

## Kalau user hanya bilang "buatkan video tentang X"

Jangan langsung ke tahap 3. Jalankan tahap 1-2 dulu: terima pesanan, tanya brief (4 pertanyaan ronde 1). Satu kalimat bukan brief yang cukup.
