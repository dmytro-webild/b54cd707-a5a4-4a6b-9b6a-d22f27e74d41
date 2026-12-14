// QR Code Generator in pure TypeScript for standard URL / text encoding

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
let val = 1;
for (let i = 0; i < 255; i++) {
  EXP[i] = val;
  EXP[i + 255] = val;
  LOG[val] = i;
  val <<= 1;
  if (val & 0x100) val ^= 0x11d;
}

function gfMul(a: number, b: number): number {
  return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
}

function polyMul(p1: number[], p2: number[]): number[] {
  const res = new Array(p1.length + p2.length - 1).fill(0);
  for (let i = 0; i < p1.length; i++) {
    for (let j = 0; j < p2.length; j++) {
      res[i + j] ^= gfMul(p1[i], p2[j]);
    }
  }
  return res;
}

function getGeneratorPoly(numEccBytes: number): number[] {
  let g = [1];
  for (let i = 0; i < numEccBytes; i++) {
    g = polyMul(g, [1, EXP[i]]);
  }
  return g;
}

function calculateEcc(data: number[], numEccBytes: number): number[] {
  const gen = getGeneratorPoly(numEccBytes);
  const res = new Array(data.length + numEccBytes).fill(0);
  for (let i = 0; i < data.length; i++) res[i] = data[i];
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

interface QRVersionSpec {
  version: number;
  size: number;
  dataCapacityM: number;
  eccBytesM: number;
  alignment: number[];
}

const VERSION_SPECS: QRVersionSpec[] = [
  { version: 1, size: 21, dataCapacityM: 14, eccBytesM: 10, alignment: [] },
  { version: 2, size: 25, dataCapacityM: 26, eccBytesM: 16, alignment: [6, 18] },
  { version: 3, size: 29, dataCapacityM: 42, eccBytesM: 26, alignment: [6, 22] },
  { version: 4, size: 33, dataCapacityM: 62, eccBytesM: 36, alignment: [6, 26] },
  { version: 5, size: 37, dataCapacityM: 84, eccBytesM: 48, alignment: [6, 30] },
  { version: 6, size: 41, dataCapacityM: 106, eccBytesM: 64, alignment: [6, 34] },
  { version: 7, size: 45, dataCapacityM: 122, eccBytesM: 72, alignment: [6, 22, 38] },
  { version: 8, size: 49, dataCapacityM: 152, eccBytesM: 88, alignment: [6, 24, 42] },
  { version: 9, size: 53, dataCapacityM: 180, eccBytesM: 110, alignment: [6, 26, 46] },
  { version: 10, size: 57, dataCapacityM: 213, eccBytesM: 130, alignment: [6, 28, 50] },
];

function getFormatInfoBits(eccBits: number, mask: number): number {
  const data = (eccBits << 3) | mask;
  let rem = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) {
      rem ^= 0x537 << (i - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function getVersionInfoBits(version: number): number {
  let rem = version << 12;
  for (let i = 17; i >= 12; i--) {
    if ((rem >> i) & 1) {
      rem ^= 0x1f25 << (i - 12);
    }
  }
  return (version << 12) | rem;
}

export function generateQRCodeMatrix(text: string): boolean[][] {
  const textBytes = new TextEncoder().encode(text);
  const dataLen = textBytes.length;

  const spec = VERSION_SPECS.find((s) => s.dataCapacityM >= dataLen + 3) || VERSION_SPECS[VERSION_SPECS.length - 1];
  const size = spec.size;

  // Build bit buffer (Byte Mode 0100)
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4); // Byte mode
  const countBitsLen = spec.version < 10 ? 8 : 16;
  pushBits(Math.min(dataLen, spec.dataCapacityM), countBitsLen);

  for (let i = 0; i < dataLen && i < spec.dataCapacityM; i++) {
    pushBits(textBytes[i], 8);
  }

  // Terminator
  const totalDataBits = spec.dataCapacityM * 8;
  const termLen = Math.min(4, totalDataBits - bits.length);
  pushBits(0, termLen);

  // Padding to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  // Pad bytes
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bits.length < totalDataBits) {
    pushBits(padBytes[padIdx % 2], 8);
    padIdx++;
  }

  // Convert bits to byte array
  const dataCodewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) {
      b = (b << 1) | (bits[i + j] || 0);
    }
    dataCodewords.push(b);
  }

  // ECC codewords
  const eccCodewords = calculateEcc(dataCodewords, spec.eccBytesM);
  const allCodewords = [...dataCodewords, ...eccCodewords];

  // Grid and reservation state
  const grid: number[][] = Array.from({ length: size }, () => new Array(size).fill(0));
  const reserved: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));

  const setModule = (r: number, c: number, isDark: boolean, isRes = true) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      grid[r][c] = isDark ? 1 : 0;
      if (isRes) reserved[r][c] = true;
    }
  };

  // 1. Finder patterns & separators
  const drawFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const nr = top + r;
        const nc = left + c;
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
        const isSeparator = r === -1 || r === 7 || c === -1 || c === 7;
        const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        const dark = !isSeparator && (isOuter || isInner);
        setModule(nr, nc, dark, true);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // 2. Alignment patterns
  if (spec.alignment.length > 0) {
    const coords = spec.alignment;
    for (let i = 0; i < coords.length; i++) {
      for (let j = 0; j < coords.length; j++) {
        const r = coords[i];
        const c = coords[j];
        if (reserved[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setModule(r + dr, c + dc, dark, true);
          }
        }
      }
    }
  }

  // 3. Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (!reserved[6][i]) setModule(6, i, i % 2 === 0, true);
    if (!reserved[i][6]) setModule(i, 6, i % 2 === 0, true);
  }

  // 4. Dark module & format info reserve
  setModule(size - 8, 8, true, true);
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) setModule(8, i, false, true);
    if (!reserved[i][8]) setModule(i, 8, false, true);
    if (i < 8) {
      if (!reserved[8][size - 1 - i]) setModule(8, size - 1 - i, false, true);
      if (!reserved[size - 1 - i][8]) setModule(size - 1 - i, 8, false, true);
    }
  }

  // 5. Version info reserve (Version >= 7)
  if (spec.version >= 7) {
    const vBits = getVersionInfoBits(spec.version);
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >> i) & 1) === 1;
      const rBL = size - 11 + (i % 3);
      const cBL = Math.floor(i / 3);
      setModule(rBL, cBL, bit, true);

      const rTR = Math.floor(i / 3);
      const cTR = size - 11 + (i % 3);
      setModule(rTR, cTR, bit, true);
    }
  }

  // 6. Place Data Bits with Data Masking (Mask Pattern 0: (r + c) % 2 === 0)
  const allBits: number[] = [];
  for (const byte of allCodewords) {
    for (let i = 7; i >= 0; i--) {
      allBits.push((byte >> i) & 1);
    }
  }

  let bitIdx = 0;
  let upward = true;

  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right--; // Skip vertical timing column
    const rows = upward
      ? Array.from({ length: size }, (_, i) => size - 1 - i)
      : Array.from({ length: size }, (_, i) => i);

    for (const r of rows) {
      for (const c of [right, right - 1]) {
        if (!reserved[r][c]) {
          const rawBit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          const isMasked = (r + c) % 2 === 0;
          const finalBit = isMasked ? rawBit ^ 1 : rawBit;
          grid[r][c] = finalBit;
        }
      }
    }
    upward = !upward;
  }

  // 7. Format info placement (ECC Level M = 0b00, Mask Pattern 0 = 0b000)
  const formatBits = getFormatInfoBits(0b00, 0b000);
  const getFormatBit = (idx: number) => ((formatBits >> idx) & 1) === 1;

  const formatCoordsTL = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
  ];
  formatCoordsTL.forEach(([r, c], i) => {
    setModule(r, c, getFormatBit(14 - i), true);
  });

  for (let i = 0; i < 8; i++) {
    setModule(8, size - 1 - i, getFormatBit(i), true);
  }
  for (let i = 0; i < 7; i++) {
    setModule(size - 1 - i, 8, getFormatBit(8 + i), true);
  }

  return grid.map((row) => row.map((val) => val === 1));
}
