const tables = new Map();

function twiddles(size) {
  if (!tables.has(size)) {
    const angle = (2 * Math.PI) / size;
    tables.set(size, {
      cos: Float32Array.from({ length: size / 2 }, (_, i) => Math.cos(angle * i)),
      sin: Float32Array.from({ length: size / 2 }, (_, i) => Math.sin(angle * i)),
    });
  }
  return tables.get(size);
}

/** In-place radix-2 FFT; the length must be a power of two. */
export function transform(re, im) {
  const size = re.length;
  const { cos, sin } = twiddles(size);
  for (let i = 1, j = 0; i < size; i++) {
    let bit = size >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let span = 2; span <= size; span <<= 1) {
    const half = span >> 1;
    const step = size / span;
    for (let start = 0; start < size; start += span) {
      for (let k = 0; k < half; k++) {
        const c = cos[k * step];
        const s = -sin[k * step];
        const a = start + k;
        const b = a + half;
        const tr = re[b] * c - im[b] * s;
        const ti = re[b] * s + im[b] * c;
        re[b] = re[a] - tr;
        im[b] = im[a] - ti;
        re[a] += tr;
        im[a] += ti;
      }
    }
  }
}
