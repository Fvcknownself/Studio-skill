# Test Log — Rute A, 6 Des 2026 ~18:20 WIB

## Yang diuji
Demo 15 detik `examples/demo-15detik/` — 4 scene, Bento Editorial biru, tanpa VO.

## Hasil
- Contact sheet: 8 frame, OK. Ditemukan 2 bug saat tes, sudah diperbaiki:
  1. `render.mjs` frames-only: frame terakhir salah hitung jadi t=224.85 (seharusnya 14.985). Diperbaiki: fraksi terakhir 0.999 x durasi.
  2. `scene.html`: fade opacity ke 0 di awal scene bikin frame pertama kosong (5,3 KB). Diperbaiki: opacity tetap 1, animasi hanya translateY. Aturan ini ditambahkan ke `references/render-guide.md`.
- Full render: 450 frame, 30fps, 720x1280, durasi 15.000000 detik, 205 KB, `ffprobe` OK.
- Cek visual MP4 (frame ke-30 / 210 / 390): Scene 1 "1 KALIMAT MASUK" + 8 tile kru, Scene 3 "8 KRU KERJA", Scene 4 "SEKALI INSTALL" — semua terbaca, tidak ada frame hitam/kosong.
- `node --check` render.mjs + voice.mjs: OK.

## Kendala environment (VM ini, bukan skill-nya)
- `npx playwright install chromium` gagal 2x: download putus di 90% (server closed connection, cdn.playwright.dev).
- Solusi yang berhasil: `curl -L` langsung ke URL zip yang sama, 125 MB selesai 100% dalam 51 detik, lalu `CHROME_PATH` ke `chrome-headless-shell`. `render.mjs` sudah diubah: prioritas CHROME_PATH dulu, lalu Chrome di PATH, baru Playwright (dan hanya kalau browser-nya benar-benar ada).
- Chrome bawaan Muse (`/opt/meta-chromium/chrome`) tidak bisa dipakai: butuh Hatch WebGL domain policy.

## Update urutan — 6 Des 2026 ~18:30 WIB (keputusan kamu)
Urutan diubah ke jalan tengah: hook/konsep dulu (sutradara, mode konsep) → naskah (penulis naskah, dari konsep) → storyboard dari naskah (sutradara, mode storyboard, 1 kalimat = 1 scene, dilarang ubah kata naskah). Alasan: cerita dipimpin naskah, tapi hook visual tetap dari sutradara. File yang diubah: SKILL.md (tahap 3-5, total 9 tahap), sutradara.md (2 mode), penulis-naskah.md (input brief+konsep), kepala-studio.md (template brief + bagian Konsep), editor.md (revisi kata → naskah lalu storyboard dibuat ulang), demo brief.md, README.md, BLUEPRINT.md. Demo 15 detik tidak perlu render ulang — file hasil akhirnya (brief/script/storyboard/scene/out.mp4) sudah konsisten dengan urutan baru.

## Update Mas Ojan — 6 Des 2026 ~18:34 WIB (permintaan kamu)
- Mas Ojan sekarang tanya dulu suara siapa (kasih 3 saran: Arsal, Finn, Putra/Vidi/Maya), tunggu user pilih, baru generate. Sebelumnya langsung generate tanpa tanya.
- Kalau tidak ada ElevenLabs: coba buat sendiri dulu (konektor ElevenLabs Muse / TTS sistem), catat jujur di brief kalau itu VO fallback; kalau tidak bisa, berhenti dan tanya user: kasih API key, rekam/upload VO sendiri, atau lanjut tanpa VO. Jangan pernah klaim VO fallback itu ElevenLabs.
- Catatan kuota: kalau API mengembalikan error kuota, voice.mjs memperingatkan dan melarang ulang model yang sama — langsung ke fallback.
- File diubah: sound-engineer.md, SKILL.md tahap 6, voice.mjs, README.md.

## Update Kak Tari — 6 Des 2026 ~18:38 WIB (permintaan kamu, lalu DIBATALKAN ~18:41 WIB)
- Sempat diubah: Kak Tari tanya dulu style gerak sebelum menulis kode (3 saran: Halus/Smooth, Pop/Energik, Minimal/Clean).
- Dibatalkan atas keputusan kamu: style sudah ditanyakan Mbak Sasa di awal, jadi biar Mbak Sasa saja yang tanya style. Kak Tari kembali ke versi awal — tidak menanyakan style lagi, dia membaca style dari brief + style-guide. Kalau style di brief tidak jelas, dia laporkan ke Kepala Studio supaya diteruskan ke Mbak Sasa, bukan tanya langsung ke user.
- File dikembalikan: animator.md, SKILL.md tahap 7, kepala-studio.md, demo brief.md, README.md.

## Update storyboard — 6 Des 2026 ~18:54 WIB (permintaan kamu)
- Setiap scene di storyboard sekarang WAJIB punya Latar + Karakter (bukan cuma teks/visual). Sutradara mode storyboard diubah: tiap scene tulis latar (tempat + elemen background) dan karakter (siapa, lagi ngapain, ekspresi/pose, posisi). Kalau tidak ada karakter, tulis "Karakter: —".
- Demo storyboard diperbarui dengan contohnya: daftar Karakter di atas (Pak Raka, 8 kru, Claude sendirian) + Latar/Karakter per scene (lobi, ruang gelap, peta kantor, bioskop preview).

## Bank style — 7 Des 2026 ~10:41 WIB (keputusan kamu)
- Bank dibuat di `studio-skill/styles/` (1 paket dengan skill, bukan terpisah). Isi awal direncanakan 4 gaya, lalu kamu membuang 3: Tenang Editorial, Cepat Pop, Sinematik Kamera (folder preview-nya dipindah ke Trash, bisa dipulihkan 30 hari sampai 6 Jan 2027).
- Bank sekarang hanya 1 gaya: `styles/lemo-hd2d/` — STYLE.md (aturan lengkap dari Lemo hd-2d), preview-15detik.mp4 (film Lemo 15 detik), still-terbaik.jpg, TREATMENT.md. Mbak Sasa tidak lagi menanyakan style; style-guide.md lama (Bento Editorial) diganti jadi pengarah ke bank.

## Update bank — 7–8 Des 2026
- Bank bertambah jadi 7 gaya: Claymotion (v3 Three.js 3D clay, kanon), 3D Isometrik, Swiss Motion, 16-bit Pixel RPG (strict Lemo), Cartoon (preview bank HTML 2D, film penuh strict Lemo), Pixel Engineering (Lemo `core/render` 3D pixel — preview v1 flat 2D dibuang, v2 3D kanon).
- `style-guide.md` ditulis ulang jadi tabel 7 gaya + aturan pemutus mesin (Lemo vs HTML Studio). `styles/README.md` dibetulkan (baris Pixel Engineering: Lemo 3D ~9 menit, bukan HTML 2D ~30 detik; penomoran Cara pakai diperbaiki).

## Publikasi marketplace — 8 Des 2026 ~12:00 WIB
- Repo publik `Fvcknownself/Studio-skill` (plugin marketplace Claude Code): install `/plugin marketplace add Fvcknownself/Studio-skill` lalu `/plugin install studio@studio-marketplace`. Commit pertama `ffbb8789` (41 file teks). Preview video tiap gaya (MP4 ~25 MB) tidak ikut — konektor GitHub hanya bisa kirim file teks, perlu upload manual lewat GitHub web.
- Nama user + path lokal VM dibersihkan dari semua file repo (generalisasi untuk dibagikan).

## Audit kerapian + perbaikan — 8 Des 2026 ~12:05 WIB (v1.0.1)
- Temuan audit: style-guide kadaluarsa (bilang 2 gaya), Pixel Engineering salah mesin di README bank, Claymotion STYLE.md §8 masih bilang bukan clay 3D, produser kontradiksi (tawarkan style vs jangan tanya style), render-guide contoh opacity menabrak aturannya sendiri, sutradara tidak disuruh baca STYLE.md, path `scripts/`/`references/` tidak terdefinisi, sound-engineer berisi detail pribadi (voice ID, sisa kuota, tanggal VO), text-models tidak menyebut 3 gaya, CREW.md snapshot 6 Des.
- Perbaikan: SKILL.md tambah bagian Path (SKILL_DIR/STYLES_DIR, orchestrator wajib kirim path absolut di tiap delegasi) + bagian Mesin (aturan pemutus Lemo vs HTML); animator/operator-render bercabang per mesin; sutradara mode storyboard wajib baca STYLE.md gaya terpilih; produser diperjelas (style ditawarkan di langkah 1, tidak ditanya ulang di langkah 2); render-guide dibatasi ke HTML + contoh opacity diperbaiki (opacity selalu 1); sound-engineer digeneralisasi (tanpa voice ID/kuota/tanggal); text-models menyebut 7 gaya eksplisit; CREW.md dibuat ulang dari 8 file kru terkini; versi naik ke 1.0.1.
## Ganti STYLE Pixel Engineering — 8 Des 2026 ~17:14 WIB (v1.0.2)
- `styles/pixel-engineering/STYLE.md` diganti dengan file Style Prompt baru (format prompt: Essence, Materials, Colour logic, Type, Motion, Camera, Sound, Native moves, Pitfalls, Engine, Variation space). File STYLE lama yang rapi diarsipkan lokal sebagai `STYLE-v2-tidy.md` (tidak ikut repo).
- `DEMO.md` baru dibuat di folder gaya itu supaya referensi di STYLE baru tidak menggantung: observasi reel terverifikasi (transisi + efek per scene + audio belum terverifikasi), preview demo studio + film penuh motor listrik 15 detik, dan engine reference (Lemo `core/render`, perintah + biaya render).

## Kurangi AskUserQuestion — 8 Des 2026 ~19:52 WIB (v1.0.3)
- AskUserQuestion sekarang HANYA untuk 5 hal, dalam 2 ronde: ronde 1 (tahap 2) = style + fokus naskah + rasio/platform + deliverable (export / preview / file projek); ronde 2 (tahap 6) = suara siapa. Semua gate persetujuan lain dihapus: konsep, naskah, storyboard, contact sheet, VO, dan video jadi tidak perlu disetujui dulu — kerjakan terus sampai deliverable selesai, revisi hanya kalau user minta (tahap 9).
- Rasio default dari platform: Shorts/TikTok/Reels = 9:16 720x1280; YouTube = 16:9 1280x720; Feed = 1:1 1080x1080. Durasi default 15 detik (bukan pertanyaan sendiri).
- Kalau ElevenLabs tidak tersedia, lanjut tanpa VO dan catat di brief — tidak tanya user lagi.
- File diubah: SKILL.md (bagian "Tanya user" + semua tahap + Aturan keras), produser.md (tepat 4 pertanyaan), animator.md (deliverable preview), operator-render.md (bercabang per deliverable), kepala-studio.md (template brief: fokus naskah, rasio/platform, deliverable), sound-engineer.md (fallback tanpa VO), CREW.md dibuat ulang.

## Yang belum diuji
- VO ElevenLabs (`voice.mjs`) — butuh `ELEVENLABS_API_KEY` + voice ID, belum dijalankan di tes ini.
- Alur penuh lewat Claude Code (8 subagent, 2 ronde tanya) — skill-nya sudah ditulis, tapi belum dijalankan di Claude Code (kamu pakai Muse, bukan Claude Code).
- Render 60 detik — demo ini 15 detik; 60 detik akan 4x lebih lama (~10 menit di VM ini, ~0,4 detik/frame).

## Audit repo + perbaikan — 9 Des 2026 ~00:43 WIB (v1.0.4)
- Audit ulang dari clone repo menemukan: (1) push v1.0.3 menimpa edit README lewat web (judul "Studio-Oy" balik jadi "Studio") karena verifikasi head hanya cek SKILL.md — pelajaran: cek SEMUA file yang berubah di head sebelum push; (2) README + deskripsi plugin.json masih alur lama (approval tiap tahap); (3) DEMO-2.md duplikat DEMO.md, tidak direferensikan file manapun, berisi path lokal asli; (4) file stray `studio/components` (1 byte, kosong) sisa upload/hapus lewat web; (5) preview MP4 + scene.html tiap gaya tidak ada di repo (biner, by design) padahal alur menyuruh Bang Dimas nonton preview — perlu upload manual via GitHub web.
- Perbaikan: judul README dikembalikan ke "Studio-Oy"; README ditulis ulang ke alur baru (2 ronde tanya, tanpa gate persetujuan); deskripsi plugin.json tanpa "approval tiap tahap"; baris Cartoon di tabel README disamakan dengan style-guide (HTML preview bank; film penuh Lemo midcentury-toon); skrip demo contoh diperbarui ("kamu cuma ditanya dua kali"); DEMO-2.md + file `studio/components` dihapus lewat GitHub web (push snapshot tidak bisa hapus file); versi naik ke 1.0.4.

## Temuan Dot + perbaikan output-dulu — 9 Des 2026 ~01:02 WIB (v1.0.5)
- Dot mengecek skill @studio yang aktif dan menemukan: (1) masih banyak stop wajib + brief tetap tanya ulang walau gaya sudah disebut; (2) belum ada mode ZIP/preview saja, animator wajib 8 frame dulu, revisi selalu ke render ulang; (3) mode tanpa VO tidak konsisten — verifikasi akhir tetap mewajibkan track audio; (4) alur mewajibkan Task tanpa jalur cadangan. Catatan penting: yang Dot baca adalah `studio-web.zip` lama (8 Des 14:35, masih 8 STOP pra-v1.0.1) — repo v1.0.4 sudah menghapus gate persetujuan, tapi salinan web/instalasi yang dipakai masih versi lama.
- Perbaikan: (1) ronde 1 hanya tanya yang BELUM disebut user (style + output); kalau sudah disebut semua, ronde 1 dilewati — fokus naskah + rasio/platform bukan pertanyaan lagi (diambil dari pesanan + default); (2) output baru: **export** (MP4, langsung render tanpa preview wajib), **preview** (3 frame still, tanpa render), **zip** (semua file projek dalam 1 ZIP, tanpa render) — output ditentukan SEBELUM kerja berat; contact sheet dipangkas 8 → 3 frame; revisi ikut output (export = render ulang, zip = bungkus ulang, preview = 3 frame ulang); (3) verifikasi akhir: audio hanya dicek kalau VO dipakai, video tanpa VO boleh tanpa track audio; (4) jalur cadangan kalau Task/subagent tidak tersedia: kerjakan 9 tahap sendiri di percakapan (web: hasil akhir = file-file projek, MP4 di-render nanti di laptop).
- **Bug audio kepotong — TERKONFIRMASI + diperbaiki di `scripts/render.mjs`:** muxing lama pakai `-shortest`, jadi VO yang lebih panjang dari video kepotong di ujung (dan VO yang lebih pendek malah memotong video). Sekarang durasi audio diukur dulu pakai ffprobe: kalau VO lebih panjang, video diperpanjang dengan frame akhir ditahan; kalau lebih pendek, audio di-pad hening (apad). Durasi akhir = yang terpanjang, tidak ada yang kepotong. Dites: VO 18 dtk vs video 15 dtk → output 18 dtk utuh; VO 10 dtk vs video 15 dtk → output 15 dtk; frames-only = 3 frame. (Catatan: tes pertama gagal karena `execFile` promisify mengembalikan objek `{stdout}` — diperbaiki, tes ulang lolos.)
- File diubah: SKILL.md (bagian "Tanya user" + tahap 2/7/8/9 + Aturan keras + fallback Task), produser.md (hanya yang belum terjawab), kepala-studio.md (template output), animator.md (contact sheet 3 frame), operator-render.md (cabang zip + verifikasi audio kondisional), render-guide.md (contact sheet 3 frame, bukan persetujuan user), scripts/render.mjs (aturan audio), README.md (alur output + cara update skill terpasang), CREW.md dibuat ulang, `studio-web.zip` dibuat ulang dari skill terkini.
- Yang TIDAK diubah: `js-engine/` (alat yatim, bukan bagian alur skill — masih menyebut 8 frame di README-nya sendiri); jalur audio Lemo `core/render` belum diverifikasi (film Lemo sejauh ini tanpa VO, muxing audio hanya lewat `render.mjs`).

## Audit repo + 3 perbaikan kecil — 10 Des 2026 ~21:01 WIB (v1.0.6)
- Audit ulang dari clone repo (head masih v1.0.5, 42 file, tanpa edit web baru) menemukan 3 ketidakkonsistenan kecil dengan aturan v1.0.5: (1) deskripsi `sound-engineer.md` masih "setelah storyboard disetujui" padahal storyboard sudah tidak perlu disetujui sejak v1.0.3 — deskripsi ini yang dipakai Claude untuk memutuskan kapan memanggil Mas Ojan; (2) demo `scene.html` masih "Tiap tahap nunggu kamu setuju dulu." padahal `script.md` sudah "kamu cuma ditanya dua kali" sejak v1.0.4 — teks layar dan VO tidak nyambung; (3) demo `brief.md` masih pakai style "Bento Editorial" yang sudah dibuang 7 Des 2026 dan tidak ada di bank 7 gaya — demo flat HTML 2D diganti ke Swiss Motion.
- Perbaikan: deskripsi sound-engineer → "setelah storyboard selesai"; teks scene.html → "Kamu cuma ditanya dua kali."; style brief demo → Swiss Motion; CREW.md dibuat ulang (hanya baris deskripsi itu yang berubah); versi naik ke 1.0.6.
- Yang dicek dan aman: JSON marketplace + plugin valid (1.0.6/1.0.6); tidak ada STOP/gate persetujuan tersisa; tidak ada nama, voice ID, atau path lokal bocor; CREW.md cocok dengan 8 file kru; `render.mjs` tanpa `-shortest` (apad ada); perintah zip operator-render dites langsung — `zip` CLI dan fallback python dua-duanya jalan; `studio-web.zip` masih versi v1.0.5 (tidak perlu dibuat ulang, tidak ada perubahan alur).
- Yang TIDAK diubah / masih terbuka dari audit sebelumnya: preview MP4 + `scene.html` tiap gaya tidak ada di repo (biner, by design); `js-engine/` yatim (README-nya masih menyebut 8 frame); model teks 6 gaya belum ditetapkan; lisensi belum ditentukan; jalur audio Lemo `core/render` belum diverifikasi.

## Hapus default durasi 15 detik — 10 Des 2026 ~21:07 WIB (v1.0.7)
- Fikri: "Hapus default itu biarkan durasi tanpa aturan batas." Aturan "durasi default 15 detik" dihapus dari SKILL.md, produser.md, kepala-studio.md (template brief), dan README.md. Penggantinya: durasi sesuai pesanan user; kalau tidak disebut, produser (Mbak Sasa) yang menentukan dari kebutuhan naskah/topik — bukan pertanyaan ke user (tetap hanya 2 ronde tanya: style + output, lalu suara). Tidak ada default dan tidak ada batas maksimal.
- Yang TIDAK diubah: contoh proporsional naskah di penulis-naskah.md (~2,2 kata/detik, 15 detik ≈ 30-35 kata) — itu contoh hitungan, bukan aturan; angka "15 detik" di file demo, STYLE.md, dan catatan biaya render — itu riwayat/contoh, bukan aturan; fallback teknis `render.mjs` (`duration || 15`) — hanya pengaman kalau durasi tidak dikirim sama sekali, brief sekarang selalu mencatat durasi jadi tidak terpicu.
- Versi naik ke 1.0.7; CREW.md dibuat ulang.

## Pixel Engineering: transisi zoom tanpa cut + detail mikro — 10 Des 2026 ~21:10 WIB (v1.0.8)
- Fikri: transisi tiap adegan tidak ada cutnya tapi selalu zoom; detail hingga mikro jika dibutuhkan. STYLE.md §6 ditulis ulang: satu take kontinu — tidak ada hard cut / snap cut / fade / dissolve / iris / wipe di mana pun; tiap pergantian adegan adalah gerakan zoom (in, out, atau through komponen); kamera tidak pernah diam (slow push-in/drift di dalam langkah). Transisi zoom 0,8–1,2 dtk, easeInOutCubic; pergantian lapisan + spanduk langkah + angka HUD disembunyikan di titik zoom terdalam; kartu interstitial merah masuk/keluar lewat zoom; loop kartu akhir ↔ judul lewat zoom-out (bukan geser horizontal).
- Tangga skala baru (0 Wide → 1 Komponen → 2 Mekanisme → 3 Mikro), mikro hanya bila mekanismenya butuh; aturan mikro: voxel tetap terbaca sebagai pixel, label pembesaran di HUD (misal "ZOOM 20×") + jangkar komponen di frame, tahan ≥ 1,8 dtk.
- Konsistensi: §1 tambah ciri ke-6 (satu take tanpa cut); §5 "1 potongan" → "1 pembongkaran" (supaya tidak rancu dengan film cut); §7 SFX dipasang di titik zoom terdalam; §9 pitfall fade/dissolve → cut/fade/dissolve (fix: transisi zoom) + pitfall baru zoom mikro tanpa konteks; §11 openings "masuk lewat hard cut" → "masuk lewat zoom-in", endings tambah zoom-out dari mikro ke benda utuh; katalog styles/README.md diperbarui. DEMO.md tetap catatan observasi reel (hard cut reel tetap tercatat apa adanya) + catatan penyimpangan 10 Des 2026; film yang sudah jadi (preview scene 1, motor listrik) masih hard cut.
- Yang TIDAK diubah: gaya lain tetap pakai transisi masing-masing (hd-2d fade/cut, claymotion cut/iris, isometric, swiss, 16-bit, cartoon) — aturan ini khusus Pixel Engineering. Versi naik ke 1.0.8.

## Pixel Engineering: revisi aturan transisi + satu adegan satu bukti — 10 Des 2026 ~21:22 WIB (v1.0.9)
- Fikri merevisi v1.0.8: (1) tiap pindah adegan pakai zoom mulus yang nyambung, tanpa cut — dan setelah zoom, kamera BOLEH diam supaya cara kerjanya kebaca (koreksi atas "kamera tidak pernah diam" di v1.0.8; kamera bergerak lagi hanya kalau mekanismenya memang bergerak atau perlu diikuti); (2) mikro kalau perlu saja, contoh baru: titik gigi burr menyentuh biji kopi; (3) satu adegan, satu hal yang dibuktikan — angka HUD cuma kalau relevan dan ada dasarnya (dari brief atau terverifikasi), bukan angka dekoratif.
- Perubahan di STYLE.md: ciri 3 (angka adalah bukti) + §5 ritme + §4 HUD + §8 klaim angka mencatat aturan satu-bukti dan angka berdasar; §6 "zoom mulus yang nyambung" + hold setelah zoom; tangga skala mikro tambah contoh burr. Versi naik ke 1.0.9.

## Pixel Engineering: detail mengikuti skala — 10 Des 2026 ~21:23 WIB (v1.0.10)
- Fikri (lanjutan revisi transisi; zoom tanpa cut tetap berlaku): detail mengikuti skala — (1) dari jauh siluet dan proporsi jelas, bukan sekadar kotak dan silinder; (2) saat dekat sambungan, ketebalan casing, material, dan titik putar kelihatan, bagian yang bergerak dibuat sebagai komponen terpisah supaya geraknya masuk akal; (3) saat mikro detail yang bekerja dibuat sebagai bentuk 3D, bukan cuma tekstur (contoh: gigi burr yang menyentuh biji kopi); goresan halus cukup pakai tekstur biar render tidak boros.
- Perubahan di STYLE.md: ciri ke-7 baru (detail mengikuti skala); §2 tambah blok "Detail per skala"; §6 tangga skala menunjuk ke §2; §9 tambah 4 pitfall (siluet kotak/silinder, komponen bergerak menyatu bodi, detail mikro cuma tekstur, semua detail dimodel 3D). Versi naik ke 1.0.10.
- Catatan: push v1.0.9 (commit `a4214ff6`) sudah terverifikasi live di head sebelum revisi ini dikerjakan; sync record diperbarui.

## Swiss Motion: karakter + latar relevan — 10 Des 2026 ~23:26 WIB (v1.0.11)
- Fikri: di Swiss Motion tidak ada karakternya, mau ada karakter dan latar belakang yang relevan. Cek frame membenarkan: figur lama cuma pictogram ~50 px di dalam sel, latarnya kertas kosong.
- Aturan baru di STYLE.md: §3a diperkuat — figur sel minimal ~1/3 tinggi sel (di preview jadi ~3/4 tinggi sel), tiap kru dikenali dari alat + pose kerjanya (Raka kacamata + kertas, Sasa clipboard, Dimas membingkai, Nala naskah, Ojan headphone + fader, Tari stylus + frame, Gun monitor + bar render, Rini timeline); §3b baru — latar ruangan yang relevan digambar datar di grid (tiap sel = ruangan kru itu: meja + alat kerja), kertas kosong bukan latar; sel kosong hanya boleh kalau kekosongannya adalah cerita dan tetap menampilkan ruangannya; §7 tambah 3 pitfall (sel tanpa figur, figur terlalu kecil, latar kertas kosong); §2 "orang adalah angka dan label" → "orang tetap berupa figur yang terbaca".
- Preview scene 1 di-rebuild + terverifikasi: figur + latar ruangan kelihatan di tiap sel, hero Raka besar + kacamata terbaca sebagai kacamata + angka "8" utuh di frame akhir; zoom beat C dilonggarkan 1,90 → 1,60 fokus (427,1050); ffprobe 720x1280, 30fps, 90 frame, tepat 3,000000 detik, 0 frame hitam; preview lama di-backup ke `preview-scene1-v3-zoom190.mp4`. Batasan jujur: sel 04 (Nala) tidak pernah terlihat di video (masuk t=1,06 saat kamera sudah zoom ke sel 01 — sudah begitu sejak v3); figur Rini hanya sekelip di tepi kanan saat pan B→C. Perbaikannya butuh keputusan desain (percepat entrance sel atau perpanjang beat A wide) — belum diputus. Versi naik ke 1.0.11.

## Beresin semua revisi gaya lain — 11 Des 2026 ~06:04 WIB (v1.0.12)
- Fikri: "Beresin semua yang perlu direvisi" (dari audit 10 Des 23:24 WIB).
- hd-2d: judul "(satu-satunya gaya di bank)" dihapus (sisa 7 Des, kini 7 gaya); §5 Kamera tambah aturan zoom-in per beat (halus setiap frame, bukan stepped — beda dengan sprite).
- Claymotion: §5 Kamera tambah aturan zoom-in per beat — stepped tiap 0,25 detik mengikuti langkah pose (pilihan konsisten dengan grammar stepped gaya ini; kalau mau halus, tinggal bilang). Cacat plakat STUDIO tertutup kertas (scene 1) diperbaiki terpisah: render ulang di background, laporan menyusul. Catatan "8 frame" di STYLE.md dibiarkan — itu riwayat render 7 Des (saat itu contact sheet memang 8 frame), bukan aturan.
- Swiss Motion: model teks ditetapkan dari yang natural di preview (Judul flush-left, Label sel, Catatan teknis, Angka raksasa; tanpa subtitle perkata/callout/watermark). Tidak ada lagi "BELUM ditetapkan".
- Cartoon: model teks ditetapkan dari yang natural di preview (Judul slab, Caption card, Subjudul; tanpa subtitle perkata/callout/watermark); §5 tambah catatan film strict memakai tabel zoom yang sama seperti preview bank — push-in halus 1,00→1,05 demo Lemo bukan aturan Studio.
- 16-bit Pixel RPG: tidak perlu revisi (zoom per beat + model teks sendiri sudah ada).
- 3D Isometrik: MarginV=465 TETAP (keputusan Fikri tidak diubah); tumpang-tindih 3 jenis teks di 1,1–2,0 dtk diperbaiki dengan stagger waktu saja — render ulang di background, laporan menyusul.
- Versi naik ke 1.0.12.
