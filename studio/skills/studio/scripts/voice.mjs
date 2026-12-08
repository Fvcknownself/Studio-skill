#!/usr/bin/env node
/**
 * voice.mjs — generate VO dari teks pakai ElevenLabs.
 *
 * Cara pakai:
 *   ELEVENLABS_API_KEY=... node voice.mjs --text-file project/script.txt --out project/voice.mp3 [--voice-id <id>] [--model eleven_flash_v2_5]
 *
 * --text-file berisi teks VO bersih (tanpa timestamp). Kalau tidak ada,
 * buat dulu dari script.md: hapus baris [0:00-0:05] dst, gabung kalimatnya.
 * Voice ID wajib dari pilihan user (lihat agent sound-engineer.md).
 * Saran yang dikenal: Arsal - Fast & Friendly, Finn - Expressive & Ads
 * Indonesian. Voice ID diambil dari akun ElevenLabs user — jangan ditebak.
 * Kalau ELEVENLABS_API_KEY belum ada, script berhenti dan bilang begitu —
 * jangan pakai suara asal. Itu tanda sound-engineer harus ke fallback:
 * coba buat VO sendiri dulu (konektor ElevenLabs / TTS sistem),
 * kalau tidak bisa, tanyakan ke user: kasih API key, upload/rekam VO
 * sendiri, atau lanjut dulu tanpa VO.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

function parseArgs() {
  const a = {};
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const k = argv[i].slice(2);
      a[k] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
    }
  }
  return a;
}

async function main() {
  const a = parseArgs();
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY belum di-set. Fallback sound-engineer: coba buat VO sendiri dulu (konektor ElevenLabs / TTS sistem), kalau tidak bisa tanyakan ke user — kasih API key, upload/rekam VO sendiri, atau lanjut dulu tanpa VO. Set key: export ELEVENLABS_API_KEY=sk_...");
  if (!a["text-file"]) throw new Error("Wajib: --text-file project/script.txt");
  const out = a.out || "project/voice.mp3";
  const voiceId = a["voice-id"] || process.env.ELEVENLABS_VOICE_ID || "";
  if (!voiceId) throw new Error("Wajib: --voice-id <id> atau env ELEVENLABS_VOICE_ID");
  const model = a.model || "eleven_flash_v2_5";
  const text = (await fs.readFile(a["text-file"], "utf8")).trim();
  if (!text) throw new Error(`File teks kosong: ${a["text-file"]}`);

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: model, voice_settings: { stability: 0.5, similarity_boost: 0.75 } }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 500)} — kalau ini error kuota, jangan ulang model yang sama. Coba Flash sekali, kalau tetap gagal ke fallback sound-engineer.`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.mkdir(path.dirname(path.resolve(out)), { recursive: true });
  await fs.writeFile(out, buf);
  console.log(`VO tersimpan: ${out} (${buf.length} bytes, ${text.split(/\s+/).length} kata)`);
}

main().catch((e) => { console.error(e.message); process.exit(1); });
