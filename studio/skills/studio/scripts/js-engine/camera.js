// camera.js — kamera + easing untuk mesin JS Studio.
//
// Tanpa dependensi. Dipakai scene.js lewat global `Camera`.
// Semua fungsi murni (pure): input angka -> output angka, tanpa Date.now(),
// tanpa Math.random(), tanpa state. Jadi frame di detik t yang sama selalu sama.
//
// Model kamera:
//   kamera punya keyframe: { t, x, y, zoom, ease }
//   - t    : detik (waktu scene, 0 = awal)
//   - x, y : titik yang dilihat kamera, dalam koordinat dunia (px).
//            x positif = kamera bergeser ke kanan (dunia tampak geser ke kiri).
//   - zoom : skala. 1 = pas, <1 = wide (lebih banyak dunia terlihat),
//            >1 = close (dunia membesar).
//   - ease : nama easing yang dipakai untuk SEGMEN dari key ini ke key
//            berikutnya (ease ditulis di key AWAL segmen).
//   camera(t) mengembalikan { x, y, zoom } hasil interpolasi antar key.
//
// Cara pakai (di scene.js):
//   const cam = Camera.camera(t, [
//     { t: 0, x: -30, y: -50, zoom: 0.85, ease: "easeInOutCubic" },
//     { t: 3, x:  30, y:  10, zoom: 1.15, ease: "easeInOutCubic" },
//   ]);
//   // lalu terapkan ke canvas:
//   ctx.save();
//   ctx.translate(W / 2, H / 2);
//   ctx.scale(cam.zoom, cam.zoom);
//   ctx.translate(-(W / 2 + cam.x), -(H / 2 + cam.y));
//   ... gambar dunia ...
//   ctx.restore();
(function (global) {
  "use strict";

  // ---------- easing: semua menerima u 0..1, mengembalikan 0..1 ----------

  // Pelan di awal, cepat di akhir (masuk).
  function easeInQuad(u) {
    return u * u;
  }

  // Cepat di awal, pelan di akhir (keluar / mendarat lembut).
  function easeOutCubic(u) {
    return 1 - Math.pow(1 - u, 3);
  }

  // Pelan di awal DAN akhir, cepat di tengah.
  // Ini yang paling sering dipakai untuk push-in / pull-back kamera,
  // karena kamera "berangkat" dan "mendarat" tanpa sentakan.
  function easeInOutCubic(u) {
    return u < 0.5
      ? 4 * u * u * u
      : 1 - Math.pow(-2 * u + 2, 3) / 2;
  }

  // Sama halusnya dengan easeInOutCubic, tapi kurvanya lebih lembut
  // (berbentuk sinus). Cocok untuk pan pelan / gerakan melayang.
  function easeInOutSine(u) {
    return -(Math.cos(Math.PI * u) - 1) / 2;
  }

  var EASINGS = {
    easeInQuad: easeInQuad,
    easeOutCubic: easeOutCubic,
    easeInOutCubic: easeInOutCubic,
    easeInOutSine: easeInOutSine,
    // Alias: kalau key tidak menulis ease, pakai ini.
    linear: function (u) { return u; },
  };

  function easeByName(name, u) {
    var fn = EASINGS[name] || EASINGS.linear;
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    return fn(u);
  }

  // ---------- helper ----------

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, u) {
    return a + (b - a) * u;
  }

  // ---------- kamera ----------

  // keys: array keyframe, WAJIB diurutkan naik menurut t, minimal 1 key.
  // Mengembalikan { x, y, zoom } di detik t.
  // - t sebelum key pertama  -> nilai key pertama (kamera diam menunggu).
  // - t sesudah key terakhir -> nilai key terakhir (kamera diam selesai).
  // - di antara dua key      -> interpolasi dengan easing key AWAL segmen.
  function camera(t, keys) {
    if (!keys || keys.length === 0) {
      return { x: 0, y: 0, zoom: 1 };
    }
    if (keys.length === 1 || t <= keys[0].t) {
      return { x: keys[0].x, y: keys[0].y, zoom: keys[0].zoom };
    }
    var last = keys[keys.length - 1];
    if (t >= last.t) {
      return { x: last.x, y: last.y, zoom: last.zoom };
    }
    for (var i = 0; i < keys.length - 1; i++) {
      var a = keys[i];
      var b = keys[i + 1];
      if (t >= a.t && t <= b.t) {
        var span = b.t - a.t;
        var u = span === 0 ? 1 : (t - a.t) / span;
        var e = easeByName(a.ease || "easeInOutCubic", clamp(u, 0, 1));
        return {
          x: lerp(a.x, b.x, e),
          y: lerp(a.y, b.y, e),
          zoom: lerp(a.zoom, b.zoom, e),
        };
      }
    }
    return { x: last.x, y: last.y, zoom: last.zoom };
  }

  // Terapkan kamera ke context canvas 2D.
  // W/H = ukuran canvas (dunia digambar dalam koordinat yang sama).
  // Setelah ini, gambar dunia seperti biasa, lalu ctx.restore().
  function applyToContext(ctx, cam, W, H) {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-(W / 2 + cam.x), -(H / 2 + cam.y));
  }

  global.Camera = {
    easeInQuad: easeInQuad,
    easeOutCubic: easeOutCubic,
    easeInOutCubic: easeInOutCubic,
    easeInOutSine: easeInOutSine,
    easeByName: easeByName,
    clamp: clamp,
    lerp: lerp,
    camera: camera,
    applyToContext: applyToContext,
  };
})(typeof window !== "undefined" ? window : globalThis);
