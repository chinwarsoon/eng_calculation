# Common UI Specification Workplan

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.1 | 2026-12-01 | CodeBuddy (AI) | Initial shared workplan for `UI-CMN-001`. Phase C0 specification work is complete; module work is planned. |

**Document ID:** `WP-CMN-001`  
**Scope:** shared UI design in `common/`  
**Status:** 🟢 APPROVED — Phase C0 complete; Phase C1 and Phase C2 planned  
**Created:** 2026-12-01  
**Last revised:** 2026-12-01  
**Controlling documents:** `AGENTS.md` §3, §15, §18; `WP-AH-001`  
**Approval gate:** Phase C1 starts only after `WP-AH-001` Phase 1 starts under a new owner instruction.

## 1. Title and description

This workplan controls the shared UI design that more than one dashboard or engineering page uses.
`AGENTS.md` §3 requires a workplan in `common/workplan/` for a shared design. `WP-AH-001` holds the
project implementation tasks and points to this plan.

The work has three parts: write the shared spec, build the shared modules, then adopt them in
project pages. Phase 0.1 of `WP-AH-001` delivers the first part only.

## 2. Object

1. Keep shared UI rules in `common/common-ui-spec.md` with document ID `UI-CMN-001`.
2. Keep project UI details in `asme_harness/docs/ASME_Harness_UI_Spec.md` (`SPEC-AH-002`).
3. Use `UI-CMN-####` IDs for shared UI requirements and `REQ-AH-####` IDs for project requirements.
4. Keep `AGENTS.md` §18 as the governing rule. Do not duplicate it.
5. Build shared modules once and inline them at build time.
6. Test every shared module in `common/test/`.
7. Rebuild and retest every project that uses a changed module.

## 3. Scope summary

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| `S-C01` | Create `common/common-ui-spec.md` at revision 0.1 | Documentation | ✅ COMPLETE | Phase C0 |
| `S-C02` | Define `UI-CMN-####` IDs and owner documents | Governance | ✅ COMPLETE | Phase C0 |
| `S-C03` | Record the boundary with `AGENTS.md` §18 and `SPEC-AH-002` | Governance | ✅ COMPLETE | Phase C0 |
| `S-C04` | Create this shared workplan | Governance | ✅ COMPLETE | Phase C0 |
| `S-C05` | Create `common/README.md`, `common/manifest.json` and `common/build/` | Architecture | 🔷 PLANNED | Phase C1 |
| `S-C06` | Create shared token, shell, control, table and export modules | Code | 🔷 PLANNED | Phase C1 |
| `S-C07` | Add one Node test per module in `common/test/` | Testing | 🔷 PLANNED | Phase C1 |
| `S-C08` | Inline the modules in the `asme_harness` build | Build | 🔷 PLANNED | Phase C2 |
| `S-C09` | Add layout and pipeline harness checks for the shared rules | Verification | 🔷 PLANNED | Phase C2 |
| `S-C10` | Record the module version in each delivered HTML | Build | 🔷 PLANNED | Phase C2 |

## 4. Index of content with links

- [Title and description](#1-title-and-description)
- [Object](#2-object)
- [Scope summary](#3-scope-summary)
- [Dependencies with other tasks](#5-dependencies-with-other-tasks)
- [Evaluation and alignment with existing architecture](#6-evaluation-and-alignment-with-existing-architecture)
- [Implementation phases](#7-implementation-phases)
- [Approval gate](#8-approval-gate)

**Controlled documents**

- [Common UI spec](../common-ui-spec.md) — `UI-CMN-001`
- [ASME Harness technical spec](../../asme_harness/docs/ASME_Harness_Technical_Spec.md) — `SPEC-AH-001`
- [ASME Harness UI spec](../../asme_harness/docs/ASME_Harness_UI_Spec.md) — `SPEC-AH-002`
- [ASME Harness workplan](../../asme_harness/workplan/asme_harness_workplan.md) — `WP-AH-001`

## 5. Dependencies with other tasks

| Task | Depends on | Reason |
|---|---|---|
| `TC0.1` | Owner decision of 2026-12-01 | The `common/` location and file name need approval. |
| `TC0.2` | `TC0.1` | IDs follow the spec content. |
| `TC0.3` | `TC0.1`, `TC0.2` | The boundary needs both spec files. |
| `TC0.4` | `TC0.1`–`TC0.3` | This plan records the delivered Phase C0 work. |
| `TC1.1` | `TC0.4`, `WP-AH-001` `T1.1` | Shared folders are created in `WP-AH-001` Phase 1. |
| `TC1.2` | `TC1.1`, `UI-CMN-001` §3.2–§3.8 | Modules implement the shared rules. |
| `TC1.3` | `TC1.2` | Each module needs a test. |
| `TC2.1` | `TC1.2`, `WP-AH-001` `T1.3` | The build inlines the modules. |
| `TC2.2` | `TC2.1`, `UI-CMN-001` §3.9 | Harness checks need a stable build output. |
| `TC2.3` | `TC2.1` | The version meta tag is written by the build. |

## 6. Evaluation and alignment with existing architecture

**Current state**

- `common/` holds `common-ui-spec.md` and `common/workplan/common-ui-spec-workplan.md` only.
- `common/tokens/tokens.css`, `common/manifest.json`, `common/build/` and `common/test/` do not
  exist yet.
- `asme_harness` has two legacy HTML files at its project root. No build script exists.
- `AGENTS.md` §3 defines the module contract, CSS layer order, versioning and change rule.

**Target state**

- `common/` holds one folder per module, one manifest, one inline helper, tests and logs.
- Each project build inlines the modules it needs. Delivered HTML has no runtime link to `common/`.
- `UI-CMN-001` is the shared UI implementation authority under `AGENTS.md` §18.
- `SPEC-AH-002` holds project UI details and refers to `UI-CMN-001`.

**Alignment**

This workplan follows `AGENTS.md` §3, §6.1, §13, §15, §18, §24 and §29. It does not add a task to a
completed phase. `WP-AH-001` Phase 0 is closed and Phase 0.1 is the approved follow-up phase.

## 7. Implementation phases

### Phase C0 — Specification and boundary

**Status:** ✅ COMPLETE — specification only; no code or module was created.  
**Timeline:** 2026-12-01, as part of `WP-AH-001` Phase 0.1.  
**Milestones:** `UI-CMN-001`, the ID register, the document boundary, this shared workplan.  
**Deliverables:** `common/common-ui-spec.md` revision 0.1 and `WP-CMN-001` revision 0.1.

**What was updated or created**

- `common/common-ui-spec.md`
- `common/workplan/common-ui-spec-workplan.md`

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| Shared rules copied from `AGENTS.md` §18 | `UI-CMN-001` §1 forbids a second copy and each rule points to its §18 clause. |
| Project UI details placed in the common spec | `UI-CMN-001` §1 and §5 name `SPEC-AH-002` as the owner. |
| Requirement ID reused | `UI-CMN-001` §2 holds one owner document per ID. |

**Potential future issues**

- Module names and versions are not chosen yet. They belong to Phase C1.
- `common/log/` is not created in Phase C0. It belongs to `WP-AH-001` Phase 1.

**Success criteria**

- `UI-CMN-001` exists under `common/` with ten unique `UI-CMN-####` IDs.
- Each ID has one owner document.
- This shared workplan exists under `common/workplan/`.
- No loose root-level UI spec file exists.

**References**

- `AGENTS.md` §3, §15, §18
- `WP-AH-001` §6.1, §6.4, Phase 0.1
- Owner decisions of 2026-12-01

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `TC0.1` | Create `UI-CMN-001` in `common/` | Docs | ✅ COMPLETE | — | File exists at revision 0.1. |
| `TC0.2` | Define the `UI-CMN-####` register and owner documents | Governance | ✅ COMPLETE | — | Ten IDs, each with one owner. |
| `TC0.3` | Record the boundary with `AGENTS.md` §18 and `SPEC-AH-002` | Docs | ✅ COMPLETE | — | `UI-CMN-001` §1 and §5 are present. |
| `TC0.4` | Create this shared workplan | Docs | ✅ COMPLETE | — | `WP-CMN-001` exists under `common/workplan/`. |

### Phase C1 — Common module implementation

**Status:** 🔷 PLANNED  
**Timeline:** After `WP-AH-001` Phase 1 starts under a new owner instruction.  
**Milestones:** Manifest, one inline helper, shared modules, one test per module.  
**Deliverables:** `common/README.md`, `common/manifest.json`, `common/build/inline-common.mjs`,
one module folder per shared module, one test per module.

**What will be updated or created**

- `common/README.md`
- `common/manifest.json`
- `common/build/inline-common.mjs`
- `common/tokens/`, `common/shell/`, `common/controls/`, `common/tables/`, `common/export/`
- `common/test/`

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| A module carries project data | `AGENTS.md` §3 forbids project data; a harness check reads the module source. |
| A project redeclares a shared token | `AGENTS.md` §18.3 and `UI-CMN-0003` forbid it; a layout check scans project CSS. |
| A module has no test | `WP-CMN-001` `TC1.3` requires one test per module. |

**Potential future issues**

- A vendored 3D library may need a licence review before it enters `common/vendor/`.
- A change to one module may need a rebuild of every page that uses it.

**Success criteria**

- `common/manifest.json` lists each module with a version and `dependsOn`.
- Each module has one `Common<Name>` namespace export.
- Each module has a passing Node test in `common/test/`.
- No module contains project data or a literal colour.

**References**

- `AGENTS.md` §3, §6.1, §18.1, §18.3
- `UI-CMN-001` §3.2–§3.8
- `WP-AH-001` Phase 1

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `TC1.1` | Create the shared folder contract files | Init | 🔷 PLANNED | — | `README.md` and `manifest.json` exist. |
| `TC1.2` | Implement shared modules | Code | 🔷 PLANNED | — | Each module meets `AGENTS.md` §3. |
| `TC1.3` | Add one Node test per module | Testing | 🔷 PLANNED | — | `common/test/` covers every module. |

### Phase C2 — Adoption by project pages

**Status:** 🔷 PLANNED  
**Timeline:** After Phase C1 and a stable `asme_harness` build.  
**Milestones:** Inlining works, harness checks pass, version meta tag is present.  
**Deliverables:** Inlined delivered HTML pages, harness check files, a Phase C2 verification report.

**What will be updated or created**

- `asme_harness/engine/build.mjs`
- `harness-layout/checks/`
- `harness-pipeline/checks/`
- `asme_harness/workplan/reports/`

**Risks and mitigation**

| Risk | Mitigation |
|---|---|
| Delivered HTML keeps a runtime link to `common/` | `UI-CMN-0002` and the pipeline harness reject local references. |
| A module change does not reach a page | `AGENTS.md` §3 requires a rebuild, test and harness run in the same edit cycle. |
| A page marks a rule verified before a check exists | `UI-CMN-001` §4 keeps verification links planned until the check exists. |

**Potential future issues**

- A second project that adopts the modules needs its own main workplan and a link to this plan.
- A module pin may be needed if a project cannot rebuild at once.

**Success criteria**

- Every delivered HTML runs from `file://` with no network access.
- Every delivered HTML has `<meta name="common-version">`.
- Layout and pipeline harness checks pass.
- The Phase C2 report exists.

**References**

- `AGENTS.md` §3, §24, §29
- `UI-CMN-001` §3.1, §3.9, §3.10
- `WP-AH-001` Phase 1 and Phase 2

| Task | Description | Category | Status | Tests | Acceptance |
|---|---|---|---|---|---|
| `TC2.1` | Inline shared modules in the project build | Code | 🔷 PLANNED | — | One build command writes standalone pages. |
| `TC2.2` | Add shared layout and pipeline harness checks | Code | 🔷 PLANNED | — | Checks pass on built pages. |
| `TC2.3` | Write the module version to each delivered HTML | Code | 🔷 PLANNED | — | Version meta tag matches the manifest. |

## 8. Approval gate

The owner approved the `common/` location, the `common-ui-spec` file name and review items 2 to 8
on 2026-12-01. `WP-AH-001` revision 0.4 records those decisions. Phase C0 is complete.

Next gate:

- Do not start Phase C1 or Phase C2 until `WP-AH-001` Phase 1 starts under a new owner instruction.
- Create `common/log/` with the project logs in `WP-AH-001` Phase 1.
- Update this workplan and `UI-CMN-001` in the same edit cycle when a shared rule changes.
