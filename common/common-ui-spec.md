# Common UI Specification

| Revision | Date | Author | Summary |
|---|---|---|---|
| 0.1 | 2026-12-01 | CodeBuddy (AI) | Initial common UI spec. Phase 0.1 of `WP-AH-001`. Shared UI implementation rules with `UI-CMN-####` IDs. |
| 0.2 | 2026-12-03 | opencode (AI) | Phase 1 scope revision. Added layout, theme engine, component API and accessibility contracts as `UI-CMN-0011` to `UI-CMN-0014`. |

**Document ID:** `UI-CMN-001`  
**Scope:** repository-level shared UI design  
**Status:** BASELINE — Phase 1 revision 0.2; changes need a workplan impact review  
**Created:** 2026-12-01  
**Controlling documents:** `AGENTS.md` §18, `WP-CMN-001`, `WP-AH-001`  
**Owner decisions:** 2026-12-01 — put the general UI spec in `common/`; use the `common-ui-spec` file name; use `UI-CMN-####` IDs.

## 1. Purpose and boundary

This document holds shared UI implementation rules for pages that this repository builds from
`common/` modules. It applies to every project that inlines shared design code.

`AGENTS.md` §18 is the governing rule. This document does not restate §18 as a separate
authority. Each requirement below names the §18 clause that controls it and adds the build-side
contract that §18 does not state.

This document does not hold:

- project-specific UI components or engineering labels (`SPEC-AH-002`);
- engineering equations, configuration, calculation or data contracts (`SPEC-AH-001`);
- tasks, schedule, status or approval gates (`WP-AH-001`, `WP-CMN-001`);
- a second copy of `AGENTS.md` §18 text.

Project UI details live in `asme_harness/docs/ASME_Harness_UI_Spec.md` (`SPEC-AH-002`). A project
UI spec implements this document and refers to it. It does not change a shared rule.

## 2. Requirement IDs and owner documents

Shared UI requirements use `UI-CMN-####`. Every ID has one owner document: `UI-CMN-001`. Do not
reuse an ID. A new requirement takes the next unused number. `SPEC-AH-001` §1.7 holds the master
register of `REQ-AH-####` IDs.

| ID | Owner document | Section | Title | Verification |
|---|---|---|---|---|
| `UI-CMN-0001` | `UI-CMN-001` | §3.1 | Standalone delivery contract | Pipeline harness (planned) |
| `UI-CMN-0002` | `UI-CMN-001` | §3.2 | Build-time inlining contract | Pipeline harness (planned) |
| `UI-CMN-0003` | `UI-CMN-001` | §3.3 | Shared token single source | Layout harness (planned) |
| `UI-CMN-0004` | `UI-CMN-001` | §3.4 | Six themes and chrome tokens | Layout harness (planned) |
| `UI-CMN-0005` | `UI-CMN-001` | §3.5 | Shared font stack | Layout harness (planned) |
| `UI-CMN-0006` | `UI-CMN-001` | §3.6 | Shell structure | Layout harness (planned) |
| `UI-CMN-0007` | `UI-CMN-001` | §3.7 | Help text data contract | Pipeline harness (planned) |
| `UI-CMN-0008` | `UI-CMN-001` | §3.8 | Shared components | Layout harness (planned) |
| `UI-CMN-0009` | `UI-CMN-001` | §3.9 | Layout harness criteria | Layout harness (planned) |
| `UI-CMN-0010` | `UI-CMN-001` | §3.10 | Change control | Workplan review |
| `UI-CMN-0011` | `UI-CMN-001` | §3.11 | Layout system contract | Layout harness (planned) |
| `UI-CMN-0012` | `UI-CMN-001` | §3.12 | Theme engine contract | Layout harness (planned) |
| `UI-CMN-0013` | `UI-CMN-001` | §3.13 | Component API contract | Common test (planned) |
| `UI-CMN-0014` | `UI-CMN-001` | §3.14 | Accessibility contract | Layout harness (planned) |

## 3. Shared UI implementation rules

### 3.1 Standalone delivery contract

`UI-CMN-0001`

Each delivered page is one self-contained HTML file. It runs from `file://` with no web server.
The build output has no external URL, no CDN script, no local `href` or `src`, no runtime
`fetch()` for a local file and no cross-file ES-module import. See `AGENTS.md` §18.2.

### 3.2 Build-time inlining contract

`UI-CMN-0002`

A project build inlines tokens, shared CSS, shared JavaScript, help JSON, project data and
engines. The delivered HTML has no reference to `common/`. The build is a build-time tool only;
it is not a runtime dependency of the page. See `AGENTS.md` §3 and §18.1.

### 3.3 Shared token single source

`UI-CMN-0003`

`common/tokens/tokens.css` defines each shared token once. A project CSS file adds overrides and
component rules only. It does not redefine a shared token. Component rules read `var(--token)`;
they do not set a literal colour. See `AGENTS.md` §18.3.

### 3.4 Six themes and chrome tokens

`UI-CMN-0004`

The six themes are `light`, `dark`, `sky`, `ocean`, `presentation` and `contrast`. Each theme has
its own accent and chart colour family. Chrome text reads `--chrome-fg`. Warning and error
surfaces read matched `-fg` and `-bg` pairs. SVG and chart text read theme text tokens. See
`AGENTS.md` §18.4 and `SPEC-AH-001` §6.4.

### 3.5 Shared font stack

`UI-CMN-0005`

The shared `--font-ui` stack is the only UI font source. A page does not load an external font.
The build inlines the token, so the page renders on a network that blocks font CDNs. See
`AGENTS.md` §18.1.

### 3.6 Shell structure

`UI-CMN-0006`

A delivered page that uses the shared shell has a two-row header, a left navigation sidebar, a
content area and a status bar. `html` and `body` fill the viewport with no page scroll. See
`AGENTS.md` §18.2. A project may add panels inside the content area; the shell regions stay
shared.

### 3.7 Help text data contract

`UI-CMN-0007`

Labels, help text, about text, stage definitions, output file names, option labels and defaults
live in `ui_help.json` at the build source root. The build embeds that file as static JSON. A page
reads the embedded data. A delivered page does not fetch `ui_help.json`. This owner decision of
2026-12-01 overrides the runtime `fetch()` wording in `AGENTS.md` §18.1 and §18.9. See
`SPEC-AH-001` §6.4.

### 3.8 Shared components

`UI-CMN-0008`

KPI cards, stage cards, sortable tables, modals, toasts, the theme picker and the layout control
follow `AGENTS.md` §18.4, §18.8, §18.10 and §18.11. A project adds only project-specific
variants. A project does not copy a shared component into its own CSS or JavaScript.

### 3.9 Layout harness criteria

`UI-CMN-0009`

The layout harness checks the shell structure, token use, all six themes, computed text contrast
on real selectors, matched semantic fills, SVG text tokens, raw colour in component CSS, and
external font or CDN references in `ui/dist/`. See `AGENTS.md` §18.3, §18.4 and §8.2 assertion 56.
`SPEC-AH-002` §3 records the project-level layout checks that use this contract.

### 3.10 Change control

`UI-CMN-0010`

A change to this document gets a revision entry, a workplan impact review and a cross-reference
check in the same edit cycle. A change to a shared module needs a rebuild, test and harness run
for every project that uses the module, or a pin in that project workplan. See `AGENTS.md` §3,
§13, §24 and §29.

### 3.11 Layout system contract

`UI-CMN-0011`

A shared layout module owns spacing, grid, containers, density and responsive rules. A project
uses layout tokens and classes. It does not set raw spacing or breakpoint values in component CSS.
The shell module consumes layout; layout does not contain project content.

### 3.12 Theme engine contract

`UI-CMN-0012`

Token values stay in `common/tokens/tokens.css`. A separate theme module applies a named theme,
persists the choice to the project storage key, restores it on load and reports the active theme.
The picker UI is a component; the theme state logic is not a component. See `AGENTS.md` §18.4.

### 3.13 Component API contract

`UI-CMN-0013`

Each common component exports one `Common<Name>` namespace. It defines variants, sizes and states
as names. It accepts all project values as arguments. It exposes definitions or a class where
behaviour is needed. It has one Node test in `common/test/`. See `AGENTS.md` §3.

### 3.14 Accessibility contract

`UI-CMN-0014`

Tokens and definitions carry focus-ring, target-size, contrast, reduced-motion and forced-colour
rules. Components consume those values. Every interactive component is keyboard operable, has an
accessible name and exposes correct state. WCAG 2.2 AA is the baseline. See `AGENTS.md` §8.2
assertion 56.

## 4. Verification evidence

No `common/` module, build script or harness check exists yet. Every verification link in §2 is
planned. The checks belong to `WP-AH-001` Phase 1 and `WP-CMN-001` Phase C1. Do not mark a
requirement verified before its check exists.

## 5. Document boundary

| Topic | Governing | Authoritative | Reference only |
|---|---|---|---|
| Repository rules | `AGENTS.md` | — | `UI-CMN-001`, `SPEC-AH-001`, `SPEC-AH-002`, `WP-AH-001` |
| Shared UI rules | `AGENTS.md` §18 | `UI-CMN-001` | `SPEC-AH-001`, `SPEC-AH-002` |
| Project UI details | `AGENTS.md` §18 | `SPEC-AH-002` | `UI-CMN-001`, `SPEC-AH-001` |
| Engineering and data contracts | `AGENTS.md` | `SPEC-AH-001` | `UI-CMN-001`, `SPEC-AH-002` |
| Tasks and status | `AGENTS.md` §15 | `WP-AH-001`, `WP-CMN-001` | all specs |

If a shared UI requirement differs, `AGENTS.md` §18 controls first, then `UI-CMN-001`. If a
project UI requirement differs, `SPEC-AH-002` controls. If an engineering or build requirement
differs, `SPEC-AH-001` controls. If schedule or status differs, `WP-AH-001` controls.

## 6. Change control

- Give every change a revision row, a date, an author and a summary.
- Update every file that names this document in the same edit cycle.
- Add a new requirement ID for a new rule. Do not reuse an ID.
- A spec change needs a workplan impact review before implementation.
