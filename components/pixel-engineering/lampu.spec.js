/* Contoh kedua, topik berbeda: cara kerja lampu LED. Dibuat hanya dengan data, tanpa ubah engine. */
const SPEC_LAMPU = {
  duration: 12, fps: 24, title: 'Cara Kerja Lampu LED', credit: '@fvcknownself',
  plaque: { lines: ['CARA KERJA', 'LAMPU LED'], accent: 1 },
  parts: [
    { id: 'base', geo: { type: 'cyl', args: [1.1, .8, 16] }, color: '#8A8FA3', pos: [0, .4, 0] },
    { id: 'driver', geo: { type: 'box', args: [1.4, 1.2, 1.4] }, color: '#2FA36B', pos: [0, 1.4, 0] },
    { id: 'heatsink', geo: { type: 'cyl', args: [1.5, 1.6, 16] }, color: '#4A4E63', pos: [0, 3, 0] },
    { id: 'chip', geo: { type: 'box', args: [.7, .2, .7] }, color: '#F5C518', pos: [0, 4.1, 0] },
    { id: 'dome', geo: { type: 'sphere', args: [1.3, 12, 8] }, color: '#F5EFD8', pos: [0, 5.1, 0], alpha: true }
  ],
  steps: [
    { id: 'intro', kind: 'plaque', start: 0, dur: 2.5,
      hud: { tag: 'WATT', unit: 'DAYA', from: 0, to: 9, at: .3, dur: 1.5, steps: 9, max: 9 },
      camera: { window: [0, 2.5], zoom: 1.5, from: { pos: [0, 10, 20], look: [0, 3, 0] }, to: { pos: [1, 8, 15], look: [0, 3, 0] } } },
    { id: 'b1', kind: 'banner', title: 'APA YANG MENGUBAH LISTRIK JADI CAHAYA?', start: 2.5, dur: 4.5, label: '1',
      opacity: { dome: .25 },
      debris: { count: 30, at: 1.2, area: [1.2, 1.2], y: [4.2, 5], size: [.05, .1], color: '#FFD21F', jitter: 1 },
      hud: { tag: 'LED', unit: 'ARUS MA', from: 0, to: 350, at: .2, dur: 2.5, steps: 10, max: 350 },
      labels: [{ at: 1.5, text: 'CHIP', to: 'chip', dx: 120, dy: -60, ring: true }],
      camera: { window: [.5, 1], zoom: 1.6, from: { pos: [3, 8, 12], look: [0, 4, 0] }, to: { pos: [2, 6.5, 8], look: [0, 4, 0] } } },
    { id: 'b2', kind: 'banner', title: 'KENAPA BODINYA BERAT DI BAWAH?', start: 7, dur: 4.5, label: '2',
      explode: { at: .5, dur: 1.2, steps: 6, heatsink: [0, 1.5, 0], dome: [0, 2.2, 0], driver: [0, -.5, 0] },
      hud: { tag: 'PANAS', unit: 'DERAJAT C', from: 40, to: 85, at: .5, dur: 2.5, steps: 9, max: 100 },
      labels: [
        { at: 1.8, text: 'DRIVER', to: 'driver', dx: 120, dy: 40 },
        { at: 2.4, text: 'PENDINGIN', to: 'heatsink', dx: -120, dy: -20 }],
      claim: { at: 3, text: 'PANAS DIBUANG LEWAT BODI' },
      camera: { window: [.5, 1.2], zoom: 1.6, from: { pos: [4, 6, 14], look: [0, 3, 0] }, to: { pos: [3, 5, 10], look: [0, 3.5, 0] } } },
    { id: 'end', kind: 'end', title: 'SEMUA MENYATU', start: 11.5, dur: 0.5, label: 'AKHIR',
      camera: { window: [0, .5], zoom: 1.5, from: { pos: [0, 10, 20], look: [0, 3, 0] }, to: { pos: [0, 10, 20], look: [0, 3, 0] } },
      hud: { tag: 'WATT', unit: 'DAYA', from: 9, to: 9, max: 9 } }
  ]
};
