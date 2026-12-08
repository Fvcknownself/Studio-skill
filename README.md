# Studio-Oy — Skill Claude Code, 8 Kru

1 kalimat masuk, 8 kru kerja berurutan, tiap tahap nunggu kamu setuju, keluar video motion graphic (MP4).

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
- Untuk voice-over (opsional): `ELEVENLABS_API_KEY` — kalau tidak ada, Mas Ojan tanya dulu sebelum generate, dan bisa fallback ke TTS lain atau lanjut tanpa VO.

## Cara pakai

```
Kamu: Buatkan video 15 detik tentang studio 8 kru
Claude (Pak Raka): terima pesanan, catat brief
Claude (Mbak Sasa): nanya — tentang apa? style apa? durasi? -> KAMU JAWAB
Claude (Bang Dimas, mode konsep): 1 kalimat konsep hook -> KAMU SETUJU
Claude (Kak Nala): naskah dari konsep itu -> KAMU SETUJU
Claude (Bang Dimas, mode storyboard): storyboard dari naskah, 1 kalimat = 1 scene -> KAMU SETUJU
Claude (Mas Ojan): tanya suara siapa (kasih 3 saran) -> KAMU PILIH -> VO -> KAMU SETUJU
Claude (Kak Tari): scene.html + contact sheet 8 frame -> KAMU SETUJU
Claude (Pak Gun): render -> project/out.mp4
Kamu: revisi? -> Rini teruskan ke kru yang bersangkutan saja
```

Jangan loncat tahap. Approval gate itu yang mencegah rework besar di akhir.

## Bank style (7 gaya, 1 gaya per video)

| Gaya | Folder | Mesin |
|---|---|---|
| 2.5D Pixel Art | `studio/styles/lemo-hd2d/` | Lemo `core/render` (Three.js) |
| Claymotion | `studio/styles/claymotion/` | Three.js 3D clay |
| 3D Isometrik | `studio/styles/isometric-3d/` | Three.js ortografik |
| Swiss Motion | `studio/styles/swiss-motion/` | HTML/JS 2D, grid Swiss |
| 16-bit Pixel RPG | `studio/styles/pixel-16bit/` | Lemo pixel-rpg |
| Cartoon | `studio/styles/cartoon/` | Lemo midcentury-toon |
| Pixel Engineering | `studio/styles/pixel-engineering/` | Lemo `core/render` 3D pixel |

Nambah gaya baru = tambah 1 folder di `studio/styles/` + 1 baris di `studio/styles/README.md`. Tidak perlu ubah file kru/skill.

## Isi repo

```
.claude-plugin/marketplace.json   # marketplace: 1 plugin "studio"
studio/
  .claude-plugin/plugin.json
  skills/studio/
    SKILL.md                      # orchestrator: 9 tahap + approval gate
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

## Catatan

- Video preview tiap gaya (MP4) tidak ikut di repo ini — file biner di-upload terpisah. Aturan lengkap tiap gaya ada di `studio/styles/<gaya>/STYLE.md` masing-masing.
- Render 3D (Lemo) berat tanpa GPU: 15 detik bisa ~40 menit di VM tanpa GPU; di mesin bergpu jauh lebih cepat. Render 2D (Swiss/HTML) jauh lebih ringan.
- Lisensi: belum ditentukan.
