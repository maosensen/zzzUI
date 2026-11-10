/**
 * The lattice's engine: a grid of small cells on a canvas, each lit by a field.
 *
 * What makes it zzzUI's: the grid is sheared by `--zero-slant`, and so is every cell, so a block
 * of cells is a slab and a column of them leans like the lettering. Fields work in the lattice's
 * own coordinates (u across, v down, before the shear), so anything they draw comes out cut on the
 * slant without knowing the angle. Nothing glows: a lit cell grows and fills, the way everything
 * here is lifted by its shape and not by a shadow.
 *
 * A field depends only on the time it is given, so any frame can be drawn again: pausing, a
 * stand-still frame for reduced motion and scrubbing all come free. One animation loop draws every
 * lattice on the page, and skips the ones off screen.
 */

export type Cell = {
  /** Across and down in lattice space: 0 at the centre, ±1 at the edge of the shorter side. */
  u: number;
  v: number;
  col: number;
  row: number;
  cols: number;
  rows: number;
  /** A fixed random number for this cell, 0–1. */
  seed: number;
};

export type Ripple = { u: number; v: number; born: number };

export type Scene = {
  /** Seconds, already scaled by the lattice's speed. */
  t: number;
  /** Where the pointer is in lattice space, and whether it is over the lattice. */
  pointer: { u: number; v: number; on: boolean };
  ripples: Ripple[];
  /** Half the lattice's width in the unit `u` is measured in (1 when it is square or tall). */
  span: number;
};

/** How lit a cell is at this moment, 0–1. */
export type Motion = (cell: Cell, scene: Scene) => number;

export type Mask = (cell: Cell) => boolean;

export type LatticeOptions = {
  motion: Motion;
  /** Distance between cells, in CSS px. */
  pitch: number;
  /** Cells left out of the grid altogether (a diamond, a frame). */
  mask?: Mask;
  speed: number;
  paused: boolean;
  /** Drive the clock yourself, in seconds: the lattice shows this moment and does not run. */
  time?: number;
  /** Follow the pointer and make ripples. */
  interactive: boolean;
  /** Draw the unlit cells too, as a faint grid. */
  rest: boolean;
  /** Fill the whole rectangle, for a backdrop; otherwise the lattice is a slab, its ends cut. */
  bleed: boolean;
};

const clamp = (x: number) => Math.min(1, Math.max(0, x));

export const hash = (i: number) => {
  let t = (i + 1) * 0x9e3779b1;
  t = Math.imul(t ^ (t >>> 15), 0x85ebca6b);
  t ^= t >>> 13;
  return ((Math.imul(t, 0xc2b2ae35) ^ (t >>> 16)) >>> 0) / 4294967296;
};

/** The lit cells are filled in a few passes, one per level of opacity, each as a single path. */
const LEVELS = 5;

class Instance {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  options: LatticeOptions;
  visible = true;
  width = 0;
  height = 0;
  dpr = 1;
  tan = 0;
  lit = "#fff";
  dim = "#444";
  cells: Cell[] = [];
  /** Each cell's centre, in CSS px: x, y pairs. */
  at = new Float32Array(0);
  cols = 0;
  rows = 0;
  span = 1;
  unit = 1;
  restLayer: HTMLCanvasElement | null = null;
  pointer = { u: 0, v: 0, on: false };
  ripples: Ripple[] = [];
  lastRipple = { x: -1e9, y: -1e9 };
  /** The clock: it only runs while the lattice is drawn, so a pause holds the frame. */
  clock = 0;
  /** The moment last drawn: the clock, or the time it was given. */
  now = 0;
  frame = 0;
  dirty = true;
  /** Its options changed: a lattice standing still has to be drawn again. */
  stale = false;
  observers: (() => void)[] = [];

  constructor(canvas: HTMLCanvasElement, options: LatticeOptions) {
    this.canvas = canvas;
    this.options = options;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2d canvas not available");
    this.ctx = ctx;

    const resize = new ResizeObserver(() => {
      this.dirty = true;
    });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
    });
    seen.observe(canvas);
    this.observers.push(
      () => resize.disconnect(),
      () => seen.disconnect(),
    );

    const move = (event: PointerEvent) => {
      if (!this.options.interactive) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const on = x >= 0 && y >= 0 && x <= box.width && y <= box.height;
      const [u, v] = this.toLattice(x, y);
      this.pointer = { u, v, on };
      // a ripple for every stretch of travel, so a sweep of the pointer leaves a wake
      if (on && Math.hypot(x - this.lastRipple.x, y - this.lastRipple.y) > 90)
        this.ripple(x, y);
    };
    const press = (event: PointerEvent) => {
      if (!this.options.interactive) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (x >= 0 && y >= 0 && x <= box.width && y <= box.height)
        this.ripple(x, y);
    };
    // on the window: the lattice usually sits behind other things and never gets the events itself
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    this.observers.push(
      () => window.removeEventListener("pointermove", move),
      () => window.removeEventListener("pointerdown", press),
    );
  }

  ripple(x: number, y: number) {
    const [u, v] = this.toLattice(x, y);
    this.lastRipple = { x, y };
    this.ripples.push({ u, v, born: this.now });
    if (this.ripples.length > 8) this.ripples.shift();
  }

  /** A point on the canvas, in CSS px, as lattice coordinates. */
  toLattice(x: number, y: number): [number, number] {
    const dy = y - this.height / 2;
    const dx = x - this.width / 2 + dy * this.tan;
    return [dx / this.unit, dy / this.unit];
  }

  /** Reads the size, the slant and the colours, and lays the cells out again if any changed. */
  measure(): boolean {
    const { canvas } = this;
    const style = getComputedStyle(canvas);
    const slant = Number.parseFloat(style.getPropertyValue("--zero-slant"));
    const tan = Math.tan(
      ((Number.isFinite(slant) ? slant : 0) * Math.PI) / 180,
    );
    const lit = style.color;
    const dim = style.borderTopColor;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (
      !this.dirty &&
      tan === this.tan &&
      lit === this.lit &&
      dim === this.dim &&
      width === this.width &&
      height === this.height &&
      dpr === this.dpr
    )
      return false;
    this.dirty = false;
    Object.assign(this, { tan, lit, dim, width, height, dpr });
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    this.layout();
    return true;
  }

  layout() {
    const { pitch, mask, bleed } = this.options;
    const { width, height, tan } = this;
    const rows = Math.max(1, (bleed ? Math.ceil : Math.floor)(height / pitch));
    // the shear takes a strip off each end: a lattice is a slab, the same shape as a button.
    // A backdrop adds that strip instead, and the canvas clips what falls outside.
    const lean = Math.abs(tan) * (rows - 1) * pitch;
    const cols = Math.max(
      1,
      bleed
        ? Math.ceil((width + lean) / pitch) + 1
        : Math.floor((width - lean) / pitch),
    );
    const half = Math.min(cols, rows) / 2;
    this.cols = cols;
    this.rows = rows;
    this.unit = half * pitch;
    this.span = cols / 2 / half;
    const cells: Cell[] = [];
    const at: number[] = [];
    for (let row = 0; row < rows; row++)
      for (let col = 0; col < cols; col++) {
        const cell: Cell = {
          u: (col - (cols - 1) / 2) / half,
          v: (row - (rows - 1) / 2) / half,
          col,
          row,
          cols,
          rows,
          seed: hash(row * 977 + col),
        };
        if (mask && !mask(cell)) continue;
        const y = height / 2 + cell.v * this.unit;
        const x = width / 2 + cell.u * this.unit - (y - height / 2) * tan;
        cells.push(cell);
        at.push(x, y);
      }
    this.cells = cells;
    this.at = new Float32Array(at);

    // the unlit grid never changes between layouts: draw it once and blit it every frame
    if (this.options.rest) {
      const layer = document.createElement("canvas");
      layer.width = this.canvas.width;
      layer.height = this.canvas.height;
      const ctx = layer.getContext("2d");
      if (ctx) {
        ctx.scale(this.dpr, this.dpr);
        ctx.fillStyle = this.dim;
        ctx.beginPath();
        for (let i = 0; i < cells.length; i++)
          this.trace(ctx, this.at[i * 2], this.at[i * 2 + 1], pitch * 0.2);
        ctx.fill();
      }
      this.restLayer = layer;
    } else this.restLayer = null;
  }

  /** Adds one cell to the current path: a small slab, `size` wide and a little taller. */
  trace(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
    const a = size / 2;
    const b = size * 0.6;
    const k = b * this.tan;
    ctx.moveTo(x - a + k, y - b);
    ctx.lineTo(x + a + k, y - b);
    ctx.lineTo(x + a - k, y + b);
    ctx.lineTo(x - a - k, y + b);
    ctx.closePath();
  }

  draw(dt: number, still: boolean) {
    const { options } = this;
    // a lattice with no box yet (hidden, or not laid out) has nothing to draw on
    if (!this.width || !this.height) return;
    if (!options.paused && !still) this.clock += dt * options.speed;
    const t = options.time ?? (still ? 0.62 : this.clock);
    this.now = t;
    this.ripples = this.ripples.filter((r) => t - r.born < 2.4);

    const { ctx, cells, at } = this;
    const scene: Scene = {
      t,
      pointer: still ? { u: 0, v: 0, on: false } : this.pointer,
      ripples: this.ripples,
      span: this.span,
    };
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    if (this.restLayer) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(this.restLayer, 0, 0);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    const buckets: number[][] = Array.from({ length: LEVELS }, () => []);
    for (let i = 0; i < cells.length; i++) {
      const value = clamp(options.motion(cells[i], scene));
      if (value < 0.04) continue;
      buckets[Math.min(LEVELS - 1, Math.floor(value * LEVELS))].push(i, value);
    }
    ctx.fillStyle = this.lit;
    for (let level = 0; level < LEVELS; level++) {
      const bucket = buckets[level];
      if (!bucket.length) continue;
      ctx.globalAlpha = 0.25 + (0.75 * (level + 1)) / LEVELS;
      ctx.beginPath();
      for (let j = 0; j < bucket.length; j += 2) {
        const i = bucket[j];
        const size = options.pitch * (0.22 + 0.6 * bucket[j + 1]);
        this.trace(ctx, at[i * 2], at[i * 2 + 1], size);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  destroy() {
    for (const stop of this.observers) stop();
  }
}

const instances = new Set<Instance>();
let raf = 0;
let last = 0;
let reduced: MediaQueryList | null = null;

/** What the loop is doing, for a readout: lattices drawn last frame and frames per second. */
export const stats = { drawn: 0, fps: 0 };
let frames = 0;
let since = 0;

function tick(now: number) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const still = reduced?.matches ?? false;
  let drawn = 0;
  for (const instance of instances) {
    if (!instance.visible) continue;
    instance.frame++;
    // the slant and the colours can change under it (a dial, an accent switch): look now and then
    const due =
      instance.frame === 1 ||
      instance.dirty ||
      instance.frame % (still ? 30 : 6) === 0;
    const changed = due ? instance.measure() : false;
    // a lattice standing still is drawn when something about it changes, not sixty times a second
    if (still && !changed && !instance.stale && instance.frame !== 1) continue;
    instance.stale = false;
    instance.draw(dt, still);
    drawn++;
  }
  stats.drawn = drawn;
  frames++;
  if (now - since >= 500) {
    stats.fps = Math.round((frames * 1000) / (now - since));
    frames = 0;
    since = now;
  }
  raf = instances.size ? requestAnimationFrame(tick) : 0;
}

/** Puts a lattice on a canvas. Returns how to change its options and how to take it away. */
export function mount(canvas: HTMLCanvasElement, options: LatticeOptions) {
  const instance = new Instance(canvas, options);
  instances.add(instance);
  reduced ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!raf) {
    last = performance.now();
    since = last;
    raf = requestAnimationFrame(tick);
  }
  return {
    update(next: LatticeOptions) {
      const relaid =
        next.pitch !== instance.options.pitch ||
        next.mask !== instance.options.mask ||
        next.rest !== instance.options.rest ||
        next.bleed !== instance.options.bleed;
      instance.options = next;
      instance.stale = true;
      if (relaid) instance.dirty = true;
    },
    destroy() {
      instance.destroy();
      instances.delete(instance);
    },
  };
}
