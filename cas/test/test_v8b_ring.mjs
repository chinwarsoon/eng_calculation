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

const buildRing = `(() => {
  const bb = clone(base);
  Object.assign(bb, {
    span: 2, leak: 0, vol: 6, nv: 2, start: 8, on: 5, off: 9, floor: 6.05,
    gross: 1.2, units: 2, duty: 0, delay: 0, purge: 0, derate: 1,
    dryer: 3, trains: 1, correct: 1, caseName: 'V8B ring fixture'
  });
  const u = {
    id: 'A', tag: 'A', group: 'Service', node: 'A', q: 0, t: 2, qty: 1, count: 1, pre: 5,
    source: 'ring fixture', note: '', drawing: '', vendorDoc: '', refState: 'Normal',
    uncertainty: '', owner: '', status: 'Unverified'
  };
  const n = [
    { id: 'S', name: 'Source', x: 40, y: 150 },
    { id: 'T1', name: 'Tee 1', x: 200, y: 150, tee: true },
    { id: 'A', name: 'User A', x: 200, y: 60 }
  ];
  const p = [pipe7('H1', 'S', 'T1', 80, 77.9), pipe7('L1', 'T1', 'A', 20, 52.5)];
  const project = {
    v: 7, b: bb, n, p, u: [u],
    events: [{ user: 'A', mode: 'Fixed flow', start: 1, duration: 2, q: 10, mult: 1, every: 0, reps: 1 }],
    main: { ring: true, order: ['A'], back: pipe7('RET', 'T1', 'S', 80, 77.9) },
    saved: []
  };
  syncMain(project);
  P = project;
  return true;
})()`;

function ringState(ctx, mutate = '') {
  return JSON.parse(vm.runInContext(`(() => {
    R = simulate(P);
    ${mutate}
    R = simulate(P);
    const h = snap(1);
    const q = {};
    for (const e of P.p) q[e.id] = h.q[e.id];
    const T = P.b.temp + 273.15;
    function loss(e, flow) {
      if (!flow) return 0;
      const pr = R.net.props(e, flow);
      return (pr.fd * e.len / pr.d + e.k) * pr.G * Math.abs(pr.G) * 287.05 * T / 1e10;
    }
    const residual = P.p.some((e) => e.id === 'RET') && P.p.every((e) => e.id === 'RET' || e.open)
      ? Math.abs(loss(P.p.find((e) => e.id === 'H1'), q.H1) + loss(P.p.find((e) => e.id === 'RET'), q.RET))
      : null;
    return JSON.stringify({
      ring: P.main ? P.main.ring : null,
      pLen: P.p.length,
      q, residual,
      t1: h.pr.T1, a: h.pr.A,
      loops: R.net.loops, valid: R.rows[1].valid,
      disc: R.disc.map((x) => x.id), activeMiss: R.activeMiss
    });
  })()`, ctx));
}

test('V8B ring: setMain(true) creates a valid ring and converges on the default project', () => {
  const ctx = loadContext();
  const result = JSON.parse(vm.runInContext(`(() => {
    P = initial();
    R = simulate(P);
    setMain(true);
    validate(P);
    R = simulate(P);
    return JSON.stringify({
      ring: P.main.ring, pLen: P.p.length, last: P.p.at(-1).id,
      loops: R.net.loops, bad: R.bad, rows: R.rows.length,
      validRows: R.rows.filter((r) => r.valid).length, low: R.low, at: R.at
    });
  })()`, ctx));
  assert.equal(result.ring, true);
  assert.equal(result.pLen, 11);
  assert.equal(result.last, 'RET');
  assert.equal(result.loops, 1);
  assert.equal(result.bad, false);
  assert.equal(result.rows, 3652);
  assert.equal(result.validRows, 3652);
  assert.equal(result.at, 208);
  assert.ok(Math.abs(result.low - 5.18851317680311) < 1e-9);
});

test('V8B ring: symmetric equal legs split equal flow and residual is below 1e-6 bar²', () => {
  const ctx = loadContext();
  vm.runInContext(buildRing, ctx);
  const result = ringState(ctx);
  assert.ok(Math.abs(Math.abs(result.q.H1) - 5) < 1e-6);
  assert.ok(Math.abs(Math.abs(result.q.RET) - 5) < 1e-6);
  assert.ok(Math.abs(result.q.L1 - 10) < 1e-9);
  assert.ok(result.residual < 1e-6);
  assert.equal(result.loops, 1);
  assert.equal(result.valid, true);
});

test('V8B ring: closing either ring leg reproduces the equivalent radial case', () => {
  const ctx = loadContext();
  vm.runInContext(buildRing, ctx);
  const closedRet = ringState(ctx, "P.p.find((e) => e.id === 'RET').open = false;");
  vm.runInContext(buildRing, ctx);
  const closedH1 = ringState(ctx, "P.p.find((e) => e.id === 'H1').open = false;");
  const radial = JSON.parse(vm.runInContext(`(() => {
    P = clone(P);
    P.p = P.p.filter((e) => e.id !== 'RET');
    P.p.find((e) => e.id === 'H1').open = true;
    P.main = null;
    R = simulate(P);
    const h = snap(1);
    return JSON.stringify({ qH1: h.q.H1, qL1: h.q.L1, t1: h.pr.T1, a: h.pr.A, valid: R.rows[1].valid });
  })()`, ctx));
  assert.equal(closedRet.q.H1, 10);
  assert.equal(closedRet.q.RET, 0);
  assert.equal(closedRet.loops, 0);
  assert.equal(closedH1.q.H1, 0);
  assert.equal(closedH1.q.RET, -10);
  assert.equal(closedH1.loops, 0);
  assert.ok(Math.abs(closedRet.t1 - radial.t1) < 1e-9);
  assert.ok(Math.abs(closedRet.a - radial.a) < 1e-9);
  assert.ok(Math.abs(closedH1.t1 - radial.t1) < 1e-9);
  assert.ok(Math.abs(closedH1.a - radial.a) < 1e-9);
  assert.equal(closedRet.valid, true);
  assert.equal(closedH1.valid, true);
  assert.equal(radial.valid, true);
});

test('V8B ring: maximum loop residual across the default simulation stays below 1e-6 bar²', () => {
  const ctx = loadContext();
  const result = JSON.parse(vm.runInContext(`(() => {
    P = initial();
    setMain(true);
    R = simulate(P);
    const T = P.b.temp + 273.15;
    const loopEdges = ['RET', 'H1', 'H2', 'H3', 'H4', 'H5'].map((id) => P.p.find((e) => e.id === id));
    function loss(e, flow) {
      if (!flow) return 0;
      const pr = R.net.props(e, flow);
      return (pr.fd * e.len / pr.d + e.k) * pr.G * Math.abs(pr.G) * 287.05 * T / 1e10;
    }
    let maxResidual = 0, maxAt = -1, allConverged = true;
    for (let t = 0; t <= P.b.span; t++) {
      const load = {};
      for (const z of R.loads) {
        const a = z.a[t];
        if (a > 0 && R.net.seen.has(z.user.node)) {
          const k = z.user.node;
          load[k] = (load[k] || 0) + a;
        }
      }
      const h = R.net.solve(load);
      if (!h.converged) allConverged = false;
      const residual = Math.abs(loopEdges.reduce((s, e) => s + loss(e, h.q[e.id]), 0));
      if (residual > maxResidual) { maxResidual = residual; maxAt = t; }
    }
    return JSON.stringify({ maxResidual, maxAt, allConverged, bad: R.bad, validRows: R.rows.filter((r) => r.valid).length });
  })()`, ctx));
  assert.equal(result.allConverged, true);
  assert.equal(result.bad, false);
  assert.equal(result.validRows, 3652);
  assert.ok(result.maxResidual < 1e-6, `max residual ${result.maxResidual}`);
});

test('V8B ring: isolating H1 keeps the ring connected through RET and reopening restores it', () => {
  const ctx = loadContext();
  const result = JSON.parse(vm.runInContext(`(() => {
    P = initial();
    setMain(true);
    R = simulate(P);
    const before = snap(208).pr.T1;
    P.p.find((e) => e.id === 'H1').open = false;
    R = simulate(P);
    const open = snap(208);
    const closed = { t1: open.pr.T1, disc: R.disc.map((x) => x.id), activeMiss: R.activeMiss, valid: R.rows[208].valid, loops: R.net.loops };
    P.p.find((e) => e.id === 'H1').open = true;
    R = simulate(P);
    const reopened = { t1: snap(208).pr.T1, valid: R.rows[208].valid, loops: R.net.loops };
    return JSON.stringify({ before, closed, reopened });
  })()`, ctx));
  assert.deepEqual(result.closed.disc, []);
  assert.deepEqual(result.closed.activeMiss, []);
  assert.equal(result.closed.valid, true);
  assert.equal(result.closed.loops, 0);
  assert.equal(result.reopened.valid, true);
  assert.equal(result.reopened.loops, 1);
  assert.notEqual(result.closed.t1, result.before);
  assert.ok(Math.abs(result.reopened.t1 - result.before) < 1e-9);
});
