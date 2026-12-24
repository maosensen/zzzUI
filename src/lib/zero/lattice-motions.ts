/**
 * The motions: each says how lit a cell is at a moment. They work in lattice space, so every band,
 * ring and edge they draw comes out leaning on the slant. Rings are measured with the larger of
 * the two distances, not the round one, so a ring is a slab's outline, not a circle.
 */
import { type Cell, hash, type Mask, type Motion } from "@/lib/zero/lattice";

const TAU = Math.PI * 2;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const bell = (d: number, w: number) => Math.exp(-(d * d) / (w * w));
const smooth = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
/** Half the lattice's height, in the unit v is measured in. */
const rise = (cell: Cell) => cell.rows / Math.min(cell.cols, cell.rows);
/** How far in from the edge a cell is, in cells: 0 on the outline. */
const depth = ({ col, row, cols, rows }: Cell) =>
  Math.min(col, row, cols - 1 - col, rows - 1 - row);

export const motions = {
  /** A band of light crosses and leaves a tail: the sheen on a button, as cells. */
  sweep: ({ u }, { t, span }) => {
    const head = -span - 0.4 + ((t / 1.5) % 1) * (2 * span + 1.6);
    const d = head - u;
    return d >= 0 ? (1 - Math.min(1, d / 1.1)) ** 2 : bell(d, 0.12);
  },

  /** The slab fills from one end, holds, and drains from the same end: a hold button. */
  fill: ({ col, cols }, { t }) => {
    const p = (t / 2.6) % 1;
    const x = cols > 1 ? col / (cols - 1) : 0;
    const w = 1.5 / cols;
    if (p < 0.4) {
      const edge = ease(p / 0.4) * (1 + w);
      return x <= edge ? 0.5 + 0.5 * bell(x - edge, 0.16) : 0;
    }
    if (p < 0.56) return 0.5 + 0.5 * bell(p - 0.4, 0.06);
    if (p < 0.92) {
      const edge = ease((p - 0.56) / 0.36) * (1 + w) - w;
      return x >= edge ? 0.5 + 0.5 * bell(x - edge, 0.16) : 0;
    }
    return 0;
  },

  /** Outlines leave the centre one after another. */
  pulse: (cell, { t, span }) => {
    const p = (t / 1.7) % 1;
    const r = Math.max(Math.abs(cell.u) / span, Math.abs(cell.v) / rise(cell));
    return (
      bell(r - p * 1.2, 0.11) * (1 - p * 0.5) + bell(r, 0.16) * bell(p, 0.14)
    );
  },

  /** A head with a tail runs each outline, every other one the other way: a lock turning. */
  chase: (cell, { t }) => {
    const { col, row, cols, rows } = cell;
    const k = depth(cell);
    const w = cols - 2 * k;
    const h = rows - 2 * k;
    const around = w > 1 && h > 1 ? 2 * (w - 1) + 2 * (h - 1) : Math.max(w, h);
    let at: number;
    if (row === k) at = col - k;
    else if (col === cols - 1 - k) at = w - 1 + (row - k);
    else if (row === rows - 1 - k) at = w - 1 + h - 1 + (cols - 1 - k - col);
    else at = 2 * (w - 1) + h - 1 + (rows - 1 - k - row);
    const turn = (k % 2 ? -1 : 1) * t * (0.42 + k * 0.05) + k * 0.31;
    let d = (turn - at / around) % 1;
    if (d < 0) d += 1;
    return d < 0.42 ? (1 - d / 0.42) ** 1.6 : 0;
  },

  /** A beam comes down the rows and what it passed fades, flickering. */
  scan: (cell, { t }) => {
    const reach = rise(cell);
    const head = -reach - 0.2 + ((t / 1.9) % 1) * (2 * reach + 1.8);
    const d = head - cell.v;
    if (d < 0) return bell(d, 0.07);
    const flicker =
      0.7 + 0.3 * hash(cell.col * 31 + cell.row * 7 + Math.floor(t * 18));
    return Math.exp(-d * 2.4) * flicker;
  },

  /** Columns rise and fall like levels, each with a bright cap. */
  levels: ({ col, row, rows }, { t }) => {
    const a = hash(col * 5 + 1);
    const level =
      0.5 +
      0.32 * Math.sin(t * (1.6 + a * 1.9) + a * 9) +
      0.18 * Math.sin(t * 3.7 + col * 0.8);
    // counted in whole cells, so the topmost lit one is always the cap, and the only one
    const up = rows - 1 - row;
    const top = Math.floor(level * (rows - 1));
    if (up > top) return 0;
    return up === top ? 1 : 0.42;
  },

  /** Noise that gathers in a drifting band, with the odd row torn across: a signal breaking up. */
  static: (cell, { t }) => {
    const beat = Math.floor(t * 14);
    const band = bell(cell.v - Math.sin(t * 1.3) * rise(cell) * 0.8, 0.5);
    if (hash(cell.row * 53 + beat * 131) > 0.965) return 0.9;
    const n = hash(cell.col * 131 + cell.row * 17 + beat * 7919);
    return n > 0.9 - band * 0.55
      ? 0.35 + 0.65 * hash(cell.col + cell.row * 3 + beat)
      : 0;
  },

  /** Drops run down the columns at their own speeds. */
  cascade: (cell, { t }) => {
    const reach = rise(cell);
    const speed = 0.45 + 0.8 * hash(cell.col * 7 + 3);
    const head =
      ((t * speed + hash(cell.col * 13 + 1)) % 1) * (2 * reach + 1.4) -
      reach -
      0.2;
    const d = head - cell.v;
    return d >= 0 && d < 1 ? (1 - d) ** 1.5 : 0;
  },

  /** Warning stripes on the march. */
  hazard: ({ col, row }, { t }) =>
    smooth(0.25, 0.7, Math.sin(((col + row) * TAU) / 6 - t * 3.6)) * 0.9,

  /** Five segments light one by one, hold, and clear: a gauge charging. */
  charge: ({ col, cols }, { t }) => {
    // a column of gap after each segment, when there is room; the last one's falls off the end, so
    // it is counted in the width and the segments come out even
    const gaps = cols >= 12;
    const width = gaps ? cols + 1 : cols;
    const segmentOf = (c: number) => Math.floor(((c + 0.5) / width) * 5);
    const segment = segmentOf(col);
    if (gaps && segmentOf(col + 1) !== segment) return 0;
    const p = ((t / 2.8) % 1) * 7;
    const lit = Math.floor(p);
    if (lit >= 6 || segment > lit) return 0;
    if (segment === lit) return 0.5 + 0.5 * (1 - (p - lit));
    return 0.55;
  },

  /** Slow bands that drift, a patch that follows the pointer, and outlines where it has been. */
  terrain: (cell, { t, pointer, ripples }) => {
    const { u, v } = cell;
    const a = Math.sin(u * 1.3 + Math.sin(v * 1.1 + t * 0.21) * 1.4 - t * 0.27);
    const b = Math.sin(v * 2.1 - u * 0.7 + t * 0.16);
    let value = smooth(0.2, 1, (0.5 + 0.5 * a) * (0.6 + 0.4 * b)) * 0.5;
    // a little grain, so the bands are cells and not a gradient
    value *= 0.75 + 0.25 * cell.seed;
    if (pointer.on) {
      const d = Math.max(Math.abs(u - pointer.u), Math.abs(v - pointer.v));
      value = Math.max(value, bell(d, 0.42));
    }
    for (const ripple of ripples) {
      const age = t - ripple.born;
      const d = Math.max(Math.abs(u - ripple.u), Math.abs(v - ripple.v));
      value = Math.max(value, bell(d - age * 1.5, 0.1) * (1 - age / 2.4));
    }
    return value;
  },
} satisfies Record<string, Motion>;

export type MotionName = keyof typeof motions;

export const masks = {
  /** A lattice with its corners off: a marker's shape. */
  diamond: ({ u, v }) => Math.abs(u) + Math.abs(v) <= 1.02,
  /** Only the two outer rows of cells: a frame. */
  frame: (cell) => depth(cell) < 2,
} satisfies Record<string, Mask>;

export type MaskName = keyof typeof masks;
