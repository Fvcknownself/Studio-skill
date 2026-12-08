// scene.js — contoh scene Claymotion scene 1, mesin JS Studio.
//
// Scene ini hidup di JS murni (Canvas 2D), BUKAN di DOM/HTML.
// player.html hanya wadah <canvas>; semua yang terlihat — latar, pintu,
// figur clay, teks — digambar di sini, di window.render(t).
//
// Deterministik: render(t) hanya memakai t. Tanpa Date.now(), tanpa
// Math.random(). t yang sama = gambar yang sama.
//
// Isi scene (0-3 detik, 720x1280, "SATU KALIMAT MASUK"):
//   Latar krem, pintu STUDIO, 1 figur clay Pak Raka.
//   KAMERA: wide (zoom 0.85, agak atas) -> easeInOutCubic -> close
//   (zoom 1.15) selama 3 detik, plus pan x -30 -> +30.
//   Perhatikan bedanya dengan gaya Claymotion di scene.html lama:
//   - FIGUR tetap stepped (pose melompat tiap 0.25 dtk, khas stop-motion clay).
//   - KAMERA justru SMOOTH dengan ease — itu permintaan kamu:
//     kamera bergerak halus masuk, figur bergerak patah-patah.
//     Dua gerak ini sengaja dibedakan, jangan disamakan.
(function () {
  "use strict";

  var W = 720;
  var H = 1280;
  var DUR = 3; // detik

  // ---------- keyframe kamera scene ini ----------
  // ease ditulis di key AWAL segmen. easeInOutCubic = kamera berangkat
  // pelan, cepat di tengah, mendarat pelan di akhir (tanpa sentakan).
  var CAM_KEYS = [
    { t: 0, x: -30, y: -50, zoom: 0.85, ease: "easeInOutCubic" },
    { t: 3, x: 30, y: 10, zoom: 1.15, ease: "easeInOutCubic" },
  ];

  var LINE = "Satu kalimat masuk, delapan ruangan langsung kerja.";

  // ---------- helpers gambar (deterministik) ----------
  function rr(ctx, px, py, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(px + r, py);
    ctx.arcTo(px + w, py, px + w, py + h, r);
    ctx.arcTo(px + w, py + h, px, py + h, r);
    ctx.arcTo(px, py + h, px, py, r);
    ctx.arcTo(px, py, px + w, py, r);
    ctx.closePath();
  }

  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) + amt * 60;
    var g = ((n >> 8) & 255) + amt * 60;
    var b = (n & 255) + amt * 60;
    r = Math.max(0, Math.min(255, r));
    g = Math.max(0, Math.min(255, g));
    b = Math.max(0, Math.min(255, b));
    return "rgb(" + Math.round(r) + "," + Math.round(g) + "," + Math.round(b) + ")";
  }

  // Gumpalan clay: elips gradient matte + bintik bekas jempol.
  function clayBlob(ctx, cx, cy, rx, ry, base) {
    var g = ctx.createRadialGradient(cx - rx * 0.35, cy - ry * 0.4, rx * 0.1, cx, cy, Math.max(rx, ry) * 1.15);
    g.addColorStop(0, shade(base, 0.55));
    g.addColorStop(0.55, base);
    g.addColorStop(1, shade(base, -0.55));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(90,50,20,0.07)";
    ctx.beginPath(); ctx.ellipse(cx - rx * 0.4, cy - ry * 0.1, rx * 0.22, ry * 0.14, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + rx * 0.35, cy + ry * 0.25, rx * 0.18, ry * 0.12, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath(); ctx.ellipse(cx - rx * 0.3, cy - ry * 0.45, rx * 0.2, ry * 0.1, -0.4, 0, Math.PI * 2); ctx.fill();
  }

  // Figur clay Pak Raka. Pose STEPPED: melompat tiap 0.25 detik (floor(t*4)).
  function figureRaka(ctx, cx, baseY, s, step) {
    var headR = 34 * s, bodyW = 62 * s, bodyH = 72 * s;
    var headY = baseY - bodyH - 34 * s, bodyY = baseY - bodyH / 2;
    var pose = step % 2;
    // Bayangan di bawah kaki
    ctx.fillStyle = "rgba(90,50,20,0.28)";
    ctx.beginPath(); ctx.ellipse(cx, baseY, 52 * s, 52 * s * 0.22, 0, 0, Math.PI * 2); ctx.fill();
    // Kaki (melompat kecil tiap step)
    var lift = pose === 0 ? 0 : -4 * s;
    ctx.fillStyle = shade("#5b8db0", -0.4);
    rr(ctx, cx - 26 * s, baseY - 22 * s + lift, 20 * s, 22 * s, 9 * s); ctx.fill();
    rr(ctx, cx + 6 * s, baseY - 22 * s - lift, 20 * s, 22 * s, 9 * s); ctx.fill();
    // Tangan: sudut melompat, bukan meluncur
    var armAng = pose ? -0.9 : -0.3;
    ctx.save(); ctx.translate(cx - 30 * s, bodyY - 14 * s); ctx.rotate(armAng);
    ctx.fillStyle = shade("#5b8db0", -0.15); rr(ctx, -8 * s, -6 * s, 34 * s, 13 * s, 6 * s); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(cx + 30 * s, bodyY - 14 * s); ctx.rotate(-armAng);
    ctx.fillStyle = shade("#5b8db0", -0.15); rr(ctx, -26 * s, -6 * s, 34 * s, 13 * s, 6 * s); ctx.fill(); ctx.restore();
    // Badan + kepala (miring melompat tiap 0.5 detik)
    clayBlob(ctx, cx, bodyY, bodyW / 2, bodyH / 2, "#5b8db0");
    // Kepala miring melompat tiap 0.5 detik (stepped, bukan meluncur).
    var tilt = (Math.floor(step / 2) % 2 ? 0.08 : -0.08);
    ctx.save(); ctx.translate(cx, headY); ctx.rotate(tilt);
    clayBlob(ctx, 0, 0, headR, headR * 0.95, "#f2e3c9");
    clayBlob(ctx, 0, -headR * 0.55, headR * 0.95, headR * 0.45, "#4a3220"); // topi/rambut
    // Mata (kedip 1 step tiap ~2 detik)
    var blink = (step % 8 === 7);
    if (blink) {
      ctx.strokeStyle = "#3a2a1a"; ctx.lineWidth = 3 * s;
      ctx.beginPath(); ctx.moveTo(-16 * s, -6 * s); ctx.lineTo(-6 * s, -6 * s); ctx.moveTo(6 * s, -6 * s); ctx.lineTo(16 * s, -6 * s); ctx.stroke();
    } else {
      ctx.fillStyle = "#2b1d12";
      ctx.beginPath(); ctx.arc(-11 * s, -6 * s, 4.5 * s, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(11 * s, -6 * s, 4.5 * s, 0, Math.PI * 2); ctx.fill();
    }
    // Pipi + senyum
    ctx.fillStyle = "rgba(217,154,140,0.7)";
    ctx.beginPath(); ctx.arc(-20 * s, 6 * s, 6 * s, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(20 * s, 6 * s, 6 * s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#3a2a1a"; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.arc(0, 8 * s, 10 * s, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    // Kacamata Pak Raka
    ctx.lineWidth = 2.5 * s;
    ctx.beginPath(); ctx.arc(-11 * s, -6 * s, 9 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(11 * s, -6 * s, 9 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-2 * s, -6 * s); ctx.lineTo(2 * s, -6 * s); ctx.stroke();
    ctx.restore();
  }

  function lamp(ctx, lx, ly, s, step) {
    var lvl = [0.75, 1, 0.85][step % 3];
    var gg = ctx.createRadialGradient(lx, ly, 4, lx, ly, 150 * s * lvl);
    gg.addColorStop(0, "rgba(255,196,90," + (0.5 * lvl).toFixed(2) + ")");
    gg.addColorStop(1, "rgba(255,196,90,0)");
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(lx, ly, 150 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#8a5a30"; rr(ctx, lx - 4 * s, ly, 8 * s, 90 * s, 4 * s); ctx.fill();
    clayBlob(ctx, lx, ly - 18 * s, 34 * s, 22 * s, "#e0a83c");
    ctx.fillStyle = "rgba(255,240,180," + (0.9 * lvl).toFixed(2) + ")";
    ctx.beginPath(); ctx.ellipse(lx, ly + 2 * s, 22 * s, 8 * s, 0, 0, Math.PI * 2); ctx.fill();
  }

  // ---------- render utama ----------
  function render(t) {
    t = Math.max(0, Math.min(DUR, Number(t) || 0));
    var cv = document.getElementById("stage");
    var ctx = cv.getContext("2d");
    var step = Math.floor(t * 4); // pose clay, stepped tiap 0.25 dtk

    // KAMERA (smooth, ease) — dihitung dari keyframe, bukan dari pose.
    var cam = window.Camera.camera(t, CAM_KEYS);

    // ===== DUNIA (ikut kamera) =====
    // Latar digambar dengan overscan (-200..920, -200..1480) supaya
    // saat zoom-out 0.85 pun tidak ada tepi kosong di layar.
    window.Camera.applyToContext(ctx, cam, W, H);
    var wg = ctx.createLinearGradient(0, -200, 0, 1480);
    wg.addColorStop(0, "#f6e8d4");
    wg.addColorStop(1, "#efdcbe");
    ctx.fillStyle = wg;
    ctx.fillRect(-200, -200, 1120, 1680);
    // Serat kertas halus
    ctx.strokeStyle = "rgba(120,80,40,0.08)";
    ctx.lineWidth = 2;
    for (var i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.moveTo(-200, 120 + i * 90);
      ctx.bezierCurveTo(240, 110 + i * 90, 480, 130 + i * 90, 920, 115 + i * 90);
      ctx.stroke();
    }
    // Meja kayu
    ctx.fillStyle = "#b07a4a";
    ctx.fillRect(-200, 760, 1120, 720);
    ctx.strokeStyle = "rgba(60,30,10,0.18)";
    ctx.lineWidth = 3;
    for (var j = 0; j < 6; j++) {
      ctx.beginPath();
      ctx.moveTo(-200, 800 + j * 70);
      ctx.bezierCurveTo(200, 790 + j * 70, 500, 812 + j * 70, 920, 798 + j * 70);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(-200, 760, 1120, 10);
    // Pintu + papan STUDIO
    ctx.fillStyle = "#8a5a30";
    rr(ctx, 250, 300, 220, 360, 18); ctx.fill();
    clayBlob(ctx, 360, 340, 118, 26, "#f2e3c9");
    ctx.fillStyle = "#4a3220";
    ctx.font = "700 34px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("STUDIO", 360, 352);
    // Lampu studio
    lamp(ctx, 110, 420, 1, step);
    lamp(ctx, 610, 420, 1, step);
    // 1 figur clay Pak Raka, besar di tengah, memegang kertas pesanan
    figureRaka(ctx, 360, 980, 1.15, step);
    var paperY = (step % 2 ? -8 : 0);
    ctx.save(); ctx.translate(445, 905 + paperY); ctx.rotate(0.12);
    ctx.fillStyle = "#fbf6ea"; rr(ctx, -38, -52, 76, 104, 8); ctx.fill();
    ctx.strokeStyle = "#c96f4a"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, -30); ctx.lineTo(26, -30);
    ctx.moveTo(-26, -10); ctx.lineTo(26, -10);
    ctx.moveTo(-26, 10); ctx.lineTo(10, 10);
    ctx.stroke();
    ctx.restore();
    ctx.restore(); // tutup transform kamera

    // ===== HUD (TIDAK ikut kamera — teks selalu terbaca) =====
    // Plakat judul atas
    ctx.fillStyle = "rgba(251,246,234,0.96)";
    rr(ctx, 60, 86, 600, 150, 28); ctx.fill();
    ctx.fillStyle = "#4a3220";
    ctx.font = "700 44px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("SATU KALIMAT MASUK", 360, 152);
    ctx.fillStyle = "#c96f4a";
    ctx.font = "700 26px Georgia, serif";
    ctx.fillText("DELAPAN RUANGAN KERJA", 360, 198);
    // Tablet dialog bawah — typewriter stepped
    var typed = Math.floor((t / DUR) * LINE.length);
    var shown = LINE.slice(0, Math.max(1, typed));
    ctx.fillStyle = "rgba(251,246,234,0.96)";
    rr(ctx, 72, 1020, 576, 180, 28); ctx.fill();
    ctx.fillStyle = "#c96f4a";
    rr(ctx, 96, 1002, 150, 36, 18); ctx.fill();
    ctx.fillStyle = "#fbf6ea";
    ctx.font = "700 20px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("PAK RAKA", 110, 1027);
    ctx.fillStyle = "#4a3220";
    ctx.font = "28px Georgia, serif";
    (function wrap(text, px, py, lh) {
      var words = text.split(" ");
      var line = "", yy = py;
      for (var k = 0; k < words.length; k++) {
        var test = line ? line + " " + words[k] : words[k];
        if (test.length > 26) { ctx.fillText(line, px, yy); line = words[k]; yy += lh; }
        else line = test;
      }
      ctx.fillText(line, px, yy);
    })(shown, 96, 1085, 38);
    if (step % 2 === 0) { ctx.fillStyle = "#c96f4a"; ctx.fillRect(616, 1150, 16, 26); }
    // Progress bar
    ctx.fillStyle = "#c96f4a";
    ctx.fillRect(72, 1236, (t / DUR) * 576, 6);
  }

  window.DUR = DUR;
  window.CAM_KEYS = CAM_KEYS;
  window.render = render;
})();
