# CAS Phase 5 verification report · Airworks V7.2

**CAS-PHASE5-REPORT-001** · Revision 1.0 · 2026-12-31 · Project `cas` · Per AGENTS.md §§16, 15.1 and 21

## 0. Metadata and version history

| Field | Value |
|---|---|
| Document ID | CAS-PHASE5-REPORT-001 |
| Deliverable under test | `cas/Compressed-Air-Designer-v7.html` (V7.2, 667 lines, 183,090 bytes) |
| Workplan | `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.8.md` |
| Phase | Phase 5 · Ring mains, interconnected loops and hybrid networks |
| Related tasks | T5.1, T5.2 |
| Test entries | `cas/log/test_log.md` TL004, TL005 |
| Status | Closed — exit criteria met |
| Governing rules | AGENTS.md §§15.1, 16, 18.2, 21, 24, 27 |

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.0 | 2026-12-31 | CodeBuddy (AI) | Initial Phase 5 report: records T5.1/T5.2 L/E/F evidence, V8B ring and mixed-network results, multiple-source and local-receiver checks, residuals, substep refinement and the Phase 5 closure check. |

## 1. Contents

- [§2 Test objective, scope and execution summary](#section-2)
- [§3 Methodology, environment and tools](#section-3)
- [§4 Test cases and detailed results](#section-4)
- [§5 Success criteria and closure checklist](#section-5)
- [§6 Files archived, modified and version controlled](#section-6)
- [§7 Recommendations for future actions](#section-7)
- [§8 Lessons learned](#section-8)

<a id="section-2"></a>
## 2. Test objective, scope and execution summary

**Objective.** Verify T5.1 ring and loop convergence, symmetric split, closed-leg radial match, residual limits and ring isolation; verify T5.2 V8B mixed systems, multiple independent sources, local receiver supply and recharge without double counting, mass residuals, time-step refinement, isolation/source controls and mixed-diagram layout.

**Scope.** Deliverable V7.2; Node v20.18.0 VM tests for V8A, V8B ring and V8B mixed/local; headless Chrome browser checks for pointer/keyboard controls and 1080/760 layout. The default single-source project remains on the classic path and was rechecked against the TL001 baseline. V7.1 historical browser checks remain in `Browser-Verification-Report-V7.1.md`.

| Class | Result | Evidence |
|---|---|---|
| F · Function test | ✅ Pass | All Node suites pass 16/16: V8A 4/4, V8B ring 5/5, V8B mixed/local 7/7. Default baseline unchanged: 3,652 rows, 3,652 valid, 5.18851317680311 barg at 208 s. |
| E · Element physical operation | ✅ Pass | Browser pointer and trusted keyboard checks pass for `Ring main`, tee reorder, `+ User point`, `+ Aux source`, source toggle On/Off, `Isolate`/`Reopen`, and `Coupled local receivers` checkbox. |
| L · Page layout | ✅ Pass | 1080 and 760 viewports: no document overflow, source panel and local tables inside main, mixed ring diagram and AUX/LOCAL labels inside the visible SVG/scroll container. |

## 3. Methodology, environment and tools

- **Node v20.18.0** `node:test` VM extraction of the embedded `<script>` from V7.2 with DOM stub; run of `test_v8a_acceptance.mjs`, `test_v8b_ring.mjs` and `test_v8b_mixed.mjs`.
- **Headless Chrome** via CDP on `http://127.0.0.1:8765/Compressed-Air-Designer-v7.html` with local Node HTTP server; trusted `Input.dispatchMouseEvent` pointer clicks and `Input.dispatchKeyEvent` Enter/Space keys; window error and unhandled-rejection capture; `Emulation.setDeviceMetricsOverride` at 1080×800 and 760×900. T5.1 used the IDE built-in Chromium (view `e0faf6`) and TL004 is preserved in `test_log.md`; T5.2 browser checks were run on V7.2.

<a id="section-4"></a>
## 4. Test cases and detailed results

### 4.1 T5.1 ring and loop verification (TL004)

- Default `setMain(true)` ring: 11 pipes, `RET` T5→S, 1 loop, `bad=false`, 3,652/3,652 valid rows, minimum 5.18851317680311 barg at 208 s.
- Symmetric fixture: H1 +5 NL/s, RET −5 NL/s, L1 10 NL/s; loop residual 5.5e-14 bar².
- Closed-leg radial match: closing RET gives H1 10 NL/s and closing H1 gives RET −10 NL/s; pressures match radial within 1e-9 bar; 0 loops after closure.
- Default simulation maximum loop residual 1.79e-11 bar² at 6 s (< 1e-6 bar², all seconds converged within 90 sweeps).
- Isolation: closing H1 keeps the ring connected through RET; reopening restores loop 1 and T1 pressure.
- Browser E (V7.1): `Ring main`, tee reorder by keyboard and pointer, `+ User point` by trusted Enter and pointer click, `Isolate`/`Reopen` of H1; zero alerts.
- Layout (V7.1): 1080/760 document scroll width equal to client width; return path `M902 224h72v117H82V224` inside `0 0 1016 402` viewBox.

### 4.2 T5.2 V8B mixed networks, multiple sources and local receiver coupling (TL005)

**Node fixture results (7/7).**

1. Mixed ring + cross-tie + auxiliary feed: 2 independent loops; 21 NL/s total demand; both S and T3 sources positive; source injection sum equals 21 NL/s within 1e-6; mass residual below 1e-6 NL/s; head residual below 1e-6 bar²; all 4 rows valid; no disconnected or active-miss tags.
2. Source switch and isolation: source Off leaves only S injection equal to demand; closing cross-tie reduces loops to 1 with mass balance preserved; closing spur P6 reports active tag T1 unserved (5 NL/s), disconnected node A, lower connected draw and mass residual below 1e-6 NL/s.
3. Isolated local receiver: S injection 0, local tank injection 10 NL/s, connected draw 10 NL/s, tank pressure 7.0→6.94935→6.8987 barg over 2 s, discharge 20 NL, no unserved load, no active-miss, mass residual 0.
4. Connected local receiver recharge: at 1/2/4 s, S injection > 10 NL/s (load plus recharge), local boundary injection negative, `S + local = connected draw` within 1e-6, connected draw counted once as 10 NL/s, local pressure rises above 7.0 barg, recharge > 0, discharge 0.
5. Local receiver floor: tank clamps at 6.5 barg, below-floor count ≥ 1 and shortfall > 0; next second isolated demand is unserved (10 NL/s), connected draw 0, S injection 0, active-miss includes `LOCAL`.
6. Time-step refinement: substeps 1/2/4/8 keep mass and head residuals below 1e-6; local pressure error to finest falls from 0.03815 to 0.01481 to 0.00474; main pressure error falls from 6.4e-4 to 2.5e-4 to 7.8e-5.
7. Validation and JSON round trip: V8B project with optional sources validates and survives `JSON.parse(JSON.stringify(P))`; source on node S, duplicate source node and source on coupled local receiver node are rejected with actionable messages.

**Default baseline.** V7.2 default project remains on the classic single-source path: 3,652 rows, 3,652 valid, minimum 5.18851317680311 barg at 208 s; legacy replay error 4.991422208888707e-8 bar.

**Browser results (headless Chrome on V7.2, local server 127.0.0.1:8765).**

- Ring + auxiliary source fixture (span set to 30 s for test speed): `+ Aux source` added source at node B, general mode active, loops 1, valid, mass residual 3.85e-9 NL/s, zero alerts/runtime errors. Pointer click toggled Off (btn text `Aux feed 1 · Off`, S only, mass residual 2.28e-11 NL/s); trusted Enter on focused toggle button switched On (S 78.366 NL/s, B 29.906 NL/s, mass residual 3.85e-9 NL/s).
- `Isolate`/`Reopen` on H1 in general mode: Isolate → `open=false`, loops 0, valid, no active-miss tags, mass residual 9.24e-9 NL/s, button `Reopen`; Reopen → `open=true`, loops 1, valid, mass residual 3.85e-9 NL/s, button `Isolate`.
- Local coupling: Supply & storage page showed the local-receiver section; pointer click on `Coupled local receivers` checkbox turned `b.local` on, produced 2 coupled local tanks, all rows valid, mass residual 8.43e-9 NL/s, dynamic table with `Recharge Nm³` and `Penstock` row; trusted Space toggled the checkbox off. Zero alerts/runtime errors.
- Layout at 1080×800: document client width = scroll width = 1065; ring SVG 1016 px inside `.scroll` (client 822, `overflow-x: auto`); AUX/LOCAL info labels inside SVG viewBox; all sections inside main; source panel present; 2 local tanks; aux on; loops 1; valid.
- Layout at 760×900: document client width = scroll width = 745; SVG scroll container client 699; all sections inside main; SVG info labels inside viewBox; zero alerts/runtime errors. A 760 px screenshot confirmed the page, controls and ring diagram without overlap.

## 5. Success criteria and closure checklist

| Criterion | Status | Evidence |
|---|---|---|
| T5.1 ring convergence, symmetric split, closed-leg radial match, residual < 1e-6 bar² | Met | TL004 Node tests 5/5; V7.2 rerun in TL005. |
| T5.2 closed leg matches radial case | Met | TL004 ring closed-leg tests; V7.2 rerun. |
| T5.2 multiple sources and local receiver recharge without double counting | Met | TL005 tests 1–5; mass balance per source/node; browser source and local controls. |
| T5.2 mass residuals and time-step refinement recorded | Met | Node max mass residual < 1e-6 NL/s and head < 1e-6 bar²; substep 1/2/4/8 convergence recorded in TL005. |
| T5.2 isolation and source toggle controls by keyboard and pointer | Met | Browser TL005: pointer source toggle/isolate/local checkbox; trusted Enter source toggle and Space local checkbox. |
| T5.2 mixed network diagram no overlap at 1080 and 760 | Met | TL005 layout metrics and 760 px screenshot; zero document overflow; sections inside main; labels inside viewBox. |
| I019 closure | Met | Issue log I019 ALIGNED; linked to T5.2, TL005 and workplan v1.8. |
| Phase 5 closure check (§15.1 item 5): workflow chart and register coverage | Met | Workflow chart includes T5.1–T5.2 under Phase 5; phase register row 5 and task rows T5.1/T5.2 show Complete/✅ COMPLETE. |
| Phase 5 closure check: link targets | Met | §0.2 anchors resolve; §5.4, §6.1, §6.2, §8 and Table 9-2 references checked against existing files. |
| Phase 5 closure check: scope traceability | Met | T5.1/T5.2 trace to §3.3 V8B, I019 and TL004/TL005. |
| Phase 5 closure check: status and exit evidence | Met | TL004/TL005, `reports/Phase-5-Verification-Report.md`, workplan v1.8; no Phase 5 task remains open. Phase 5 marked Complete with history preserved in archived v1.7. |

## 6. Files archived, modified and version controlled

| File | Change |
|---|---|
| `cas/Compressed-Air-Designer-v7.html` | Updated to V7.2 (667 lines, 183,090 bytes): general multi-source nodal solver, optional auxiliary sources, coupled local receiver dynamics, substep refinement, source panel and local dynamic table; default classic path unchanged. |
| `cas/test/test_v8b_ring.mjs` | T5.1 ring suite (5 tests), rerun on V7.2. |
| `cas/test/test_v8b_mixed.mjs` | Created; T5.2 mixed/local suite (7 tests). |
| `cas/archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.7.md` | Archived byte-for-byte before v1.8; `cmp` match. |
| `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.8.md` | Active workplan; T5.2 and Phase 5 Complete; §5.4, §6.1, §6.2, §7, §8 and §9 aligned. |
| `cas/log/test_log.md` | Revision 1.4; TL005 added; artifact metadata updated to V7.2. |
| `cas/log/issue_log.md` | Revision 1.5; I019 ALIGNED; status summary updated (7 OPEN, 6 DEFERRED, 1 OPEN_PARTIAL, 8 ALIGNED). |
| `cas/log/update_log.md` | Revision 1.7; U024–U027 added. |
| `cas/knowledge.json` | Revision 1.7; active workplan v1.8, HTML V7.2 metadata, phase 5 Complete, test artifact and issue counts updated. |
| `cas/workplan/reports/Phase-5-Verification-Report.md` | Created (this report). |
| `cas/workplan/reports/Browser-Verification-Report-V7.1.md` | Revision 1.3 alignment note; V7.1 historical results unchanged. |
| `cas/workplan/reports/Phase-4-Verification-Report.md` | Revision 1.2 alignment note; Phase 4 historical results unchanged. |

The repository remains uncommitted locally until the owner directs a commit or push. No ZIP in `cas/output/` was created, changed or removed (§25.3).

<a id="section-7"></a>
## 7. Recommendations for future actions

1. Proceed to Phase 6 T6.1/T6.2/T6.3: failure case library, PLC interlocks, dynamic coupling and mass-residual refinement against independent comparison; I020 remains OPEN and T6.3 will extend the local receiver assumptions (single-node boundary, floor clamp per step).
2. Keep P0 items I002–I007 deferred until signed basis records are available; do not use the screening model for equipment selection before that decision.
3. Close T7.3/T8.2 gaps on the V7.2 deliverable: full V7.2 ten-tab layout/print regression, `Open JSON` file round-trip and cancel, warnings/error-state layout, A4 landscape print and full unit test suite (T8.1). Historical V7.1 browser evidence does not cover V7.2's new source/local controls across all tabs.
4. Keep test files only in `cas/test/` and keep archive copies read-only.

<a id="section-8"></a>
## 8. Lessons learned

- Keeping the classic single-source path in `simulateClassic` preserved the exact 3,652-row baseline while the general nodal solver handles optional sources and local tanks.
- Mass balance is easiest to verify at node boundaries: `inject[node]` includes node load and net edge outflow, so total source injection equals total connected demand and local recharge is not counted as demand twice.
- Local receiver floors need explicit per-step visibility; clamping pressure at the floor and excluding an isolated empty tank keeps unserved tags visible without hydraulic invalidation.
- Substep refinement of storage integration is a direct way to show time-step convergence without changing the one-second event schedule.
- Trusted CDP keyboard input is required to verify native button/checkbox activation; untrusted events do not trigger default browser activation.
