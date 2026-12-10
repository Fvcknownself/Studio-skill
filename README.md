# Studio-Oy — Skill Claude Code, 8 Kru

1 kalimat masuk, 8 kru kerja berurutan, kamu cuma ditanya 2 kali, keluar video motion graphic (MP4).

Bukan 8 AI yang beda — 1 Claude yang dibagi jadi 8 peran lewat subagent: Pak Raka (Kepala Studio), Mbak Sasa (Produser), Bang Dimas (Sutradara), Kak Nala (Penulis Naskah), Mas Ojan (Sound Engineer), Kak Tari (Animator), Pak Gun (Operator Render), Rini (Editor).

## Install

Di Claude Code:

```
/plugin marketplace add Fvcknownself/studio-skill
/plugin install studio@studio-marketplace
```

Restart Claude Code. Ketik `/studio` atau minta: "buatkan video motion graphic tentang ..."

## Syarat

- Claude Code + login
- Node.js 22+
- ffmpeg + ffprobe di PATH (`ffmpeg -version`)
- Chrome headless — salah satu:
  - `npm i playwright && npx playwright install chromium`, atau
  - Chrome headless shell, lalu set `CHROME_PATH=<path-ke-chrome-headless-shell>`
- Untuk voice-over (opsional): `ELEVENLABS_API_KEY` — kalau tidak ada, Mas Ojan coba TTS lain dulu, kalau tidak ada juga lanjut tanpa VO dan dicatat di brief.

## Cara pakai

```
Kamu: Buatkan video 15 detik tentang studio 8 kru
Claude (Pak Raka): terima pesanan, catat brief
Claude (Mbak Sasa): nanya SEKALIGUS — style apa? output apa? (hanya yang belum kamu sebut) -> KAMU JAWAB
Claude (Bang Dimas, mode konsep): 1 kalimat konsep hook
Claude (Kak Nala): naskah dari konsep itu
Claude (Bang Dimas, mode storyboard): storyboard dari naskah, 1 kalimat = 1 scene
Claude (Mas Ojan): tanya suara siapa (kasih 3 saran) -> KAMU PILIH -> VO
Claude (Kak Tari): scene.html + contact sheet 3 frame (awal/tengah/akhir)
Claude (Pak Gun): export -> project/out.mp4 | preview -> 3 frame still | zip -> project.zip (tanpa render)
Kamu: revisi? -> Rini teruskan ke kru yang bersangkutan saja
```

Hanya 2 ronde tanya dalam satu video: ronde 1 = style + output (export / preview / zip) — hanya yang belum kamu sebut di pesanan; ronde 2 = suara siapa. Konsep, naskah, storyboard, contact sheet, dan VO tidak perlu disetujui dulu — dikerjakan terus sampai output selesai. Output ditentukan sebelum kerja berat: zip = jangan render apa-apa; preview = cukup 3 frame; export = langsung render MP4 tanpa preview wajib. Rasio default dari platform: Shorts/TikTok/Reels = 9:16 720x1280; YouTube = 16:9 1280x720; Feed = 1:1 1080x1080. Durasi: sesuai pesanan, tanpa default dan tanpa batas maksimal.

## Bank style (7 gaya, 1 gaya per video)

| Gaya | Folder | Mesin |
|---|---|---|
| 2.5D Pixel Art | `studio/styles/lemo-hd2d/` | Lemo `core/render` (Three.js) |
| Claymotion | `studio/styles/claymotion/` | Three.js 3D clay |
| 3D Isometrik | `studio/styles/isometric-3d/` | Three.js ortografik |
| Swiss Motion | `studio/styles/swiss-motion/` | HTML/JS 2D, grid Swiss |
| 16-bit Pixel RPG | `studio/styles/pixel-16bit/` | Lemo pixel-rpg |
| Cartoon | `studio/styles/cartoon/` | HTML/JS 2D (preview bank); film penuh Lemo midcentury-toon |
| Pixel Engineering | `studio/styles/pixel-engineering/` | Lemo `core/render` 3D pixel |

Nambah gaya baru = tambah 1 folder di `studio/styles/` + 1 baris di `studio/styles/README.md`. Tidak perlu ubah file kru/skill.

## Isi repo

```
.claude-plugin/marketplace.json   # marketplace: 1 plugin "studio"
studio/
  .claude-plugin/plugin.json
  skills/studio/
    SKILL.md                      # orchestrator: 9 tahap, 2 ronde tanya
    scripts/render.mjs            # scene.html -> MP4 (headless Chrome + ffmpeg)
    scripts/voice.mjs             # naskah -> VO mp3 (ElevenLabs)
    scripts/js-engine/            # mesin JS + kamera ease in/out
    references/render-guide.md
    references/style-guide.md
    references/text-models.md
  agents/                         # 8 kru
    kepala-studio.md  produser.md  sutradara.md  penulis-naskah.md
    sound-engineer.md  animator.md  operator-render.md  editor.md
  styles/                         # bank style (lihat tabel di atas)
  examples/demo-15detik/          # contoh lengkap: brief, script, storyboard, scene.html
  CREW.md                         # gabungan 8 file kru (bacaan saja)
  TEST-LOG.md                     # log pengujian
```

## Update skill yang sudah terpasang

- Di Claude Code: `/plugin update studio@studio-marketplace`, lalu restart Claude Code.
- Di claude.ai web: hapus skill lama, lalu upload ulang `studio-web.zip` versi terbaru (Customize → Skills → + Add → Upload skill). Versi web lama (sebelum v1.0.5) masih berisi gate persetujuan tiap tahap — wajib diganti kalau kamu pakai web.

## Catatan

- Video preview tiap gaya (MP4) tidak ikut di repo ini — file biner di-upload terpisah. Aturan lengkap tiap gaya ada di `studio/styles/<gaya>/STYLE.md` masing-masing.
- Render 3D (Lemo) berat tanpa GPU: 15 detik bisa ~40 menit di VM tanpa GPU; di mesin bergpu jauh lebih cepat. Render 2D (Swiss/HTML) jauh lebih ringan.
- Lisensi: belum ditentukan.
