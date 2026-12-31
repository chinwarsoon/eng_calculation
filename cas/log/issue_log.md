# CAS issue log

**CAS-ISSUE-LOG-001** · Revision 1.5 · 2026-12-31 · Project `cas` · Active canonical log per AGENTS.md §26.12

## 0. Metadata

| Field | Value |
|---|---|
| Document ID | CAS-ISSUE-LOG-001 |
| Active log | `cas/log/issue_log.md` |
| ID scheme | Project-wide sequential `Ixxx`; no gaps |
| Format | Canonical nine-field table per §26.2 |
| Status date | 2026-12-31 |
| Governing rules | AGENTS.md §§26.1–26.14, §27 |
| Baseline source | `archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.0.md` §2 correction register |

## 1. Legend

Status codes per §26.3. The code is authoritative; the display marker is presentation only.

| Code | Marker | Meaning |
|---|---|---|
| OPEN | 🔴 | Not yet addressed; active in queue |
| IN_PROGRESS | ⏳ | Approved work is in progress |
| DEFERRED | ⏸️ | Moved to a future phase with rationale |
| DEFERRED_STUDY | 🔷 | More investigation required before a decision |
| DEFERRED_REVIEW | 🔶 | Requires discussion or review before action |
| WONT_IMPLEMENT | ⛔ | Explicitly rejected or out of scope |
| OPEN_PARTIAL | 🟠 | Partial progress exists; closure criteria remain |
| APPROVED | 🟢 | Tasks defined and approved; implementation not started |
| RESOLVED | ✅ | Fix implemented and verified |
| ALIGNED | 📐 | Resolved and required workplan or documentation synchronized |

Severity markers per §26.4: 🔴 Critical, 🟠 High, 🟡 Medium, 🟢 Low, 🔷 Deferred.

## 2. Status summary

| Code | Count |
|---|---:|
| OPEN | 7 |
| IN_PROGRESS | 0 |
| DEFERRED | 6 |
| DEFERRED_STUDY | 0 |
| DEFERRED_REVIEW | 0 |
| WONT_IMPLEMENT | 0 |
| OPEN_PARTIAL | 1 |
| APPROVED | 0 |
| RESOLVED | 0 |
| ALIGNED | 8 |
| **Grand total** | **22** |

## 3. Priority resolution sequence

Resolve in this order. P0 items control Phase 1 basis freeze (plan §4.2).

| Group | Count | Issue IDs |
|---|---:|---|
| P0 · Basis and event contradiction | 6 | I002, I003, I004, I005, I006, I007 |
| P1 · Register, sizing and portal defect | 6 | I008, I009, I010, I011, I012, I013 |
| P2 · Editor and export defect | 1 | I014 |
| Governance and verification | 9 | I001, I015, I016, I017, I018, I019, I020, I021, I022 |
| **Total** | **22** | I001 through I022 |

## 4. Issue table

| ID | Date | Phase | Severity | Title | Description | Status | Tasks | Resolution |
|---|---|---|---|---|---|---|---|---|
| I001 | 2026-12-30 | 0 | 🟡 Medium | CAS governance records absent and §6 scope claim stale | `cas/` had only two files; §7 folders, `knowledge.json`, three logs, revision metadata and `workplan/` were absent. Plan §6 denied a network solver, editable tag database and project persistence, while `Compressed-Air-Designer-v7.html` implements all three. Sources checked under §24: plan §4, plan §6, HTML header `V7.1`, HTML code lines 1–510. | ALIGNED 📐 | T0.1/T0.2/T0.3/T0.4 | Updates: U001–U027 — Tests: TL001/TL002/TL003/TL004/TL005 — Close: Created §7 folders, knowledge base, three logs, verification reports and active plan v1.8; corrected §6 boundary; consolidated all issue details in this log; reordered the plan and integrated numeric phases 0–8 per owner instruction; aligned HTML V7.1/V7.2 and record statuses — Workplan: Compressed-Air-EPC-Review-and-Development-Plan-v1.0→v1.8 |
| I002 | 2026-12-30 | 1 | 🔴 Critical | Receiver minimum pressure basis conflict | Plan §2 P0 item 1. Sheet III B24/B34/B44 and B53 use 6.05 barg for receiver minimum and cut-in. Notes say 6 barg plus 0.5 bar in two locations. 6.05 implies 0.05 bar loss; 6.50 applies only if 0.50 applies. Starting at the floor leaves zero usable reserve. | DEFERRED ⏸️ | — | Deferred 2026-12-31 by owner instruction to complete HTML page design first; Phase 1 basis freeze remains blocked until signed values and owners are recorded. |
| I003 | 2026-12-30 | 1 | 🔴 Critical | Integrity test volume, duration and pipe size conflict | Plan §2 P0 item 2. Sheet VI B16 divides 7.932 m³ by 120 s, labels it Nm³/min and feeds the peak model as Nm³/s. B15 counts 11.847 Nm³ per test. B9 uses 3.4 m and 103 mm ID while the note cites 17 m and DN150. Closed atmospheric fill needs 3.915 Nm³ or 32.62 NL/s. Full displacement needs 11.847 Nm³ or 98.72 NL/s. | DEFERRED ⏸️ | — | Deferred 2026-12-31 by owner instruction to complete HTML page design first; Phase 1 basis freeze remains blocked until signed values and owners are recorded. |
| I004 | 2026-12-30 | 1 | 🔴 Critical | Ejector assembly count and motive flow conflict | Plan §2 P0 item 3. Sheet VII B8:B29, XI rows 59, 85, 108–127 and IV D:E include ×5, ×10, two sets of four and two sets of six. Flow is 8 × 1.75 NL/s. B22 multiplies by two again. Data mention 0.5, 0.55 and 0.6 MPa. Vendor must state assembly, gauge basis, motive flow and evacuation curves. | DEFERRED ⏸️ | — | Deferred 2026-12-31 by owner instruction to complete HTML page design first; Phase 1 basis freeze remains blocked until signed values and owners are recorded. |
| I005 | 2026-12-30 | 1 | 🔴 Critical | Relaxation and drained priming acceptance times conflict | Plan §2 P0 item 4. Sheet VII B14:B20 and XI B114:B115/B127 give 103.3 s evacuation, 206.6 s priming and 480.3 s drained priming beside 60, 90 and 150 s statements. Filename suggests 300 s. Daily and peak schedules differ. Do not infer a contractual limit from a filename. | DEFERRED ⏸️ | — | Deferred 2026-12-31 by owner instruction to complete HTML page design first; Phase 1 basis freeze remains blocked until signed values and owners are recorded. |
| I006 | 2026-12-30 | 1 | 🔴 Critical | Valve and hopper gate stroke count conflict | Plan §2 P0 item 5. Sheet III B21:B48, I L14 and IX D8:D13 use valves only in the main formula. Hopper sums four gate strokes then multiplies by two. Narrative calls for two gates and two full cycles. Define isolation boundaries and simultaneous tags. | DEFERRED ⏸️ | — | Deferred 2026-12-31 by owner instruction to complete HTML page design first; Phase 1 basis freeze remains blocked until signed values and owners are recorded. |
| I007 | 2026-12-30 | 1 | 🔴 Critical | Dryer selection and gross supply credit conflict | Plan §2 P0 item 6. Sheet II C7:C8, III B17 and IV J fix two 3 Nm³/min dryers. The model credits gross capacity and manually switches supply, with one-second interruptions at 949 and 1309 s. Obtain net delivery, purge schedule, pressure drop and delay from the package vendor. | DEFERRED ⏸️ | — | Deferred 2026-12-31 by owner instruction to complete HTML page design first; Phase 1 basis freeze remains blocked until signed values and owners are recorded. |
| I008 | 2026-12-30 | 1 | 🟡 Medium | Actuator direction and N160 side formula defect | Plan §2 P1 item 7. Sheet V PG 1 D:F and PG 2 F6:I164 mix stroke volume and time average directions. Extra 12 actuators are included in totals. N160 has broken references in a side calculation outside the direct total. | OPEN 🔴 | — | — |
| I009 | 2026-12-30 | 3 | 🟡 Medium | Cylinder bore basis and pressure heading conflict | Plan §2 P1 item 8. Sheet VIII I9/B13/D16 uses calculated minimum bore to drive consumption. Headings mix 4 and 5 barg. Use purchased bore, rod, stroke, dead volume and guaranteed thrust at minimum inlet pressure. | OPEN 🔴 | — | — |
| I010 | 2026-12-30 | 2 | 🟡 Medium | Auto sampler unit conversion and F13 summation | Plan §2 P1 item 9. Sheet X D9:G9 and F13 use 1.27 L/cycle numerically as 1.27 m³/h. F13 sums two loads despite the one-at-a-time note. At 5 units × 20 cycles/day × 1.27 L the result is 0.127 m³/day on the stated basis, about 0.754 Nm³/day at 5 barg. | OPEN 🔴 | — | — |
| I011 | 2026-12-30 | 3 | 🟡 Medium | Compressor cycling method | Plan §2 P1 item 10. Sheet III B51:B56 uses 1.208 cycles/h with one vessel and average demand. Ideal start/stop at half capacity gives 1.558 cycles/h. Separate motor starts, unloads and VSD operation. | OPEN 🔴 | — | — |
| I012 | 2026-12-30 | 1 | 🟡 Medium | Portal example points and equipment count conflict | Plan §2 P1 item 11. Portal v3 state and calcPoint give 560 Nm³/h example points versus 72 Nm³/h duty rating on the same basis. Portal shows two wet plus one main receiver; workbook lists two main and two local vessels. Keep demonstration points outside project data. | OPEN 🔴 | — | — |
| I013 | 2026-12-30 | 4 | 🟡 Medium | Portal pipe model and status rule defect | Plan §2 P1 item 12. Portal v3 calcPoint and renderLoop use independent pipe runs, fixed Darcy factor 0.022, nominal fallback ID, constant pressure and approximate density. Duty changes graphics only. Status uses velocity alone. Require ID and roughness by pipe class and solve shared segments and end pressure. | ALIGNED 📐 | T4.2 | HTML V7.1 `network()` solves shared segments from bore, roughness and fitting K with one-second end pressures; `hydraulic()` reports Closed/Isolated/Invalid/Idle/Flow instead of a velocity-only status. Node suite `test/test_v8a_acceptance.mjs` passes 4/4 (60/50/30 NL/s; 40/30/30 with B unavailable; 10 NL/s with B and C disconnected; capped stub zero flow and MTO length); browser isolate/reopen shows disconnected active tags as Unavailable and zero console errors. Verified by TL003 — Updates: U019/U020 — Workplan: v1.6 |
| I014 | 2026-12-30 | 7 | 🟢 Low | Portal editor paths and online export dependency | Plan §2 P2 item 13. Portal v3 renderEditor and export expose two editor paths across nine tabs. Zero values can be replaced by defaults. Export includes three input sheets and depends on online SheetJS. Implement one path, safe text rendering, offline persistence and round-trip import. | OPEN 🔴 | — | — |
| I015 | 2026-12-30 | 8 | 🟠 High | Browser layout, element physical operation, print and download checks missing | AGENTS.md §18.2 and plan §3.4. Node execution verifies embedded calculation logic only (TL001). Browser page layout, element physical operation, keyboard focus order, printing, JSON save and CSV download of v7 HTML are unverified. No unit test files exist. | OPEN_PARTIAL 🟠 | T7.3/T8.2 | TL002 and `reports/Browser-Verification-Report-V7.1.md`: 10 pages at 1080 and 760 with zero document overflow; keyboard paths, templates, trace, seven downloads and Print / PDF pass; 0 console errors. TL003 adds the T4.2 V8A acceptance suite (4/4); TL004/TL005 add V8B ring and mixed/local suites (combined 16/16 on V7.2) and V7.2 mixed-control/layout checks. Remaining: `Open JSON` file round trip, warnings/error-state layout, A4 landscape print, full V7.2 ten-tab layout regression and full unit test suite (T7.3/T8.2). |
| I016 | 2026-12-30 | 8 | 🟡 Medium | No keyboard path for diagram reorder and node drag | AGENTS.md §18.2. `teeDown`, `teeMove`, `teeUp`, `mapDown`, `mapMove` and `mapUp` in v7 HTML use pointer events only. Keyboard users cannot reorder take-offs or place nodes. | ALIGNED 📐 | T4.2/T8.2 | Added `teeKey()` and `mapKey()` on `#netMap`, `tabindex="0"`, `role="button"` and `aria-label` on take-off cards, tee handles and free-diagram nodes; fixed keyboard take-off `TypeError` and modal focus return with `modalFocusSelector()`. Verified by TL002 — Updates: U013/U014/U018 — Workplan: v1.5 |
| I017 | 2026-12-30 | 1 | 🟢 Low | Dead validation filter, version check and revision metadata | AGENTS.md §13. HTML line 168 filters out a nonexistent `marginX` field. Line 165 checks `p.v!==5` while header states `V7.0`. The HTML has no revision metadata block with date, author and summary. | ALIGNED 📐 | T1.3 | Removed dead `marginX` filter; version check now accepts `[5,7]`; added V7.1 revision header with date, author and summary; `originalInputs()` returns `v:7`. Verified by TL002 — Updates: U015/U018 — Workplan: v1.5 |
| I018 | 2026-12-31 | 4 | 🟠 High | Example layout template buttons fail in default project | Physical check of `Compressed-Air-Designer-v7.html` line 391. `template(k)` assigns `P.p=pipes(k)` without removing `P.main` and without restoring node `A` dropped by `makeMain()`. From the default header it throws `Invalid header or branch connection.`; after `manual()` it throws `Check endpoints and dimensions of P1`. All five template buttons fail. | ALIGNED 📐 | T4.1 | `template(k)` restores node `A` when absent, removes custom tees, clears `P.main`, then assigns `P.p=pipes(k)`. All five templates produce 6/7/6/8/6 pipes and 0/1/0/2/0 loops with zero alerts in node and browser checks (TL002). Two keyboard/focus defects found during E-check were also fixed — Updates: U013/U014/U018 — Workplan: v1.5 |
| I019 | 2026-12-31 | 5 | 🟠 High | Mixed networks, multiple sources and local receiver coupling absent | Plan §3.3 V8B and §4.2 Phase 5. `book()` states one dry receiver source and steady snapshots. No multiple independent sources, no local receiver recharge in the dynamic integration, and no V8B acceptance test or mass-residual and time-step refinement evidence. | ALIGNED 📐 | T5.2 | HTML V7.2 adds a general nodal Newton network solver for loops and multiple fixed-pressure boundaries, optional `p.sources` auxiliary feeds with On/Off switch and pressure/name/node fields, and dynamic Penstock/Hopper local receivers behind `b.local` with node-level supply/recharge and floor handling. Node suite `test/test_v8b_mixed.mjs` passes 7/7 (mixed ring/cross-tie+aux source, source switch/isolation, isolated local supply, connected recharge without double counting, floor visibility, substep refinement, validation/JSON round trip); combined suites 16/16 on V7.2; default classic baseline remains 3,652 valid rows with 5.188513 barg min at 208 s. Browser TL005 confirms pointer/keyboard source toggle and local coupling toggle, Isolate/Reopen, 1080/760 mixed diagram layout, zero alerts/runtime errors. T5.1 ring evidence (TL004) remains valid. I019 ALIGNED — Updates: U024/U025/U026 — Tests: TL005 — Workplan: v1.8; `reports/Phase-5-Verification-Report.md` |
| I020 | 2026-12-31 | 6 | 🟠 High | Failure case library and PLC interlock model absent | Plan §2.4 and §4.2 Phase 6. Seven sensitivity presets exist, but no structured case library for duty trip with standby delay, dryer regeneration with dirty filters, power loss with emergency strokes, or repeated periods until starting inventory is sustainable. | OPEN 🔴 | T6.1 | — |
| I021 | 2026-12-31 | 7 | 🟡 Medium | Calculation book lacks per-input traceability | Plan §5.1 page 08. `book()` and `formulas()` show eight fixed formulas only. Clicking any input or result does not show definition, source, selection guidance, formula, substitution, units, criterion, status and return link. | ALIGNED 📐 | T7.1 | Added `traceUnits`, `traceFormula`, `trace()`, `traceSelect()`, `Trace target` select and `Show trace` button in `book()`; `help(k)` calls `trace('b',k)`. Trace modal shows Definition, Source, Formula, Substitution, Units, Result, Criterion, Status and Return. Verified by TL002 with `r.low` = 5.18851 barg FAIL and focus return — Updates: U016/U018 — Workplan: v1.5 |
| I022 | 2026-12-31 | 7 | 🟡 Medium | Datasheets, fitting and valve counts and test plan absent | Plan §5.1 page 09 and §4.2 Phase 7. `mto()` lists segments with ID, length, K and maximum velocity but no fitting or valve counts. `report()` exports JSON, CSV and print only; no datasheets, line list or test plan. | ALIGNED 📐 | T7.2 | Added `valves:0` to `pipes()`/`pipe7()`, `Valves · count` in `lineEditor()`, and `datasheets()`, `lineList()`, `testPlan()` in `report()` and `preparePaper()` with three additional CSV downloads. Verified by TL002 — Updates: U017/U018 — Workplan: v1.5 |
