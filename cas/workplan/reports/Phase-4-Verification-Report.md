# CAS Phase 4 verification report · Airworks V7.1

**CAS-PHASE4-REPORT-001** · Revision 1.2 · 2026-12-31 · Project `cas` · Per AGENTS.md §§16, 15.1 and 21

## 0. Metadata and version history

| Field | Value |
|---|---|
| Document ID | CAS-PHASE4-REPORT-001 |
| Deliverable under test | `cas/Compressed-Air-Designer-v7.html` (V7.1, 510 lines, 167,111 bytes) |
| Workplan | `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.8.md` (closure was recorded under v1.6, archived) |
| Phase | Phase 4 · Dedicated lines, dead-end headers and branched networks |
| Related tasks | T4.1, T4.2 |
| Test entries | `cas/log/test_log.md` TL002, TL003 |
| Status | Closed — exit criteria met |
| Governing rules | AGENTS.md §§15.1, 16, 18.2, 21, 24, 27 |

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.2 | 2026-12-31 | CodeBuddy (AI) | Alignment-only update: active workplan reference moved to v1.8; Phase 4 findings unchanged. |
| 1.1 | 2026-12-31 | CodeBuddy (AI) | Alignment-only update: active workplan reference moved to v1.7 and closure-time v1.6/knowledge 1.5 references labelled as historical; Phase 4 findings unchanged. |
| 1.0 | 2026-12-31 | CodeBuddy (AI) | Initial Phase 4 report: records T4.1/T4.2 L/E/F evidence, V8A acceptance results and the Phase 4 closure check. |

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

**Objective.** Verify T4.1 and T4.2 and the Phase 4 exit criteria: fixed example template UI, radial solver, §3.3 V8A numerical acceptance example, and page layout and element physical operation for the header and `lineEditor` controls.

**Scope.** The exact V7.1 HTML deliverable, `05 Piping network` page, defaults and free-drawing layout, the embedded solver, and the Node acceptance fixture in `cas/test/test_v8a_acceptance.mjs`. P0 engineering basis items I002–I007 remain deferred and are outside this phase.

| Result | Count | Scope |
|---|---:|---|
| Pass | 2 | TL003 Node V8A acceptance suite: 4 of 4 cases pass. TL003 browser element checks: all exercised operations pass. |
| Fail | 0 | None observed in the exercised scope. |
| Skipped | 0 | None. |
| Partial / inherited | 1 | TL002 covers layout at 1080 and 760, templates, keyboard paths, downloads and print; JSON round trip, warnings/error-state layout, A4 print and full unit suite remain outside Phase 4. |

<a id="section-3"></a>
## 3. Methodology, environment and tools

| Item | Value |
|---|---|
| Node harness | Node v20.18.0; `node --test cas/test/test_v8a_acceptance.mjs`; extracts the HTML `<script>` into a `vm.Context` with a DOM stub and runs the V8A fixture through `network()` and `simulate()`. |
| Browser harness | IDE built-in Chromium, view `11fc7f`; local static Node HTTP server at `http://127.0.0.1:8765/Compressed-Air-Designer-v7.html`; server stopped after checks. |
| Browser operations | Accessibility snapshot, `click`, `fill`, `select_option`, pointer drag and DOM/console inspection. |
| Layout evidence | TL002 and `reports/Browser-Verification-Report-V7.1.md`: zero document overflow on all 10 pages at 1080 and 760, including the header diagram and `lineEditor`. |
| Test data | V8A fixture: nodes S, T1, A, T2, B, T3, C; pipes H1 S→T1, L1 T1→A, H2 T1→T2, L2 T2→B, H3 T2→T3, L3 T3→C; consumers A/B/C at fixed flows 10/20/30 NL/s; no leakage or storage. Capped stub H4 T3→Z, 15 m. |
| Console check | Browser console recording since page load; 0 errors after all operations. |

<a id="section-4"></a>
## 4. Test cases and detailed results

| Case | Class | Task | Method | Result and evidence |
|---|---|---|---|---|
| P4-L1 | L | T4.1/T4.2 | TL002 layout measurement at 1080 and 760 | Pass: zero document overflow on all 10 pages; header diagram and `lineEditor` use reachable containers; no overlap found. |
| P4-E1 | E | T4.1 | TL002 and TL003: five template buttons, keyboard tee reorder and take-off edit, node move and edit, modal focus return | Pass: templates 6/7/6/8/6 pipes and 0/1/0/2/0 loops, zero alerts; keyboard reorder `[B,C,D,E,F]` → `[C,B,D,E,F]` → `[B,C,D,E,F]`; focus returned after re-render. |
| P4-E2 | E | T4.2 | TL003 earlier browser checks: pointer tee reorder, H1 isolate/reopen, H1 length edit | Pass: pointer drag changed order to `["C","B","D","E","F"]`, selected `L1`, dirty true; `Isolate` toggled to `Reopen` and back; H1 length 25→40 m increased segment ΔP 0.00034317→0.00050793 bar, restored 25 m. |
| P4-E3 | E | T4.2 | TL003: `Insert tee` on selected H1 in free-drawing, fill Point name `Mid tee`, first length 10 m, first ΣK 1, apply | Pass: node N1 `Mid tee` created; H1 split to S→N1 10 m and P1 N1→T1 15 m; `validate(P)` OK; simulation valid at 208 s; MTO 12 rows; zero alerts. |
| P4-E4 | E | T4.2 | TL003: `Selected pipe` select H2, edit length 30→60 m, restore 30 m | Pass: `selected` changed to 2 (H2); length 30→60 m changed ΔP 0.00014288→0.00026342 bar with flows unchanged; valid true; restored length 30 m. |
| P4-E5 | E | T4.2 | TL003: `Isolate` H2, inspect warning and margins, `Reopen` | Pass: warning `Disconnected nodes C, D, E, F, T2, T3, T4, T5 · 4 active tags without supply. Their air demand is excluded from connected flow.`; active missing tags `MFS integrity`, `Relaxation`, `Drained restart`, `DO`; margins `Unavailable`; button changed to `Reopen`; reopening restored `open=true`, valid 208 s pressure 5.188513 barg, no disconnected nodes or warnings. |
| P4-E6 | E | T4.2 | TL003: pointer drag node T3 onto T2 in free diagram | Pass: T3 moved (459,212)→(341,212); line H3 path updated to `M341 212L341 212`; dirty true; zero alerts. |
| P4-F1 | F | T4.2 | Node test 1: base simultaneous A/B/C at 10/20/30 NL/s | Pass: H1/H2/H3 carry 60/50/30 NL/s; L1/L2/L3 carry 10/20/30 NL/s; unserved 0; no active miss or disconnected nodes. |
| P4-F2 | F | T4.2 | Node test 2: close only L2 (B branch) | Pass: H1/H2/H3 carry 40/30/30 NL/s; L2 zero; B unserved 20 NL/s; `activeMiss` `["B"]`; `disc` `["B"]`; warning true. |
| P4-F3 | F | T4.2 | Node test 3: close H2 (main immediately after A) | Pass: H1 carries 10 NL/s; B and C disconnected and visible; active miss `["B","C"]`; unserved 50 NL/s; warning true. |
| P4-F4 | F | T4.2 | Node test 4: capped stub H4 T3→Z, 15 m | Pass: H4 flow 0; state `Idle`; MTO includes H4 with length 15 m. |
| P4-F5 | F | T4.1 | TL002 Node regression | Pass: all five templates valid; `validate(initial())` OK; zero console errors. |

<a id="section-5"></a>
## 5. Success criteria and closure checklist

| Criterion | Status | Evidence |
|---|---|---|
| T4.1 fixed template UI and keyboard/pointer paths | Met | TL002/TL003 cases P4-E1; P4-F5. |
| T4.2 §3.3 V8A acceptance example (60/50/30; 40/30/30 with B unavailable; 10 NL/s with B and C disconnected; capped stub MTO) | Met | TL003 Node tests 4/4, P4-F1 to P4-F4. |
| T4.2 element physical operation (insert tee, segment select/edit, isolate/reopen warning, pointer node drag) | Met | TL003 P4-E2 to P4-E6; zero alerts and zero console errors. |
| T4.2 layout | Met | TL002 layout evidence P4-L1. |
| I013 closure | Met | Issue log I013 ALIGNED; linked to T4.2, TL003 and workplan v1.6 (now archived). |
| Phase 4 closure check (§15.1 item 5): workflow chart and register coverage | Met | Workflow chart includes T4.1–T4.2 under Phase 4; phase register row 4 and task rows T4.1/T4.2 show Complete/✅ COMPLETE. |
| Phase 4 closure check: link targets | Met | §0.2 contents anchors resolve; §5.4, §6.1, §6.2, §8 and Table 9-2 references checked against existing files. |
| Phase 4 closure check: scope traceability | Met | T4.1/T4.2 trace to §3.3 V8A, I013, I018 and TL002/TL003. |
| Phase 4 closure check: status and exit evidence | Met | TL003, `reports/Phase-4-Verification-Report.md`, workplan v1.6 at closure (archived); no Phase 4 task remains open. Phase 4 marked Complete with history preserved in archived v1.5. |

<a id="section-6"></a>
## 6. Files archived, modified and version controlled

| File | Change |
|---|---|
| `cas/test/test_v8a_acceptance.mjs` | Created; Node acceptance suite for V8A. |
| `cas/archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.5.md` | Archived byte-for-byte before v1.6; `cmp` match. |
| `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.6.md` | Workplan issued at closure (now archived); T4.2 and Phase 4 Complete; §5.4, §6.1, §6.2, §7, §8 and §9 aligned. Active workplan is v1.8. |
| `cas/log/test_log.md` | Revision 1.2 at closure; TL003 added; HTML line count corrected to 510. |
| `cas/log/issue_log.md` | Revision 1.3 at closure; I013 ALIGNED; status summary updated (8 OPEN, 6 DEFERRED, 1 OPEN_PARTIAL, 7 ALIGNED). |
| `cas/log/update_log.md` | Revision 1.5 at closure; U019–U020 added. |
| `cas/knowledge.json` | Revision 1.5 at closure; active workplan v1.6, archived v1.5, test suite artifact, Phase 4 status and issue counts updated. |
| `cas/workplan/reports/Phase-4-Verification-Report.md` | Created (this report). |
| `cas/workplan/reports/Browser-Verification-Report-V7.1.md` | Revision 1.1; deliverable line count corrected to 510 and T4.2 acceptance suite noted. |
| `cas/Compressed-Air-Designer-v7.html` | Unchanged in T4.2; V7.1 deliverable verified. |

The repository remains uncommitted locally until the owner directs a commit or push. No ZIP in `cas/output/` was created, changed or removed (§25.3).

<a id="section-7"></a>
## 7. Recommendations for future actions

1. Authorize Phase 5 (T5.1/T5.2) when ready: ring/loop verification and V8B mixed networks, multiple sources and local receiver coupling. Add a symmetric ring split, closed-leg radial match, mass-residual and time-step refinement test.
2. Keep P0 items I002–I007 deferred until signed basis records are available; do not use the screening model for equipment selection before that decision.
3. Close T7.3/T8.2 gaps: `Open JSON` file round-trip and cancel, warnings/error-state layout, A4 landscape print, and full unit test suite (T8.1).
4. Keep test files only in `cas/test/` and keep the archive copy read-only.

<a id="section-8"></a>
## 8. Lessons learned

- The V8A acceptance fixture is easier to verify in an isolated Node VM context than through the full default project; keep the fixture explicit in the test file.
- Browser pointer checks on SVG require live coordinates and scroll state; re-fetch bounding rects and console state after each render.
- Isolating a main span must retain disconnected active consumers visibly; confirm both simulation state (`activeMiss`, `disc`) and rendered warning/margin text.
- The V7.1 HTML line count is 510; stale 502-line references were corrected in active records during this closure.
