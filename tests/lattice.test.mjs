import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { describe, test } from "node:test";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const url = new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url);
      return nextResolve(url.href, context);
    }
    return nextResolve(specifier, context);
  },
});

const { hash, mount } = await import("../src/lib/zero/lattice.ts");
const { motions, masks } = await import("../src/lib/zero/lattice-motions.ts");

function grid(cols, rows) {
  const half = Math.min(cols, rows) / 2;
  const cells = [];
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++)
      cells.push({
        u: (col - (cols - 1) / 2) / half,
        v: (row - (rows - 1) / 2) / half,
        col,
        row,
        cols,
        rows,
        seed: hash(row * 977 + col),
      });
  return cells;
}

const spanOf = ({ cols, rows }) => cols / Math.min(cols, rows);

const scene = (t, cell, extra) => ({
  t,
  pointer: { u: 0, v: 0, on: false },
  ripples: [],
  span: spanOf(cell),
  ...extra,
});

const frame = (name, cells, t) =>
  cells.map((cell) => motions[name](cell, scene(t, cell)));

const close = (a, b, message) =>
  assert.ok(Math.abs(a - b) < 1e-9, `${message ?? ""} ${a} != ${b}`);

describe("hash", () => {
  test("is deterministic, within 0 to 1 and well spread", () => {
    const bins = new Array(10).fill(0);
    const values = new Set();
    for (let i = 0; i < 20000; i++) {
      const x = hash(i);
      assert.equal(hash(i), x);
      assert.ok(x >= 0 && x <= 1, `hash(${i}) = ${x}`);
      bins[Math.min(9, Math.floor(x * 10))]++;
      values.add(x);
    }
    for (const n of bins) assert.ok(n > 1800 && n < 2200, `bins ${bins}`);
    assert.ok(values.size > 19990);
  });
});

describe("every motion", () => {
  const shapes = [
    [17, 5],
    [5, 17],
    [8, 8],
    [13, 1],
    [1, 13],
    [1, 1],
  ];
  const times = [0, 0.01, 0.4, 0.62, 1.3, 2.59, 7.7, 100.3, 12345.6, 1e6];

  for (const [name, motion] of Object.entries(motions)) {
    test(`${name} is finite, not negative and depends only on inputs`, () => {
      const calls = [];
      for (const [cols, rows] of shapes)
        for (const t of times)
          for (const cell of grid(cols, rows)) {
            const extra = {
              pointer: { u: 0.2, v: -0.1, on: true },
              ripples: [{ u: 0, v: 0, born: t - 0.5 }],
            };
            calls.push([cell, scene(t, cell, extra)]);
          }
      const first = calls.map(([cell, s]) => motion(cell, s));
      for (const value of first)
        assert.ok(Number.isFinite(value) && value >= 0, `${value}`);
      for (let i = calls.length - 1; i >= 0; i--)
        assert.equal(motion(...calls[i]), first[i]);
    });
  }
});

describe("motion behaviour", () => {
  const cells = grid(15, 5);
  const moments = [0.11, 0.37, 0.83, 1.21, 1.73];

  for (const [name, period] of [
    ["sweep", 1.5],
    ["fill", 2.6],
    ["charge", 2.8],
  ]) {
    test(`${name} repeats every ${period} s`, () => {
      let differs = false;
      for (const t of moments) {
        const now = frame(name, cells, t);
        const later = frame(name, cells, t + period);
        const half = frame(name, cells, t + period / 2);
        for (let i = 0; i < now.length; i++) {
          close(later[i], now[i], `${name} at ${t}`);
          if (Math.abs(half[i] - now[i]) > 0.1) differs = true;
        }
      }
      assert.ok(differs, "a half period must not look the same");
    });
  }

  test("scan repeats its beam every 1.9 s, apart from the flicker", () => {
    let differs = false;
    for (const t of moments) {
      const now = frame("scan", cells, t);
      const later = frame("scan", cells, t + 1.9);
      const half = frame("scan", cells, t + 0.95);
      for (let i = 0; i < now.length; i++) {
        // flicker scales the tail by 0.7 to 1
        assert.ok(later[i] >= now[i] * 0.7 - 1e-9, `${later[i]} ${now[i]}`);
        assert.ok(now[i] >= later[i] * 0.7 - 1e-9, `${now[i]} ${later[i]}`);
        if (Math.abs(half[i] - now[i]) > 0.3) differs = true;
      }
    }
    assert.ok(differs);
  });

  test("fill is empty at the end of its cycle", () => {
    for (const p of [0.93, 0.96, 0.999])
      for (const value of frame("fill", cells, p * 2.6)) assert.equal(value, 0);
  });

  test("fill lights the whole slab while it holds", () => {
    for (const p of [0.41, 0.48, 0.55]) {
      const values = frame("fill", cells, p * 2.6);
      for (const value of values) {
        assert.ok(value >= 0.5);
        assert.equal(value, values[0]);
      }
    }
  });

  test("fill fills and drains from the left end", () => {
    const filling = frame("fill", grid(15, 1), 0.2 * 2.6);
    assert.ok(filling[0] > 0);
    assert.equal(filling[14], 0);
    const draining = frame("fill", grid(15, 1), 0.74 * 2.6);
    assert.equal(draining[0], 0);
    assert.ok(draining[14] > 0);
  });

  // one seventh of the 2.8 s cycle is 0.4 s per step
  const lit = (cols, step) =>
    frame("charge", grid(cols, 1), 0.4 * step + 0.2).map((v) => v > 0);

  test("charge lights segments left to right, then clears", () => {
    for (let step = 0; step < 5; step++)
      assert.deepEqual(
        lit(10, step),
        Array.from({ length: 10 }, (_, col) => col < 2 * (step + 1)),
      );
    assert.ok(lit(10, 5).every(Boolean));
    assert.ok(lit(10, 6).every((on) => !on));
  });

  test("charge leaves gap columns only from 12 columns up", () => {
    for (const cols of [5, 10, 11])
      assert.ok(lit(cols, 5).every(Boolean), `${cols} columns`);
    const dark = (cols) => lit(cols, 5).flatMap((on, col) => (on ? [] : [col]));
    assert.deepEqual(dark(14), [2, 5, 8, 11]);
    for (let cols = 12; cols <= 60; cols++) {
      const gaps = dark(cols);
      assert.equal(gaps.length, 4, `${cols} columns: ${gaps}`);
      const ends = [-1, ...gaps, cols];
      const widths = ends.slice(1).map((end, i) => end - ends[i] - 1);
      assert.ok(
        Math.min(...widths) >= 1 &&
          Math.max(...widths) - Math.min(...widths) <= 1,
        `${cols} columns: segments ${widths}`,
      );
    }
  });

  test("levels keeps each column solid from the bottom, with one bright cap", () => {
    for (const rows of [3, 4, 6, 11, 16]) {
      const heights = new Set();
      for (let t = 0; t < 8; t += 0.13) {
        const values = frame("levels", grid(7, rows), t);
        for (let col = 0; col < 7; col++) {
          const up = [];
          for (let row = rows - 1; row >= 0; row--)
            up.push(values[row * 7 + col]);
          const height = up.filter((v) => v > 0).length;
          assert.ok(height >= 1, "the bottom cell is always lit");
          assert.ok(up.slice(0, height - 1).every((v) => v === 0.42));
          assert.equal(up[height - 1], 1, "one bright cap, on top");
          heights.add(height);
        }
      }
      // three rows only ever show two heights: the top one needs a full level
      assert.ok(heights.size >= Math.min(3, rows - 1), "levels rise and fall");
    }
  });

  test("chase turns alternate outlines opposite ways", () => {
    const cols = 12;
    const rows = 8;
    const all = grid(cols, rows);
    const ring = (k) =>
      all.filter(
        (c) => Math.min(c.col, c.row, cols - 1 - c.col, rows - 1 - c.row) === k,
      );
    const headAngle = (ringCells, t) => {
      const values = frame("chase", ringCells, t);
      const head = ringCells[values.indexOf(Math.max(...values))];
      return Math.atan2(head.v, head.u);
    };
    for (const [k, way] of [
      [0, 1],
      [1, -1],
      [2, 1],
    ])
      for (let t = 0; t < 3; t += 0.3) {
        const turned = headAngle(ring(k), t + 0.25) - headAngle(ring(k), t);
        // wrapped to -pi..pi; positive is clockwise on screen
        const delta = Math.atan2(Math.sin(turned), Math.cos(turned));
        assert.equal(Math.sign(delta), way, `ring ${k} at ${t}`);
      }
  });

  const square = grid(41, 41);
  const terrain = (cell, t, extra) =>
    motions.terrain(cell, scene(t, cell, extra));

  test("terrain follows the pointer only when it is on", () => {
    for (const cell of square.filter((_, i) => i % 97 === 0)) {
      const at = { u: cell.u, v: cell.v };
      assert.equal(
        terrain(cell, 3, { pointer: { ...at, on: false } }),
        terrain(cell, 3),
      );
      assert.equal(terrain(cell, 3, { pointer: { ...at, on: true } }), 1);
    }
  });

  test("terrain shows a ripple that spreads and fades out by 2.4 s", () => {
    const cell = square[0];
    const rippleAt = (distance) => [{ u: cell.u + distance, v: cell.v }];
    for (const [age, expected] of [
      [0.4, 1 - 0.4 / 2.4],
      [1.2, 0.5],
    ]) {
      const ripples = [{ ...rippleAt(1.5 * age)[0], born: 5 - age }];
      close(
        terrain(cell, 5, { ripples }),
        Math.max(expected, terrain(cell, 5)),
      );
      assert.ok(terrain(cell, 5, { ripples }) >= expected - 1e-9);
    }
    for (const age of [2.4, 3]) {
      const ripples = [{ ...rippleAt(1.5 * age)[0], born: 5 - age }];
      close(terrain(cell, 5, { ripples }), terrain(cell, 5));
    }
  });
});

describe("masks", () => {
  test("diamond drops corners, is symmetric and keeps the centre", () => {
    const size = 9;
    const kept = grid(size, size).map((c) => masks.diamond(c));
    const at = (col, row) => kept[row * size + col];
    assert.equal(at(4, 4), true);
    for (const col of [0, 8])
      for (const row of [0, 8]) assert.equal(at(col, row), false);
    for (let row = 0; row < size; row++)
      for (let col = 0; col < size; col++) {
        assert.equal(at(col, row), at(size - 1 - col, row));
        assert.equal(at(col, row), at(col, size - 1 - row));
        assert.equal(at(col, row), at(row, col));
      }
  });

  test("frame keeps exactly the outer two rows of cells", () => {
    for (const cell of grid(9, 7)) {
      const inner =
        cell.col >= 2 && cell.col <= 6 && cell.row >= 2 && cell.row <= 4;
      assert.equal(masks.frame(cell), !inner, `${cell.col},${cell.row}`);
    }
  });
});

// Fakes for the few browser objects the engine touches.
let clock = 0;
let queue = [];
const media = { matches: false };
const listeners = { pointermove: new Set(), pointerdown: new Set() };
const observers = [];

class FakeObserver {
  constructor(callback) {
    this.callback = callback;
    this.connected = false;
    observers.push(this);
  }
  observe(target) {
    this.target = target;
    this.connected = true;
  }
  disconnect() {
    this.connected = false;
  }
}

function fakeCanvas(width, height, slant = 0) {
  const log = { draws: 0, shapes: [] };
  let path = [];
  const ctx = {
    setTransform() {},
    scale() {},
    drawImage() {},
    clearRect() {
      log.draws++;
      log.shapes = [];
    },
    beginPath() {
      path = [];
    },
    moveTo(x, y) {
      path.push([[x, y]]);
    },
    lineTo(x, y) {
      path.at(-1).push([x, y]);
    },
    closePath() {},
    fill() {
      log.shapes.push(...path);
    },
  };
  return {
    clientWidth: width,
    clientHeight: height,
    slant,
    width: 0,
    height: 0,
    log,
    getContext: () => ctx,
    getBoundingClientRect: () => ({ left: 0, top: 0, width, height }),
  };
}

Object.assign(globalThis, {
  window: {
    devicePixelRatio: 1,
    matchMedia: () => media,
    addEventListener: (type, fn) => listeners[type].add(fn),
    removeEventListener: (type, fn) => listeners[type].delete(fn),
  },
  document: { createElement: () => fakeCanvas(0, 0) },
  ResizeObserver: class extends FakeObserver {},
  IntersectionObserver: class extends FakeObserver {},
  getComputedStyle: (canvas) => ({
    getPropertyValue: (name) =>
      name === "--zero-slant" ? `${canvas.slant}deg` : "",
    color: "white",
    borderTopColor: "gray",
  }),
  requestAnimationFrame: (fn) => queue.push(fn),
});
Object.defineProperty(globalThis, "performance", {
  configurable: true,
  value: { now: () => clock },
});

function step(count = 1) {
  for (let i = 0; i < count; i++) {
    clock += 50;
    const due = queue;
    queue = [];
    for (const fn of due) fn(clock);
  }
}

const emit = (type, clientX, clientY) => {
  for (const fn of listeners[type]) fn({ clientX, clientY });
};

/** Mounts a lattice that records what its motion was asked, and cleans up. */
function setup(t, { width = 200, height = 60, slant = 0, ...overrides } = {}) {
  const canvas = fakeCanvas(width, height, slant);
  const seen = { cells: new Set(), scene: null };
  const options = {
    motion: (cell, s) => {
      seen.cells.add(cell);
      seen.scene = s;
      return 1;
    },
    pitch: 10,
    speed: 1,
    paused: false,
    interactive: true,
    rest: false,
    bleed: false,
    ...overrides,
  };
  const first = observers.length;
  const lattice = mount(canvas, options);
  t.after(() => {
    lattice.destroy();
    step();
    media.matches = false;
  });
  return {
    canvas,
    seen,
    lattice,
    observers: observers.slice(first),
    // a copy, so that the engine can compare the old options with the new
    update: (next) => lattice.update({ ...options, ...next }),
  };
}

const centre = (shape) => [
  shape.reduce((sum, p) => sum + p[0], 0) / 4,
  shape.reduce((sum, p) => sum + p[1], 0) / 4,
];

const degrees = (tan) => (Math.atan(tan) * 180) / Math.PI;

describe("engine", () => {
  test("lays out the grid for a box and pitch", (t) => {
    const { canvas, seen } = setup(t);
    step();
    assert.equal(seen.cells.size, 20 * 6);
    assert.equal(canvas.log.shapes.length, 120);
    canvas.log.shapes.forEach((shape, i) => {
      const [x, y] = centre(shape);
      assert.ok(Math.abs(x - (5 + 10 * (i % 20))) < 1e-4, `x ${x}`);
      assert.ok(Math.abs(y - (5 + 10 * Math.floor(i / 20))) < 1e-4, `y ${y}`);
    });
  });

  for (const tan of [0.2, -0.2]) {
    test(`a slab stays inside its box at tan ${tan}`, (t) => {
      const { canvas } = setup(t, { width: 205, slant: degrees(tan) });
      step();
      // 10 px of the width go to the lean, leaving 19 columns
      assert.equal(canvas.log.shapes.length, 19 * 6);
      const [x, y] = centre(canvas.log.shapes[0]);
      assert.ok(Math.abs(x - (102.5 - 90 + 25 * tan)) < 1e-4, `x ${x}`);
      assert.ok(Math.abs(y - 5) < 1e-4);
      for (const shape of canvas.log.shapes) {
        assert.ok(Math.sign(shape[0][0] - shape[3][0]) === Math.sign(tan));
        for (const [px, py] of shape) {
          assert.ok(px >= 0 && px <= 205, `x ${px}`);
          assert.ok(py >= 0 && py <= 60, `y ${py}`);
        }
      }
    });

    test(`bleed covers the whole box at tan ${tan}`, (t) => {
      const { canvas } = setup(t, {
        height: 65,
        slant: degrees(tan),
        bleed: true,
      });
      step();
      const rows = new Map();
      for (const shape of canvas.log.shapes) {
        const y = Math.round(centre(shape)[1] * 10);
        rows.set(y, [...(rows.get(y) ?? []), ...shape]);
      }
      assert.equal(rows.size, 7);
      for (const points of rows.values()) {
        assert.ok(Math.min(...points.map((p) => p[0])) <= 0);
        assert.ok(Math.max(...points.map((p) => p[0])) >= 200);
      }
      const ys = canvas.log.shapes.flat().map((p) => p[1]);
      assert.ok(Math.min(...ys) <= 0 && Math.max(...ys) >= 65);
    });
  }

  test("a mask removes cells", (t) => {
    const { canvas } = setup(t, { width: 90, height: 90, mask: masks.frame });
    step();
    assert.equal(canvas.log.shapes.length, 81 - 25);
  });

  test("speed scales the clock and paused holds the moment", (t) => {
    const { seen, update } = setup(t, { speed: 2 });
    step(4);
    close(seen.scene.t, 0.4);
    update({ speed: 2, paused: true });
    step(10);
    close(seen.scene.t, 0.4);
    update({ speed: 2 });
    step();
    close(seen.scene.t, 0.5);
  });

  test("a given time is shown exactly", (t) => {
    const { seen, update } = setup(t, { time: 12.5, speed: 3 });
    step(5);
    assert.equal(seen.scene.t, 12.5);
    update({ time: 3 });
    step();
    assert.equal(seen.scene.t, 3);
  });

  test("reduced motion draws one still frame until update", (t) => {
    media.matches = true;
    const { canvas, seen, update } = setup(t);
    step();
    assert.equal(canvas.log.draws, 1);
    assert.equal(seen.scene.t, 0.62);
    step(100);
    assert.equal(canvas.log.draws, 1);
    update({});
    step(100);
    assert.equal(canvas.log.draws, 2);
    assert.equal(seen.scene.t, 0.62);
  });

  test("an off-screen lattice is skipped", (t) => {
    const lattice = setup(t);
    const { canvas } = lattice;
    const [, intersection] = lattice.observers;
    step();
    intersection.callback([{ isIntersecting: false }]);
    step(10);
    assert.equal(canvas.log.draws, 1);
    intersection.callback([{ isIntersecting: true }]);
    step();
    assert.equal(canvas.log.draws, 2);
  });

  test("keeps at most the 8 newest ripples", (t) => {
    const { seen } = setup(t);
    step();
    for (let i = 0; i < 12; i++) emit("pointerdown", 10 + 10 * i, 30);
    step();
    assert.equal(seen.scene.ripples.length, 8);
    // presses 5 to 12 remain; u is measured from the centre in 30 px units
    seen.scene.ripples.forEach((ripple, i) => {
      close(ripple.u, (50 + 10 * i - 100) / 30);
    });
  });

  test("ignores the pointer when not interactive", (t) => {
    const { seen } = setup(t, { interactive: false });
    step();
    emit("pointerdown", 100, 30);
    emit("pointermove", 100, 30);
    step();
    assert.equal(seen.scene.ripples.length, 0);
    assert.equal(seen.scene.pointer.on, false);
  });

  test("destroy removes listeners, observers and the loop", (t) => {
    const first = setup(t);
    const second = setup(t);
    step();
    assert.equal(listeners.pointermove.size, 2);
    assert.equal(listeners.pointerdown.size, 2);
    assert.equal(queue.length, 1);
    first.lattice.destroy();
    assert.equal(listeners.pointermove.size, 1);
    assert.equal(listeners.pointerdown.size, 1);
    assert.equal(first.observers.length, 2);
    assert.ok(first.observers.every((o) => !o.connected));
    assert.ok(second.observers.every((o) => o.connected));
    step();
    assert.equal(first.canvas.log.draws, 1);
    assert.equal(second.canvas.log.draws, 2);
    second.lattice.destroy();
    assert.equal(listeners.pointermove.size, 0);
    assert.equal(listeners.pointerdown.size, 0);
    step();
    assert.equal(queue.length, 0);
  });
});
