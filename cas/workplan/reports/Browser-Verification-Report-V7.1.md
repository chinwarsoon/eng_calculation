# CAS browser verification report · Airworks V7.1

**CAS-VERIFY-001** · Revision 1.3 · 2026-12-31 · Project `cas` · Per AGENTS.md §18.2 and §21

## 0. Metadata

| Field | Value |
|---|---|
| Document ID | CAS-VERIFY-001 |
| Deliverable under test | `cas/Compressed-Air-Designer-v7.html` (V7.1, 510 lines, 167,111 bytes) |
| Workplan | `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.8.md` |
| Revision note | 1.0 initial report; 1.1 corrects deliverable line count 502→510 and notes the T4.2 V8A acceptance suite (TL003); 1.2 updates the active workplan reference to v1.7 and notes the T5.1 ring-mode browser checks (TL004); 1.3 updates the active workplan reference to v1.8 and notes that V7.2 supersedes V7.1 (Phase 5 report). No V7.1 test result changed. |
| Test classes | L = page layout, E = element physical operation, F = function test (§6.3) |
| Test log entries | `cas/log/test_log.md` TL002 (this report) and TL004 (T5.1 ring-mode checks on the same V7.1 deliverable) |
| Environment | IDE built-in Chromium browser (view `ea2941`); local HTTP server `python -m http.server 8765 --bind 127.0.0.1 --directory cas`; Node v20.18.0 VM harness; 2026-12-31 |

## 1. Result summary

| Class | Result | Evidence |
|---|---|---|
| L · Page layout | ✅ Pass | All 10 pages at 1080 px and 760 px viewport: `documentElement.scrollWidth <= clientWidth` on every page; wide tables and diagrams confined to reachable horizontal `.scroll` containers. No console errors. |
| E · Element physical operation | ✅ Pass after two defect fixes | Keyboard tee reorder, keyboard take-off edit, keyboard node move, modal focus and return, all five template buttons, trace modal and Return, seven download buttons, and Print / PDF all operated. |
| F · Function test | ✅ Pass | Five templates valid with 0, 1, 0, 2, 0 independent loops and 6, 7, 6, 8, 6 pipes; trace formula and substitution; provenance columns and revision metadata; 7 exports with correct MIME types and filenames; print paper contains datasheets, line list and test plan; `validate(initial())` OK. |

Browser console: 0 errors after the final two fixes (2 errors observed during E-check before the fixes; see §3).

T5.1 ring-mode checks on the same V7.1 deliverable are recorded in `cas/log/test_log.md` TL004; the HTML deliverable was unchanged.

## 2. Detailed evidence

### 2.1 L · Page layout

| Viewport | Pages checked | Document overflow | Horizontal containers |
|---|---|---|---|
| 1080 × 800 | 00–09 | None (`scrollWidth = clientWidth` on all 10) | 0–6 per page; all within `main` |
| 760 × 800 | 00–09 | None | 0–4 per page; all reachable by horizontal scroll |

Visual screenshot at 760 px confirmed header, horizontal navigation, KPI cards and chart area without page clipping.

### 2.2 E · Element physical operation

| Operation | Method | Observed result |
|---|---|---|
| Keyboard tee reorder | Focus `Tee 1 of 5`, press `ArrowRight`, then `ArrowLeft` | `P.main.order` `[B,C,D,E,F]` → `[C,B,D,E,F]` → `[B,C,D,E,F]`; focus followed the tee handle to `data-slot="1"` and back to `data-slot="0"`. |
| Keyboard take-off edit | Focus `Take-off 1 Valves`, press `Enter` | Modal opened with `Edit point · B`; focus moved to `#pt_name`; `modalReturnSel` `#netMap [data-slot="0"][data-user]`. Closing via `Close` returned focus to the same take-off card after re-render. |
| Keyboard node move | `manual()` → focus `Node S Source` → `ArrowRight` | `P.n[S].x` 45 → 53; focus remained on `Node S Source; arrow keys move, Enter edits`. |
| Keyboard node edit | `Enter` on `Node S Source` | Modal opened; close returned focus to `Node S Source`. |
| Template buttons | Expand `Replace piping with an example layout`; click all five buttons | Branched 6 pipes / 0 loops; Ring + spurs 7 / 1; Dedicated 6 / 0; Interconnected 8 / 2; Dead-end header 6 / 0. All `valid = true`, `alerts = []`. |
| Trace modal | `07 Calculation book` → `Trace target = Lowest receiver pressure` → `Show trace` | Modal showed Definition, Source, Formula, Substitution, Units (`barg`), Result (`5.18851`), Criterion (`>= floor 6.05`), Status (`FAIL`) and Return. `Return` restored focus to `Show trace`. |
| Download buttons | `08 Reports & MTO`, all seven buttons | `Airworks-project.json` (56,424 B, `application/json`), `Airworks-Consumers.csv` (29,736 B), `Airworks-Lines.csv` (980 B), `Airworks-Datasheets.csv` (728 B), `Airworks-LineList.csv` (851 B), `Airworks-TestPlan.csv` (690 B), `Airworks-Simulation.csv` (444,584 B), all `text/csv`. |
| Print / PDF | Header `Print / PDF` with `window.print` stubbed | `print()` called once; `#paper` 197,286 chars with `Airworks v7.1`, `Equipment datasheets`, `Line list with fittings and valves`, `Verification test plan`. |

### 2.3 F · Function test

- Node v20.18.0 VM harness on the final HTML: all five templates `valid: true` with zero alerts; `trace` and `traceSelect` present; `datasheets()` 6 rows; `lineList()` 7 rows on template 4 (11 rows on initial project); `testPlan()` 4 rows; all 10 pages render; `preparePaper()` 189,911 chars; `modalFocusSelector` present; `validate(initial())` OK.
- `02 Consumers` physical table: 19 columns; Drawing, Vendor ref, Uncertainty, Owner and Status all present. Project metadata `doc`, `rev`, `by`, `checker`, `remarks` present.
- `05 Piping network` physical table: `Valves · count` column present.
- Replay baseline unchanged from TL001: minimum 5.18851 barg at 208 s; max absolute error 4.991e-8 bar over 3,652 values.

## 3. Defects found and fixed during verification

1. **I018-a · Keyboard take-off edit `TypeError`** (HTML line 443). `teeKey` passed `P.main.order[i]` (a string ID) to `pointForm`, which expects a node object; pressing `Enter` on a take-off threw `TypeError: Cannot read properties of null (reading 'x')`. Fixed to `pointForm(null, P.n.find(n => n.id === P.main.order[i]))`. Focus restore after `moveTee` was also refined to select the same slot control type (`[data-user]` or `:not([data-user])`).
2. **I018-b · Modal focus return lost after page-5 re-render** (HTML line 252). `openModal` stored `document.activeElement` and restored it before `render()`, which destroyed the SVG control. Fixed with `modalFocusSelector()` and a `close` handler that re-renders first, then restores focus by selector (`data-slot`, `data-node`, `id`, or `aria-label`). Modal focus now prefers `#pointForm input, #pointForm select`.

Both fixes were re-verified in the browser with zero console errors.

## 4. Uncovered scope

- Vendor basis reconciliation and P0 engineering decisions I002–I007 remain deferred by owner instruction; the HTML calculation values are not approved plant selections.
- JSON round-trip import (`Open JSON`) with a saved file, and independent checker sign-off, belong to Phase 8 (T8.2/T8.3).
- Full unit test suite beyond the T4.2 V8A acceptance suite (`test/test_v8a_acceptance.mjs`, TL003) is not created; scheduled under T8.1/T8.2.
