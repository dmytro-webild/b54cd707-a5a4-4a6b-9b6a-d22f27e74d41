/**
 * Standard QR Code Generator in pure TypeScript.
 * Generates a boolean 2D matrix for Byte Mode strings (URLs, text).
 */

const EXP_TABLE = new Uint8Array(512);
const LOG_TABLE = new Uint8Array(256);

let x = 1;
for (let i = 0; i < 255; i++) {
  EXP_TABLE[i] = x;
  LOG_TABLE[x] = i;
  x <<= 1;
  if (x & 0x100) x ^= 0x11d;
}
for (let i = 255; i < 512; i++) {
  EXP_TABLE[i] = EXP_TABLE[i - 255];
}

function gfMul(x: number, y: number): number {
  if (x === 0 || y === 0) return 0;
  return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
}

function gfPolyMul(p1: number[], p2: number[]): number[] {
  const result = new Array(p1.length + p2.length - 1).fill(0);
  for (let i = 0; i < p1.length; i++) {
    for (let j = 0; j < p2.length; j++) {
      result[i + j] ^= gfMul(p1[i], p2[j]);
    }
  }
  return result;
}

function getGeneratorPoly(degree: number): number[] {
  let g = [1];
  for (let i = 0; i < degree; i++) {
    g = gfPolyMul(g, [1, EXP_TABLE[i]]);
  }
  return g;
}

function calcReedSolomon(data: number[], ecCount: number): number[] {
  const gen = getGeneratorPoly(ecCount);
  const msg = [...data, ...new Array(ecCount).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        msg[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return msg.slice(data.length);
}

interface VersionInfo {
  version: number;
  size: number;
  dataCapacity: number;
  ecCount: number;
  alignments: number[];
}

const VERSIONS: VersionInfo[] = [
  { version: 1, size: 21, dataCapacity: 16, ecCount: 10, alignments: [] },
  { version: 2, size: 25, dataCapacity: 28, ecCount: 14, alignments: [6, 18] },
  { version: 3, size: 29, dataCapacity: 44, ecCount: 26, alignments: [6, 22] },
  { version: 4, size: 33, dataCapacity: 64, ecCount: 36, alignments: [6, 26] },
  { version: 5, size: 37, dataCapacity: 86, ecCount: 48, alignments: [6, 30] },
  { version: 6, size: 41, dataCapacity: 108, ecCount: 60, alignments: [6, 34] },
];

export function generateQRCodeMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text);
  const dataLen = bytes.length;

  const verInfo = VERSIONS.find((v) => dataLen + 2 <= v.dataCapacity) || VERSIONS[VERSIONS.length - 1];
  const { size, dataCapacity, ecCount, alignments } = verInfo;

  const bits: number[] = [];
  const addBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  // Mode: Byte (0100)
  addBits(0b0100, 4);
  // Count indicator (8 bits)
  addBits(dataLen, 8);
  // Data bytes
  for (let i = 0; i < dataLen; i++) {
    addBits(bytes[i], 8);
  }

  const maxDataBits = dataCapacity * 8;
  const termLen = Math.min(4, maxDataBits - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);

  while (bits.length % 8 !== 0) bits.push(0);

  const dataCodewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataCodewords.push(byte);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataCodewords.length < dataCapacity) {
    dataCodewords.push(padBytes[padIdx]);
    padIdx = (padIdx + 1) % 2;
  }

  const ecCodewords = calcReedSolomon(dataCodewords, ecCount);
  const finalCodewords = [...dataCodewords, ...ecCodewords];

  const matrix: number[][] = Array.from({ length: size }, () => new Array(size).fill(-1));
  const isReserved: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));

  const setModule = (r: number, c: number, val: number, reserved = true) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      matrix[r][c] = val;
      if (reserved) isReserved[r][c] = true;
    }
  };

  // Finder Patterns
  const placeFinder = (row: number, col: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const mr = row + r;
        const mc = col + c;
        if (mr >= 0 && mr < size && mc >= 0 && mc < size) {
          if (r >= 0 && r <= 6 && c >= 0 && c <= 6) {
            const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
            const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            setModule(mr, mc, isBorder || isCenter ? 1 : 0);
          } else {
            setModule(mr, mc, 0);
          }
        }
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Alignment Patterns
  for (const r of alignments) {
    for (const c of alignments) {
      if ((r < 9 && c < 9) || (r < 9 && c > size - 10) || (r > size - 10 && c < 9)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const isBorder = Math.abs(dr) === 2 || Math.abs(dc) === 2;
          const isCenter = dr === 0 && dc === 0;
          setModule(r + dr, c + dc, isBorder || isCenter ? 1 : 0);
        }
      }
    }
  }

  // Timing Patterns
  for (let i = 8; i < size - 8; i++) {
    if (!isReserved[6][i]) setModule(6, i, i % 2 === 0 ? 1 : 0);
    if (!isReserved[i][6]) setModule(i, 6, i % 2 === 0 ? 1 : 0);
  }

  // Dark Module
  setModule(4 * verInfo.version + 9, 8, 1);

  // Format Info Reservation
  for (let i = 0; i < 9; i++) {
    if (!isReserved[8][i]) isReserved[8][i] = true;
    if (!isReserved[i][8]) isReserved[i][8] = true;
    if (!isReserved[8][size - 1 - i]) isReserved[8][size - 1 - i] = true;
    if (!isReserved[size - 1 - i][8]) isReserved[size - 1 - i][8] = true;
  }

  // Data Placement
  let bitIdx = 0;
  const totalBits = finalCodewords.length * 8;
  let dir = -1;
  let col = size - 1;

  while (col > 0) {
    if (col === 6) col--;
    for (let row = dir === -1 ? size - 1 : 0; dir === -1 ? row >= 0 : row < size; row += dir) {
      for (let cOffset = 0; cOffset < 2; cOffset++) {
        const c = col - cOffset;
        if (!isReserved[row][c]) {
          let bit = 0;
          if (bitIdx < totalBits) {
            const byteIdx = Math.floor(bitIdx / 8);
            const bIdx = 7 - (bitIdx % 8);
            bit = (finalCodewords[byteIdx] >> bIdx) & 1;
            bitIdx++;
          }
          matrix[row][c] = bit;
        }
      }
    }
    dir = -dir;
    col -= 2;
  }

  // Apply Mask 0
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isReserved[r][c] && matrix[r][c] !== -1) {
        if ((r + c) % 2 === 0) {
          matrix[r][c] ^= 1;
        }
      }
    }
  }

  // Format Info: EC Level M + Mask 0
  const formatBits = [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0];

  const formatCoordsTopLeft: [number, number][] = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
  ];

  formatCoordsTopLeft.forEach(([r, c], idx) => {
    matrix[r][c] = formatBits[idx];
  });

  for (let i = 0; i < 8; i++) {
    matrix[8][size - 1 - i] = formatBits[i];
  }
  for (let i = 0; i < 7; i++) {
    matrix[size - 1 - i][8] = formatBits[8 + i];
  }

  return matrix.map((row) => row.map((cell) => cell === 1));
}
