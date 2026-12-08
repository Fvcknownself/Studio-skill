#!/usr/bin/env node
/**
 * render-js.mjs — render mesin JS Studio (player.html + scene.js + camera.js) jadi MP4.
 *
 * Cara pakai (dari folder js-engine/):
 *   CHROME_PATH=<path-ke-chrome-headless-shell> \
 *     node render-js.mjs --duration 3 --fps 30 --out out.mp4
 *   node render-js.mjs --scene player.html --out out.mp4 --duration 3 --fps 30 --width 720 --height 1280
 *   node render-js.mjs --frames-only --out contact-sheet --duration 3
 *
 * Prinsip: player.html HARUS membaca waktu dari query ?t= (detik) dan
 * memanggil window.render(t) sekali saat load. Render deterministik:
 * t yang sama = frame yang sama. Jangan pakai Date.now() / Math.random()
 * di scene.js maupun camera.js.
 *
 * Bedanya dengan ../render.mjs (mesin HTML lama): file yang di-screenshot
 * di sini adalah player.html yang TIPIS — scene-nya hidup di scene.js
 * (Canvas 2D murni), kameranya di camera.js. Pola cari Chrome, screenshot
 * per frame, dan rangkai ffmpeg-nya sama dengan render.mjs lama.
 *
 * Kebutuhan: Node 22+, ffmpeg + ffprobe di PATH, dan salah satu:
 *   - CHROME_PATH ke chrome-headless-shell (paling bisa diandalkan), atau
 *   - Chrome/Chromium di PATH (--chrome / CHROME_PATH), atau
 *   - Playwright chromium (hanya kalau browser-nya benar-benar terdownload).
 */
import { spawn, execFile } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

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

async function findChrome(explicit) {
  // 1. --chrome / env explicit — paling bisa diandalkan (chrome-headless-shell hasil curl)
  if (explicit && explicit !== true) return explicit;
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
  // CLI chrome headless. --virtual-time-budget memberi waktu JS
  // (camera.js + scene.js + window.render) selesai sebelum screenshot.
  await run(chrome, [
    "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--virtual-time-budget=2000",
    `--window-size=${width},${height}`,
    `--screenshot=${outFile}`,
    `${sceneUrl}?t=${t}`,
  ]);
}

async function main() {
  const a = parseArgs();
  // Default: player.html di folder yang sama dengan script ini.
  const scene = a.scene || path.join(__dirname, "player.html");
  const fps = Number(a.fps || 30);
  const duration = Number(a.duration || 3);
  const width = Number(a.width || 720);
  const height = Number(a.height || 1280);
  const framesOnly = Boolean(a["frames-only"]);
  const out = a.out || (framesOnly ? "contact-sheet" : "out.mp4");
  const sceneAbs = path.resolve(scene);
  const sceneUrl = "file://" + sceneAbs;
  const tmp = await fs.mkdtemp(path.join(process.cwd(), ".render-js-"));
  try {
    const chrome = await findChrome(a.chrome);
    // Frame yang diambil: contact sheet 8 frame, full render fps*duration frame
    const times = framesOnly
      ? [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 0.999].map((f) => +(f * duration).toFixed(3))
      : Array.from({ length: Math.round(fps * duration) }, (_, i) => +(i / fps).toFixed(3));
    console.log(`Render JS ${times.length} frame (${width}x${height}, ${fps}fps, ${duration} dtk) dari ${sceneAbs}`);
    for (let i = 0; i < times.length; i++) {
      const file = path.join(tmp, `f${String(i).padStart(4, "0")}.png`);
      await screenshotOne(chrome, sceneUrl, times[i], width, height, file);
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
    // Rangkai PNG -> MP4
    const outAbs = path.resolve(out);
    await fs.mkdir(path.dirname(outAbs), { recursive: true });
    const pattern = path.join(tmp, "f%04d.png");
    if (a.audio) {
      const audioAbs = path.resolve(a.audio);
      await run("ffmpeg", ["-y", "-framerate", String(fps), "-i", pattern, "-i", audioAbs,
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
        "-shortest", outAbs]);
    } else {
      await run("ffmpeg", ["-y", "-framerate", String(fps), "-i", pattern,
        "-c:v", "libx264", "-pix_fmt", "yuv420p", outAbs]);
    }
    console.log(`Selesai: ${outAbs}`);
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
