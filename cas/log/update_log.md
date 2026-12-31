# CAS update log

**CAS-UPDATE-LOG-001** · Revision 1.7 · 2026-12-31 · Project `cas` · Per AGENTS.md §13 and §27

## 0. Metadata

| Field | Value |
|---|---|
| Document ID | CAS-UPDATE-LOG-001 |
| Active log | `cas/log/update_log.md` |
| Entry ID scheme | Sequential `Uxxx` |
| Status date | 2026-12-31 |
| Rule | One entry per controlled file revision; routine edits to the three logs are recorded by their own entries |

## 1. Revision entries

| ID | Date | Issue | Task | Status | File and change | Author | Evidence |
|---|---|---|---|---|---|---|---|
| U001 | 2026-12-30 | I001 | T0.3 | ✅ Done | Archived `cas/Compressed-Air-EPC-Review-and-Development-Plan.md` byte-for-byte to `cas/archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.0.md` (26,369 bytes) before any update | CodeBuddy (AI) | `git status -sb`; byte count match |
| U002 | 2026-12-30 | I001 | T0.3 | ✅ Done | Issued `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.1.md` with document ID, §0.1 revision table, §0.2 linked contents, §15.1 workflow chart and phase register, corrected §6 boundary, and 13 open issues | CodeBuddy (AI) | Workplan v1.1; cross-reference check |
| U003 | 2026-12-30 | I001 | T0.1 | ✅ Done | Created `cas/knowledge.json` with §4 metadata, architecture, data flows, schemas, domain concepts, dependencies, functions, workflows, generated artifacts and active log identification | CodeBuddy (AI) | JSON parse check; §4 field review |
| U004 | 2026-12-31 | I001 | T0.3 | ✅ Done | Archived `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.1.md` byte-for-byte to `cas/archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.1.md` (42,413 bytes) and removed the duplicate from `workplan/` before updating | CodeBuddy (AI) | `cmp` byte match; directory listing |
| U005 | 2026-12-31 | I001 | T0.3 | ✅ Done | Issued `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.2.md`; replaced §2 correction register with a reference to `../log/issue_log.md`; updated §0.1, §0.2, T0.2, T0.3 and T1.1 references | CodeBuddy (AI) | Workplan v1.2; anchor and table check |
| U006 | 2026-12-31 | I001 | T0.1 | ✅ Done | Updated `cas/knowledge.json` active workplan and generated artifacts to v1.2; revision 1.0→1.1 | CodeBuddy (AI) | JSON parse check |
| U007 | 2026-12-31 | I001 | T0.3 | ✅ Done | Archived `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.2.md` byte-for-byte to `cas/archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.2.md` (37,803 bytes) and removed the duplicate from `workplan/` before updating | CodeBuddy (AI) | `cmp` byte match; directory listing |
| U008 | 2026-12-31 | I001 | T0.3 | ✅ Done | Issued `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.3.md` in the requested order: contents, objective, scope, design requirements, workflow, modules and functions, phases, tasks and success criteria, governance, verification evidence, references | CodeBuddy (AI) | Workplan v1.3; anchor and table check |
| U009 | 2026-12-31 | I001 | T0.1 | ✅ Done | Updated `cas/knowledge.json` active workplan and generated artifacts to v1.3; revision 1.1→1.2 | CodeBuddy (AI) | JSON parse check |
| U010 | 2026-12-31 | I001 | T0.3 | ✅ Done | Archived `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.3.md` byte-for-byte to `cas/archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.3.md` and removed the duplicate from `workplan/` before updating | CodeBuddy (AI) | `cmp` byte match; directory listing |
| U011 | 2026-12-31 | I001 | T0.3 | ✅ Done | Issued `cas/workplan/Compressed-Air-EPC-Review-and-Development-Plan-v1.4.md` with numeric phases 0–8, §6.1 phase details only (`Related tasks` before `Status`), §6.2 task status and three test classes (L/E/F), and updated §4.1 workflow chart | CodeBuddy (AI) | Workplan v1.4; anchor, table and chart-task check |
| U012 | 2026-12-31 | I001 | T0.1 | ✅ Done | Updated `cas/knowledge.json` active workplan, archived plans, workflows and known issues to v1.4; revision 1.2→1.3 | CodeBuddy (AI) | JSON parse check |
| U013 | 2026-12-31 | I018/I016 | T4.1/T4.2 | ✅ Done | Fixed `template(k)` to restore node `A`, remove custom tees and clear `P.main`; fixed `teeKey()` keyboard take-off edit and same-slot focus restore; added `modalFocusSelector()` and focus return after page-5 re-render in `Compressed-Air-Designer-v7.html` V7.1 | CodeBuddy (AI) | TL002; 0 browser console errors |
| U014 | 2026-12-31 | I016/I018 | T4.2/T4.1 | ✅ Done | Added `type="button"`, `tabindex="0"`, `role="button"`, `aria-label` and `aria-labelledby` to keyboard/SVG and dialog controls; verified keyboard take-off edit, tee reorder and node move in browser | CodeBuddy (AI) | TL002; `Browser-Verification-Report-V7.1.md` |
| U015 | 2026-12-31 | I017/I022 | T1.3/T7.2 | ✅ Done | Added V7.1 revision header, removed dead `marginX` filter, aligned `v` contract to `[5,7]`, added provenance fields to `addUser()`, `schedule()`, `fields()`, `labels`, `hints` and `validate()` | CodeBuddy (AI) | TL002; 19 consumer columns present |
| U016 | 2026-12-31 | I021 | T7.1 | ✅ Done | Added `traceUnits`, `traceFormula`, `trace()`, `traceSelect()`, `Trace target` select and `Show trace` button in `book()`; `help(k)` calls `trace('b',k)` | CodeBuddy (AI) | TL002; `r.low` trace and focus return |
| U017 | 2026-12-31 | I022 | T7.2 | ✅ Done | Added `valves:0`, `Valves · count`, `datasheets()`, `lineList()`, `testPlan()` and three CSV exports plus print sections in `report()` and `preparePaper()` | CodeBuddy (AI) | TL002; seven downloads and print paper |
| U018 | 2026-12-31 | I001/I015 | T0.3/T8.2 | ✅ Done | Archived v1.4 byte-for-byte to `cas/archive/...-v1.4.md` (58,474 bytes); issued active workplan v1.5; created `cas/workplan/reports/Browser-Verification-Report-V7.1.md`; added TL002 and aligned `issue_log.md`, `knowledge.json` and task statuses | CodeBuddy (AI) | `cmp` byte match; TL002; §13 cross-reference scan |
| U019 | 2026-12-31 | I013 | T4.2 | ✅ Done | Created `cas/test/test_v8a_acceptance.mjs` (Node `node:test` V8A fixture and 4 acceptance cases) and executed browser element checks on V7.1 view `11fc7f` (insert tee, segment select/edit, isolate/reopen, node drag, console) | CodeBuddy (AI) | `node --test` 4/4 pass; TL003; `Phase-4-Verification-Report.md` |
| U020 | 2026-12-31 | I013/I001 | T4.2/T0.3 | ✅ Done | Archived v1.5 byte-for-byte to `cas/archive/...-v1.5.md` (61,715 bytes); issued active workplan v1.6 closing T4.2 and Phase 4; created `cas/workplan/reports/Phase-4-Verification-Report.md`; corrected HTML line count to 510 in workplan, test log and browser report (report rev 1.1); aligned `issue_log.md`, `test_log.md` and `knowledge.json` | CodeBuddy (AI) | `cmp` byte match; TL003; §13 cross-reference scan; JSON parse check |
| U021 | 2026-12-31 | I019 | T5.1 | ✅ Done | Created `cas/test/test_v8b_ring.mjs` (Node `node:test` V8B ring fixture and 5 cases: default ring convergence, symmetric split, closed-leg radial match, loop residuals, isolation/reopen) and executed ring-mode browser L/E checks on V7.1 view `e0faf6` plus trusted keyboard check in headless Chrome (TL004) | CodeBuddy (AI) | `node --test` 5/5 pass; TL004 |
| U022 | 2026-12-31 | I019/I001 | T5.1/T0.3 | ✅ Done | Archived v1.6 byte-for-byte to `cas/archive/...-v1.6.md` (65,228 bytes); issued active workplan v1.7 closing T5.1 and setting Phase 5 to In progress; aligned `test_log.md` (rev 1.3, TL004), `knowledge.json` (rev 1.6) and workplan §§5.4, 6.1, 6.2, 7, 8, 9; I019 remains OPEN for T5.2 | CodeBuddy (AI) | `cmp` byte match; TL004; §13 cross-reference scan; JSON parse check |
| U023 | 2026-12-31 | I019/I001 | T5.1/T0.3 | ✅ Done | Updated `cas/workplan/reports/Browser-Verification-Report-V7.1.md` (rev 1.2: active workplan v1.7 and TL004 ring-mode checks noted) and `cas/workplan/reports/Phase-4-Verification-Report.md` (rev 1.1: alignment-only active reference and historical labels; Phase 4 findings unchanged) | CodeBuddy (AI) | §13 cross-reference scan; no test result changed |
| U024 | 2026-12-31 | I019 | T5.2 | ✅ Done | Updated `cas/Compressed-Air-Designer-v7.html` to V7.2 (667 lines, 183,090 bytes): general multi-boundary nodal Newton solver in `network()`, `simulateMixed()` with sub-step storage integration, optional `p.sources` validation and `sourcePanel()`/`addSource()`/`toggleSource()`, dynamic Penstock/Hopper local receivers behind `b.local` with `localDyn()` table, diagram AUX/LOCAL labels and revised calculation-book text; classic single-source path retained | CodeBuddy (AI) | TL005; default baseline 3,652 rows unchanged |
| U025 | 2026-12-31 | I019 | T5.2 | ✅ Done | Created `cas/test/test_v8b_mixed.mjs` (Node `node:test` V8B mixed/local fixture and 7 cases) and executed mixed-mode browser L/E checks on V7.2 via headless Chrome/CDP (source add/pointer/keyboard toggle, Isolate/Reopen, local coupling pointer/keyboard toggle, 1080/760 layout) | CodeBuddy (AI) | `node --test` 7/7; all suites 16/16; TL005 |
| U026 | 2026-12-31 | I019/I001 | T5.2/T0.3 | ✅ Done | Archived v1.7 byte-for-byte to `cas/archive/...-v1.7.md` (68,672 bytes); issued active workplan v1.8 closing T5.2 and Phase 5; created `cas/workplan/reports/Phase-5-Verification-Report.md`; aligned `test_log.md` (rev 1.4, TL005), `issue_log.md` (rev 1.5, I019 ALIGNED, 7 OPEN/8 ALIGNED), `knowledge.json` (rev 1.7, HTML V7.2, workplan v1.8) and workplan §§5.4, 6.1, 6.2, 7, 8, 9 | CodeBuddy (AI) | `cmp` byte match; TL005; §13 cross-reference scan; JSON parse check |
| U027 | 2026-12-31 | I019/I001 | T5.2/T0.3 | ✅ Done | Updated historical reports for active workplan v1.8: `Browser-Verification-Report-V7.1.md` (rev 1.3, V7.2 supersedes V7.1 note) and `Phase-4-Verification-Report.md` (rev 1.2, active workplan reference); no test result changed | CodeBuddy (AI) | §13 cross-reference scan; anchors and table check |

## 2. Cross-reference check (§26.9 Rule 3)

Every `Uxxx` marked Done references at least one `Ixxx` and one `T{phase}.{seq}`:
- U001 → I001, T0.3
- U002 → I001, T0.3
- U003 → I001, T0.1
- U004 → I001, T0.3
- U005 → I001, T0.3
- U006 → I001, T0.1
- U007 → I001, T0.3
- U008 → I001, T0.3
- U009 → I001, T0.1
- U010 → I001, T0.3
- U011 → I001, T0.3
- U012 → I001, T0.1
- U013 → I018/I016, T4.1/T4.2
- U014 → I016/I018, T4.2/T4.1
- U015 → I017/I022, T1.3/T7.2
- U016 → I021, T7.1
- U017 → I022, T7.2
- U018 → I001/I015, T0.3/T8.2
- U019 → I013, T4.2
- U020 → I013/I001, T4.2/T0.3
- U021 → I019, T5.1
- U022 → I019/I001, T5.1/T0.3
- U023 → I019/I001, T5.1/T0.3
- U024 → I019, T5.2
- U025 → I019, T5.2
- U026 → I019/I001, T5.2/T0.3
- U027 → I019/I001, T5.2/T0.3

The three logs in `cas/log/` hold their own entries and are not logged here, per §27.
