# ASME Harness Technical Specification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.2 | 2026-12-01 | CodeBuddy (AI) | Phase 0.1 UI split. Scope narrowed to engineering, configuration, calculation, data, build and verification. §7 UI sections, layout harness criteria and Appendix C moved to `SPEC-AH-002`. Master trace matrix gains a `Target document` column. Duplicate and dangling requirement IDs fixed. Requirement register added. |
| 0.3 | 2026-12-03 | opencode (AI) | Phase 1 scope revision. §6.2 common tree updated to the project-neutral module catalogue and root manifest schema. Build contract kept unchanged. |
| 0.1 | 2026-12-01 | CodeBuddy (AI) | Initial combined spec. Subject-based merge of the two archived workplans. Phase 0 deliverable. |

**Document ID:** `SPEC-AH-001`  
**Project:** `asme_harness`  
**Status:** BASELINE — Phase 1 revision 0.3; changes need a workplan impact review  
**Created:** 2026-12-01  
**Last revised:** 2026-12-03  
**Controlling documents:** `AGENTS.md`, `WP-AH-001`  
**Related UI specifications:** `UI-CMN-001`, `SPEC-AH-002`  
**Archived source A:** `../archive/superseded-workplans/fa_gusset_tie_rod_calculation_workplan.md`  
**Archived source B:** `../archive/superseded-workplans/workplan improvement.md`

## 1. Purpose and scope

### 1.1 Purpose

This spec defines the engineering, configuration, calculation, data, build and verification
requirements for `asme_harness`. It is the technical source for building the HTML pages.

The spec is a subject-based merge of the two archived Markdown files. The archived files stay
unchanged as provenance.

UI requirements live in two other documents. `UI-CMN-001` holds shared UI implementation rules
under `AGENTS.md` §18. `SPEC-AH-002` holds project UI details. This spec refers to both and does
not restate them.

### 1.2 Scope

The scope includes:

- ASME and AWWA engineering basis.
- Four AWWA M11 harness types and legacy branches.
- Configuration engine and calculation engine contracts.
- Standalone HTML page architecture.
- Common build-time components, tokens and helpers.
- One Node build.
- Data contracts.
- Regression, numerical stability, fabrication and pipeline harness checks.

The scope excludes:

- shared UI implementation rules (`AGENTS.md` §18, `UI-CMN-001`);
- project UI components, report export and print UI, and layout harness criteria (`SPEC-AH-002`);
- task scheduling, task status and approval gates (`WP-AH-001`, `WP-CMN-001`).

### 1.3 Control rules

| Topic | `AGENTS.md` | `UI-CMN-001` | This spec | `SPEC-AH-002` | `WP-AH-001` |
|---|---|---|---|---|---|
| Repository rules | Authoritative | Reference only | Reference only | Reference only | Reference only |
| Shared UI rules | Governing | Authoritative | Reference only | Implements | Reference only |
| Project UI details | Reference only | Governing | Reference only | Authoritative | Reference only |
| Engineering equations | Not applicable | Not applicable | Authoritative | Reference only | Reference only |
| Configuration and calculation contracts | Not applicable | Not applicable | Authoritative | Reference only | Reference only |
| Data contracts | Not applicable | Not applicable | Authoritative | Reference only | Reference only |
| Build and standalone runtime rules | Governing | Reference only | Authoritative | Reference only | Reference only |
| Requirement IDs | — | Defines `UI-CMN-####` | Defines and registers `REQ-AH-####` | Uses `REQ-AH-####` | Uses both sets |
| Task IDs | — | — | — | — | Defines `T#` |
| Schedule and status | — | — | Records basis | — | Authoritative |
| Test reports | Governing | Defines UI evidence | Defines technical evidence | Defines project UI evidence | Requires and links reports |

Conflict rule:

- `AGENTS.md` controls all four controlled documents.
- If an engineering, build or data requirement differs, this spec controls.
- If a shared UI requirement differs, `UI-CMN-001` controls.
- If a project UI requirement differs, `SPEC-AH-002` controls.
- If schedule or execution status differs, `WP-AH-001` controls.
- A spec change requires a workplan impact review in the same edit cycle.
- Each workplan implementation task must reference one or more requirement IDs.

### 1.4 Requirement IDs

Requirements use stable IDs:

- `REQ-AH-0001` to `REQ-AH-0099` — governance and engineering basis.
- `REQ-AH-0100` to `REQ-AH-0199` — configuration and calculation.
- `REQ-AH-0200` to `REQ-AH-0299` — HTML, UI, data and export.
- `REQ-AH-0300` to `REQ-AH-0399` — verification and harness checks.
- `REQ-AH-0400` to `REQ-AH-0499` — deliverables and reports.

Rules:

- Each ID has one owner document: `SPEC-AH-001` or `SPEC-AH-002`. §1.7 holds the master register.
- Do not define an ID twice. Do not reuse an ID. A new requirement takes the next unused number.
- `UI-CMN-001` §2 defines and registers the `UI-CMN-####` IDs with `UI-CMN-001` as owner.
- Phase 0.1 assigned five new IDs: `REQ-AH-0011`, `REQ-AH-0132`, `REQ-AH-0222`, `REQ-AH-0223` and
  `REQ-AH-0307`. §2.3 records the reason for each.

### 1.5 Canonical names

| Item | Canonical name |
|---|---|
| Project | `asme_harness` |
| Active workplan | `WP-AH-001` |
| Technical spec | `SPEC-AH-001` |
| Project UI spec | `SPEC-AH-002` |
| Common UI spec | `UI-CMN-001` |
| Shared workplan | `WP-CMN-001` |
| Combined page, if selected | `asme-harness-workbench` |
| Calculation page, if selected | `asme-harness-calculation` |
| Configuration page, if selected | `asme-harness-configuration` |

### 1.6 Programme basis and readiness provenance

The schedule scenarios below are technical estimates. They are not the approved timeline.

| Programme scenario | Duration |
|---|---|
| Optimistic | 50–60 working days |
| Realistic | 60–80 working days |
| Full Validation Programme | 80–100 working days |

The original `95–98%` readiness from source B is a historical estimate. It is not the current readiness value. Current readiness by area is in §11.3.

### 1.7 Requirement register and owner documents

This is the master register. It lists every `REQ-AH-####` ID in the controlled specifications.
Each ID has one owner document. `SPEC-AH-002` §4 repeats the rows that it owns. `UI-CMN-001` §2
holds the `UI-CMN-####` register.

| ID | Owner document | Section | Title | Verification |
|---|---|---|---|---|
| `REQ-AH-0001` | `SPEC-AH-001` | §3.2 | Calculation scope | Engineering review |
| `REQ-AH-0003` | `SPEC-AH-001` | §3.1 | Codes and standards | Engineering review |
| `REQ-AH-0006` | `SPEC-AH-001` | §11.2 | Release 1 baseline controls | Engineering review |
| `REQ-AH-0007` | `SPEC-AH-001` | §3.6 | Risk register | Engineering review |
| `REQ-AH-0008` | `SPEC-AH-001` | §11.1 | Known issues | Workplan review |
| `REQ-AH-0009` | `SPEC-AH-001` | §11.3 | Readiness by area | Workplan review |
| `REQ-AH-0010` | `SPEC-AH-001` | §12 | Change control | Workplan review |
| `REQ-AH-0011` | `SPEC-AH-001` | §3.3 | Governing standards matrix | Engineering review |
| `REQ-AH-0031` | `SPEC-AH-001` | §3.4 | Load path matrix | Engineering review |
| `REQ-AH-0032` | `SPEC-AH-001` | §3.5 | Assumptions register | Engineering review |
| `REQ-AH-0101` | `SPEC-AH-001` | §4.1 | Harness types | Configuration test (planned) |
| `REQ-AH-0103` | `SPEC-AH-001` | §4.2 | Parameters and factors | Configuration test (planned) |
| `REQ-AH-0105` | `SPEC-AH-001` | §5.2 | Load cases | Calculation test (planned) |
| `REQ-AH-0106` | `SPEC-AH-001` | §5.1 | Inputs and outputs | Calculation test (planned) |
| `REQ-AH-0107` | `SPEC-AH-001` | §4.3 | Configuration object | Configuration test (planned) |
| `REQ-AH-0108` | `SPEC-AH-001` | §4.4 | Call contract | Configuration test (planned) |
| `REQ-AH-0110` | `SPEC-AH-001` | §5.4 | Lug plate checks | Calculation test (planned) |
| `REQ-AH-0118` | `SPEC-AH-001` | §5.5 | Gusset and weld groups | Calculation test (planned) |
| `REQ-AH-0121` | `SPEC-AH-001` | §5.6 | AWWA M11 cross-check | Calculation test (planned) |
| `REQ-AH-0125` | `SPEC-AH-001` | §5.7 | Pipe shell stress | Calculation test (planned) |
| `REQ-AH-0128` | `SPEC-AH-001` | §5.8 | Envelope | Calculation test (planned) |
| `REQ-AH-0129` | `SPEC-AH-001` | §5.9 | Fatigue screening | Calculation test (planned) |
| `REQ-AH-0130` | `SPEC-AH-001` | §5.10 | Quantity take-off | Calculation test (planned) |
| `REQ-AH-0131` | `SPEC-AH-001` | §5.11 | Fabrication validation | Calculation test (planned) |
| `REQ-AH-0132` | `SPEC-AH-001` | §5.3 | Thrust and tie rods | Calculation test (planned) |
| `REQ-AH-0201` | `SPEC-AH-001` | §6.1 | Standalone rule | Pipeline harness (planned) |
| `REQ-AH-0202` | `SPEC-AH-001` | §6.2 | Common folder and build-time source | Pipeline harness (planned) |
| `REQ-AH-0203` | `SPEC-AH-001` | §6.3 | One Node build | Pipeline harness (planned) |
| `REQ-AH-0204` | `SPEC-AH-001` | §6.4 | `ui_help.json` is build-only | Pipeline harness (planned) |
| `REQ-AH-0205` | `SPEC-AH-001` | §6.5 | Source and output folders | Pipeline harness (planned) |
| `REQ-AH-0206` | `SPEC-AH-001` | §6.6 | CDN removal and 3D path | Pipeline harness (planned) |
| `REQ-AH-0216` | `SPEC-AH-001` | §8.1 | Pipe dimensions | Data test (planned) |
| `REQ-AH-0217` | `SPEC-AH-001` | §8.2 | Rod stress areas | Data test (planned) |
| `REQ-AH-0218` | `SPEC-AH-001` | §8.3 | Material properties | Data test (planned) |
| `REQ-AH-0219` | `SPEC-AH-001` | §8.4 | Standards data | Data test (planned) |
| `REQ-AH-0220` | `SPEC-AH-001` | §8.5 | Help text | Data test (planned) |
| `REQ-AH-0221` | `SPEC-AH-001` | §8.6 | Default sample preset | Regression test (planned) |
| `REQ-AH-0222` | `SPEC-AH-001` | §4.5 | Delivery-mode evaluation | Architecture review |
| `REQ-AH-0301` | `SPEC-AH-001` | §9.1 | Sizing checklist | Regression test (planned) |
| `REQ-AH-0302` | `SPEC-AH-001` | §9.2 | Regression cases | Regression test (planned) |
| `REQ-AH-0303` | `SPEC-AH-001` | §9.4 | Fabrication and verification expansion | Verification test (planned) |
| `REQ-AH-0304` | `SPEC-AH-001` | §9.3 | Numerical stability | Verification test (planned) |
| `REQ-AH-0305` | `SPEC-AH-001` | §9.5 | Pipeline harness checks | Pipeline harness (planned) |
| `REQ-AH-0306` | `SPEC-AH-001` | §9.6 | Test organisation | Pipeline harness (planned) |
| `REQ-AH-0401` | `SPEC-AH-001` | §10 | Deliverables and reports | Workplan review |
| `REQ-AH-0207` | `SPEC-AH-002` | §2.1 | Shell layout | Layout harness (planned) |
| `REQ-AH-0208` | `SPEC-AH-002` | §2.3 | Header and menu actions | Layout harness (planned) |
| `REQ-AH-0209` | `SPEC-AH-002` | §2.4 | Sidebar and content area | Layout harness (planned) |
| `REQ-AH-0210` | `SPEC-AH-002` | §2.5 | KPI cards | Layout harness (planned) |
| `REQ-AH-0211` | `SPEC-AH-002` | §2.6 | Input table | Layout harness (planned) |
| `REQ-AH-0212` | `SPEC-AH-002` | §2.7 | Schematic | Layout harness (planned) |
| `REQ-AH-0213` | `SPEC-AH-002` | §2.8 | Calculation sheet | Layout harness (planned) |
| `REQ-AH-0214` | `SPEC-AH-002` | §2.9 | Configurator and comparison panels | Layout harness (planned) |
| `REQ-AH-0215` | `SPEC-AH-002` | §2.10 | Report export and print | Pipeline harness (planned) |
| `REQ-AH-0223` | `SPEC-AH-002` | §2.2 | Theme and token application | Layout harness (planned) |
| `REQ-AH-0307` | `SPEC-AH-002` | §3 | Layout harness criteria | Layout harness (planned) |

Every verification link above is planned. No test ID (`TLxxx`) exists yet. `WP-AH-001` Phase 1
creates the three logs and the test files. Assign test IDs in the same edit cycle that creates
them.

## 2. Source trace matrix

This is the master trace for the two archived sources. It proves that every archived technical
detail has a destination. No detail is silently dropped. Each row names the document that owns the
content.

### 2.1 Columns

| Column | Purpose |
|---|---|
| Trace ID | Stable ID, for example `TR-001` |
| Archived source | File and section |
| Source summary | Short description |
| Target document | `SPEC-AH-001`, `SPEC-AH-002`, `UI-CMN-001` or `WP-AH-001` |
| Target section | Destination section in the target document |
| Disposition | `KEEP`, `MERGE`, `REHOME` or `ARCHIVE ONLY` |
| Requirement ID | ID from §1.7 or from `UI-CMN-001` §2 |
| Verification link | Acceptance or test ID; `—` until Phase 1 assigns one |
| Note | Reason, ID range or warning |

### 2.2 Dispositions

- `KEEP` — copy the technical detail into the spec with little or no change.
- `MERGE` — combine overlapping detail from both archived files.
- `REHOME` — move content to `WP-AH-001` because it is scheduling or status data.
- `ARCHIVE ONLY` — keep as history in Appendix B; do not use for current build.
- A row whose target is `SPEC-AH-002` or `UI-CMN-001` records content that moved out of this spec
  in Phase 0.1. The content is not lost. §7 names the new owner.

### 2.3 Matrix

| Trace ID | Archived source | Source summary | Target document | Target section | Disposition | Requirement ID | Verification link | Note |
|---|---|---|---|---|---|---|---|---|
| `TR-001` | A §1 | Codes and standards | `SPEC-AH-001` | §3.1 | `MERGE` | `REQ-AH-0003` | — | First definition of `REQ-AH-0003`. |
| `TR-002` | A §2 | Calculation scope | `SPEC-AH-001` | §1.2, §3.2 | `KEEP` | `REQ-AH-0001` | — | — |
| `TR-003` | A §3.1 | Four AWWA M11 types | `SPEC-AH-001` | §4.1 | `KEEP` | `REQ-AH-0101` | — | — |
| `TR-004` | A §3.2 | Design consolidation impact | `SPEC-AH-001` | §4.1 | `MERGE` | `REQ-AH-0101` | — | A dangling ID was removed in Phase 0.1; the row now uses the defining ID. |
| `TR-005` | A §3.3 | Key design parameters | `SPEC-AH-001` | §4.2 | `KEEP` | `REQ-AH-0103` | — | — |
| `TR-006` | A §3.4 | Bend thrust factor | `SPEC-AH-001` | §4.2 | `KEEP` | `REQ-AH-0103` | — | Applied in §5.3 under `REQ-AH-0132`. A dangling ID was removed in Phase 0.1. |
| `TR-007` | A §3.5 | W1/W2/W3 weld groups | `SPEC-AH-001` | §5.5 | `KEEP` | `REQ-AH-0118` | — | — |
| `TR-008` | A §3.6 | Pressure hierarchy | `SPEC-AH-001` | §5.2 | `KEEP` | `REQ-AH-0105` | — | — |
| `TR-009` | A §4 Step 1 | Thrust and tie-rod check | `SPEC-AH-001` | §5.3 | `KEEP` | `REQ-AH-0132` | — | New ID in Phase 0.1. §5.1 keeps `REQ-AH-0106`. |
| `TR-010` | A §4 Step 2 | Lug plate checks | `SPEC-AH-001` | §5.4 | `KEEP` | `REQ-AH-0110` | — | — |
| `TR-011` | A §4 Step 3 | Gusset and weld groups | `SPEC-AH-001` | §5.5 | `KEEP` | `REQ-AH-0118` | — | — |
| `TR-012` | A §4 Step 4 | AWWA M11 cross-check | `SPEC-AH-001` | §5.6 | `KEEP` | `REQ-AH-0121` | — | — |
| `TR-013` | A §4 Step 5 | Pipe shell stress | `SPEC-AH-001` | §5.7 | `KEEP` | `REQ-AH-0125` | — | — |
| `TR-014` | A §4 Step 6 | Load envelope | `SPEC-AH-001` | §5.8 | `KEEP` | `REQ-AH-0128` | — | — |
| `TR-015` | A §5 | Sizing workflow checklist | `SPEC-AH-001` | §9.1 | `KEEP` | `REQ-AH-0301` | — | — |
| `TR-016` | A §6.1 | Single-file architecture | `SPEC-AH-001` | §6.1 | `KEEP` | `REQ-AH-0201` | — | — |
| `TR-017` | A §6.2 | Exact CSS tokens | `UI-CMN-001`, `SPEC-AH-002` | §3.3; Appendix A | `MERGE` | `UI-CMN-0003`; `REQ-AH-0223` | — | Legacy map is project history. Token authority is shared. |
| `TR-018` | A §6.3 | Layout and components | `SPEC-AH-002` | §2.1–§2.7 | `MERGE` | `REQ-AH-0207` | — | Range `REQ-AH-0207` to `REQ-AH-0212`, plus `REQ-AH-0223`. |
| `TR-019` | A §6.4 | Lookup data and sample preset | `SPEC-AH-001` | §8.1–§8.6 | `KEEP` | `REQ-AH-0216` | — | Range `REQ-AH-0216` to `REQ-AH-0221`. Old `REQ-AH-0210` is a KPI card ID. |
| `TR-020` | A §6.5 | Report export and print | `SPEC-AH-002` | §2.10 | `KEEP` | `REQ-AH-0215` | — | Moved in Phase 0.1. |
| `TR-021` | A §7.1 | Archived v4 equations | `SPEC-AH-001` | Appendix B | `ARCHIVE ONLY` | — | — | History only. |
| `TR-022` | A §7.2 | Ten agreed decisions | `SPEC-AH-001` | §3.2, §5 | `MERGE` | — | — | Cross-cutting; see §1.7. A dangling ID was removed in Phase 0.1. |
| `TR-023` | A §7.3 | v5 validation evidence | `SPEC-AH-001` | §9.2 | `KEEP` | `REQ-AH-0302` | — | — |
| `TR-024` | A §7.4 | v6 four-type upgrade | `SPEC-AH-001` | §4.1, §9.2 | `MERGE` | `REQ-AH-0101` | — | — |
| `TR-025` | B §1 | Rev B objectives | `SPEC-AH-001` | §1.2, §3.4 | `MERGE` | — | — | Scope statement; see `REQ-AH-0031`. A dangling ID was removed in Phase 0.1. |
| `TR-026` | B §2 | Load path matrix | `SPEC-AH-001` | §3.4 | `KEEP` | `REQ-AH-0031` | — | — |
| `TR-027` | B §3 | Assumptions register | `SPEC-AH-001` | §3.5 | `KEEP` | `REQ-AH-0032` | — | — |
| `TR-028` | B §4 | Governing standards matrix | `SPEC-AH-001` | §3.3 | `MERGE` | `REQ-AH-0011` | — | New ID in Phase 0.1. §3.1 keeps `REQ-AH-0003`. |
| `TR-029` | B §5.1 | Fatigue screening | `SPEC-AH-001` | §5.9 | `KEEP` | `REQ-AH-0129` | — | — |
| `TR-030` | B §5.2 | Quantity take-off | `SPEC-AH-001` | §5.10 | `KEEP` | `REQ-AH-0130` | — | — |
| `TR-031` | B §6 | Fabrication validation | `SPEC-AH-001` | §5.11, §9.4 | `MERGE` | `REQ-AH-0131` | — | — |
| `TR-032` | B §7 | Configuration comparison | `SPEC-AH-002` | §2.9 | `MERGE` | `REQ-AH-0214` | — | Report deliverable stays in `SPEC-AH-001` §10. |
| `TR-033` | B §8 | Architecture extensions | `SPEC-AH-001` | §6.2, §6.3 | `MERGE` | `REQ-AH-0202` | — | Also `REQ-AH-0203`. |
| `TR-034` | B §9 | Schedule revision | `WP-AH-001` | §6.3 | `REHOME` | — | — | Programme basis stays in `SPEC-AH-001` §1.6. |
| `TR-035` | B §10 | Verification expansion | `SPEC-AH-001` | §9.1–§9.4 | `KEEP` | `REQ-AH-0303` | — | — |
| `TR-036` | B §11 | Numerical stability | `SPEC-AH-001` | §9.3 | `KEEP` | `REQ-AH-0304` | — | — |
| `TR-037` | B §12 | Release 1 scope | `SPEC-AH-001` | §11.2 | `MERGE` | `REQ-AH-0006` | — | Target section corrected in Phase 0.1. |
| `TR-038` | B §13 | Risk register | `SPEC-AH-001` | §3.6, §11 | `MERGE` | `REQ-AH-0007` | — | — |
| `TR-039` | B §14 | Additional deliverables | `SPEC-AH-001` | §10 | `KEEP` | `REQ-AH-0401` | — | — |
| `TR-040` | B §15 | Rev B outcome and readiness | `WP-AH-001` | §6.3 | `REHOME` | — | — | Area readiness stays in `SPEC-AH-001` §11.3. |

Matrix notes:

- `Verification link` is `—` for every row. `TLxxx` test IDs do not exist yet. `WP-AH-001` Phase 1
  creates the logs and tests; write the test IDs into this column in that same edit cycle.
- Phase 0.1 corrected four duplicate ID definitions and four dangling trace IDs. See §1.7.
- Major spec sections carry source tags, for example `[Source A §4 Step 3]` or `[Source B §11]`.

## 3. Engineering basis

### 3.1 Codes and standards `[Source A §1]`

`REQ-AH-0003`

| Code or standard | Scope |
|---|---|
| ASME B31.3 | Design versus hydrotest load cases, occasional stress factor, shell stress limits |
| ASME B36.10M and B36.19M | Pipe outside diameters and wall thicknesses |
| AWWA Manual M11, 5th edition | Bend thrust, Type-P harness weld checks, Type-P and Type PR geometry basis |
| ASTM and ASME material specifications | Material yield strength, ultimate strength, and allowable stress |
| ISO 898-1 and ISO 3506-1 | Metric fastener properties and tensile stress area |
| AWS D1.1, D1.6, and AISC 360 | Weld throat, allowable weld shear, plate tension, bearing, tear-out, and bending |
| ASME BPVC VIII-2, WRC 107/297, ASCE 2024 | Local shell stress checks and advisory limits |

Code edition note: confirm the specific editions and addenda held by the project before certified calculation.

### 3.2 Calculation scope `[Source A §2]`

`REQ-AH-0001`

The calculation verifies flange adaptor thrust restraint for tie-rod, lug plate, taper gusset, weld group, and pipe shell checks. It covers four selectable AWWA M11 harness types and three legacy v5 branches.

The work includes:

1. Load case, fitting factor, and thrust area.
2. Tie-rod sizing and load distribution.
3. Lug and plug plate verification.
4. Design-dependent gusset mechanics.
5. W1/W2/W3 weld groups and AWWA M11 cross-check.
6. Pipe wall hoop and local shell bending checks.
7. Load case envelope.

### 3.3 Governing standards matrix `[Source B §4]`

`REQ-AH-0011`

| Check | Governing standard |
|---|---|
| Pressure thrust | AWWA M11 |
| Tie rods | AISC 360 |
| Lug plates | AISC 360 |
| Harness plates | AISC 360 |
| Weld groups | AWS D1.1 |
| Pipe shell assessment | WRC 537 / WRC 107 |
| Material properties | ASME BPVC Section II |
| Pipe dimensions | ASME B36.10M / B36.19M |

Every report must identify the governing standard, applicable clause, method, and acceptance criteria.

### 3.4 Load path matrix `[Source B §2]`

`REQ-AH-0031`

Supported configurations: `P-1`, `P-2`, `PR-1`, `PR-2`, and approved custom arrangements.

For each configuration, record:

- load source;
- effective pressure area basis;
- pressure thrust method;
- primary load path;
- secondary load path;
- tie-rod force allocation assumptions;
- back-member participation;
- weld groups involved;
- governing calculations;
- method limitations.

If no validated load path exists, set status to `REVIEW REQUIRED`. Include the load path matrix in calculation reports, design reviews, and verification documents.

### 3.5 Design basis assumptions register `[Source B §3]`

`REQ-AH-0032`

Maintain a controlled register with these categories:

- structural assumptions: linear-elastic behaviour, small deflection, member idealisation;
- loading assumptions: static, surge, hydrotest, and cyclic loading;
- material assumptions: property source, corrosion allowance, temperature;
- fabrication assumptions: weld quality, plate tolerances, fit-up tolerances;
- installation assumptions: tie-rod alignment, assembly sequence, access limits;
- pipe shell assumptions: local shell behaviour and reinforcement assumptions.

Reports must show active assumptions.

### 3.6 Risk register `[Source B §13]`

`REQ-AH-0007`

| Risk | Mitigation |
|---|---|
| Incorrect load-path assumptions | Controlled load path matrix |
| Numerical instability | Numerical stability testing |
| Fabrication impossible despite structural PASS | Fabrication feasibility validation |
| Fatigue loading overlooked | Fatigue screening module |
| Weight estimation errors | Automated quantity take-off |
| Inconsistent standards application | Governing standards matrix |
| Assumptions not documented | Design basis assumptions register |

## 4. Configuration contract

### 4.1 Harness types `[Source A §3.1]`

`REQ-AH-0101`

| Design type | Family | Rear member | `L_member` | `k_circ` | `k_ring` |
|---|---|---|---|---|---|
| `TYPE_PR_2RING` | Continuous ring | Two | `pi D_o / n` | 0.85 | 1.00 |
| `TYPE_PR_1RING` | Continuous ring | One | `pi D_o / n` | 0.85 | 1.25 |
| `TYPE_P_2PLATE` | Local plug plate | Two | `X` | 1.15 | 1.00 |
| `TYPE_P_1PLATE` | Local plug plate | One | `X` | 1.15 | 1.40 |
| `TWO_RING` | Legacy ring | Two | `X` | 1.00 | 1.00 |
| `ONE_RING` | Legacy ring | One | `X` | 1.00 | 1.25 |
| `RECT_PLUG_TAPER` | Legacy rectangular plug | One or N/A | `X` | 1.00 | 1.00 |
| `FLARED_NOTCHED_LUG` | Reference lug | — | — | — | 1.00 |

`v6 = !legacy`. For v6 local plate types, `isPlate` must be defined in the schematic scope together with `v6`. Omitting `v6` causes a runtime error.

A local plug plate is an arc segment on the top of the pipe, not a continuous ring.

### 4.2 Parameters and factors `[Source A §3.3–§3.6]`

`REQ-AH-0103`

- Load distribution factor `k_e`: default 1.10. Presets: 1.00, 1.05, 1.10, 1.15, 1.20, 1.25, CUSTOM.
- Occasional stress factor `k_occ`: 1.00 design; 1.33 hydrotest and surge.
- Single-member penalty `k_ring`: 1.25 single ring; 1.40 single local plate.
- Circumferential load factor `k_circ`: 0.85 ring; 1.15 local plate; 1.00 legacy.
- Effective circumferential width `L_member`: `pi D_o / n` for rings; `X` for plates and legacy.
- Fitting factor: `k_bend = 2 sin(theta / 2)`.
- Pressure hierarchy: `p_test = k_test p`; `p_surge = k_wh p`.
- Envelope: max of design, hydrotest, and surge by `maxOverallU`.

### 4.3 Configuration object

`REQ-AH-0107`

The configuration engine returns one immutable object:

```text
configuration = {
  designType,
  family,
  rearMemberPresent,
  pipeOD,
  pipeWall,
  sealDiameter,
  thrustBasis,
  fittingCase,
  bendAngle,
  kBend,
  rodCount,
  rodSize,
  ke,
  plateThickness,
  plateWidthX,
  plateLengthY,
  backMemberThickness,
  gussetCount,
  gussetThickness,
  gussetHeight,
  gussetAngle,
  weldW1,
  weldW2,
  weldW3,
  weldM11,
  repadThickness,
  materialSet,
  fm
}
```

`fm` is the factor model with `k_circ`, `k_ring`, `k_bend`, `k_occ`, `L_member`, and load case.

### 4.4 Configuration call contract

`REQ-AH-0108`

Configuration call:

```text
Configuration.resolve(inputs) -> configuration
```

Calculation call:

```text
Calculation.evaluate(configuration, loadCase) -> results
```

Rules:

- The configuration engine does not read DOM state.
- The calculation engine does not read DOM state.
- Neither engine writes directly to the page.
- The page layer maps inputs to the engines and renders results.

### 4.5 Delivery-mode evaluation

`REQ-AH-0222`

| Mode | Standalone | Live configuration call | Review result |
|---|---:|---:|---|
| One combined HTML | Yes | Yes, in-page function call | Recommended if call is required |
| Two separate HTML files | Yes | Yes, only if each file inlines the same configuration module | Possible; needs version and hash checks |
| Two files with manual JSON handoff | Yes | No live call | Possible; changes the workflow |

Runtime cross-file import, local `fetch()`, and CDN import are not allowed in delivered HTML.

## 5. Calculation contract

### 5.1 Inputs and outputs `[Source A §4]`

`REQ-AH-0106`

Inputs come from the configuration object. Outputs include:

- effective thrust area and thrust force;
- rod force and rod utilisation;
- lug plate utilisation;
- gusset utilisation;
- W1/W2/W3 weld utilisation;
- AWWA M11 weld utilisation;
- pipe shell utilisation;
- active load case;
- advisories and failure reasons.

### 5.2 Load cases `[Source A §3.6, §4 Step 6]`

`REQ-AH-0105`

```text
p_test = k_test p
p_surge = k_wh p
resDesign = evaluate(p, 1.00)
resHydro = evaluate(p_test, 1.33)
resSurge = evaluate(p_surge, 1.33)
ENVELOPE = max(resDesign, resHydro, resSurge) by maxOverallU
```

If `k_wh <= k_test`, surge is bounded by hydrotest. If `k_wh > k_test`, an independent surge case opens and the status banner turns red.

### 5.3 Thrust and tie rods `[Source A §4 Step 1]`

`REQ-AH-0132`

```text
P = 0.1 * p_active                         [MPa]
A_seal = pi De^2 / 4
A_OD = pi Do^2 / 4
A_ID = pi (Do - 2t)^2 / 4
A_eff = A_seal | A_OD | A_ID
k_bend = 2 sin(theta / 2)
F_t = P A_eff k_bend                       [N]
F_t_dead_od = P A_OD
F_t_table = F_t_dead_od k_bend
T_rod = (F_t / n) k_e                      [N/rod]
sigma_t = T_rod / A_t <= min(0.90 Fy, (Fy / FS) k_occ)
```

Rules:

- Use threaded tensile stress area `A_t`, not gross shank area.
- Set `De = Do` when the gasket seals on the pipe OD.
- Never apply M11 Table 7-3 maximum force directly to a bend without `k_bend`.
- Check high-strength fastener fracture cap where applicable.

### 5.4 Lug plate checks `[Source A §4 Step 2]`

`REQ-AH-0110`

```text
sigma_net = F_lug / ((X - d_h) tp) <= min(0.90 Fy, 0.60 Fy k_occ)
sigma_brg = F_lug / (d_h tp) <= min(1.80 Fy, 1.50 Fy k_occ)
tau_tear = F_lug / (2 (e - d_h / 2) tp) <= min(0.54 Fy, 0.40 Fy k_occ)
sigma_b_lug = F_lug L_arm / (X tp^2 / 6) <= min(0.90 Fy, 0.66 Fy k_occ)
```

`L_arm` is `E` for no gusset, `E - h_g` for one gusset, and `E - 0.85 h_g` for two or more gussets.

### 5.5 Gusset and weld groups `[Source A §4 Step 3]`

`REQ-AH-0118`

```text
effSpan = A - tp - T_s_eff
L_gus = effSpan                                      for two-member
L_gus = max(12, effSpan + 0.5 hg tan(alpha_g))       for one-member and legacy rect

F_gus legacy = Flug E k_ring / (L_gus ng)
F_gus v6 = Flug E (0.85 + 0.15 cos(alpha_g)) k_ring k_circ / (hg cos(alpha_g) ng)
```

Weld lengths:

```text
L_w1 = L_member + tp
L_w2 = pi Do/n + T_s_eff       for v6 ring two-member
L_w2 = Y + T_s_eff             for plate or legacy two-member
L_w2 = ng L_gus                for one-member
L_w3 = ng hg                   for two-member
L_w3 = hg                      otherwise
```

Weld checks:

```text
F_direct_i = F_lug L_wi / (L_w1 + L_w2)
F_cpl = F_lug E k_ring k_circ / L_couple
F_w1 = F_direct_1 + F_cpl
F_w2 = F_direct_2 + F_cpl
F_w3 = ng F_gus
tau_wi = F_wi / (2 0.707 wi L_wi) <= 0.30 F_exx k_occ
U_weld_groups = max(U_w1, U_w2, U_w3)
```

For `RECT_PLUG_TAPER`, keep `L_w3 = hg` as conservative unless full double-sided welds are verified.

### 5.6 AWWA M11 cross-check `[Source A §4 Step 4]`

`REQ-AH-0121`

```text
p_psi = p_bar 14.5038 k_bend
M_r = p_psi pi Do_in^2 E_in / (4000 N_L)
f_b = M_r / (2 b_back (A_in - Ts_in / 2))
f_v = p_psi pi Do_in^2 / (8000 w_weld N_L)
f_r_back = sqrt(f_b^2 + f_v^2)
t_b = f_r_back / (0.30 sigma_w k_occ 0.707) 25.4
```

For v6 continuous rings, `b_back = pi Do_in / 2` and `w_weld = pi Do_in`. For local plates and legacy branches, `b_back = Y_in` and `w_weld = X_in + Y_in`.

This chain is an independent cross-check. It is not a substitute for W1/W2/W3 checks.

### 5.7 Pipe shell stress `[Source A §4 Step 5]`

`REQ-AH-0125`

```text
sigma_hoop = P Do / (2t)
sigma_shell v6 = 1.5 Flug E k_ring k_circ / (L_member (t + t_pad)^2)
sigma_shell legacy = 1.5 Flug E k_ring / (A (t + t_pad)^2)
sigma_vm = sqrt(sigma_hoop^2 + sigma_shell^2 + sigma_hoop sigma_shell)
```

Allowables:

- `1.50 Fy` design;
- `1.80 Fy` hydrotest and surge.

When `Do / t > 40`, closed-form `sigma_vm` is indicative only. Verify with WRC 107/297 or FEA against ASME VIII-2 Annex 4-1 limits.

### 5.8 Envelope `[Source A §4 Step 6]`

`REQ-AH-0128`

`ENVELOPE` selects the case with maximum `maxOverallU`. The active case, `k_bend`, `k_wh`, `k_ring`, and design type appear on the schematic and exported report.

### 5.9 Fatigue screening `[Source B §5.1]`

`REQ-AH-0129`

Inputs: pressure cycling, surge frequency, pump start and stop frequency, and operating cycle data.

Outcomes:

- `NOT EVALUATED`;
- `LOW FATIGUE CONCERN`;
- `DETAILED FATIGUE ASSESSMENT REQUIRED`.

The software must not imply fatigue adequacy without a dedicated assessment.

### 5.10 Quantity take-off `[Source B §5.2]`

`REQ-AH-0130`

Generate:

- steel component weights: harness plate, lug plate, gusset, back member, reinforcement;
- fastener quantities: rod count, rod length, nut count, washer count;
- welding: weld lengths and weld volumes;
- totals: assembly weight, steel tonnage, material summary.

Export formats: CSV, PDF summary schedules, and report appendices.

### 5.11 Fabrication validation `[Source B §6]`

`REQ-AH-0131`

Validate:

- installation access: nut, washer, rod insertion, and tool access;
- welding access: torch access, continuous weld feasibility, weld termination access;
- inspection access: visual inspection and NDT access;
- assembly sequence: constructability and fit-up sequence.

Fabrication failures are reported separately from structural failures.

## 6. HTML page architecture

### 6.1 Standalone rule `[Source A §6.1]`

`REQ-AH-0201`

Each delivered HTML:

- is one self-contained HTML file;
- uses embedded CSS and JavaScript;
- uses inline SVG or local inline renderer code;
- runs from `file://` with no web server;
- has no external font, icon library, CSS framework, CDN script, or local asset reference;
- has no runtime `fetch()` for local files;
- has no cross-file ES-module import;
- has no `href` or `src` pointing at a local file.

### 6.2 Common folder and build-time source

`REQ-AH-0202`

Shared build-time source lives in repo-level `common/`:

The manifest schema lives in root `config/schemas/`. `common/manifest.json` is the only data
instance. `common/README.md` lists every candidate item with available / planned / deferred
status. The implemented set is declared in the manifest.

```text
common/
  README.md
  manifest.json
  definitions/
  tokens/tokens.css
  theme/
  layout/
  shell/
  navigation/
  buttons/
  forms/
  cards/
  tables/
  overlay/
  feedback/
  icons/
  export/
  vendor/three/          (deferred to Phase 3)
  build/inline-common.mjs
  test/
  workplan/
  log/                   (deferred)
```

Rules:

- delivered HTML must not reference `common/`;
- each common module has one `Common<Name>` namespace export, with definitions and classes kept project-neutral;
- modules declare `dependsOn` in `common/manifest.json`;
- the manifest validates against the root schema in `config/schemas/`;
- a project selects implemented modules by name in `asme_harness/config/project.json`;
- modules carry no project data;
- modules use tokens, not literal colours;
- module CSS uses module-prefixed class names;
- each module and the inline helper have a test in `common/test/`;
- semantic version in `common/manifest.json` is written to `<meta name="common-version">`.

Map source B module names to the new structure:

| Source B module | New location |
|---|---|
| `governance/loadPathMatrix.js` | `engine/governance/loadPathMatrix.js` |
| `governance/assumptionsRegister.js` | `engine/governance/assumptionsRegister.js` |
| `governance/standardsRegister.js` | `engine/governance/standardsRegister.js` |
| `governance/calculationRegister.js` | `engine/governance/calculationRegister.js` |
| `fabrication/accessValidation.js` | `engine/fabrication/accessValidation.js` |
| `fabrication/assemblyChecks.js` | `engine/fabrication/assemblyChecks.js` |
| `fabrication/installationChecks.js` | `engine/fabrication/installationChecks.js` |
| `quantityTakeoff/weights.js` | `engine/quantityTakeoff/weights.js` |
| `quantityTakeoff/weldLengths.js` | `engine/quantityTakeoff/weldLengths.js` |
| `quantityTakeoff/materialSummary.js` | `engine/quantityTakeoff/materialSummary.js` |
| `quantityTakeoff/boqExport.js` | `engine/quantityTakeoff/boqExport.js` |

### 6.3 One Node build

`REQ-AH-0203`

One build command is used:

```text
node asme_harness/engine/build.mjs
```

`common/build/inline-common.mjs` is a helper imported by that script. It is not a second build command.

The build reads:

- `asme_harness/config/pages.json`;
- `asme_harness/config/project.json`;
- `asme_harness/ui/src/ui_help.json`;
- `asme_harness/data/*.json`;
- `common/manifest.json`;
- approved common modules;
- approved vendored code;
- engine source files.

The build writes:

- one combined page, or separate standalone pages;
- inlined tokens;
- inlined common CSS and JavaScript;
- inlined project data;
- inlined `ui_help.json`;
- inlined engines;
- `<meta name="page-id">`;
- `<meta name="common-version">`;
- `<meta name="project-version">`.

### 6.4 `ui_help.json` is build-only

`REQ-AH-0204`

`ui_help.json` is a build source. The delivered HTML embeds it as static JSON. The delivered HTML must not fetch `ui_help.json`. This owner decision overrides the runtime `fetch()` wording in `AGENTS.md` §18.1.

### 6.5 Source and output folders

`REQ-AH-0205`

```text
asme_harness/
  ui/src/
  ui/dist/
  engine/
  data/
  config/
  test/
  test_output/
  docs/
  workplan/
  log/
  archive/
```

- `ui/src/` holds editable page source.
- `ui/dist/` holds delivered standalone HTML.
- `archive/legacy-html/` holds current legacy HTML files.
- `archive/superseded-workplans/` holds the two archived Markdown files.

### 6.6 CDN removal and 3D path

`REQ-AH-0206`

The current configurator loads external modules from `unpkg.com`. This is not allowed in the delivered page.

Approved target: the delivered configurator must be standalone if possible.

Options:

1. Vendor Three.js and `OrbitControls` under `common/vendor/three/`, include the licence, and inline a local bundle at build time.
2. Replace the Three.js view with inline SVG or Canvas rendering and project-owned orbit controls.
3. Keep the current file only as a legacy archive item. This option is not preferred.

Delivered HTML must not contain `unpkg.com`, `es-module-shims`, runtime import maps, or external module imports.

## 7. UI requirements — moved to `SPEC-AH-002`

`SPEC-AH-001` holds no project UI component section. Phase 0.1 of `WP-AH-001` moved §7.1–§7.10
of revision 0.1 to `SPEC-AH-002`. Shared UI rules live in `UI-CMN-001` under `AGENTS.md` §18.
The master requirement register in §1.7 records the owner document of each `REQ-AH-####` ID.

| Revision 0.1 section | New owner | New section | Requirement ID |
|---|---|---|---|
| §7.1 Shell layout | `SPEC-AH-002` | §2.1 | `REQ-AH-0207` |
| §7.2 Theme and tokens | `UI-CMN-001`, `SPEC-AH-002` | §3.3; §2.2 | `UI-CMN-0003`, `UI-CMN-0004`, `REQ-AH-0223` |
| §7.3 Header and menu actions | `SPEC-AH-002` | §2.3 | `REQ-AH-0208` |
| §7.4 Sidebar and content area | `SPEC-AH-002` | §2.4 | `REQ-AH-0209` |
| §7.5 KPI cards | `SPEC-AH-002` | §2.5 | `REQ-AH-0210` |
| §7.6 Input table | `SPEC-AH-002` | §2.6 | `REQ-AH-0211` |
| §7.7 Schematic | `SPEC-AH-002` | §2.7 | `REQ-AH-0212` |
| §7.8 Calculation sheet | `SPEC-AH-002` | §2.8 | `REQ-AH-0213` |
| §7.9 Configurator and comparison panels | `SPEC-AH-002` | §2.9 | `REQ-AH-0214` |
| §7.10 Report export and print | `SPEC-AH-002` | §2.10 | `REQ-AH-0215` |
| §9.5 Layout harness checks | `SPEC-AH-002` | §3 | `REQ-AH-0307` |
| Appendix C Legacy token map | `SPEC-AH-002` | Appendix A | `REQ-AH-0223` |

Do not add a project UI component rule to this spec. Put it in `SPEC-AH-002`. Put a rule that
applies to more than one project in `UI-CMN-001`.

## 8. Data contracts

### 8.1 Pipe dimensions `[Source A §6.4]`

`REQ-AH-0216`

`pipe_dimensions.json` holds 24 pipe sizes from NPS 2 inch DN50 to NPS 80 inch DN2000. Each record has `nps`, `dn`, `do`, `t10s`, `t40s`, and `t80s`.

### 8.2 Rod stress areas `[Source A §6.4]`

`REQ-AH-0217`

`rod_stress_areas.json` holds 15 metric coarse threads from M12 to M64. Each record has `label`, `d`, and `at`.

### 8.3 Material properties

`REQ-AH-0218`

`material_properties.json` holds `pipe`, `plate`, `rod`, and `nut` properties for SS316, SS316L, and carbon steel.

### 8.4 Standards data

`REQ-AH-0219`

`standards.json` holds code edition, clause, method, and acceptance criteria references for every check in §3.3.

### 8.5 Help text

`REQ-AH-0220`

`ui_help.json` holds labels, help text, output file names, default paths, and stage definitions. The build inlines it. The delivered HTML does not fetch it.

### 8.6 Default sample preset `[Source A §6.4]`

`REQ-AH-0221`

Default preset:

- Tag `TP8DN100-FA-01`;
- PN10;
- `p = 8 bar`;
- `DESIGN`;
- `k_test = 1.50`;
- `p_test = 12.0 bar`;
- `DEAD_END`;
- `k_bend = 1.000`;
- `k_wh = 1.00`;
- thrust basis `SEAL`;
- NPS 4 inch DN100;
- Sch 10S;
- `Do = 114.3 mm`;
- `t = 3.05 mm`;
- `De = 108.2 mm`;
- SS316 materials;
- `n = 2`;
- M16 rods;
- `k_e = 1.10`;
- `tp = 10 mm`;
- `Ts = 10 mm`;
- `X = 103 mm`;
- `Y = 114 mm`;
- `W = 28 mm`;
- `A = 86 mm`;
- `E = 77.85 mm`;
- `e = 30 mm`;
- `TYPE_PR_2RING`;
- `ng = 2`;
- `tg = 8 mm`;
- `hg = 65 mm`;
- `alpha_g = 15 degrees`;
- `w1 = w2 = w3 = 6 mm`;
- `w_sel = 6 mm`;
- `t_pad = 0 mm`.

With this preset, `A_eff = 9194.8 mm^2`, `F_t = 7356 N`, and `T_rod = 4046 N`.

## 9. Verification and acceptance criteria

### 9.1 Sizing checklist `[Source A §5]`

`REQ-AH-0301`

| Step | Acceptance criterion |
|---|---|
| Define pipe, thrust basis, fitting case, materials, pressure | all load cases evaluated; bend caveat acknowledged |
| Size tie rods | `U_rod <= 1.00` |
| Select harness type and plate | `U_net`, `U_brg`, `U_tear`, `U_bend <= 1.00`; clearances verified |
| Size gussets | `U_gus <= 1.00` |
| Verify W1/W2/W3 and M11 | `U_weld_groups <= 1.00`; `U_weld <= 1.00` |
| Check pipe shell | `U_pipe <= 1.00`; WRC or FEA when `Do/t > 40` |

### 9.2 Regression cases `[Source A §7.3–§7.4]`

`REQ-AH-0302`

Preserve these v5 and v6 cases as tests.

v5 cases:

| Variant | Configuration | Expected result |
|---|---|---|
| `v5_default` | RECT, dead end, `k_wh = 1.00`, DESIGN | `F_t = 7356 N`, `U_wg = 0.05` |
| `v5_tworing_bend90` | TWO_RING, bend 90, OD_M11, ENVELOPE | `F_t = 17413 N`, `U_wg = 0.06` |
| `v5_onering_surge` | ONE_RING, custom 90, `k_wh = 1.80`, SURGE | `F_t = 18725 N`, `U_wg = 0.13` |
| `v5_rect_ke` | RECT, bend 45, `k_e = 1.25`, HYDRO | `F_t = 8445 N`, `U_wg = 0.05` |

v6 signatures:

| Variant | `L_member` mm | `k_circ` | `F_gus` N | `sigma_shell` MPa |
|---|---:|---:|---:|---:|
| `TYPE_PR_2RING` | 179.5 | 0.85 | 2121 | 240.4 |
| `TYPE_PR_1RING` | 179.5 | 0.85 | 2651 | 300.5 |
| `TYPE_P_2PLATE` | 103.0 | 1.15 | 2870 | 567.0 |
| `TYPE_P_1PLATE` | 103.0 | 1.15 | 4018 | 793.8 |

All four signatures must differ. Legacy branches must produce 61 calculation-sheet rows with zero numeric differences from v5, apart from the renamed Gusset Mechanical Model label.

### 9.3 Numerical stability `[Source B §11]`

`REQ-AH-0304`

Mandatory cases:

- `beta = 90 degrees`;
- `beta = 89.9 degrees`;
- `beta = 89.8 degrees`;
- `beta = 89.5 degrees`.

Criteria:

- no discontinuity;
- no sign reversal;
- no divide by zero;
- stable weld calculations;
- stable utilisation ratios;
- force equilibrium maintained.

### 9.4 Fabrication and verification expansion `[Source B §10]`

`REQ-AH-0303`

Additional benchmark cases:

1. minimum beta;
2. maximum beta;
3. DN2000 or larger pipe;
4. extreme D/t pipe;
5. high-pressure governing case;
6. maximum tie-rod arrangement;
7. fabrication-access failure;
8. weld-access failure;
9. extreme back-member geometry;
10. maximum gusset configuration.

### 9.5 Pipeline harness checks

`REQ-AH-0305`

The layout harness criteria moved to `SPEC-AH-002` §3 under `REQ-AH-0307`. They implement
`UI-CMN-0009`. This section holds the pipeline harness criteria only.

Pipeline harness:

- `pages.json` is valid;
- every declared common module exists;
- build output is deterministic;
- no `https://`, local `src`, local `href`, `fetch(`, or cross-file `import` in delivered HTML;
- combined or separate outputs match `pages.json`;
- both outputs use the same configuration version when separated;
- every page engine has a test.

### 9.6 Test organisation

`REQ-AH-0306`

All page tests live under `asme_harness/test/`. Common module tests live under `common/test/`. Cross-project harness checks live in `harness-layout/checks/` and `harness-pipeline/checks/`. Runtime artifacts go to `test_output/` folders.

## 10. Deliverables and reports

`REQ-AH-0401`

Controlled deliverables from source B:

- calculation register;
- load path matrix;
- assumptions register;
- standards matrix;
- quantity take-off report;
- fabrication validation report;
- numerical stability verification report;
- release verification report.

Reports go in `asme_harness/workplan/reports/`. Each report has a document ID, revision table, objective, scope, method, results, success checklist, file list, recommendations, and lessons learned.

## 11. Known issues and readiness

### 11.1 Known issues

`REQ-AH-0008`

1. The current configurator uses CDN modules and is not standalone.
2. Source A uses local CSS token names that do not match `common/tokens/tokens.css`.
3. Source B proposed module paths that must be mapped to the new `engine/` structure.
4. The combined page will be larger than separate pages.
5. Separate pages need version and hash checks for inlined configuration code.

### 11.2 Release 1 baseline controls

`REQ-AH-0006`

The following are baseline controls:

- load path matrix;
- design basis assumptions register;
- governing standards matrix;
- fabrication feasibility validation;
- material quantity take-off;
- numerical stability test suite.

### 11.3 Current readiness by area

`REQ-AH-0009`

| Area | Technical readiness statement |
|---|---|
| Calculation basis | High confidence. Source A records v6 as implemented and validated. |
| Rev B governance basis | Defined in source B. Not yet implemented. |
| Standalone HTML build | Structure approved for planning. Not yet built. |
| Configurator standalone 3D | Blocked until CDN removal or renderer decision. |
| Verification coverage | Defined in this spec. Tests not yet created. |

The original `95–98%` value remains only as historical provenance from source B §15.

## 12. Change control

`REQ-AH-0010`

- Every spec change gets a revision entry.
- A spec change requires a workplan impact review.
- Requirement IDs must not be reused or defined twice. Each ID has one owner document in §1.7.
- When a requirement moves to `SPEC-AH-002` or `UI-CMN-001`, update §1.7, §2.3 and §7 in the
  same edit cycle.
- Superseded technical content moves to Appendix B with an `ARCHIVE ONLY` label.
- Source trace rows are updated in the same edit cycle.
- Workplan task IDs reference affected requirement IDs.
- A change to a revision or document ID needs a cross-source audit before phase closure.

## Appendix A — Source document map

| Source | File | Active use |
|---|---|---|
| A | `../archive/superseded-workplans/fa_gusset_tie_rod_calculation_workplan.md` | Provenance only |
| B | `../archive/superseded-workplans/workplan improvement.md` | Provenance only |

## Appendix B — Superseded equations

`ARCHIVE ONLY. Do not use for current calculation.`

```text
v4 Step 1:  A_eff = pi De^2 / 4 ; F_t = P A_eff
v4 Step 3:  L_gus = (A - tp - Ts) + 0.5 hg tan(alpha_g)
            F_gus = [Flug E / (hg cos(alpha_g) ng)] (0.85 + 0.15 cos(alpha_g))
v4 Step 3:  tau_bot_p = F_lug / [2 0.707 w_sel L_bot]
v4 Step 4:  p_psi = p_bar 14.5038
v4 cases:   DESIGN / HYDRO / ENVELOPE only

v5 Step 3:  L_w1 = X + tp ; L_w2 = Y + Ts ; F_gus ... k_ring
v5 Step 4:  f_b = Mr / [2 Y_in (A_in - Ts_in/2)]
            f_v .../[8000 (X_in + Y_in) NL]
v5 Step 5:  sigma_shell = 1.5 Flug E k_ring / [A (t + t_pad)^2]
v5 sketch:  viewsTwo / viewsOne reused for all two and one designs
```

These equations remain for history and regression comparison only.

## Appendix C — Legacy token map (moved)

`SPEC-AH-002` Appendix A holds the legacy token map. `UI-CMN-001` §3.3 holds the shared token
authority. This section is a pointer only; the content is not lost. See §7 and `TR-017` in §2.3.
