# ASME Harness UI Specification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.1 | 2026-12-01 | CodeBuddy (AI) | Initial project UI spec. Phase 0.1 of `WP-AH-001`. Content moved from `SPEC-AH-001` revision 0.1 §7.1–§7.10, §9.5 and Appendix C. |
| 0.2 | 2026-12-03 | opencode (AI) | Phase 1 scope revision. Project UI sections name the common modules that implement them. Shared rules stay in `UI-CMN-001` revision 0.2. |

**Document ID:** `SPEC-AH-002`  
**Project:** `asme_harness`  
**Status:** BASELINE — Phase 1 revision 0.2; changes need a workplan impact review  
**Created:** 2026-12-01  
**Last revised:** 2026-12-03  
**Controlling documents:** `AGENTS.md` §18, `UI-CMN-001`, `SPEC-AH-001`, `WP-AH-001`  
**Source:** `SPEC-AH-001` revision 0.1 §7.1–§7.10, §9.5, Appendix C  
**Owner decision:** 2026-12-01 — keep project UI details in `asme_harness/docs/`.

## 1. Purpose and boundary

This document holds UI details that belong only to `asme_harness`. It covers the KPI cards, the
input table, the harness schematic, the calculation sheet, the AWWA M11 configurator panel, the
report export and print paths, and the project layout checks.

It uses `REQ-AH-####` IDs. `SPEC-AH-001` §1.7 holds the master requirement register. Each ID in
this document has `SPEC-AH-002` as its owner document.

This document does not hold:

- shared UI implementation rules or a second copy of `AGENTS.md` §18 (`UI-CMN-001`);
- engineering equations, configuration, calculation or data contracts (`SPEC-AH-001`);
- tasks, schedule, status or approval gates (`WP-AH-001`, `WP-CMN-001`).

Authority order:

1. `AGENTS.md` §18 governs the UI.
2. `UI-CMN-001` controls a shared UI requirement.
3. This document controls a project UI requirement.
4. `SPEC-AH-001` controls an engineering, build or data requirement.
5. `WP-AH-001` controls schedule and task status.

Shared tokens, themes, the font stack, the shell structure and the standalone delivery contract
stay in `AGENTS.md` §18 and `UI-CMN-001`. The sections below name only the project application of
those rules.

## 2. UI component specification

### 2.1 Shell layout

`REQ-AH-0207`

Delivered pages use the `AGENTS.md` §18.2 shell model:

- title bar;
- menu bar;
- left sidebar;
- content area;
- status bar.

`html` and `body` use `height: 100%` and `overflow: hidden` so the shell fills the viewport. The
shared shell regions follow `UI-CMN-0006`. `CommonShell` implements them and consumes
`CommonLayout` tokens and classes.

### 2.2 Theme and token application

`REQ-AH-0223`

Use `common/tokens/tokens.css` as the single source of truth. Required token groups:

- surfaces: `--bg`, `--surface`, `--surface2`, `--surface3`;
- border: `--border`;
- text: `--text`, `--text2`, `--text3`;
- accent: `--accent`, `--accent-alt`;
- semantic: `--success`, `--warning`, `--danger`, `--info`;
- tag: `--tag-bg`, `--tag-border`;
- table: `--row-stripe`, `--row-hover`, `--th-bg`, `--th-hover`;
- dimensions: `--sidebar-w`, `--titlebar-h`, `--menubar-h`, `--statusbar-h`;
- radii: `--radius`, `--radius-sm`, `--radius-lg`;
- font: `--font-ui`.

`--font-mono` is a project token. Six themes are required: `light`, `dark`, `sky`, `ocean`,
`presentation` and `contrast`. Chrome text uses `--chrome-fg`. `--on-fill` is limited to approved
fills. These project pages do not redeclare a shared token. `CommonTokens` owns the token values and
theme variants. Accessibility tokens follow `UI-CMN-0014`. See `UI-CMN-0003`, `UI-CMN-0004` and
`UI-CMN-0005`.

The old token names in source A §6.2 are legacy names. Appendix A maps them to shared tokens.

### 2.3 Header and menu actions

`REQ-AH-0208`

Header:

- logo chip;
- project title;
- meta line;
- version badge.

Menu actions:

- reset sample;
- export standalone HTML report;
- print or save PDF;
- theme picker;
- help;
- settings, if required.

The theme picker follows `UI-CMN-0004` and `AGENTS.md` §18.4. `CommonTheme` holds theme state and
`CommonButtons` defines the picker action. See `UI-CMN-0012` and `UI-CMN-0013`.

### 2.4 Sidebar and content area

`REQ-AH-0209`

The left sidebar holds:

- page navigation;
- quick load or sample controls;
- configuration summary;
- assumptions summary.

The content area holds the active page panels. Settings and help open as modal dialogs. Navigation
uses `CommonNavigation`. The modal follows `UI-CMN-0008` and is implemented by `CommonOverlay`.

### 2.5 KPI cards

`REQ-AH-0210`

Show six KPI cards:

1. Axial thrust.
2. Tie-rod utilisation.
3. Governing lug and gusset.
4. W1/W2/W3 weld groups.
5. AWWA M11 fillet weld.
6. Pipe wall local stress.

Each card shows value, label, and status colour. KPI cards are not clickable. The card component
follows `AGENTS.md` §18.10 and `UI-CMN-0008`. `CommonCards` implements the shared card API.

### 2.6 Input table

`REQ-AH-0211`

Use a four-column table:

- design input parameter;
- symbol;
- input value;
- unit.

Input groups:

- project, pressure rating, and load case;
- pipe dimensions;
- materials;
- tie-rod, lug, gusset, weld, and repad geometry.

Editable inputs use the shared input style. Read-only results use the shared read-only style.
`CommonForms` defines input states. `CommonTables` implements the table component. Both follow
`UI-CMN-0008` and `UI-CMN-0013`.

### 2.7 Schematic

`REQ-AH-0212`

Inline SVG uses four panels:

- front or longitudinal elevation;
- side elevation;
- plan view;
- weld and detail legend.

The schematic shows W1, W2, W3, R12 access holes, active load case, `k_bend`, `k_wh`, `k_ring`,
and family. Ring and plate families use different view branches. Local plate views use a top arc
segment, not a full ring.

SVG text uses theme text tokens. No hardcoded text colour is allowed in SVG. See `UI-CMN-0004`.

### 2.8 Calculation sheet

`REQ-AH-0213`

Use a six-column table:

- calculation parameter;
- symbol;
- formula;
- result;
- unit;
- basis or status.

Section banners:

1. load case, fitting factor, thrust area, tie rod;
2. lug plate;
3. gusset mechanics;
4. W1/W2/W3 weld groups;
5. M11 empirical cross-check;
6. pipe shell stress;
7. advisories.

The formula text is presentation only. `SPEC-AH-001` §5 holds the equation authority.

### 2.9 Configurator and comparison panels

`REQ-AH-0214`

The configurator panel shows geometry controls and the 3D or inline view. It returns configuration
parameters to the calculation engine. The 3D render path is an open decision in `SPEC-AH-001`
§6.6 and `WP-AH-001` Phase 3.

The comparison panel includes:

- geometry;
- total assembly weight;
- material quantities;
- maximum utilisation;
- governing failure mode;
- weld requirements;
- fabrication complexity;
- installation complexity;
- fatigue screening result;
- open reviews and actions.

### 2.10 Report export and print

`REQ-AH-0215`

Two export paths are required:

1. Standalone HTML report:
   - input summary table;
   - schematic clone;
   - calculation table clone;
   - assumptions register;
   - standards matrix;
   - load path matrix;
   - sign-off block with Prepared By, Checked By, and Approved By;
   - Blob download named `Calculation_Report_<Tag>.html`.

2. Print or PDF:
   - hide header, tabs, and input column;
   - show print banner with Tag, NPS/DN, OD, wall thickness, and load case;
   - use vector SVG and clean table borders;
   - avoid page breaks inside cards and tables.

The delivered page stays standalone. It does not fetch `ui_help.json`. `CommonExport` implements
the Blob download and print hooks. See `UI-CMN-0001` and `UI-CMN-0007`.

## 3. Layout harness criteria

`REQ-AH-0307`

The project layout harness checks:

- shell structure;
- token use;
- six themes;
- contrast on chrome text and matched fills;
- no raw colour in component CSS;
- no external font or CDN reference in `ui/dist/`;
- no hardcoded text colour in SVG.

These checks implement `UI-CMN-0009`, `UI-CMN-0011` and `UI-CMN-0014`. `SPEC-AH-001` §9.5 holds
the pipeline harness criteria. The harness checks are planned; they belong to `WP-AH-001` Phase 1.

## 4. Requirement register and owner documents

`SPEC-AH-001` §1.7 holds the master register. This table lists the IDs owned by this document.
Every ID has one owner document. No ID is reused.

| ID | Owner document | Section | Title | Verification |
|---|---|---|---|---|
| `REQ-AH-0207` | `SPEC-AH-002` | §2.1 | Shell layout | Layout harness (planned) |
| `REQ-AH-0223` | `SPEC-AH-002` | §2.2 | Theme and token application | Layout harness (planned) |
| `REQ-AH-0208` | `SPEC-AH-002` | §2.3 | Header and menu actions | Layout harness (planned) |
| `REQ-AH-0209` | `SPEC-AH-002` | §2.4 | Sidebar and content area | Layout harness (planned) |
| `REQ-AH-0210` | `SPEC-AH-002` | §2.5 | KPI cards | Layout harness (planned) |
| `REQ-AH-0211` | `SPEC-AH-002` | §2.6 | Input table | Layout harness (planned) |
| `REQ-AH-0212` | `SPEC-AH-002` | §2.7 | Schematic | Layout harness (planned) |
| `REQ-AH-0213` | `SPEC-AH-002` | §2.8 | Calculation sheet | Layout harness (planned) |
| `REQ-AH-0214` | `SPEC-AH-002` | §2.9 | Configurator and comparison panels | Layout harness (planned) |
| `REQ-AH-0215` | `SPEC-AH-002` | §2.10 | Report export and print | Pipeline harness (planned) |
| `REQ-AH-0307` | `SPEC-AH-002` | §3 | Layout harness criteria | Layout harness (planned) |

## 5. Change control

- Give every change a revision row, a date, an author and a summary.
- A change needs a workplan impact review before implementation.
- Add a new ID for a new requirement. Do not reuse an ID.
- Update `SPEC-AH-001` §1.7, §2.3 and §7 in the same edit cycle when an ID or a target section
  changes.
- Keep shared UI rules in `UI-CMN-001`. Move a rule that applies to more than one project there.

## Appendix A — Legacy token map

Source A token names are legacy names. The build uses shared tokens from
`common/tokens/tokens.css`. This appendix is project history. `UI-CMN-001` §3.3 holds the shared
token authority.

| Legacy token | Shared token |
|---|---|
| `--bg-canvas` | `--bg` |
| `--bg-surface` | `--surface` |
| `--bg-subtle` | `--surface2` |
| `--bg-eq` | `--surface3` |
| `--navy-900` | `--chrome-bg` or project chrome token |
| `--navy-800` | `--chrome-bg` or project chrome token |
| `--accent-blue` | `--accent` |
| `--accent-teal` | `--accent-alt` |
| `--text-primary` | `--text` |
| `--text-secondary` | `--text2` |
| `--text-muted` | `--text3` |
| `--border-light` | `--border` |
| `--pass-bg` / `--pass-fg` | `--success-bg` / `--success-fg` |
| `--warn-bg` / `--warn-fg` | `--warning-bg` / `--warning-fg` |
| `--fail-bg` / `--fail-fg` | `--danger-bg` / `--danger-fg` |
| `--radius-md` | `--radius` |
| `--radius-lg` | `--radius-lg` |
| `--font-sans` | `--font-ui` |
| `--font-mono` | project token `--font-mono` |

Component CSS must reference shared tokens. Project CSS must not redeclare shared tokens.
