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

const buildV8A = `(() => {
  const b = clone(base);
  Object.assign(b, {
    span: 10, leak: 0, vol: 6, nv: 2, start: 6.05, on: 6.05, off: 8,
    floor: 6.05, gross: 1.2, units: 2, duty: 1, delay: 0, purge: 0,
    derate: 1, dryer: 3, trains: 1, correct: 1, caseName: 'V8A acceptance'
  });
  const user = (id) => ({
    id, tag: id, group: 'Service', node: id, q: 0, t: 10, qty: 1, count: 1, pre: 5,
    source: 'V8A acceptance', note: '', drawing: '', vendorDoc: '', refState: 'Normal',
    uncertainty: '', owner: '', status: 'Unverified'
  });
  const n = [
    { id: 'S', name: 'Source', x: 40, y: 150 },
    { id: 'T1', name: 'Tee 1', x: 180, y: 150, tee: true },
    { id: 'A', name: 'User A', x: 180, y: 60 },
    { id: 'T2', name: 'Tee 2', x: 360, y: 150, tee: true },
    { id: 'B', name: 'User B', x: 360, y: 60 },
    { id: 'T3', name: 'Tee 3', x: 540, y: 150, tee: true },
    { id: 'C', name: 'User C', x: 540, y: 60 }
  ];
  const p = [
    pipe7('H1', 'S', 'T1', 25, 77.9), pipe7('L1', 'T1', 'A', 22, 52.5),
    pipe7('H2', 'T1', 'T2', 30, 77.9), pipe7('L2', 'T2', 'B', 34, 52.5),
    pipe7('H3', 'T2', 'T3', 30, 77.9), pipe7('L3', 'T3', 'C', 25, 35.1)
  ];
  const events = [['A', 10], ['B', 20], ['C', 30]].map(([id, q]) => ({
    user: id, mode: 'Fixed flow', start: 1, duration: 10, q, mult: 1, every: 0, reps: 1
  }));
  const project = {
    v: 7, b, n, p, u: [user('A'), user('B'), user('C')], events,
    main: { ring: false, order: ['A', 'B', 'C'], back: pipe7('RET', 'T1', 'S', 80, 77.9) },
    saved: []
  };
  syncMain(project);
  P = project;
  return true;
})()`;

function runCase(ctx, mutate = '') {
  return JSON.parse(vm.runInContext(`(() => {
    R = simulate(P);
    ${mutate}
    R = simulate(P);
    const h = snap(1);
    const ids = ['H1', 'H2', 'H3', 'L1', 'L2', 'L3'];
    const flows = Object.fromEntries(ids.map((id) => [id, +h.q[id].toFixed(6)]));
    return JSON.stringify({
      flows,
      unserved: R.rows[1].unserved,
      activeMiss: R.activeMiss,
      disc: R.disc.map((x) => x.id),
      warning: warnings().includes('Disconnected nodes'),
      valid: R.rows[1].valid
    });
  })()`, ctx));
}

test('V8A acceptance: three take-offs at 10, 20 and 30 NL/s', () => {
  const ctx = loadContext();
  vm.runInContext(buildV8A, ctx);
  const result = runCase(ctx);
  assert.deepEqual(result.flows, { H1: 60, H2: 50, H3: 30, L1: 10, L2: 20, L3: 30 });
  assert.equal(result.unserved, 0);
  assert.deepEqual(result.activeMiss, []);
  assert.deepEqual(result.disc, []);
  assert.equal(result.warning, false);
  assert.equal(result.valid, true);
});

test('V8A acceptance: closing only B branch gives 40, 30 and 30 NL/s', () => {
  const ctx = loadContext();
  vm.runInContext(buildV8A, ctx);
  const result = runCase(ctx, "P.p.find((e) => e.id === 'L2').open = false;");
  assert.deepEqual(result.flows, { H1: 40, H2: 30, H3: 30, L1: 10, L2: 0, L3: 30 });
  assert.equal(result.unserved, 20);
  assert.deepEqual(result.activeMiss, ['B']);
  assert.deepEqual(result.disc, ['B']);
  assert.equal(result.warning, true);
});

test('V8A acceptance: closing main after A leaves B and C disconnected at 10 NL/s incoming', () => {
  const ctx = loadContext();
  vm.runInContext(buildV8A, ctx);
  const result = runCase(ctx, "P.p.find((e) => e.id === 'H2').open = false;");
  assert.deepEqual(result.flows, { H1: 10, H2: 0, H3: 0, L1: 10, L2: 0, L3: 0 });
  assert.equal(result.unserved, 50);
  assert.deepEqual(result.activeMiss, ['B', 'C']);
  assert.equal(result.disc.includes('B'), true);
  assert.equal(result.disc.includes('C'), true);
  assert.equal(result.warning, true);
});

test('V8A capped stub carries no through-flow and remains in the MTO', () => {
  const ctx = loadContext();
  vm.runInContext(buildV8A, ctx);
  const result = JSON.parse(vm.runInContext(`(() => {
    delete P.main;
    P.n.push({ id: 'Z', name: 'Capped end', x: 600, y: 150 });
    P.p.push(pipe7('H4', 'T3', 'Z', 15, 52.5));
    R = simulate(P);
    const q4 = snap(1).q.H4;
    const row = mto().find((r) => r[0] === 'H4');
    return JSON.stringify({ q4, length: row[5], status: hydraulic(P.p.length - 1, 1).state });
  })()`, ctx));
  assert.equal(result.q4, 0);
  assert.equal(result.length, 15);
  assert.equal(result.status, 'Idle');
});
