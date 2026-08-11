// One-off icon rasteriser: writes the PNGs the manifest needs using only
// Node built-ins (zlib). Not part of the app, kept out of the repo.
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const OUT = process.argv[2];

const CRC = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return (buf) => {
    let c = -1;
    for (const b of buf) c = t[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ -1) >>> 0;
  };
})();

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(CRC(td));
  return Buffer.concat([len, td, crc]);
}

function writePng(path, size, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // truecolour
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    const o = y * (size * 3 + 1);
    raw[o] = 0; // filter: none
    rgb.copy(raw, o + 1, y * size * 3, (y + 1) * size * 3);
  }
  writeFileSync(
    path,
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IHDR', ihdr),
      chunk('IDAT', deflateSync(raw, { level: 9 })),
      chunk('IEND', Buffer.alloc(0)),
    ])
  );
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

const inRoundRect = (x, y, x0, y0, x1, y1, r) => {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.min(Math.max(x, x0 + r), x1 - r);
  const cy = Math.min(Math.max(y, y0 + r), y1 - r);
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
};

const inTri = (x, y, a, b, c) => {
  const s = (p, q) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
  const d1 = s(a, b);
  const d2 = s(b, c);
  const d3 = s(c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
};

// Layers are painted back to front; each returns a colour or null.
function layers(scale, maskable) {
  const S = (v) => v * scale;
  const inset = maskable ? 0.14 : 0; // keep art inside the maskable safe zone
  const m = (v) => S(v * (1 - 2 * inset) + 512 * inset);
  const bg = hex('#4a3fd4');
  const cream = hex('#fdf6ec');
  const peach = hex('#ff9a6c');
  const R = maskable ? S(512) : S(115);
  return (x, y) => {
    if (!inRoundRect(x, y, 0, 0, S(512), S(512), maskable ? 0 : R)) return null;
    let col = bg;
    if (
      inRoundRect(x, y, m(212 - 14), m(262 - 14), m(440 + 14), m(416 + 14), m(56) - m(0)) ||
      inTri(x, y, [m(414), m(404)], [m(356), m(404)], [m(424), m(482)])
    ) {
      col = bg;
    }
    if (
      inRoundRect(x, y, m(72), m(96), m(300), m(250), m(42) - m(0)) ||
      inTri(x, y, [m(112), m(238)], [m(156), m(238)], [m(100), m(304)])
    ) {
      col = cream;
    }
    if (
      inRoundRect(x, y, m(198), m(248), m(454), m(430), m(56) - m(0)) ||
      inTri(x, y, [m(414), m(404)], [m(356), m(404)], [m(424), m(482)])
    ) {
      col = bg;
    }
    if (
      inRoundRect(x, y, m(212), m(262), m(440), m(416), m(42) - m(0)) ||
      inTri(x, y, [m(400), m(404)], [m(356), m(404)], [m(412), m(470)])
    ) {
      col = peach;
    }
    return col;
  };
}

function render(path, size, maskable) {
  const scale = size / 512;
  const paint = layers(scale, maskable);
  const page = hex(maskable ? '#4a3fd4' : '#f6f5f1');
  const buf = Buffer.alloc(size * size * 3);
  const SS = 3; // supersampling factor, enough to hide the stair-stepping
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const c = paint(x + (sx + 0.5) / SS, y + (sy + 0.5) / SS) || page;
          r += c[0];
          g += c[1];
          b += c[2];
        }
      }
      const n = SS * SS;
      const o = (y * size + x) * 3;
      buf[o] = Math.round(r / n);
      buf[o + 1] = Math.round(g / n);
      buf[o + 2] = Math.round(b / n);
    }
  }
  writePng(path, size, buf);
}

render(`${OUT}/icon-192.png`, 192, false);
render(`${OUT}/icon-512.png`, 512, false);
render(`${OUT}/icon-maskable-512.png`, 512, true);
console.log('icons written');
