# ASME Harness Engineering Workplan — Phase 0, Phase 0.1, and Phase 1 to Phase 3

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.5 | 2026-12-01 | CodeBuddy (AI) | Phase 0.1 complete. `AGENTS.md` revision 1.30, `UI-CMN-001`, `WP-CMN-001`, `SPEC-AH-002` and `SPEC-AH-001` revision 0.2 delivered. Requirement IDs and cross-references corrected. Phase 0.1 report published. Phase 1 waits for a new owner instruction. |
| 0.6 | 2026-12-03 | opencode (AI) | T1.1 complete. Required lowercase folders created in `asme_harness`. T1.2 to T1.8 remain planned. |
| 0.7 | 2026-12-03 | opencode (AI) | Phase 1 scope revised to a project-neutral common module catalogue. Phase 1 tasks renumbered in execution order. Controlled documents updated in the same edit cycle. |
| 0.4 | 2026-12-01 | CodeBuddy (AI) | Common UI spec review decisions recorded. Phase 0.1 added as a follow-up phase. `common/common-ui-spec.md` and `SPEC-AH-002` planned. No spec or `AGENTS.md` edits made. |
| 0.3 | 2026-12-01 | CodeBuddy (AI) | Phase 0 complete. Owner approval recorded. `SPEC-AH-001` created with subject-based merge, source trace matrix, and revised schedule and readiness. |
| 0.2 | 2026-12-01 | CodeBuddy (AI) | Review decisions recorded: one technical spec under `docs/`, subject-based merge, archived files unchanged, revised schedule and readiness, source trace matrix, and approved token and `ui_help.json` rules. |
| 0.1 | 2026-12-01 | CodeBuddy (AI) | Draft created for review. Two source Markdown files moved to `archive/superseded-workplans/`. Workplan folder and this workplan added. No implementation started. |

**Document ID:** `WP-AH-001`  
**Project:** `asme_harness`  
**Status:** 🟢 APPROVED — Phase 0 and Phase 0.1 complete; Phase 1 approved; T1.1 complete; T1.2 to T1.14 planned  
**Created:** 2026-12-01  
**Last revised:** 2026-12-03  
**Approval gate:** Phase 0, Phase 0.1 and Phase 1 planning are approved. The owner approved T1.1 on 2026-12-03 with "proceed t1.1 now" and approved the revised Phase 1 scope with "agreed, revise workplan for phase 1 now". Execute T1.2 to T1.14 in the order shown. Phase 2 and Phase 3 still need a new owner instruction.

## 1. Title and description

This workplan controls the reorganization and future build of `asme_harness`. The project holds standalone interactive engineering pages. The first two source documents are now archived. This workplan replaces them as the active planning document.

The main change is to move from loose HTML files to a source/build/dist structure. Shared design code lives in the repo-level `common/` folder. Each delivered page is a single standalone HTML with no runtime dependency.

## 2. Object

1. Preserve the two existing engineering workplans in `archive/`.
2. Define one active workplan that follows `AGENTS.md` §15.
3. Separate source, build output, tests, logs, documentation, and workplans.
4. Use one Node build script to inline common modules, tokens, data, help text, and engines.
5. Keep the delivered HTML standalone from `file://`.
6. Add layout and pipeline harness checks before release.
7. Keep the current configurator CDN issue visible until it is resolved.
8. Create one technical spec under `docs/` from a subject-based merge of the two archived files.
9. Keep the technical spec and this workplan separate. The spec controls technical requirements. This workplan controls tasks, status, and schedule.
10. Revise schedule and readiness in both the technical spec and this workplan.
11. Use a source trace matrix so every archived technical detail has a target and disposition.
12. Store general UI rules in `common/common-ui-spec.md`.
13. Keep project UI details in `asme_harness/docs/ASME_Harness_UI_Spec.md`.
14. Use `UI-CMN-####` IDs for common UI requirements.

## 3. Scope summary

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| `S-01` | Move two source Markdown files to `archive/superseded-workplans/` | Migration | ✅ COMPLETE | Phase 0 |
| `S-02` | Create `workplan/` and this active workplan | Governance | ✅ COMPLETE | Phase 0 |
| `S-03` | Create the remaining `common/` files, root `config/`, and harness folders | Architecture | 🔷 PLANNED | Phase 1 |
| `S-04` | Define one Node build script that emits standalone HTML | Build | 🔷 PLANNED | Phase 1 |
| `S-05` | Inline `ui_help.json`, project data, tokens, components, and engines at build time | Build | 🔷 PLANNED | Phase 1 |
| `S-06` | Decide combined page or separate standalone pages | Architecture | 🔷 PLANNED | Phase 2 |
| `S-07` | Extract configuration engine and calculation engine as separate source modules | Code | 🔷 PLANNED | Phase 2 |
| `S-08` | Apply Rev B governance and validation scope | Engineering | 🔷 PLANNED | Phase 2 |
| `S-09` | Make the AWWA M11 configurator standalone | Code | 🔷 PLANNED | Phase 3 |
| `S-10` | Create `knowledge.json` and the three project logs | Governance | 🔷 PLANNED | Phase 1 |
| `S-11` | Add layout and pipeline harness checks | Verification | 🔷 PLANNED | Phase 1 |
| `S-12` | Create one combined technical spec under `docs/` | Documentation | ✅ COMPLETE | Phase 0 |
| `S-13` | Include a source trace matrix in the technical spec | Governance | ✅ COMPLETE | Phase 0 |
| `S-14` | Revise schedule and readiness in the technical spec and this workplan | Governance | ✅ COMPLETE | Phase 0 |
| `S-15` | Keep spec and workplan boundaries free of overlap and conflict | Governance | ✅ COMPLETE | Phase 0 |
| `S-16` | Use repository-level `common/` for the general UI spec | Governance | ✅ COMPLETE | Phase 0.1 |
| `S-17` | Use `common-ui-spec.md` as the common UI spec file name | Documentation | ✅ COMPLETE | Phase 0.1 |
| `S-18` | Create `common/common-ui-spec.md` with document ID `UI-CMN-001` | Documentation | ✅ COMPLETE | Phase 0.1 |
| `S-19` | Create `asme_harness/docs/ASME_Harness_UI_Spec.md` with document ID `SPEC-AH-002` | Documentation | ✅ COMPLETE | Phase 0.1 |
| `S-20` | Split common UI content from project UI content | Documentation | ✅ COMPLETE | Phase 0.1 |
| `S-21` | Use `UI-CMN-####` IDs and fix duplicate `REQ-AH-####` IDs | Governance | ✅ COMPLETE | Phase 0.1 |
| `S-22` | Update `AGENTS.md` to revision `1.30` and fix cross-references | Governance | ✅ COMPLETE | Phase 0.1 |
| `S-23` | Keep no loose root-level `UI-Spec.md` | Governance | ✅ COMPLETE | Phase 0.1 |
| `S-24` | Add Phase 0.1 as a follow-up phase | Governance | ✅ COMPLETE | Phase 0.1 |

## 4. Index of content with links

**Archived source documents**

- [fa_gusset_tie_rod_calculation_workplan.md](<../archive/superseded-workplans/fa_gusset_tie_rod_calculation_workplan.md>)
- [workplan improvement.md](<../archive/superseded-workplans/workplan improvement.md>)

**Active controlled specifications**

- [AGENTS.md](<../../AGENTS.md>) — revision 1.31
- [ASME_Harness_Technical_Spec.md](<../docs/ASME_Harness_Technical_Spec.md>) — `SPEC-AH-001` revision 0.3
- [ASME_Harness_UI_Spec.md](<../docs/ASME_Harness_UI_Spec.md>) — `SPEC-AH-002` revision 0.2
- [common-ui-spec.md](<../../common/common-ui-spec.md>) — `UI-CMN-001` revision 0.2
- [common-ui-spec-workplan.md](<../../common/workplan/common-ui-spec-workplan.md>) — `WP-CMN-001` revision 0.2

**Phase reports**

- [phase-0-1-verification.md](<reports/phase-0-1-verification.md>) — `RPT-AH-0.1-001`

**Sections in this workplan**

- [Title and description](#1-title-and-description)
- [Object](#2-object)
- [Scope summary](#3-scope-summary)
- [Dependencies with other tasks](#5-dependencies-with-other-tasks)
- [Evaluation and alignment with existing architecture](#6-evaluation-and-alignment-with-existing-architecture)
- [Spec and workplan boundary](#61-spec-and-workplan-boundary)
- [Source trace matrix](#62-source-trace-matrix)
- [Schedule and readiness governance](#63-schedule-and-readiness-governance)
- [Common UI spec decisions](#64-common-ui-spec-decisions)
- [Implementation phases](#7-implementation-phases)
- [Approval gate](#8-approval-gate)

## 5. Dependencies with other tasks

| Task | Depends on | Reason |
|---|---|---|
| `T0.4` | `T0.1` approval | Review decisions are recorded before spec creation. |
| `T0.5` | `T0.4` | The spec uses the recorded decisions as input. |
| `T0.6` | `T0.1` approval, owner decision | Phase 0.1 plan needs owner approval before implementation. |
| `T0.7` | `T0.6` | `AGENTS.md` must list `common/` before the common spec is created. |
| `T0.8` | `T0.7` | Common UI spec must follow `AGENTS.md`. |
| `T0.9` | `T0.8` | Project UI spec must reference the common UI spec. |
| `T0.10` | `T0.9` | Content split needs both spec files. |
| `T0.11` | `T0.10` | ID cleanup needs final target sections. |
| `T0.12` | `T0.11` | Cross-source audit needs final IDs and references. |
| `T0.13` | `T0.12` | Phase 0.1 report needs audit results. |
| `T1.1` | `T0.1` approval, `T0.13` | Folder changes affect all later work and need Phase 0.1 closure. |
| `T1.2` | `T1.1` | Governance baseline and logs must exist before code and test IDs. |
| `T1.3` | `T1.2` | Manifest schema follows the controlled module contract. |
| `T1.4` | `T1.3` | Manifest and catalogue follow the schema. |
| `T1.5` | `T1.4` | Foundation modules follow the manifest. |
| `T1.6` | `T1.5` | Structure modules consume tokens and layout. |
| `T1.7` | `T1.5` | Component modules consume tokens and definitions. |
| `T1.8` | `T1.5` | Export module and inline helper follow the manifest. |
| `T1.9` | `T1.8`, `T0.5`, `T0.8` | Project build imports the inline helper and implements both specs. |
| `T1.10` | `T1.9` | Page manifest and harness registration need a stable build. |
| `T1.11` | `T1.5`–`T1.8` | Common test suite needs all modules and the helper. |
| `T1.12` | `T1.9`, `T1.11` | Layout checks need build output and test evidence. |
| `T1.13` | `T1.9`, `T1.11` | Pipeline checks need build output and test evidence. |
| `T1.14` | `T1.12`, `T1.13` | Phase report needs all check results. |
| `T2.1` | `T0.1` approval, `T0.5`, `T0.9` | Page mode must match both specs. |
| `T2.2` | `T2.1`, `T0.5` | Engine extraction follows the technical spec contract. |
| `T2.3` | `T2.2` | Calculation engine uses configuration parameters. |
| `T2.4` | `T1.9`, `T2.3`, `T0.9` | Page migration needs the build script, engines, and UI spec. |
| `T2.5` | `T2.3`, `T0.5` | Rev B controls must match the technical spec. |
| `T3.1` | `T0.1` approval, `T0.5`, `T0.9` | 3D path must match both specs. |
| `T3.2` | `T3.1` | Migration follows the selected 3D path. |
| `T3.3` | `T1.9`, `T3.2` | Configurator migration needs the build script. |

## 6. Evaluation and alignment with existing architecture

**Current state**

- `asme_harness/` holds two HTML files at its root.
- The two Markdown source workplans were also at the root. They are now archived.
- `AGENTS.md` §6 requires `archive/`, `config/`, `data/`, `output/`, `test/`, `ui/`, `engine/`, `log/`, `docs/`, `workplan/`, and `knowledge.json`.
- `knowledge.json` and the three logs do not exist yet.
- `AWWA_M11_TypeP_Configurator.html` loads `es-module-shims`, `three`, and `OrbitControls` from `unpkg.com`. This is not standalone.
- `ASME_Harness_Lug_Calculator-v6.html` is already a single-file page, but it is not yet generated from tested source modules.

**Target state**

- `asme_harness` is one project. Each delivered page is a standalone artifact.
- `common/` holds build-time modules, definitions, classes, tokens, helpers, tests, and approved vendored code. `common/manifest.json` lists implemented modules. `common/README.md` lists every candidate item with available / planned / deferred status.
- `ui/src/` holds page source. `ui/dist/` holds delivered standalone HTML.
- `engine/configuration/` and `engine/calculation/` hold testable source modules.
- `ui_help.json` is a build source only. The delivered HTML does not fetch it.
- One Node build writes all delivered pages.
- `harness-layout/` checks visual and token rules. `harness-pipeline/` checks build, manifest, and standalone rules.
- All implementation tasks stay in `🔷 PLANNED` until code and tests exist.

**Alignment**

This workplan follows `AGENTS.md` §3, §6, §6.1, §13, §15, §16, §18, §26, and §27.

### 6.1 Spec and workplan boundary

`AGENTS.md` is the governing repository rule. Four controlled documents guide the build:

| Document | ID | Role |
|---|---|---|
| `AGENTS.md` | — | Governing repository rule |
| `common/common-ui-spec.md` | `UI-CMN-001` | Shared UI implementation rules |
| `asme_harness/docs/ASME_Harness_Technical_Spec.md` | `SPEC-AH-001` | Engineering, configuration, calculation, data, build, and verification contracts |
| `asme_harness/docs/ASME_Harness_UI_Spec.md` | `SPEC-AH-002` | Project-specific UI details |
| `asme_harness/workplan/asme_harness_workplan.md` | `WP-AH-001` | Tasks, phases, status, and schedule |

`SPEC-AH-002` and `UI-CMN-001` were created in Phase 0.1 at revision 0.1. `SPEC-AH-001` is at
revision 0.2. Phase 1 revision 0.7 updates `AGENTS.md` to 1.31, `UI-CMN-001` to 0.2,
`WP-CMN-001` to 0.2, `SPEC-AH-001` to 0.3 and `SPEC-AH-002` to 0.2. The shared workplan
`WP-CMN-001` lives in `common/workplan/`. The two archived Markdown files stay unchanged as
provenance.

The documents must not overlap:

| Topic | `AGENTS.md` | `UI-CMN-001` | `SPEC-AH-001` | `SPEC-AH-002` | `WP-AH-001` |
|---|---|---|---|---|---|
| Repository rules | Authoritative | Reference only | Reference only | Reference only | Reference only |
| Shared UI rules | Governing | Authoritative | Reference only | Implements | Reference only |
| Engineering equations | Not applicable | Not applicable | Authoritative | Reference only | Reference only |
| Configuration and calculation contracts | Not applicable | Not applicable | Authoritative | Reference only | Reference only |
| Data contracts | Not applicable | Not applicable | Authoritative | Reference only | Reference only |
| Build and standalone runtime rules | Governing | Reference only | Authoritative | Reference only | Reference only |
| Project UI details | Reference only | Governing | Reference only | Authoritative | Reference only |
| Engineering acceptance criteria | Not applicable | Not applicable | Authoritative | Reference only | Referenced by task |
| Layout harness criteria | Governing | Authoritative | Reference only | Authoritative | Referenced by task |
| Pipeline harness criteria | Governing | Reference only | Authoritative | Reference only | Referenced by task |
| Requirement IDs | Not applicable | Defines `UI-CMN-####` | Defines `REQ-AH-####` | Uses `REQ-AH-####` | Uses both ID sets |
| Task IDs | Does not define | Does not define | Does not define | Does not define | Defines `T#` |
| Schedule estimate | Not applicable | Not applicable | Records basis | Not applicable | Holds approved timeline |
| Readiness | Not applicable | Not applicable | Records area readiness | Not applicable | Records task and phase status |
| Approval gate | Governing | Refers to it | Refers to it | Refers to it | Controls it |
| Test reports | Governing | Defines UI evidence | Defines engineering evidence | Defines project UI evidence | Requires and links reports |

Conflict rule:

- `AGENTS.md` controls all four controlled documents.
- If an engineering or build requirement differs, `SPEC-AH-001` controls.
- If a shared UI requirement differs, `UI-CMN-001` controls.
- If a project UI requirement differs, `SPEC-AH-002` controls.
- If schedule or execution status differs, `WP-AH-001` controls.
- Each workplan implementation task must reference one or more requirement IDs.
- A spec change requires a workplan impact review and a cross-reference check in the same edit cycle.

### 6.2 Source trace matrix

`SPEC-AH-001` §2.3 holds the master source trace matrix. It proves that every technical detail
from the two archived files has a destination. No detail may be silently dropped. The matrix has a
`Target document` column, so content that moved to another controlled document keeps a trace. The
spec is authoritative; the example rows below mirror it.

Required columns:

| Column | Purpose |
|---|---|
| Trace ID | Stable ID, for example `TR-001` |
| Archived source | File name and section |
| Source summary | Short description of the source content |
| Target document | `SPEC-AH-001`, `SPEC-AH-002`, `UI-CMN-001` or `WP-AH-001` |
| Target section | Where the content now lives in that document |
| Disposition | `KEEP`, `MERGE`, `REHOME` or `ARCHIVE ONLY` |
| Requirement ID | ID from `SPEC-AH-001` §1.7 or `UI-CMN-001` §2, if applicable |
| Verification link | Acceptance or test ID, if applicable |
| Note | Reason or warning |

Disposition meanings:

- `KEEP` — copy the technical detail into the spec with little or no change.
- `MERGE` — combine overlapping detail from both archived files.
- `REHOME` — move content to this workplan because it is scheduling or status data.
- `ARCHIVE ONLY` — keep as history in an appendix; do not use for the current build.

Example rows from the master matrix:

| Trace ID | Archived source | Target document | Target section | Disposition | Requirement ID |
|---|---|---|---|---|---|
| `TR-001` | Source A §1 codes and standards | `SPEC-AH-001` | §3.1 | `MERGE` | `REQ-AH-0003` |
| `TR-011` | Source A §4 Step 3 weld groups | `SPEC-AH-001` | §5.5 | `KEEP` | `REQ-AH-0118` |
| `TR-017` | Source A §6.2 CSS tokens | `UI-CMN-001`, `SPEC-AH-002` | §3.3; Appendix A | `MERGE` | `UI-CMN-0003`; `REQ-AH-0223` |
| `TR-021` | Source A §7.1 archived v4 equations | `SPEC-AH-001` | Appendix B | `ARCHIVE ONLY` | — |
| `TR-026` | Source B §2 load path matrix | `SPEC-AH-001` | §3.4 | `KEEP` | `REQ-AH-0031` |
| `TR-034` | Source B §9 schedule revision | `WP-AH-001` | §6.3 | `REHOME` | — |
| `TR-040` | Source B §15 readiness | `WP-AH-001` | §6.3 | `REHOME` | — |

Major spec sections must also carry a short source tag, for example `[Source A §4 Step 3]` or `[Source B §11]`.

### 6.3 Schedule and readiness governance

Schedule and readiness are revised in both documents. They use the same source facts but serve different purposes.

The technical spec records:

- the schedule scenarios as technical programme basis;
- the original `95–98%` readiness as a historical estimate;
- revised readiness by technical area.

This workplan records:

- the approved timeline;
- milestones and task status;
- readiness through phase and task status, not one percentage.

Schedule basis from archived Source B:

| Programme scenario | Duration |
|---|---|
| Optimistic | 50–60 working days |
| Realistic | 60–80 working days |
| Full Validation Programme | 80–100 working days |

These values are estimates only. They do not become the approved timeline until this workplan is approved.

Revised readiness by area:

| Area | Technical readiness statement | Workplan status |
|---|---|---|
| Calculation basis | High confidence. Source A records v6 as implemented and validated. | `S-07`, `S-08` planned |
| Rev B governance basis | Defined in Source B. Not yet implemented. | `S-08` planned |
| Standalone HTML build | Structure approved for planning. Not yet built. | `S-04`, `S-05` planned |
| Configurator standalone 3D | Blocked until CDN removal or renderer decision. | `S-09` planned |
| Verification coverage | Defined in spec. Tests not yet created. | `S-11` planned |

The original `95–98%` value stays in the spec as provenance. It is not used as the current readiness value.

### 6.4 Common UI spec decisions

Owner decisions recorded on 2026-12-01:

| Review item | Decision | Workplan action |
|---|---|---|
| 1 | Use repository-level `common/` for the general UI spec | `S-16`; Phase 0.1 creates `common/common-ui-spec.md` |
| 2 | Approved; use the `common-ui-spec` name | `S-17`, `S-18`; file is `common/common-ui-spec.md` |
| 3 | Approved | `S-19`; create `SPEC-AH-002` under `asme_harness/docs/` |
| 4 | Approved | `S-20`; split common UI content from project UI content |
| 5 | Approved | `S-21`; use `UI-CMN-####` IDs and fix duplicate `REQ-AH-####` IDs |
| 6 | Approved | Add Phase 0.1 as a follow-up phase |
| 7 | Approved | `S-22`; update `AGENTS.md` to revision `1.30` |
| 8 | Approved | `S-23`; keep no loose root-level `UI-Spec.md` |

Naming rules:

| Item | Name |
|---|---|
| Common UI spec file | `common/common-ui-spec.md` |
| Common UI spec document ID | `UI-CMN-001` |
| Common UI requirement IDs | `UI-CMN-####` |
| Shared workplan | `common/workplan/common-ui-spec-workplan.md` |
| Project UI spec file | `asme_harness/docs/ASME_Harness_UI_Spec.md` |
| Project UI spec document ID | `SPEC-AH-002` |

Revision 0.4 made no spec or `AGENTS.md` edit. Revision 0.5 delivers all five Phase 0.1
artifacts and closes the phase.

## 7. Implementation phases

### Phase 0 — Review gate and source preservation

**Status:** ✅ COMPLETE — source files archived; workplan approved; combined technical spec created.  
**Timeline:** 2026-12-01. Phase 0 completed on the same date.  
**Milestones:** Source files archived. Active workplan approved. Combined spec created. Spec and workplan boundary recorded. Owner approval recorded.  
**Deliverables:** This workplan at revision 0.3 and `SPEC-AH-001` at revision 0.1.

**What was updated or created**

- `archive/superseded-workplans/`
- `workplan/asme_harness_workplan.md`
- `docs/ASME_Harness_Technical_Spec.md`

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| Source history lost | Files were moved, not deleted. Their content is unchanged. |
| Spec and workplan overlap | §6.1 defines the boundary and conflict rule. |
| Technical detail lost during merge | §6.2 requires a source trace matrix. `SPEC-AH-001` contains the matrix. |
| Work starts before approval | Phase 1, Phase 2, and Phase 3 tasks remain blocked until a new owner instruction. |

**Potential future issues**

- The archived documents contain old section numbers and filenames. They are history, not active instructions.
- Log entries are not created in this phase. They are part of Phase 1.
- The spec is a Phase 0 baseline. Later technical changes need a workplan impact review.

**Success criteria**

- Both source Markdown files exist under `archive/superseded-workplans/` and are unchanged.
- No source Markdown file remains at the project root.
- This workplan exists under `workplan/` at revision 0.3.
- `SPEC-AH-001` exists under `docs/` at revision 0.1.
- The spec and workplan boundary is recorded in §6.1.
- The source trace matrix is defined in §6.2 and implemented in the spec.
- Schedule and readiness governance is recorded in §6.3 and implemented in the spec.
- Owner approved this workplan on 2026-12-01.

**References**

- `AGENTS.md` §5 Rule 18
- `AGENTS.md` §15
- [Archived source A](<../archive/superseded-workplans/fa_gusset_tie_rod_calculation_workplan.md>)
- [Archived source B](<../archive/superseded-workplans/workplan improvement.md>)
- [Active technical spec](<../docs/ASME_Harness_Technical_Spec.md>)
- Owner decision: one technical spec under `docs/`
- Owner decision: subject-based merge
- Owner decision: token and build-only `ui_help.json` rules are approved

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `T0.1` | Review and approve this workplan | Docs | ✅ COMPLETE | — | Owner approval recorded on 2026-12-01. |
| `T0.2` | Move the two Markdown source files to `archive/` | Migration | ✅ COMPLETE | — | Both files exist in `archive/superseded-workplans/`. |
| `T0.3` | Create `workplan/` and the active workplan | Docs | ✅ COMPLETE | — | Workplan exists under `workplan/`. |
| `T0.4` | Record spec decisions and governance rules in this workplan | Docs | ✅ COMPLETE | — | §6.1, §6.2, and §6.3 are present. |
| `T0.5` | Create the combined technical spec under `docs/` | Docs | ✅ COMPLETE | — | `docs/ASME_Harness_Technical_Spec.md` exists at revision 0.1. |

### Phase 0.1 — Common UI specification split

**Status:** ✅ COMPLETE — `T0.6` to `T0.13` delivered on 2026-12-01.  
**Timeline:** 2026-12-01. Phase 0.1 started and closed on the same date after owner approval.  
**Milestones:** `AGENTS.md` revision 1.30, `UI-CMN-001`, `WP-CMN-001`, `SPEC-AH-002`, `SPEC-AH-001` revision 0.2, content split, ID cleanup, cross-source audit, Phase 0.1 report.  
**Deliverables:** `AGENTS.md` revision `1.30`, `UI-CMN-001` revision `0.1`, `WP-CMN-001` revision `0.1`, `SPEC-AH-002` revision `0.1`, `SPEC-AH-001` revision `0.2`, `WP-AH-001` revision `0.5`, and `RPT-AH-0.1-001` revision `0.1`.

**What will be updated or created**

- `AGENTS.md` §1.2, §3, §18, and revision table.
- `common/common-ui-spec.md` with document ID `UI-CMN-001`.
- `common/workplan/common-ui-spec-workplan.md`.
- `asme_harness/docs/ASME_Harness_UI_Spec.md` with document ID `SPEC-AH-002`.
- `asme_harness/docs/ASME_Harness_Technical_Spec.md` revision `0.2`.
- `asme_harness/workplan/asme_harness_workplan.md` revision `0.5`.
- `asme_harness/workplan/reports/phase-0-1-verification.md`.

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| `AGENTS.md` §1.2 conflicts with `common/` creation | Update §1.2, §3, §18, and the revision table in one edit cycle. |
| Shared and project UI rules overlap | Use §6.1 four-document boundary and §6.4 decisions. |
| Technical detail lost during UI split | Keep the master source trace matrix in `SPEC-AH-001` and add a target-document column. |
| Duplicate requirement IDs remain | Run the ID audit and fix all duplicates in one edit cycle. |
| Stale references remain | Run the §24 cross-source audit and §29 pattern-defect fix. |
| Loose root-level UI spec appears | Keep the file only in `common/common-ui-spec.md`. |

**Potential future issues**

- `common/README.md`, `common/manifest.json`, `common/build/`, and `common/test/` are not created in Phase 0.1. They belong to Phase 1 and `WP-CMN-001` Phase C1.
- Project logs are not created in Phase 0.1. They belong to Phase 1. `AGENTS.md` §13 asks for an `update_log.md` entry per file revision; `RPT-AH-0.1-001` §6 records this deviation.
- The common UI spec must not duplicate `AGENTS.md` §18.
- The project UI spec must not contain engineering equations or data contracts.
- `AGENTS.md` §3 and §18 still name the inherited `welcome` module and `Dashboard-UI-Design-Spec.md`. Those references predate Phase 0.1 and are outside its scope. Phase 1 governance review handles them.

**Success criteria**

- No loose root-level `UI-Spec.md` exists.
- `common/common-ui-spec.md` exists with document ID `UI-CMN-001`.
- `SPEC-AH-002` exists under `asme_harness/docs/`.
- `AGENTS.md` is at revision `1.30` and lists `common/` as a shared folder.
- `SPEC-AH-001` revision `0.2` has no project UI component sections.
- All `REQ-AH-####` IDs are unique and have an owner document.
- All `UI-CMN-####` IDs are unique and have an owner document.
- The master source trace matrix has a `Target document` column.
- Cross-source audit finds no stale reference to a Phase 0.1 document ID, file name, revision, trace row or requirement ID.
- Phase 0.1 report exists.

**References**

- `AGENTS.md` §3, §13, §15, §18, §24, §29.
- [Active technical spec](<../docs/ASME_Harness_Technical_Spec.md>)
- [Project UI spec](<../docs/ASME_Harness_UI_Spec.md>)
- [Common UI spec](<../../common/common-ui-spec.md>)
- [Shared workplan](<../../common/workplan/common-ui-spec-workplan.md>)
- [Phase 0.1 verification report](<reports/phase-0-1-verification.md>)
- Owner decision: use `common/` for the general UI spec.
- Owner decision: use `common-ui-spec` as the file name.
- Owner decision: approve review items 2 to 8.

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `T0.6` | Review and approve this Phase 0.1 plan | Docs | ✅ COMPLETE | — | Owner instruction `approved, proceed phase 0.1 now.` recorded in §8. |
| `T0.7` | Update `AGENTS.md` to revision `1.30` | Governance | ✅ COMPLETE | — | §1.2, §3, §18, and revision table are aligned. |
| `T0.8` | Create `common/common-ui-spec.md` and `common/workplan/common-ui-spec-workplan.md` | Docs | ✅ COMPLETE | — | `UI-CMN-001` and `WP-CMN-001` exist at revision 0.1. |
| `T0.9` | Create `SPEC-AH-002` under `asme_harness/docs/` | Docs | ✅ COMPLETE | — | Project UI spec exists at revision `0.1`. |
| `T0.10` | Move UI sections and Appendix C from `SPEC-AH-001` | Docs | ✅ COMPLETE | — | `SPEC-AH-001` revision 0.2 §7 and Appendix C are pointers. |
| `T0.11` | Fix duplicate IDs and add owner-document fields | Governance | ✅ COMPLETE | — | `SPEC-AH-001` §1.7 has 56 unique IDs, each with one owner. |
| `T0.12` | Run cross-source audit and fix stale references | Verification | ✅ COMPLETE | — | `RPT-AH-0.1-001` §3 and §4 record the checks. |
| `T0.13` | Publish Phase 0.1 report and update this workplan | Docs | ✅ COMPLETE | — | Report exists and workplan revision `0.5` records closure. |

### Phase 1 — Common foundation, governance, and one build

**Status:** 🔶 PARTIAL — T1.1 complete; T1.2 to T1.14 planned  
**Timeline:** T1.1 completed on 2026-12-03. The owner approved the revised Phase 1 scope on 2026-12-03. Execute T1.2 to T1.14 in task-table order.  
**Milestones:** Governance baseline and logs exist. Manifest schema and catalogue exist. Foundation, structure, component and export modules exist. One build works. Harness checks run. Phase report published.  
**Deliverables:** Controlled-doc updates, root `config/schemas/`, `common/README.md`, `common/manifest.json`, common modules, `common/build/inline-common.mjs`, `common/test/`, harness check folders, `knowledge.json`, three logs, one build script, first standalone build output, Phase 1 report.

**What will be updated or created**

- `AGENTS.md` §3
- `common/common-ui-spec.md`
- `common/workplan/common-ui-spec-workplan.md`
- `config/schemas/common_manifest_base_schema.json`
- `config/schemas/common_manifest_setup_schema.json`
- `common/README.md`
- `common/manifest.json`
- `common/definitions/`
- `common/tokens/`
- `common/theme/`
- `common/layout/`
- `common/shell/`
- `common/navigation/`
- `common/buttons/`
- `common/forms/`
- `common/cards/`
- `common/tables/`
- `common/overlay/`
- `common/feedback/`
- `common/icons/`
- `common/export/`
- `common/build/inline-common.mjs`
- `common/test/`
- `harness-layout/checks/`
- `harness-pipeline/checks/`
- `asme_harness/config/pages.json`
- `asme_harness/config/harness.json`
- `asme_harness/config/project.json`
- `asme_harness/data/`
- `asme_harness/engine/build.mjs`
- `asme_harness/ui/src/`
- `asme_harness/ui/dist/`
- `asme_harness/test/`
- `asme_harness/test_output/`
- `asme_harness/output/`
- `asme_harness/log/issue_log.md`
- `asme_harness/log/update_log.md`
- `asme_harness/log/test_log.md`
- `asme_harness/docs/`
- `asme_harness/knowledge.json`
- `asme_harness/serve.py`
- `asme_harness/workplan/reports/phase-1-verification.md`

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| Common scope grows too large | `common/README.md` holds the full catalogue with status. `common/manifest.json` lists only implemented modules. Add one module at a time. |
| Common module drift | `common/manifest.json` records versions. Harness checks compare versions in output. `AGENTS.md` §3 change rule applies. |
| Stale task references after renumbering | Grep all `T1.x` references and update them in the same edit cycle (§13, §29). |
| Accessibility failure | Token contrast audit, focus ring, target size, reduced motion and forced colours are in `T1.12`. |
| Build output gets runtime dependency | Standalone check rejects `https://`, local `src`, local `href`, `fetch(`, and cross-file `import`. |
| `ui_help.json` fetched at runtime | Build inlines it as embedded JSON. The delivered HTML has no fetch for it. |
| Tests placed outside `test/` | Directory validation at phase completion. |

**Potential future issues**

- Three.js source may need a licence review before it enters `common/vendor/`. It is deferred to Phase 3.
- `charts/`, `welcome/`, `XLSX reader`, layout switch control and empty-state patterns stay in the catalogue as deferred or planned.
- Root `config/` and `common/` are shared folders. Owner approval for them is recorded in `T0.1`.
- Fallback tokens from the current HTML may not match the shared token names.

**Success criteria**

- Controlled documents agree on module names, task IDs and versions.
- Manifest schema validates and every module entry has `version` and `dependsOn`.
- Every implemented module has one `Common<Name>` export and a passing Node test in `common/test/`.
- No module contains project data or a literal colour.
- `common/build/inline-common.mjs` has no hardcoded project path and has a passing test.
- `node asme_harness/engine/build.mjs` builds all selected pages from one command.
- Every delivered HTML runs from `file://`.
- No delivered HTML contains an external URL or a local runtime reference.
- WCAG 2.2 AA checks pass for contrast, focus, target size, reduced motion and forced colours.
- Page-specific tests live only in `asme_harness/test/`.
- `knowledge.json` and the three logs exist and all revision entries are backfilled.
- Phase 1 report exists in `workplan/reports/`.

**References**

- `AGENTS.md` §2, §3, §6, §6.1, §13, §15, §18, §24, §27, §29
- `UI-CMN-001` §3.2–§3.14
- `WP-CMN-001` Phase C1 and Phase C2
- `SPEC-AH-001` §6.2–§6.5
- Owner decision: use common folder
- Owner decision: `ui_help.json` is for build use only
- Owner decision: one Node build

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `T1.1` | Create required folders with exact lowercase names | Init | ✅ COMPLETE | — | All folders in `AGENTS.md` §6 exist. Verified on 2026-12-03. |
| `T1.2` | Update controlled documents and create `knowledge.json` and the three logs | Governance | 🔷 PLANNED | — | `AGENTS.md`, `UI-CMN-001`, `WP-CMN-001`, `SPEC-AH-001` and `SPEC-AH-002` agree. Logs and `knowledge.json` follow §2 and §27. |
| `T1.3` | Create cross-project manifest schema in root `config/schemas/` | Schema | 🔷 PLANNED | — | Base and setup schema validate. `common/manifest.json` is the only data instance. |
| `T1.4` | Create `common/manifest.json` and `common/README.md` with the module catalogue | Schema/Docs | 🔷 PLANNED | — | Manifest lists set version, module versions and `dependsOn`. README marks every candidate available / planned / deferred. |
| `T1.5` | Implement foundation modules: `definitions`, `tokens`, `theme`, `layout` | Code | 🔷 PLANNED | — | One `Common<Name>` export each. Six themes. No raw colour in components. |
| `T1.6` | Implement structure modules: `shell`, `navigation` | Code | 🔷 PLANNED | — | Regions and nav use tokens only. Keyboard and focus rules pass. |
| `T1.7` | Implement component modules: `buttons`, `forms`, `cards`, `tables`, `overlay`, `feedback`, `icons` | Code | 🔷 PLANNED | — | Variants and states defined. WCAG 2.2 AA checks pass. |
| `T1.8` | Implement `export` module and `common/build/inline-common.mjs` | Code | 🔷 PLANNED | — | One generic `inlineCommon(options)` export. No hardcoded project path. |
| `T1.9` | Implement `asme_harness/engine/build.mjs` | Code | 🔷 PLANNED | — | One command emits all selected pages from project config. |
| `T1.10` | Define `pages.json`, `harness.json`, `project.json` and module selection | Config | 🔷 PLANNED | — | Files validate. Project selects common modules by name. |
| `T1.11` | Run and record the common test suite | Testing | 🔷 PLANNED | — | Every module and the helper have a `TLxxx` entry. All pass. |
| `T1.12` | Add layout harness checks | Code | 🔷 PLANNED | — | `harness-layout/checks/` passes all token, theme and accessibility checks. |
| `T1.13` | Add pipeline harness checks | Code | 🔷 PLANNED | — | `harness-pipeline/checks/` passes standalone and version checks. |
| `T1.14` | Publish Phase 1 verification report and close phase | Docs | 🔷 PLANNED | — | Report exists in `workplan/reports/`. Workplan revision updated. Phase frozen. |

### Phase 2 — Calculation and configuration source migration

**Status:** 🔷 PLANNED  
**Timeline:** After Phase 1.  
**Milestones:** Page mode approved. Configuration engine extracted. Calculation engine extracted. Rev B controls planned or implemented.  
**Deliverables:** Testable engines, selected standalone page outputs, calculation reports, verification report.

**What will be updated or created**

- `asme_harness/engine/configuration/`
- `asme_harness/engine/calculation/`
- `asme_harness/ui/src/asme-harness-workbench/`
- `asme_harness/ui/dist/asme-harness-workbench.html`, if combined mode is approved
- Separate calculation and configuration pages, if separate mode is approved
- `asme_harness/test/configuration/`
- `asme_harness/test/calculation/`
- `asme_harness/docs/`
- `asme_harness/workplan/reports/phase-1-verification.md`

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| Calculation cannot call configuration in separate pages | Use one combined page, or inline the same configuration module in both pages. |
| Duplicated configuration code in separate pages | Build writes the same version and hash to both outputs. Harness compares them. |
| Rev B added to a completed phase | All Rev B work stays in this planned phase. |
| Feature marked complete too early | Engines are complete only after code and tests exist. |

**Potential future issues**

- The combined page will be larger than a separate page.
- Separate pages need a clear parameter handoff contract.
- Rev B scope may need a follow-up phase if review finds missing engineering evidence.

**Success criteria**

- Configuration engine returns a stable parameter object.
- Calculation engine accepts that object and returns results.
- All v6 regression cases from the archived source workplan pass.
- Rev B items are either implemented with tests or kept as `🔷 PLANNED`.
- Selected output pages are standalone from `file://`.

**References**

- [Archived source A](<../archive/superseded-workplans/fa_gusset_tie_rod_calculation_workplan.md>)
- [Archived source B](<../archive/superseded-workplans/workplan improvement.md>)
- Owner request: calculation calls configuration and returns configuration parameters

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `T2.1` | Decide combined page or separate standalone pages | Architecture | 🔷 PLANNED | — | Owner decision recorded in this workplan. |
| `T2.2` | Extract configuration engine | Code | 🔷 PLANNED | — | Unit tests pass in `test/configuration/`. |
| `T2.3` | Extract calculation engine | Code | 🔷 PLANNED | — | Unit tests pass in `test/calculation/`. |
| `T2.4` | Define configuration-to-calculation contract | Schema | 🔷 PLANNED | — | Contract validates in tests. |
| `T2.5` | Migrate v6 calculator to the new build | Code | 🔷 PLANNED | — | v6 regression values match archived evidence. |
| `T2.6` | Add Rev B governance modules | Code | 🔷 PLANNED | — | Load path, assumptions, standards, and calculation registers are tested. |
| `T2.7` | Add Rev B fabrication and quantity modules | Code | 🔷 PLANNED | — | Access, assembly, weight, and weld reports are tested. |
| `T2.8` | Run Phase 2 regression and publish test report | Testing | 🔷 PLANNED | — | Report exists in `workplan/reports/`. |

### Phase 3 — Standalone configurator migration

**Status:** 🔷 PLANNED  
**Timeline:** After Phase 1. Can run in parallel with Phase 2 after owner approval.  
**Milestones:** 3D path approved. CDN code removed. Configurator built as standalone HTML.  
**Deliverables:** Standalone configurator page, local 3D source or replacement renderer, tests, verification report.

**What will be updated or created**

- `common/vendor/three/`, if vendoring is approved
- `asme_harness/engine/configuration/geometry.js`
- `asme_harness/engine/configuration/view_state.js`
- `asme_harness/ui/src/asme-harness-configuration/`
- `asme_harness/ui/dist/asme-harness-configuration.html`
- `asme_harness/test/configuration/`
- `asme_harness/workplan/reports/phase-3-verification.md`

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| Three.js is not standalone | Vendor a local copy and inline it, or replace it with SVG/Canvas. |
| Import map fails from `file://` | Do not use runtime import maps in delivered HTML. |
| Large HTML file | This is accepted to keep the page standalone. |

**Potential future issues**

- The 3D view may look different if SVG/Canvas replaces Three.js.
- Vendored code must keep its licence file and version record.

**Success criteria**

- Configurator opens from `file://` with no network.
- No `unpkg.com`, `es-module-shims`, or runtime import map remains in delivered HTML.
- Orbit or view controls work in the selected renderer.
- Configuration parameters can be returned to the calculation engine when combined mode is used.

**References**

- `AGENTS.md` §18.1 and §18.2
- Owner decision: make design standalone if possible
- Current file: `AWWA_M11_TypeP_Configurator.html`

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `T3.1` | Approve 3D path: vendor Three.js or replace renderer | Architecture | 🔷 PLANNED | — | Owner decision recorded. |
| `T3.2` | Add vendored 3D files or replacement renderer | Code | 🔷 PLANNED | — | Local source has licence and version record. |
| `T3.3` | Extract configurator geometry and controls | Code | 🔷 PLANNED | — | Unit tests pass in `test/configuration/`. |
| `T3.4` | Build standalone configurator page | Code | 🔷 PLANNED | — | Standalone harness checks pass. |
| `T3.5` | Run Phase 3 verification and publish report | Testing | 🔷 PLANNED | — | Report exists in `workplan/reports/`. |

## 8. Approval gate

Phase 0 and Phase 0.1 are complete. Owner approval was recorded on 2026-12-01. Phase 1 planning
was approved on 2026-12-03. `SPEC-AH-001` is at revision 0.3. `UI-CMN-001` and `SPEC-AH-002`
are at revision 0.2. `WP-CMN-001` is at revision 0.2. T1.1 is complete. T1.2 to T1.14 are planned.
Phase 2 and Phase 3 have not started.

Recorded approvals:

1. Workplan `WP-AH-001` revision 0.2 approved by the owner on 2026-12-01.
2. `T0.5` approved by the owner on 2026-12-01.
3. Workplan revision 0.3 records the approval and Phase 0 completion.
4. Technical spec `SPEC-AH-001` revision 0.1 created as the Phase 0 deliverable.
5. Review item 1 approved with the decision to use repository-level `common/` for the general UI spec.
6. Review items 2 to 8 approved on 2026-12-01.
7. Owner approved the `common-ui-spec` file name.
8. Workplan revision 0.4 records Phase 0.1 as a planned follow-up phase.
9. Owner approved the Phase 0.1 plan on 2026-12-01 with `approved, proceed phase 0.1 now.`
10. Workplan revision 0.5 records Phase 0.1 closure and the verification report.
11. Owner approved T1.1 on 2026-12-03 with "proceed t1.1 now".
12. Owner approved the revised Phase 1 scope on 2026-12-03 with "agreed, revise workplan for phase 1 now".

Next gate:

- Execute T1.2 to T1.14 in task-table order under the approval of 2026-12-03.
- Create the Phase 1 logs and `knowledge.json` in T1.2, before code and test IDs are used.
- Freeze Phase 1 after T1.14. Put new work in Phase 1.2 or the next phase.
- Use `AGENTS.md`, `UI-CMN-001`, `SPEC-AH-001`, `SPEC-AH-002`, `WP-AH-001` and `WP-CMN-001` as
  controlled sources after Phase 0.1.
