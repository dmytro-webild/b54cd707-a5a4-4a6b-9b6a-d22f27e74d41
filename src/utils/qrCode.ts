// QR Code Generator in pure TypeScript compliant with ISO/IEC 18004

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
let val = 1;
for (let i = 0; i < 255; i++) {
  EXP[i] = val;
  EXP[i + 255] = val;
  LOG[val] = i;
  val = (val << 1) ^ (val & 0x80 ? 0x11d : 0);
}

function gfMul(a: number, b: number): number {
  return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
}

function getGeneratorPoly(numEccBytes: number): number[] {
  let g = [1];
  for (let i = 0; i < numEccBytes; i++) {
    const nextG = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) {
      nextG[j] ^= g[j];
      nextG[j + 1] ^= gfMul(g[j], EXP[i]);
    }
    g = nextG;
  }
  return g;
}

function calculateEccBlock(data: number[], numEccBytes: number): number[] {
  const gen = getGeneratorPoly(numEccBytes);
  const remainder = new Array(numEccBytes).fill(0);
  for (const byte of data) {
    const factor = byte ^ remainder[0];
    remainder.shift();
    remainder.push(0);
    if (factor !== 0) {
      for (let i = 0; i < numEccBytes; i++) {
        remainder[i] ^= gfMul(gen[i + 1], factor);
      }
    }
  }
  return remainder;
}

interface VersionSpec {
  version: number;
  size: number;
  totalDataCapacity: number;
  alignment: number[];
  blocks: { numBlocks: number; dataPerBlock: number; eccPerBlock: number }[];
}

// ISO/IEC 18004 Specs for Error Correction Level M
const VERSION_SPECS_M: VersionSpec[] = [
  { version: 1, size: 21, totalDataCapacity: 16, alignment: [], blocks: [{ numBlocks: 1, dataPerBlock: 16, eccPerBlock: 10 }] },
  { version: 2, size: 25, totalDataCapacity: 28, alignment: [6, 18], blocks: [{ numBlocks: 1, dataPerBlock: 28, eccPerBlock: 16 }] },
  { version: 3, size: 29, totalDataCapacity: 44, alignment: [6, 22], blocks: [{ numBlocks: 1, dataPerBlock: 44, eccPerBlock: 26 }] },
  { version: 4, size: 33, totalDataCapacity: 64, alignment: [6, 26], blocks: [{ numBlocks: 2, dataPerBlock: 32, eccPerBlock: 18 }] },
  { version: 5, size: 37, totalDataCapacity: 86, alignment: [6, 30], blocks: [{ numBlocks: 2, dataPerBlock: 43, eccPerBlock: 24 }] },
  { version: 6, size: 41, totalDataCapacity: 108, alignment: [6, 34], blocks: [{ numBlocks: 4, dataPerBlock: 27, eccPerBlock: 16 }] },
  { version: 7, size: 45, totalDataCapacity: 124, alignment: [6, 22, 38], blocks: [{ numBlocks: 2, dataPerBlock: 31, eccPerBlock: 18 }, { numBlocks: 2, dataPerBlock: 32, eccPerBlock: 18 }] },
  { version: 8, size: 49, totalDataCapacity: 154, alignment: [6, 24, 42], blocks: [{ numBlocks: 2, dataPerBlock: 38, eccPerBlock: 22 }, { numBlocks: 2, dataPerBlock: 39, eccPerBlock: 22 }] },
  { version: 9, size: 53, totalDataCapacity: 182, alignment: [6, 26, 46], blocks: [{ numBlocks: 3, dataPerBlock: 36, eccPerBlock: 22 }, { numBlocks: 2, dataPerBlock: 37, eccPerBlock: 22 }] },
  { version: 10, size: 57, totalDataCapacity: 216, alignment: [6, 28, 50], blocks: [{ numBlocks: 4, dataPerBlock: 43, eccPerBlock: 26 }, { numBlocks: 1, dataPerBlock: 44, eccPerBlock: 26 }] },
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

  const spec = VERSION_SPECS_M.find((s) => s.totalDataCapacity >= dataLen + 3) || VERSION_SPECS_M[VERSION_SPECS_M.length - 1];
  const innerSize = spec.size;

  // Build bit buffer (Byte Mode 0100)
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4); // Byte mode
  const countBitsLen = spec.version < 10 ? 8 : 16;
  pushBits(Math.min(dataLen, spec.totalDataCapacity), countBitsLen);

  for (let i = 0; i < dataLen && i < spec.totalDataCapacity; i++) {
    pushBits(textBytes[i], 8);
  }

  // Terminator
  const totalDataBits = spec.totalDataCapacity * 8;
  const termLen = Math.min(4, totalDataBits - bits.length);
  pushBits(0, termLen);

  // Padding to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  // Pad bytes (0xEC, 0x11)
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

  // Block partitioning & Error Correction Codewords
  const dataBlocks: number[][] = [];
  const eccBlocks: number[][] = [];
  let offset = 0;

  for (const bGroup of spec.blocks) {
    for (let b = 0; b < bGroup.numBlocks; b++) {
      const blockData = dataCodewords.slice(offset, offset + bGroup.dataPerBlock);
      offset += bGroup.dataPerBlock;
      const blockEcc = calculateEccBlock(blockData, bGroup.eccPerBlock);
      dataBlocks.push(blockData);
      eccBlocks.push(blockEcc);
    }
  }

  // Interleave Data Codewords
  const interleavedCodewords: number[] = [];
  let maxDataLen = 0;
  for (const b of dataBlocks) {
    if (b.length > maxDataLen) maxDataLen = b.length;
  }
  for (let i = 0; i < maxDataLen; i++) {
    for (const b of dataBlocks) {
      if (i < b.length) {
        interleavedCodewords.push(b[i]);
      }
    }
  }

  // Interleave EC Codewords
  let maxEccLen = 0;
  for (const b of eccBlocks) {
    if (b.length > maxEccLen) maxEccLen = b.length;
  }
  for (let i = 0; i < maxEccLen; i++) {
    for (const b of eccBlocks) {
      if (i < b.length) {
        interleavedCodewords.push(b[i]);
      }
    }
  }

  // Grid and reservation state
  const grid: number[][] = Array.from({ length: innerSize }, () => new Array(innerSize).fill(0));
  const reserved: boolean[][] = Array.from({ length: innerSize }, () => new Array(innerSize).fill(false));

  const setModule = (r: number, c: number, isDark: boolean, isRes = true) => {
    if (r >= 0 && r < innerSize && c >= 0 && c < innerSize) {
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
        if (nr < 0 || nr >= innerSize || nc < 0 || nc >= innerSize) continue;
        const isSeparator = r === -1 || r === 7 || c === -1 || c === 7;
        const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
        const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        const dark = !isSeparator && (isOuter || isInner);
        setModule(nr, nc, dark, true);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, innerSize - 7);
  drawFinder(innerSize - 7, 0);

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
  for (let i = 8; i < innerSize - 8; i++) {
    if (!reserved[6][i]) setModule(6, i, i % 2 === 0, true);
    if (!reserved[i][6]) setModule(i, 6, i % 2 === 0, true);
  }

  // 4. Dark module & format info reserve
  setModule(innerSize - 8, 8, true, true);
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) setModule(8, i, false, true);
    if (!reserved[i][8]) setModule(i, 8, false, true);
    if (i < 8) {
      if (!reserved[8][innerSize - 1 - i]) setModule(8, innerSize - 1 - i, false, true);
      if (!reserved[innerSize - 1 - i][8]) setModule(innerSize - 1 - i, 8, false, true);
    }
  }

  // 5. Version info reserve (Version >= 7)
  if (spec.version >= 7) {
    const vBits = getVersionInfoBits(spec.version);
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >> i) & 1) === 1;
      const rBL = innerSize - 11 + (i % 3);
      const cBL = Math.floor(i / 3);
      setModule(rBL, cBL, bit, true);

      const rTR = Math.floor(i / 3);
      const cTR = innerSize - 11 + (i % 3);
      setModule(rTR, cTR, bit, true);
    }
  }

  // 6. Place Data Bits with Data Masking (Mask Pattern 0: (r + c) % 2 === 0)
  const allBits: number[] = [];
  for (const byte of interleavedCodewords) {
    for (let i = 7; i >= 0; i--) {
      allBits.push((byte >> i) & 1);
    }
  }

  let bitIdx = 0;
  let upward = true;

  for (let right = innerSize - 1; right > 0; right -= 2) {
    if (right === 6) right--; // Skip vertical timing column
    const rows = upward
      ? Array.from({ length: innerSize }, (_, i) => innerSize - 1 - i)
      : Array.from({ length: innerSize }, (_, i) => i);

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
    setModule(8, innerSize - 1 - i, getFormatBit(i), true);
  }
  for (let i = 0; i < 7; i++) {
    setModule(innerSize - 1 - i, 8, getFormatBit(8 + i), true);
  }

  // 8. Add Quiet Zone (4 modules padding on all 4 sides as per ISO/IEC 18004 specification)
  const quietZone = 4;
  const fullSize = innerSize + quietZone * 2;
  const fullGrid: boolean[][] = Array.from({ length: fullSize }, () => new Array(fullSize).fill(false));

  for (let r = 0; r < innerSize; r++) {
    for (let c = 0; c < innerSize; c++) {
      fullGrid[r + quietZone][c + quietZone] = grid[r][c] === 1;
    }
  }

  return fullGrid;
}
