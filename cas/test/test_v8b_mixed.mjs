import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(here, '../Compressed-Air-Designer-v7.html');

function loadContext() {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const script = html.split('<script>')[1].split('</script>')[0];
  const cache = new Map();
  const element = (id) => ({
    id, innerHTML: '', textContent: '', value: '', hidden: false, open: false,
    scrollLeft: 0, scrollTop: 0, scrollWidth: 0, clientWidth: 0,
    dataset: {}, style: {}, classList: { add() {}, remove() {} },
    focus() {}, appendChild() {}, remove() {}, click() {}, addEventListener() {},
    setAttribute() {}, getAttribute() { return null; }, parentElement: null,
    querySelector() { return element('q'); }, querySelectorAll() { return []; },
    showModal() { this.open = true; }, close() { this.open = false; },
  });
  const document = {
    getElementById(id) { if (!cache.has(id)) cache.set(id, element(id)); return cache.get(id); },
    querySelectorAll() { return []; }, querySelector() { return element('q'); },
    addEventListener() {}, activeElement: element('body'), body: element('body'),
    createElement() { return element('a'); },
  };
  const context = {
    document, console, alert() {}, confirm() { return true; },
    requestAnimationFrame: (fn) => fn(), setTimeout, addEventListener() {}, print() {},
    scrollTo() {}, URL: { createObjectURL: () => 'blob:stub', revokeObjectURL() {} },
    Blob: class {}, localStorage: { getItem: () => null, setItem() {} },
    Math, JSON, Date, parseFloat, parseInt, Number, String, Array, Object, Set, Map, Error, isFinite,
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(script, context);
  return context;
}

const buildMixed = `(() => {
  const bb = clone(base);
  Object.assign(bb, {
    span: 3, leak: 0, vol: 6, nv: 2, start: 6.05, on: 5, off: 9, floor: 5,
    gross: 1.2, units: 2, duty: 0, delay: 0, purge: 0, derate: 1,
    dryer: 3, trains: 1, correct: 1, dp: 0, local: false, loss: .05,
    caseName: 'V8B mixed fixture'
  });
  const nodes = ['S', 'T1', 'T2', 'T3', 'A', 'B', 'C'].map((id, i) => ({ id, name: id, x: 50 + i * 60, y: 100 }));
  const p = [
    pipe7('P1', 'S', 'T1', 20, 52.5), pipe7('P2', 'T1', 'T2', 20, 52.5),
    pipe7('P3', 'T2', 'T3', 20, 52.5), pipe7('P4', 'T3', 'S', 20, 52.5),
    pipe7('P5', 'T1', 'T3', 30, 35.1), pipe7('P6', 'T2', 'A', 10, 26.6),
    pipe7('P7', 'T3', 'B', 10, 26.6), pipe7('P8', 'T2', 'C', 15, 26.6)
  ];
  const u = ['A', 'B', 'C'].map((node, i) => ({
    id: 'U' + (i + 1), tag: 'T' + (i + 1), group: 'Service', node,
    q: 10, t: 1, qty: 1, count: 1, pre: 5, source: 'mixed fixture', note: '',
    drawing: '', vendorDoc: '', refState: 'Normal', uncertainty: '', owner: '', status: 'Unverified'
  }));
  const events = u.map((x, i) => ({ user: x.id, mode: 'Fixed flow', start: 1, duration: 2, q: 5 + i * 2, mult: 1, every: 0, reps: 1 }));
  P = {
    v: 7, b: bb, n: nodes, p, u, events, saved: [],
    sources: [{ node: 'T3', name: 'Aux feed', pressure: 6.05, open: true }]
  };
  return true;
})()`;

const buildLocal = (open, volume, high, floor, span, duration, flow) => `(() => {
  const bb = clone(base);
  Object.assign(bb, {
    span: ${span}, leak: 0, vol: 6, nv: 2, start: 7.5, on: 5, off: 9, floor: 5,
    gross: 1.2, units: 2, duty: 0, delay: 0, purge: 0, derate: 1,
    dryer: 3, trains: 1, correct: 1, dp: 0, local: true,
    localHigh: ${high}, localMin: ${floor}, pen: ${volume}, gate: 6, loss: .05,
    caseName: 'V8B local fixture'
  });
  const u = {
    id: 'U1', tag: 'LOCAL', group: 'Penstock', node: 'L', q: ${flow}, t: ${duration},
    qty: 1, count: 1, pre: 5, source: 'local fixture', note: '',
    drawing: '', vendorDoc: '', refState: 'Normal', uncertainty: '', owner: '', status: 'Unverified'
  };
  const n = [{ id: 'S', name: 'Source', x: 50, y: 100 }, { id: 'L', name: 'Local', x: 250, y: 100 }];
  const p = [{ ...pipe7('P1', 'S', 'L', 100, 25), open: ${open} }];
  P = {
    v: 7, b: bb, n, p, u: [u], saved: [], sources: [],
    events: [{ user: 'U1', mode: 'Fixed flow', start: 1, duration: ${duration}, q: ${flow}, mult: 1, every: 0, reps: 1 }]
  };
  return true;
})()`;

function state(ctx, code) {
  return JSON.parse(vm.runInContext(`(() => {
    const out = {};
    ${code}
    return JSON.stringify(out);
  })()`, ctx));
}

test('V8B mixed: ring, cross-tie and multiple sources converge with balanced source injections', () => {
  const ctx = loadContext();
  const result = state(ctx, `
    ${buildMixed};
    R = simulate(P);
    out.bad = R.bad;
    out.loops = R.net.loops;
    out.rows = R.rows.length;
    out.valid = R.rows.filter(r => r.valid).length;
    out.maxMassRes = R.maxMassRes;
    out.maxHeadRes = R.maxHeadRes;
    out.row = R.rows[1].src;
    out.q = R.rows[1].q;
    out.disc = R.disc.map(x => x.id);
    out.activeMiss = R.activeMiss;
    out.pressure = snap(1).pr.T2;
  `);
  assert.equal(result.bad, false);
  assert.equal(result.loops, 2);
  assert.equal(result.rows, 4);
  assert.equal(result.valid, 4);
  assert.ok(result.maxMassRes < 1e-6, `mass residual ${result.maxMassRes}`);
  assert.ok(result.maxHeadRes < 1e-6, `head residual ${result.maxHeadRes}`);
  assert.equal(result.q, 21);
  const total = result.row.S + result.row.T3;
  assert.ok(Math.abs(total - 21) < 1e-6, `source total ${total}`);
  assert.ok(result.row.S > 0 && result.row.T3 > 0, 'both sources supply positive flow');
  assert.ok(Number.isFinite(result.pressure) && result.pressure > 0 && result.pressure < 6.05);
  assert.deepEqual(result.disc, []);
  assert.deepEqual(result.activeMiss, []);
});

test('V8B mixed: source switch and isolation rebuild connectivity without double counting', () => {
  const ctx = loadContext();
  const result = state(ctx, `
    ${buildMixed};
    R = simulate(P); out.on = { row: R.rows[1].src, q: R.rows[1].q, maxMass: R.maxMassRes, loops: R.net.loops };
    P.sources[0].open = false; R = simulate(P);
    out.off = { row: R.rows[1].src, q: R.rows[1].q, maxMass: R.maxMassRes, bad: R.bad, loops: R.net.loops };
    P.sources[0].open = true; P.p = P.p.map(e => e.id === 'P5' ? { ...e, open: false } : e);
    R = simulate(P);
    out.noTie = { loops: R.net.loops, row: R.rows[1].src, q: R.rows[1].q, maxMass: R.maxMassRes, bad: R.bad };
    P.p = P.p.map(e => e.id === 'P6' ? { ...e, open: false } : e);
    R = simulate(P);
    out.disconnected = { activeMiss: R.activeMiss, unserved: R.rows[1].unserved, q: R.rows[1].q, maxMass: R.maxMassRes, disc: R.disc.map(x => x.id) };
  `);
  assert.ok(Math.abs(result.on.row.S + result.on.row.T3 - result.on.q) < 1e-6);
  assert.equal(result.on.loops, 2);
  assert.ok(result.off.row.S > 0);
  assert.equal(result.off.row.T3, undefined);
  assert.ok(Math.abs(result.off.row.S - result.off.q) < 1e-6);
  assert.ok(result.off.maxMass < 1e-6);
  assert.equal(result.off.bad, false);
  assert.equal(result.noTie.loops, 1);
  assert.ok(Math.abs(result.noTie.row.S + result.noTie.row.T3 - result.noTie.q) < 1e-6);
  assert.ok(result.noTie.maxMass < 1e-6 && !result.noTie.bad);
  assert.ok(result.disconnected.activeMiss.includes('T1'), JSON.stringify(result.disconnected));
  assert.equal(result.disconnected.unserved, 5);
  assert.ok(result.disconnected.q < 21);
  assert.ok(result.disconnected.disc.includes('A'));
  assert.ok(result.disconnected.maxMass < 1e-6);
});

test('V8B local: isolated local receiver supplies its connected load without upstream double counting', () => {
  const ctx = loadContext();
  const result = state(ctx, `
    ${buildLocal(false, 0.2, 7.0, 6.5, 4, 2, 10)};
    R = simulate(P);
    out.bad = R.bad;
    out.maxMass = R.maxMassRes;
    out.rows = R.rows.map(r => ({ p: r.p, q: r.q, src: r.src, unserved: r.unserved, valid: r.valid, lp: r.localP }));
    out.local = R.local[0];
    out.activeMiss = R.activeMiss;
  `);
  assert.equal(result.bad, false);
  assert.ok(result.maxMass < 1e-6);
  assert.equal(result.rows[1].src.S, 0);
  assert.equal(result.rows[1].src.L, 10);
  assert.equal(result.rows[1].q, 10);
  assert.equal(result.rows[1].unserved, 0);
  assert.equal(result.rows[2].src.S, 0);
  assert.equal(result.rows[2].src.L, 10);
  assert.ok(Math.abs(result.rows[1].p - 7.5) < 1e-9);
  assert.ok(Math.abs(result.rows[1].lp[0] - 6.94935) < 1e-6);
  assert.ok(Math.abs(result.rows[2].lp[0] - 6.8987) < 1e-6);
  assert.equal(result.local.discharge, 20);
  assert.equal(result.local.recharge, 0);
  assert.equal(result.local.below, 0);
  assert.deepEqual(result.activeMiss, []);
});

test('V8B local: connected local receiver recharges from the network without double counting', () => {
  const ctx = loadContext();
  const result = state(ctx, `
    ${buildLocal(true, 0.2, 7.0, 6.5, 4, 2, 10)};
    R = simulate(P);
    out.bad = R.bad;
    out.maxMass = R.maxMassRes;
    out.rows = R.rows.map(r => ({ p: r.p, q: r.q, src: r.src, lp: r.localP, valid: r.valid }));
    out.local = R.local[0];
  `);
  assert.equal(result.bad, false);
  assert.ok(result.maxMass < 1e-6);
  for (const t of [1, 2, 4]) {
    const r = result.rows[t];
    assert.ok(r.src.S > 0);
    assert.ok(r.src.L < 0, `local boundary recharges at ${t} s`);
    assert.ok(Math.abs(r.src.S + r.src.L - r.q) < 1e-6, `mass balance at ${t} s`);
    assert.ok(r.valid);
  }
  assert.ok(result.rows[1].src.S > 10, 'main source supplies load plus recharge');
  assert.equal(result.rows[1].q, 10, 'local load is counted once');
  assert.ok(result.rows[1].lp[0] > 7.0);
  assert.ok(result.local.recharge > 0);
  assert.equal(result.local.discharge, 0);
});

test('V8B local: local receiver floor limits supply and remaining demand stays visible', () => {
  const ctx = loadContext();
  const result = state(ctx, `
    ${buildLocal(false, 0.02, 7.0, 6.5, 4, 3, 10)};
    R = simulate(P);
    out.bad = R.bad;
    out.maxMass = R.maxMassRes;
    out.local = R.local[0];
    out.activeMiss = R.activeMiss;
    out.miss = R.miss;
    out.rows = R.rows.map(r => ({ p: r.p, q: r.q, unserved: r.unserved, src: r.src, lp: r.localP, valid: r.valid }));
  `);
  assert.equal(result.bad, false);
  assert.ok(result.maxMass < 1e-6);
  assert.ok(Math.abs(result.local.p - 6.5) < 1e-9);
  assert.ok(result.local.low >= 6.5 - 1e-9);
  assert.ok(result.local.below >= 1);
  assert.ok(result.local.short > 0);
  assert.ok(result.activeMiss.includes('LOCAL'));
  assert.ok(result.miss >= 1);
  assert.equal(result.rows[2].unserved, 10);
  assert.equal(result.rows[2].q, 0);
  assert.equal(result.rows[2].src.S, 0);
});

test('V8B mixed: time-step refinement reduces storage-coupling error with low residuals', () => {
  const ctx = loadContext();
  const result = state(ctx, `
    ${buildLocal(true, 0.2, 7.0, 6.5, 4, 2, 10)};
    out.runs = [1, 2, 4, 8].map(n => {
      R = simulate(P, n);
      const last = R.rows[4];
      return { n, lp: last.localP[0], p: last.p, maxMass: R.maxMassRes, maxHead: R.maxHeadRes, bad: R.bad, valid: R.rows.every(r => r.valid) };
    });
  `);
  for (const r of result.runs) {
    assert.equal(r.bad, false);
    assert.equal(r.valid, true);
    assert.ok(r.maxMass < 1e-6, `mass residual ${r.maxMass}`);
    assert.ok(r.maxHead < 1e-6, `head residual ${r.maxHead}`);
  }
  const fine = result.runs.at(-1);
  const e = (r) => Math.abs(r.lp - fine.lp);
  const e1 = e(result.runs[0]);
  const e2 = e(result.runs[1]);
  const e4 = e(result.runs[2]);
  assert.ok(e1 > e2 && e2 > e4 && e4 > 0, `local pressure error ${e1}, ${e2}, ${e4}`);
  assert.ok(e1 / e2 > 1.5 && e2 / e4 > 1.5, `refinement ratios ${e1 / e2}, ${e2 / e4}`);
  const ep = (r) => Math.abs(r.p - fine.p);
  assert.ok(ep(result.runs[0]) > ep(result.runs[1]) && ep(result.runs[1]) > ep(result.runs[2]) && ep(result.runs[2]) > 0);
});

test('V8B mixed: optional sources and local coupling validate and survive JSON round trip', () => {
  const ctx = loadContext();
  const result = state(ctx, `
    ${buildMixed};
    validate(P); out.valid = true;
    const copy = JSON.parse(JSON.stringify(P)); validate(copy); out.roundTrip = copy.sources[0].node;
    P.sources[0].node = 'S'; try { validate(P); out.errS = ''; } catch (e) { out.errS = e.message; }
    ${buildMixed}; P.sources.push({ node: 'T3', name: 'dup', pressure: 6, open: true });
    try { validate(P); out.errDup = ''; } catch (e) { out.errDup = e.message; }
    ${buildLocal(false, 0.2, 7.0, 6.5, 4, 2, 10)};
    P.sources = [{ node: 'L', name: 'bad', pressure: 7, open: true }];
    try { validate(P); out.errLocal = ''; } catch (e) { out.errLocal = e.message; }
  `);
  assert.equal(result.valid, true);
  assert.equal(result.roundTrip, 'T3');
  assert.match(result.errS, /Check independent source/);
  assert.match(result.errDup, /Check independent source/);
  assert.match(result.errLocal, /cannot share a coupled local receiver node/);
});
