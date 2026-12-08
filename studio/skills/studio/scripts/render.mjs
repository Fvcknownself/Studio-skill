#!/usr/bin/env node
/**
 * render.mjs — render scene.html (fungsi dari waktu t) jadi MP4.
 *
 * Cara pakai:
 *   node render.mjs --scene project/scene.html --out project/out.mp4 --fps 30 --duration 15 --width 720 --height 1280 [--audio project/voice.mp3]
 *   node render.mjs --frames-only --scene project/scene.html --out project/contact-sheet --duration 15 --width 720 --height 1280
 *
 * Aturan audio (perbaikan v1.0.5 — dulu pakai -shortest, VO kepotong kalau lebih panjang dari video):
 *   Durasi audio diukur dulu pakai ffprobe. Kalau VO lebih panjang dari video, video DIPERPANJANG
 *   (frame akhir ditahan) supaya VO tidak kepotong. Kalau VO lebih pendek, audio di-pad dengan
 *   hening (apad) sampai sepanjang video. Jadi durasi akhir = yang terpanjang dari keduanya,
 *   dan tidak ada yang kepotong.
 *
 * Prinsip: scene.html HARUS membaca waktu dari query ?t= (detik).
 *   scene.html?t=2.5  -> frame di detik 2.5
 * Render deterministik: t yang sama = frame yang sama. Jangan pakai Date.now().
 *
 * Kebutuhan: Node 22+, ffmpeg + ffprobe di PATH, dan salah satu:
 *   - Playwright chromium (`npm i playwright && npx playwright install chromium`), atau
 *   - Chrome/Chromium di PATH (`CHROME_PATH` / --chrome)
 */
import { spawn, execFile } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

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

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"], ...opts });
    let out = "", err = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("error", reject);
    p.on("close", (code) => (code === 0 ? resolve(out) : reject(new Error(`${cmd} exit ${code}: ${err.slice(-2000)}`))));
  });
}

async function findChrome() {
  // 1. env explicit — paling bisa diandalkan (misal chrome-headless-shell hasil download curl)
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  // 2. Chrome di PATH (CLI --screenshot, tanpa Playwright)
  for (const name of ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable", "chrome"]) {
    try { await execFileAsync("which", [name]); return name; } catch { /* coba berikutnya */ }
  }
  // 3. Playwright — hanya kalau browser-nya benar-benar sudah terdownload
  try {
    const { chromium } = await import("playwright-core");
    const exe = chromium.executablePath();
    await fs.access(exe);
    return { playwright: chromium };
  } catch { /* lanjut ke error */ }
  throw new Error(
    "Chrome tidak ditemukan. Install salah satu:\n" +
    "  npm i playwright && npx playwright install chromium\n" +
    "atau download chrome-headless-shell lalu set CHROME_PATH=/path/ke/chrome-headless-shell"
  );
}

async function screenshotOne(chrome, sceneUrl, t, width, height, outFile) {
  if (typeof chrome === "object" && chrome.playwright) {
    const browser = await chrome.playwright.launch({ args: ["--no-sandbox", "--disable-gpu"] });
    try {
      const page = await browser.newPage({ viewport: { width, height } });
      await page.goto(`${sceneUrl}?t=${t}`, { waitUntil: "load", timeout: 15000 });
      await page.waitForTimeout(150);
      await page.screenshot({ path: outFile });
    } finally { await browser.close(); }
    return;
  }
  // CLI chrome headless
  await run(chrome, [
    "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    `--window-size=${width},${height}`,
    `--screenshot=${outFile}`,
    `${sceneUrl}?t=${t}`,
  ]);
}

async function probeDuration(file) {
  const { stdout } = await execFileAsync("ffprobe", ["-v", "error", "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1", file]);
  return parseFloat(String(stdout).trim());
}

async function main() {
  const a = parseArgs();
  if (!a.scene) throw new Error("Wajib: --scene project/scene.html");
  const fps = Number(a.fps || 30);
  const duration = Number(a.duration || 15);
  const width = Number(a.width || 720);
  const height = Number(a.height || 1280);
  const framesOnly = Boolean(a["frames-only"]);
  const out = a.out || (framesOnly ? "contact-sheet" : "out.mp4");
  const sceneAbs = path.resolve(a.scene);
  const sceneUrl = "file://" + sceneAbs;
  // Durasi akhir = yang terpanjang antara video dan VO (kalau ada), supaya tidak ada yang kepotong.
  let outDur = duration;
  let audioAbs = null;
  if (a.audio && !framesOnly) {
    audioAbs = path.resolve(a.audio);
    try {
      const audioDur = await probeDuration(audioAbs);
      if (Number.isFinite(audioDur) && audioDur > outDur + 0.05) {
        console.log(`VO ${audioDur.toFixed(2)} dtk lebih panjang dari video ${duration} dtk — video diperpanjang dengan frame akhir ditahan, supaya VO tidak kepotong.`);
        outDur = audioDur;
      }
    } catch { /* ffprobe gagal — lanjut apa adanya, tanpa -shortest */ }
  }
  const tmp = await fs.mkdtemp(path.join(process.cwd(), ".render-"));
  try {
    const chrome = await findChrome();
    // Frame yang diambil: contact sheet 3 frame (awal/tengah/akhir), full render fps*outDur frame.
    // Frame tambahan di luar durasi video memakai t=duration (frame akhir ditahan).
    const times = framesOnly
      ? [0, 0.5, 0.999].map((f) => +(f * duration).toFixed(3))
      : Array.from({ length: Math.round(fps * outDur) }, (_, i) => +(i / fps).toFixed(3));
    console.log(`Render ${times.length} frame (${width}x${height}, ${fps}fps, ${outDur.toFixed(2)} dtk) dari ${sceneAbs}`);
    for (let i = 0; i < times.length; i++) {
      const file = path.join(tmp, `f${String(i).padStart(4, "0")}.png`);
      await screenshotOne(chrome, sceneUrl, Math.min(times[i], duration), width, height, file);
      if ((i + 1) % 30 === 0 || i === times.length - 1) console.log(`  frame ${i + 1}/${times.length} (t=${times[i]})`);
    }
    if (framesOnly) {
      await fs.mkdir(out, { recursive: true });
      for (let i = 0; i < times.length; i++) {
        await fs.copyFile(path.join(tmp, `f${String(i).padStart(4, "0")}.png`), path.join(out, `frame-${i}-t${times[i]}.png`));
      }
      console.log(`Contact sheet tersimpan di ${out}/ (${times.length} frame)`);
      return;
    }
    // Rangkai PNG -> MP4 (tanpa -shortest: durasi akhir = outDur, audio pendek di-pad hening)
    const outAbs = path.resolve(out);
    await fs.mkdir(path.dirname(outAbs), { recursive: true });
    const pattern = path.join(tmp, "f%04d.png");
    if (audioAbs) {
      await run("ffmpeg", ["-y", "-framerate", String(fps), "-i", pattern, "-i", audioAbs,
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
        "-af", "apad", "-t", String(outDur), outAbs]);
    } else {
      await run("ffmpeg", ["-y", "-framerate", String(fps), "-i", pattern,
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-t", String(outDur), outAbs]);
    }
    console.log(`Selesai: ${outAbs} (${outDur.toFixed(2)} dtk)`);
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
