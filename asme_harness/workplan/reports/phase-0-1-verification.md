# Phase 0.1 Verification Report — Common UI Specification Split

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.1 | 2026-12-01 | CodeBuddy (AI) | Initial Phase 0.1 verification report. Cross-source audit, requirement ID audit, link check and success checklist. |

**Document ID:** `RPT-AH-0.1-001`  
**Project:** `asme_harness`  
**Status:** ✅ PASS — documentation-level verification only  
**Created:** 2026-12-01  
**Controlling documents:** `AGENTS.md` §13, §16, §24, §29; `WP-AH-001` revision 0.5  
**Related documents:** `UI-CMN-001`, `WP-CMN-001`, `SPEC-AH-001`, `SPEC-AH-002`

## 1. Title and description

This report records the verification of `WP-AH-001` Phase 0.1, the common UI specification split.
Phase 0.1 is a documentation phase. It creates or revises seven files. It creates no code, no
build script, no test file and no harness check.

## 2. Index of content with links

- [Test objective, scope and execution summary](#3-test-objective-scope-and-execution-summary)
- [Test methodology, environment and tools](#4-test-methodology-environment-and-tools)
- [Cross-source audit](#5-cross-source-audit)
- [Requirement ID audit](#6-requirement-id-audit)
- [Test phases, steps, cases and results](#7-test-phases-steps-cases-and-results)
- [Success criteria and checklist](#8-success-criteria-and-checklist)
- [Files archived, modified and version controlled](#9-files-archived-modified-and-version-controlled)
- [Deviations and open items](#10-deviations-and-open-items)
- [Recommendations for future actions](#11-recommendations-for-future-actions)
- [Lessons learned](#12-lessons-learned)

## 3. Test objective, scope and execution summary

**Objective:** Prove that Phase 0.1 delivered the approved split with no overlap, no duplicate
requirement ID, no dangling ID, and no stale reference to a Phase 0.1 artifact.

**Scope:**

| In scope | Out of scope |
|---|---|
| `AGENTS.md`, five controlled documents, this report | Engineering equations and calculation values |
| Document IDs, revisions, requirement IDs, trace rows | HTML source files and the two legacy pages |
| Relative links and document boundary tables | Code execution, build output, harness checks |
| Phase 0.1 task status and approval gate | Phase 1, Phase 2 and Phase 3 implementation |

**Execution summary:** 14 test cases ran. All 14 passed on the final run. The first run of the
relative-link case found two links to this report before the report existed; publishing this report
resolved them. No blocking defect remains.

## 4. Test methodology, environment and tools

| Item | Value |
|---|---|
| Method | Static document audit, pattern search, table shape check, link resolution |
| Environment | Windows, PowerShell, workspace `c:/Users/qinghua.song/DSAI/eng_calculation` |
| Tools | `Select-String`, `Get-Content -Encoding UTF8`, `Group-Object`, `Test-Path`, IDE linter |
| Encoding | UTF-8, explicit on every read |
| Search patterns | Requirement ID patterns, common UI ID patterns, trace-row prefix, unused trace IDs, anchor links and relative links |
| Rules applied | `AGENTS.md` §13 (revision breadth), §24 (3+ source audit), §29 (pattern-defect breadth), §16 (report sections) |

The audit covered seven active Markdown files. Archived Markdown files were read as provenance
only and were not changed.

## 5. Cross-source audit

`AGENTS.md` §24 requires a formal audit when a concept spans 3+ sources. Phase 0.1 document IDs,
file names, revisions and requirement IDs span `AGENTS.md`, `UI-CMN-001`, `WP-CMN-001`,
`SPEC-AH-001`, `SPEC-AH-002`, `WP-AH-001` and this report. That is 3+ sources.

| Concept | Sources checked | Result |
|---|---|---|
| `UI-CMN-001` file name and ID | `AGENTS.md` §3/§18, `UI-CMN-001`, `WP-CMN-001`, `SPEC-AH-001`, `SPEC-AH-002`, `WP-AH-001` | Aligned |
| `SPEC-AH-002` file name and ID | `AGENTS.md` §18, `SPEC-AH-001` §1/§7, `SPEC-AH-002`, `WP-AH-001` | Aligned |
| `AGENTS.md` revision `1.30` | `AGENTS.md` revision table, `WP-AH-001` §3/§7/§8 | Aligned |
| `SPEC-AH-001` revision `0.2` | revision table, §7 pointers, `WP-AH-001` §4/§6.1/§7 | Aligned |
| `WP-AH-001` revision `0.5` | revision table, Phase 0.1 status, §8 | Aligned |
| `Target document` matrix column | `SPEC-AH-001` §2.1/§2.3, `WP-AH-001` §6.2, §7 acceptance | Aligned |
| `ui_help.json` build-only rule | `AGENTS.md` §18, `UI-CMN-001` §3.7, `SPEC-AH-001` §6.4 | Aligned |

Stale-pattern scan result on the final run: **0 stale references to Phase 0.1 artifact IDs, file
names, revisions, trace rows or requirement IDs.** Two findings needed action:

1. `WP-AH-001` §6.2 held seven example trace rows with four unused trace IDs and four target
   strings that did not exist in the master matrix. All were replaced with real rows from
   `SPEC-AH-001` §2.3.
2. Four trace notes in `SPEC-AH-001` §2.3 named old IDs in "never defined" explanations. The notes
   were rewritten so no obsolete ID text remains.

One scan hit was a false positive: `AGENTS.md` §18.4 reads "Spec §8.2 assertion 56". That text
points to the dashboard UI design spec assertion, not to a Phase 0.1 trace row. It was left
unchanged.

## 6. Requirement ID audit

`AGENTS.md` §29 requires a pattern-defect fix to cover every occurrence. The duplicate-ID defect
was found in the whole `SPEC-AH-001` revision 0.1 file before any edit.

| Finding | Count | Fix |
|---|---:|---|
| Duplicate standalone ID definitions | 4 | `REQ-AH-0003` (§3.1/§3.3), `REQ-AH-0106` (§5.1/§5.3), `REQ-AH-0203` (§4.5/§6.3), `REQ-AH-0204` (§6.4/§7.2) |
| New IDs assigned | 5 | `REQ-AH-0011`, `REQ-AH-0132`, `REQ-AH-0222`, `REQ-AH-0223`, `REQ-AH-0307` |
| Dangling IDs in trace rows | 4 | `TR-004`, `TR-006`, `TR-022`, `TR-025` now point at the defining ID or `—` |
| Trace rows with wrong target section or ID | 3 | `TR-018`, `TR-019`, `TR-037` corrected |
| Owner-document register rows | 56 | `SPEC-AH-001` §1.7; `SPEC-AH-002` §4 repeats its 11 rows |

Final measurements:

| Measure | Result |
|---|---|
| Standalone ID definition lines across all active Markdown | 66 (56 `REQ-AH-####` + 10 `UI-CMN-####`) |
| Duplicate ID definitions | 0 |
| Master register rows / duplicate register IDs | 56 / 0 |
| Registered IDs with no definition in their owner document | 0 |
| Defined `REQ-AH-####` IDs absent from the master register | 0 |
| `UI-CMN-####` IDs used / defined | 10 / 10 |
| Master trace matrix rows / column count | 40 / 9 (10 pipe characters per row) |
| Loose root-level UI spec file | 0 |

## 7. Test phases, steps, cases and results

### Phase V1 — Static structure

| Case | Step | Expected | Result |
|---|---|---|---|
| `TC-01` | Check seven Phase 0.1 artifacts exist with the planned revisions | All present | ✅ PASS |
| `TC-02` | Check `AGENTS.md` §1.2 lists `common/`, §3 names both new files, §18 names three controlled UI documents, revision row `1.30` exists | All four edits present | ✅ PASS |
| `TC-03` | Check `UI-CMN-001` §1 forbids a second copy of `AGENTS.md` §18 and §5 records the boundary | Both present | ✅ PASS |
| `TC-04` | Check `SPEC-AH-002` has no equation or data contract and uses `REQ-AH-####` IDs | Boundary holds | ✅ PASS |
| `TC-05` | Check `SPEC-AH-001` §7 and Appendix C are pointers only | No project UI component section remains | ✅ PASS |
| `TC-06` | Check `SPEC-AH-001` §2.3 has a `Target document` column, 40 rows and 9 columns | 40 rows, 10 pipes each | ✅ PASS |

### Phase V2 — ID and register integrity

| Case | Step | Expected | Result |
|---|---|---|---|
| `TC-07` | Group all standalone ID definitions | 0 duplicates | ✅ PASS |
| `TC-08` | Match every register row to a definition in its owner document | 0 missing, 0 unregistered | ✅ PASS |
| `TC-09` | Match every `UI-CMN-####` use to a definition | 0 undefined | ✅ PASS |

### Phase V3 — Cross-source and delivery integrity

| Case | Step | Expected | Result |
|---|---|---|---|
| `TC-10` | Scan active documents for stale Phase 0.1 patterns | 0 stale references | ✅ PASS |
| `TC-11` | Resolve every relative Markdown link | 0 broken links at final run | ✅ PASS |
| `TC-12` | Check for a loose root-level `UI-Spec.md` | 0 files | ✅ PASS |
| `TC-13` | Read IDE diagnostics for all edited files | 0 errors | ✅ PASS |
| `TC-14` | Check Phase 0 scope freeze and the Phase 1 gate | Phase 0 tasks unchanged; Phase 1 needs a new owner instruction | ✅ PASS |

`TC-11` detail: the first scan found two broken links from `WP-AH-001` to
`reports/phase-0-1-verification.md`. The link target is this report, which did not exist at that
point. The final scan after publication shows 0 broken links.

`TC-13` detail: Markdown lint diagnostics were read for `AGENTS.md`, `SPEC-AH-001`,
`SPEC-AH-002`, `UI-CMN-001`, `WP-CMN-001`, `WP-AH-001` and this report. No new error was found.

## 8. Success criteria and checklist

The Phase 0.1 success criteria come from `WP-AH-001` §7.

- [x] No loose root-level `UI-Spec.md` exists.
- [x] `common/common-ui-spec.md` exists with document ID `UI-CMN-001`.
- [x] `SPEC-AH-002` exists under `asme_harness/docs/`.
- [x] `AGENTS.md` is at revision `1.30` and lists `common/` as a shared folder.
- [x] `SPEC-AH-001` revision `0.2` has no project UI component sections.
- [x] All `REQ-AH-####` IDs are unique and have an owner document.
- [x] All `UI-CMN-####` IDs are unique and have an owner document.
- [x] The master source trace matrix has a `Target document` column.
- [x] The cross-source audit finds no stale reference to a Phase 0.1 artifact.
- [x] The Phase 0.1 report exists.
- [x] `T0.6` to `T0.13` are marked complete in `WP-AH-001` revision 0.5.
- [x] Phase 0 task rows are unchanged. No task was added to a completed phase.

**Result:** 12 of 12 checklist items pass. Phase 0.1 is closed.

## 9. Files archived, modified and version controlled

| File | Before | After | Change |
|---|---|---|---|
| `AGENTS.md` | 1.29 | 1.30 | Revision row; §1.2 shared folder table; §3 common UI spec and shared workplan; §18 controlled UI documents |
| `common/common-ui-spec.md` | — | 0.1 | Created. `UI-CMN-001` with 10 requirements and one owner document each |
| `common/workplan/common-ui-spec-workplan.md` | — | 0.1 | Created. `WP-CMN-001` with Phase C0 complete, C1 and C2 planned |
| `asme_harness/docs/ASME_Harness_UI_Spec.md` | — | 0.1 | Created. `SPEC-AH-002` with the project UI sections moved from `SPEC-AH-001` |
| `asme_harness/docs/ASME_Harness_Technical_Spec.md` | 0.1 | 0.2 | Scope narrowed; §1.7 register; §2 matrix rebuilt with `Target document`; §7 and Appendix C become pointers; §9.5 split; §12 hardened |
| `asme_harness/workplan/asme_harness_workplan.md` | 0.4 | 0.5 | Scope and task status updated; §6.2 examples corrected; §4 links and §8 gate updated |
| `asme_harness/workplan/reports/phase-0-1-verification.md` | — | 0.1 | Created. This report |

**Archived files:** none in Phase 0.1. The two Markdown files in
`asme_harness/archive/superseded-workplans/` stay unchanged as provenance. No file was deleted.

**Version control:** every created or revised file has a top-of-file revision table with revision,
date, author and summary. Cross-references to revision numbers were updated in the same edit cycle.

## 10. Deviations and open items

| Item | Status | Note |
|---|---|---|
| `AGENTS.md` §13 asks for an `update_log.md` entry per file revision | Deviation, accepted | No `*_log.md` file exists yet (`AGENTS.md` §27). `WP-AH-001` Phase 0.1 explicitly leaves log creation to Phase 1. Phase 1 must add the three logs and backfill revision entries. |
| `AGENTS.md` §3 and §18 name the inherited `welcome` module and `Dashboard-UI-Design-Spec.md` | Pre-existing, out of scope | These references predate Phase 0.1. They were not introduced by this phase. Phase 1 governance review should decide whether to keep or retire them. |
| Verification links in all three registers are "planned" | Open | No test ID (`TLxxx`) or harness check exists. `WP-AH-001` Phase 1 and `WP-CMN-001` Phase C1 create them. |
| Combined page or separate pages | Open | `WP-AH-001` Phase 2, `T2.1`. |
| CDN removal and the 3D renderer path | Open | `WP-AH-001` Phase 3, `T3.1`. |
| `common/` modules, manifest, build helper and tests | Open | `WP-AH-001` Phase 1, `WP-CMN-001` Phase C1. |

## 11. Recommendations for future actions

1. Start Phase 1 only after a new owner instruction. Keep `T1.1` as the first task.
2. Create `knowledge.json` and the three logs in Phase 1. Backfill the revision entries missing
   from Phases 0 and 0.1.
3. Assign `TLxxx` test IDs to `SPEC-AH-001` §2.3 `Verification link`, §1.7 and both UI registers
   in the same edit cycle that creates the tests.
4. Review the inherited `welcome` and dashboard-spec references in `AGENTS.md` §3 and §18 during
   Phase 1 governance work.
5. Keep the `Target document` column filled for every new trace row. A row without an owner
   document is a blocking defect.
6. Re-run the ID and link checks at each phase closure. Add them to the pipeline harness when
   `harness-pipeline/checks/` exists.

## 12. Lessons learned

- A source trace matrix that has no `Target document` column hides content moves. Adding the
  column exposed three rows with wrong target sections.
- A requirement ID written once as a definition and once as a trace reference is not a duplicate.
  Classify definitions before fixing IDs; the first audit grouped both kinds together.
- Example rows in a workplan become stale when the master matrix changes. The workplan should
  point to the master and mirror only real rows.
- A link check run before the linked file exists gives a false failure. Run it again after
  publication.
- A pattern-defect fix must cover every occurrence. The four dangling IDs and four duplicate
  definitions were all fixed in one edit cycle.
