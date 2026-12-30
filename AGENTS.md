# Workbuddy repository guidelines

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.90 | 2026-12-30 | Codex | Require detailed proposed solutions for remaining actions. |

**Revision table rule.** Keep one row in this table for the latest revision. Before replacing that row, save the outgoing file, including its revision details, as `archive/AGENTS-rev-<revision>.md`. Preserve each snapshot. The [previous revision, revision 1.89](archive/AGENTS-rev-1.89.md), contains its original summary.

Start with §1 and the [EMS Master Workplan](workplan/EMS-Master-Workplan-v0.24.md). Use this map when reading older references to [revision 1.34](archive/AGENTS-rev-1.34.md). Revision 1.35 also used the earlier section numbers.

| Topic | Current section | Archived section (1.34) |
|---|---|---|
| Workflow rules | §1 | §5 |
| Project ownership | §2 | §1 |
| Files and context | §3 | §7 |
| Project knowledge | §4 | §2 |
| Shared configuration and design | §5 | §3 |
| Project commands | §6 | §4 |
| Folder and test conventions | §7, §7.1 | §6, §6.1 |
| Remaining topics | §§8–30 | §§8–30, respectively |

## 1. Critical Workflow Rules

§1 is the **index of mandatory rules**. Each rule is one sentence. The detail — the definitions,
the exceptions, the procedure and the acceptance criteria — lives in the section named beside
each rule. Read that section before you act on the rule.

1. **Plan before code**: Create a workplan and get approval before you implement anything. See §15.
2. **No edits without approval**: Present every change and wait for explicit approval before you edit. See Rule 18.
3. **Archive before delete**: Move files to `archive/` instead of deleting them. See §7.
4. **Log everything**: Write issues, updates and tests to the project's three logs. See §27.
5. **Workplan required**: Give every task a workplan in `<project>/workplan/` and update it as work proceeds. See §15.
6. **Test reports after phases**: Produce a test report in `<project>/workplan/reports/` after each phase. See §16.
7. **Revision control**: Give controlled files revision metadata. Use record IDs for the three EMS logs. See §13.
8. **Review related workplans**: Read the related workplans before you start an implementation. See §15.
9. **Messaging and errors**: Make every module, engine and function report status, errors and warnings. See §11.
10. **Knowledge base required**: Keep a `knowledge.json` at every project root, from inception onward. See §4.
11. **Relocation validation**: Update every import path that a relocation breaks, in the same edit cycle. See §28.
12. **Fix breadth**: Fix every occurrence of a pattern defect in one edit, not only the one you found. See §29.
13. **Cross-source alignment audit**: Audit every source that shares a concept before you close the feature. See §24.
14. **Pre-bootstrap safety**: Guard every non-stdlib import individually before any bootstrap phase. See §23.
15. **Path resolution SSOT**: Use the owning project's documented source for paths. See §30.
16. **Hardcoded fallback removal**: Never duplicate a schema or config value in code. See §30.
17. **Issue log integrity**: Preserve each active issue log's format and follow the canonical record. See §26.
18. **Ask-first approval gate**: Ask for explicit approval before any mutating action not already discussed. See `.codebuddy/rules/approval-gate.md`.
19. **Reply style — ASD-STE100 Issue 9**: Write every English reply in Simplified Technical English. See `.codebuddy/rules/asd-ste100-reply-style.md`.
20. **UI design and delivery**: Follow the approved UI specification. Resolve missing design details before implementation and verify data handling, layout and interaction before delivery. See §18.
21. **ZIP output**: Change a ZIP in `output/` only when the user explicitly requests that package action. See §25.3.
22. **Schema-driven EMS content**: Render every applicable EMS view from the selected, validated JSON issue under the versioned JSON Schema contract in §18.3.

23. **Recommendations as action steps**: For each remaining action, recommend a specific solution in numbered execution steps. State the proposed decision and what to create, change or check. Include the actual fields, values, rules, examples or test steps where applicable, with direct links to the governing record. Identify the responsible role and dependencies where they determine the action. State the expected evidence and closure criterion separately from the proposed solution. Apply this rule in replies and project records.

24. **Record confirmations and close accepted actions**: Record the owner’s acceptance, date, scope and evidence in the owning workplan and applicable tracker or logs, and update affected review forms and links. Acceptance authorises the agreed action. Carry it out and close the record when its closure criteria are met. If acceptance is the only outstanding criterion, record closure when the owner accepts. If the owner agrees to defer or waive work, record that disposition and any follow-up. Preserve original submissions and the applicable decision authority.

## 2. Project ownership

Use the [repository directory](README.md) for project entry points. Use the owning project's knowledge file for its canonical name and abbreviation. Check naming across code, documentation, and UI at phase completion.

## 3. Files and context

Read the applicable approved specification, project knowledge file, active workplan, relevant logs, and tests. Search active sources first. Consult archived material for history and hidden rule files when referenced.

## 4. Project knowledge

Create `<project>/knowledge.json` at inception, before further development. Record metadata, architecture, data flows, schemas, domain concepts, dependencies, functions, workflows, and known issues. Update it with the workplan and logs at each phase completion. Validate against the [shared schema](config/schemas/knowledge_base_schema.json).

## 5. Shared configuration and design

Keep shared schemas in `config/`. Follow the [common module contract](common/README.md) and [module manifest](common/manifest.json). Inline shared modules at build time and record the version in the delivered HTML and project knowledge file. Plan shared design in `common/workplan/` and track adoption in each consumer's workplan.

After a shared module changes, rebuild, test, and run the harness for every consuming dashboard in the same edit cycle, or record its version pin in its workplan.

## 6. Project commands

Use the owning project's documented build, launch, and test commands. Shared verification procedures live in the [pipeline](harness-pipeline/README.md), [layout](harness-layout/README.md), and [writing](harness-writing/README.md) harness guides.

## 7. Folder Convention (all projects)

Each project must use this subfolder layout:

```
archive/    config/     data/       output/     test/
ui/         engine/     log/        docs/       workplan/
knowledge.json          # Required at project root
```

Do not add unexpected top-level directories.

**Archive before delete**: move a file to `archive/` instead of deleting it. Do not remove a file
until it has been archived, and preserve its revision history when you move it (§13, §1 Rule 3).

**Directory validation:** At project creation and at each phase completion, verify all required directories exist at the project root: `archive/`, `config/`, `data/`, `output/`, `test/`, `ui/`, `engine/`, `log/`, `docs/`, `workplan/`. Missing directories must be created (empty scaffolding) before the phase can be marked complete. Directory names are case-sensitive (lowercase) and must match exactly — `Log/` is not a substitute for `log/`.

### 7.1 Test Folder — Single Source of Truth

**`<project>/test/` is the one and only location for all test functions** belonging to that project. This rule applies regardless of project structure:

- Every test file (`test_*.py`) must reside in `<project>/test/` — no exceptions.
- Test files found in `engine/`, `workflow/`, `tools/`, sub-module `tests/` directories, or any location other than `<project>/test/` violate this convention.
- Embedded test directories (e.g., `<project>/workflow/*/test/`, `<project>/engine/*/tests/`) must be migrated to `<project>/test/`. During migration, create a subfolder within `<project>/test/` (e.g., `test/processor_engine/`) to preserve logical grouping while obeying the single-root rule.
- Test runtime artifacts (generated files, output directories, temp databases) must be placed in `<project>/test_output/` or use `tempfile.TemporaryDirectory` for automatic cleanup. They must never leak to the repository root.
- At each phase completion, verify zero test files exist outside `<project>/test/`.
- **Shared harness folders are exempt.** `harness-layout/` and `harness-pipeline/` are shared harnesses, not product projects; their auto-discovered `checks/*.mjs` (not `<project>/test/`) are the sanctioned location for cross-project harness checks, because a single check may assert across multiple projects and cannot live in one project's `test/`. Their runtime artifacts go to `<harness>/test_output/` and must be git-ignored.
- **`common/` is exempt too.** `common/test/` is the sanctioned location for tests of the common modules, because a common module serves several projects and cannot live in one project's `test/`. Runtime artifacts go to `common/test_output/` and must be git-ignored.

## 8. Tabular data

Validate source structure, duplicate columns, and join keys. Preserve supplied values when filling missing data. Follow the project's contract for row order, fill boundaries, and derived fields.

## 9. Schemas

Validate data against its owning schema. Declare required fields, reuse existing definitions and references, and verify schema changes through a consuming project.

### 9.1 EMS schema design and verification

Use Draft 2020-12 for EMS. Keep reusable core and workflow ontology definitions in named base schemas under config/schemas. Define separate authoring and published-data setup schemas. Treat JSON configuration and published issues as instances. Add an asset schema family when an approved deliverable requires equipment-instance fields.

Give every schema a permanent versioned absolute URI, dialect, title, description and EMS version. Use $defs and $ref for shared shapes, and allOf when composing constraints. Define required fields and close controlled records. Use unevaluatedProperties for a composed record where appropriate. Represent relationships by stable IDs. Use arrays of named objects for structured values. Business titles, issue dates and revision history belong in the instance.

Discover schema files by naming pattern, reject duplicate IDs and unresolved references, and validate the schemas before producing local offline validators for both viewers. Check the supported registry at startup. Validate the authoring instance before publication and the complete candidate before export or display. Apply semantic checks for references, hierarchy and mandatory decisions after structural validation. Keep legacy contracts explicit. For each new set, test base and setup resolution, valid and invalid instances, the publisher-to-reader chain, and changes visible in every affected view under §18.3. Content-only changes use ordinary offline publication.

## 10. Module design

Keep one authoritative source for each shared definition, key, version, and configuration value. Search for an existing equivalent before adding a new one. Follow the project's module conventions.

## 11. Function Coding

- Every function gets a standardized docstring explaining purpose, parameters, and return values.
- Breadcrumb comments tracing parameter flow.
- **Messaging and error logging**: every module, engine and function must report status, errors,
  warnings, and data-quality and data-integrity issues through the project's messaging and error
  logging, so that the health of code execution is observable. Use the message catalog and error
  codes of §19, and the tiered severity levels of §12.

## 12. Diagnostics

Use the project's diagnostic levels for errors, progress, warnings, and traces. Identify the failing operation and its context. Stop dependent work when a required step fails.

## 13. Revision Control

Apply file revision control to files created or modified. The EMS issue, update and test logs use the record controls in §§26–27:

- **Controlled files:** Include revision number, date, summary of change, and author.
- **Markdown/docs:** Apply [EMS-DES-DC-001](docs/EMS-Document-Control-and-Reference-Specification-v0.4.md) to controlled plans, specifications and reports. Place the number under the title, the linked contents in §0.2 and the revision table in §0.1. Keep the special AGENTS.md and log controls. Use the fields `Revision`, `Date`, `Author`, `Summary`.
- **Code files:** Header comment block or module docstring with revision metadata.
- **Config/schema files:** Standard metadata fields (`version`, `title`, `description`, `revisionHistory`) plus comments if necessary.
- **Log updates:** Update `update_log.md` in the project `log/` folder on every controlled file revision. Routine edits to the three EMS logs are recorded by their own entries.
- **Archiving:** Preserve revision entries when archiving or renaming; archived files retain history.
- **Numbering:** Use consistent semantics (e.g. `0.1`, `1.0`, `1.1`, `2.0`); increment for each substantive update.
- **Cross-reference validation:** When any file's version or revision metadata changes, all files that reference or document that file must be updated in the same edit cycle. Use `grep` across the project to identify all reference sites before committing the change. If a referenced file has 3+ stale references, create an issue and defer the version bump until all references are corrected.

## 14. Documentation

Documentation must include all that apply:
1. Overall summary
2. Content index
3. Key features
4. Documentation map
5. Quick start and Mermaid workflow/chart
6. Module/function structure
7. List of functions
8. I/O table
9. Global Parameter Trace Matrix
10. Details of each function/module
11. Debugging and troubleshooting
12. Usage examples
13. Best practice and pending issues
14. Development test result
15. Dependencies and environment
16. Coding/programming engineering standard achieved

## 15. Workplan

Place the document number immediately under the title in active plans and new reports. Use numbered sections, dedicated revision history and linked contents under section 0, stable anchors, captions and permanent record IDs. Cite worksheet and record ID for Excel. Follow RW02.1–RW02.8.

Every Markdown file under `workplan/`, including reports, must end in `-vX.X.md`. Match the latest internal revision, archive the outgoing copy and refresh active links on revision. Keep the status date distinct from the file revision. Follow the [EMS tracking guide](workplan/EMS-Master-Tracking-Register-v0.23.xlsx) and its Guide worksheet for task and decision records.

Give every task a place in the master workplan or its linked workstream workplan in `<project>/workplan/`:

**Required sections:**
- Title and description
- Document ID, revision control, version history, status
- Object
- Scope summary (ID, details, category, status, related phase)
- Index of content with links
- Dependencies with other tasks
- Evaluation and alignment with existing architecture
- Implementation phases with task breakdown, each containing:
  - Timeline, milestones, deliverables
  - What will be updated/created
  - Risks and mitigation
  - Potential future issues
  - Success criteria
  - References (files, reports, code)

**Rules:**
- Always update the workplan when there are changes.
- **Plan before code**: create the workplan and wait for approval before you implement. Approval is governed by §1 Rule 18.
- Always review related workplans before starting implementation.
- Always log issues to `issue_log.md` under the workplan's parent folder.
- Always generate a report per phase in `<project>/workplan/reports/`.
- Always update logs in `<project>/log/`.
- Timestamp all phases and steps.
- **Feature completion definition**: A feature is only "complete" (✅) when its core business logic is implemented and tested. Structural scaffolding (stubs, placeholder returns, `# TODO` blocks, "foundation in place" with no runtime effect) must be marked as 🔶 PARTIAL or 🔷 PLANNED, never ✅. A feature that always returns a null/fixed value is not complete. A parser that returns "Implementation Pending" is not complete. Document which sub-capabilities are stubs in the task description and link to the deferred issue.
- **Phase scope freeze**: Once a phase workplan is marked COMPLETE, no new tasks may be added to it. Newly discovered work must be captured in a follow-up phase workplan (e.g., Phase 1.2, Phase 1.3) or in the next major phase. The only exception is urgent bug fixes, which must be logged as issues and tracked separately from the phase task list. A phase should only be marked COMPLETE when its scope is fully delivered and no additional tasks are anticipated.

### Consolidated HTML workplan

After any change to an included Markdown file, image, diagram or publication rule, run `python -B engine/publish_workplan.py` and `python -B engine/publish_workplan.py --check` in the same update cycle. Follow [RW01.7](workplan/EMS-Review-Management-Workplan-v0.23.md#publication). Maintain the master registration, stable chapter and section IDs, archive, permanent workbook links, source revisions and publication evidence. Generate all supported content directly from the active sources. Resolve errors before distribution. Keep the generated HTML free of manual edits.

### 15.1 Phase control

1. Include a workflow chart and one complete phase register for the workplan scope. Use the same phase or task IDs in both. Show dependencies, parallel work, decision points and the return path for rework where applicable. Link the register from the contents.
2. Give each phase a row with an accountable lead, dependency, target date or working window, **status**, expected output and measurable exit criteria. Link the specific scope, design definitions, functions, data and acceptance cases that the phase uses. For UI work, link the component scope, applicable layout and token definitions and affected interactions or data handlers. Identify governance-only phases by their actual deliverables.
3. Date the register. At each review or status change, the lead records what happened, actual dates, outstanding conditions, next action and links to evidence or decisions. Use the tracker for live assignments and dates. Proposed dates must be identifiable as proposals. Keep detailed evidence in its owning record.
4. Use **Planned** before work starts, **In progress** once the work starts, **Blocked** when a named dependency prevents progress, and **Awaiting decision** when the designated authority must act. Use **Complete** only when the phase outputs have met the exit criteria and the required checks and decisions are recorded. Identify a finished technical deliverable separately from an outstanding distribution or release decision.
5. Before phase closure, verify chart and register coverage, link targets, scope traceability, status and exit evidence. Record the check under §§16 and 27. Preserve completed history and add subsequent work as a follow-up phase under §15.

## 16. Test Reports

Test reports go in `<project>/workplan/reports/` after each workplan phase:

**Required sections:**
- Title and description
- Document ID, revision control, version history, status
- Index of content with links
- Test objective, scope, execution summary
- Test methodology, environment, tools
- Test phases, steps, cases, status, detailed results
- Test success criteria and checklist
- Files archived, modified, version controlled
- Recommendations for future actions
- Lessons learned

**Rules:**
- Log issues to `issue_log.md` under the workplan's parent folder.
- Update `update_log.md` in `<project>/log/`.
- Cross-reference reports to workplan files.
- Timestamp all phases and steps.

## 17. Function Table and Call Graph

When documenting modules, provide:
- All functions in a module/engine/class
- Function calling sequence
- Function description and purpose
- Function parameters (in) and return values (out)
- Function dependencies and relationships
- Function error/exception handling
- Function tracing and status reporting
- Function UI and interaction

## 18. EMS UI

Follow the [EMS UI Design Specification](EMS-UI-Design-Spec.md) for the two standalone EMS pages. Its §§3 and 6 define the shared layout, navigation and themes. Its §§4, 5 and 7 define activity panels, controlled links, search, tables and printing. Its §§8–9 define the layout harness, acceptance tests and publication checks. The [UI workplan addendum](workplan/EMS-UI-Development-Workplan-v0.63.md#adoption) records the adoption decisions and the workbook-specific clauses from the imported reference.

### 18.1 Discuss and approve the design before implementation

- Apply the current approved UI specification to every new or changed UI, including dialogs, file selectors and other temporary views. Identify the applicable clauses and acceptance criteria in the workplan.
- When UI details are missing, ambiguous or conflicting, discuss the affected views, layout, controls, user actions, normal and error states, and acceptance checks with the user. Use a sketch or example when needed to agree on the details. Obtain approval for the proposed specification update, update the specification, and obtain approval for the implementation scope before editing or building the affected UI. An approval may cover both the specification update and the implementation scope when it explicitly covers both.
- Record the approved design, specification revision and acceptance checks in the workplan. Apply the same process when a design changes during implementation.

### 18.2 Verify the deliverable before handoff

Run the applicable checks on the exact HTML, application or package proposed for delivery. Include all three areas in the verification report:

- **Data handling** — Check supported inputs, validation, correct output, invalid input and recovery. Record why a subcase does not apply when a view has no relevant data handling.
- **Layout** — Use the layout harness to check each affected view and its internal controls, including startup, dialogs, warnings and error states. Use the viewport sizes, zoom levels, spacing and overflow criteria in the UI specification. Check for overlap, clipping and unreachable controls. Record required visual checks when the harness cannot measure a case.
- **Interaction** — Exercise affected controls with keyboard and pointer as applicable. Check focus order and return, file selection and cancellation, navigation, feedback, successful actions and recovery from failures.

Record the specification and artifact revisions, scenarios, results and evidence in the workplan, test log and verification report. Record passes, failures and uncovered cases separately. Correct failures and repeat the affected checks. Required checks must pass before handing off a deliverable as complete. Obtain explicit approval for any proposed change to the acceptance scope.

### 18.3 Schema-driven EMS content

Maintain a versioned, machine-readable JSON Schema for the issued EMS data. Use the same contract for offline publication and loading in both viewers. Define stable IDs, field types, required values and supported versions. Supplement structural validation with checks for cross-record links, decision prerequisites and valid routes. Document compatibility when the contract changes.

Source all project-specific content from the validated JSON. This includes workflows, task lists, sequence, handovers, examples, document links, responsibilities, review steps, approval authorities, outcomes, release conditions and status. Render diagrams, tables, details, shortcuts, search, filters and print from the same records and explicit relationships. Keep layout, generic controls and interaction behaviour in the approved UI specification. A supported content change must appear wherever applicable after the user loads the revised issue into each offline page, without an HTML edit or rebuild.

Before accepting a view, load two valid issues into identical HTML artifacts. Change records, roles, order and relationships. Verify additions, revisions and removals in each affected view, including dependent links. Exercise empty optional data and reject invalid or unsupported data with an actionable message while preserving the last valid issue. Record the data versions, affected views and evidence. Discuss and approve changes that need new schema or display behaviour under §18.1.

## 19. Data health and errors

Use the project's error and message definitions. Identify distinct failures and their source, report recovery actions where available, and test the failure path. Keep definitions, messages, documentation, and consumers aligned under §24.

## 20. Project records

Document each project-specific generated artifact, its producer, and its use in the project knowledge file.

## 21. Testing

Cover engine entry points, public functions, and applicable endpoints. Exercise changed behavior and relevant failures. Record coverage gaps. Follow §7.1 for test and output locations. Distinguish passing, failing, skipped, and manual checks.

## 22. Formatting

Use project formatting conventions and the repository's [line-ending rules](.gitattributes).

## 23. Startup and dependencies

Check required configuration and dependencies before the work that uses them. Identify missing items and explain how to recover. In Python pre-bootstrap code, guard non-standard-library imports individually and initialize diagnostics before dependent phases.

## 24. Cross-source alignment audit

When a concept spans three or more independent sources, identify and check every source before closing the feature. Compare names, formats, values, versions, and consumers as applicable. Search for stale references and resolve discrepancies. Record the result with the verification evidence.

## 25. File Output Lifecycle Management

### 25.1 Write-Only vs Read-Back Files

- **Read-back files** (registry databases, checkpoint state used by resume logic) must be persisted with unique names per job/run and have a documented retention policy.
- **Write-only files** (pipeline status JSON, debug logs, progress snapshots that are only served via in-memory API) must use a **single overwrite file** (e.g., `pipeline_output.json`) — never accumulate per-job copies.
- Before implementing any file output, document whether the file is ever read back by any code path. If the answer is "no", use the single-overwrite pattern.

### 25.2 Output Directory Hygiene

- `output/` directories accumulate files over repeated pipeline runs. Per-job JSON files grow unbounded (N runs × M JSON files). Implement one of:
  - Single overwrite file (preferred for write-only data)
  - Capped retention (keep last K files, delete oldest)
  - Explicit cleanup phase in the pipeline lifecycle
- At each phase completion, check `output/` for accumulated stale files and clean them up where authorised. Apply §25.3 to ZIP files.
- Checkpoint files that are never used by resume/restart logic are dead code and should be removed — not just commented out.

### 25.3 ZIP output requires a user instruction

- Create, regenerate, replace, rename, archive or remove a ZIP in `output/` only when the user explicitly requests the applicable package action. Approval to change source files, data, UI, tests, documentation or a workplan phase does not authorise a ZIP update.
- Keep existing ZIP files in place and byte-for-byte unchanged during routine work. Apply this rule to scripts, automated jobs, phase closeout, package preparation and cleanup. If verification needs an archive, use an isolated test location allowed by §7.1.
- Record verified revisions in the workplan and test evidence. If they differ from an existing package, state which revisions were verified and which package is already available. Build or update the package only on explicit instruction. Verify its contents and record the change in the update log.

## 26. Issue Lifecycle Management

Every pipeline project must follow a standardized 5-stage issue lifecycle from discovery through closure. Detailed design reference: `<project>/workplan/appendix_k_issue_management.md`. Log structure, ID scope, safe editing and the validation workflow are in §26.11–§26.14.

### 26.1 Five-Stage Lifecycle

Every issue progresses through these stages:

```
① RECORD & EVALUATE → ② PLAN & APPROVE → ③ IMPLEMENT & UPDATE → ④ TEST & VERIFY → ⑤ CLOSE & ALIGN
```

| Stage | Exit Criteria | Artifacts |
|-------|--------------|-----------|
| ① | Severity, priority, phase assigned | issue log status `OPEN` |
| ② | Tasks defined and approved | Task rows `🔷 PLANNED`; issue status `APPROVED` |
| ③ | All tasks `✅ COMPLETE`; update_log entry written | update_log entry `Uxxx` |
| ④ | Test results documented; closure criteria met | test_log entry `TLxxx` |
| ⑤ | Issue closed; workplan updated | issue status `RESOLVED` or `ALIGNED` |

### 26.2 Canonical Issue Log Record — 9 Fields

Canonical issue tables use this column layout:

```
| ID | Date | Phase | Severity | Title | Description | Status | Tasks | Resolution |
```

- This is the canonical format for new issue logs and logs migrated under an approved workplan. Existing project or phase logs retain their established format until explicitly migrated.
- At discovery, `ID`, `Date`, `Severity`, `Title`, `Description`, and `Status` are required. `Phase` may be `—` until assigned. The `ID` must be unique within the project's active log set (§26.12). Write a **concise** `Title` and an **evidence-based** `Description`. `Tasks` and `Resolution` may be `—` until planning or closure.
- **Tasks** holds task ID(s) implementing the issue (e.g. `T1.99.31` or `T1.21/T1.22`) and links to the workplan task table.
- **Resolution** uses the structured format with ` — `-separated segments (see §26.5); populate segments as evidence becomes available.
- **As the issue progresses**: during planning add task IDs and required approval evidence; during implementation update status and task progress **without replacing the discovery context**; at closure record task IDs, a concise resolution, and the required update / test / workplan references. Keep detailed implementation and test results in their respective logs and reports, and link to them.

### 26.3 Status Codes and Display Markers

| Code | Display marker | Status | Meaning |
|:-----|:--------------:|:-------|:--------|
| `OPEN` | 🔴 | Open | Not yet addressed; active in queue |
| `IN_PROGRESS` | ⏳ | In Progress | Approved work is currently being implemented |
| `DEFERRED` | ⏸️ | Deferred | Moved to a future phase with rationale |
| `DEFERRED_STUDY` | 🔷 | Deferred for further study | More investigation is required before a decision |
| `DEFERRED_REVIEW` | 🔶 | Deferred for further review | Requires discussion or review before action |
| `WONT_IMPLEMENT` | ⛔ | Won't Implement | Explicitly rejected or out of scope, with rationale |
| `OPEN_PARTIAL` | 🟠 | Open (partial) | Partial progress exists; closure criteria remain |
| `APPROVED` | 🟢 | Approved | Tasks are defined and approved; implementation has not started |
| `RESOLVED` | ✅ | Resolved | Fix is implemented and verified; documentation alignment may remain |
| `ALIGNED` | 📐 | Aligned | Issue is resolved and required workplan/docs are synchronized |

The code is authoritative for status transitions and counts. A marker is presentation only; parsers and summaries must use the code. Canonical summaries list all ten codes, including zero counts, and a grand total.

Record the code in the Status field; an optional display marker may follow it. The log legend defines each code and its permitted transitions. Never count by display marker alone.

### 26.4 Severity Markers

| Marker | Severity | Meaning |
|:------:|:---------|:--------|
| 🔴 | Critical | Blocks phase completion |
| 🟠 | High | Significant impact; workaround needed |
| 🟡 | Medium | Moderate impact; can proceed |
| 🟢 | Low | Minor, cosmetic, or non-blocking |
| 🔷 | Deferred | Moved to future phase; not currently blocking |

### 26.5 Resolution Column — Structured Format

The Resolution column uses segments separated by ` — ` (space-emdash-space):

```
Updates: Uxxx — Tests: TLxxx — Close: {summary} — Workplan: {filename} vX→vY — Approved: date by author
```

| Segment | Purpose | Required? |
|---------|---------|:---------:|
| `Updates:` | Update log entry IDs (Uxxx) | Recommended for `RESOLVED`/`ALIGNED` |
| `Tests:` | Test log entry IDs (TLxxx) | Optional |
| `Close:` | 1-line human-readable summary | Optional |
| `Workplan:` | Workplan file name + version change (e.g. `phase_1_foundation_workplan.md v3.71→v3.72`) | Recommended for `ALIGNED` |
| `Approved:` | Who approved and when | Required for `APPROVED` |

### 26.6 Approval Gate

Between task planning and implementation, every issue must pass an approval gate:

- `OPEN` → `APPROVED`: tasks are defined and explicitly approved; `Resolution` records `Approved: YYYY-MM-DD by {author}`.
- `APPROVED` → `IN_PROGRESS`: implementation begins.
- `IN_PROGRESS` → `RESOLVED`: tasks and closure criteria are implemented and verified.
- `RESOLVED` → `ALIGNED`: required workplan and documentation synchronization is complete.
- A transition to a deferred, study, review, won't-implement, or partial state requires a rationale in the issue record. Deferred issues may return to `OPEN` or `APPROVED` when work resumes.
- A `RESOLVED`, `ALIGNED`, or `WONT_IMPLEMENT` issue may return to `OPEN` only with new evidence, recurrence, or a changed decision recorded in the issue; create a separate issue when the new work is distinct.
- Do not mark an issue `RESOLVED` based only on planned work.

### 26.7 Per-Issue Closure Criteria (Checklist)

Complex issues should embed a checklist of closure criteria in the Description column, using standard `[ ]` / `[x]` markdown format:

```
[x] Fix search path — Done T1.99.31
[x] Add 2 regression tests — Done TL003
[x] Verify 277/277 green — Result: all pass
```

Each item is a specific, verifiable claim. Simple issues (single-task, trivial) may omit the checklist.

### 26.8 Workplan Alignment

Issues that change pipeline architecture, task tables, config schemas, or shared libraries must transition from `RESOLVED` to `ALIGNED` after the workplan is updated. The Resolution `Workplan:` segment records the file name and version change.

The status `ALIGNED` is a superset of `RESOLVED` — every aligned issue was first resolved, then had its documentation sync completed.

### 26.9 Cross-Reference Integrity Rules

**Rule 1 — Resolved Issue Completeness**: Every `RESOLVED` or `ALIGNED` issue must have its Tasks column populated and its Resolution reference at least one `U{xxx}`.

**Rule 2 — Task Test Coverage**: Every `[Code]`, `[Schema]`, `[Fix]` task with status `✅ COMPLETE` must have its Tests column populated (at least one `TLxxx`).

**Rule 3 — Update Log Consistency**: Every `Uxxx` marked `✅ Done` must reference at least one `Ixxx` and one `T{phase}.{seq}`.

**Rule 4 — Approval Gate**: Issues transitioning from `OPEN` to `APPROVED` must record `Approved: {date} by {author}` in Resolution.

**Rule 5 — Workplan Alignment**: Architecture-impacting issues should transition to `ALIGNED` and reference the workplan file+version in Resolution.

### 26.10 Task Table — Tests Column Policy

In the workplan task table (`appendix_p1.4` or equivalent), the Tests column follows these rules:

| Task category | Tests column policy |
|:--------------|:--------------------|
| `[Code]` | Required — at least one `TLxxx` |
| `[Schema]` | Required — at least one `TLxxx` |
| `[Fix]` | Required — at least one `TLxxx` |
| `[Config]` | Recommended |
| `[Testing]` | Required — self-referencing (`TLxxx` for the test file itself) |
| `[Docs]` | Optional — `—` is acceptable |
| `[Cleanup]` | Optional — `—` is acceptable |
| `[Init]` | Optional — `—` is acceptable |

### 26.11 Canonical Log Sections

A canonical issue log has five ordered sections. For EMS, use a title and scope for the metadata header. See §27.

1. Metadata header
2. Legend
3. Status summary
4. Priority resolution sequence
5. Issue table

The status summary and the priority resolution sequence are required for canonical logs. Legacy
logs need not be retrofitted unless an approved migration requires it.

### 26.12 Issue ID Scope and Active Log Selection

Issue IDs are unique across the project's active issue-log set, including phase-specific active
logs. The project must identify its active log or log set in `knowledge.json` or in project
guidance. If no phase-specific scheme is declared, use `<project>/log/issue_log.md` as the
canonical location.

Archived or retired logs are read-only history and do not reset ID allocation. Preserve the
established ID syntax; use a project-wide sequence unless project guidance explicitly defines
another globally unique scheme.

### 26.13 Safe Editing and Validation

Never replace an entire issue log with reconstructed content. Use targeted edits, preserve all
unrelated entries, escape or rephrase literal pipes in table cells, and validate all
cross-references after each edit.

For canonical logs:

- Recount all ten status codes (§26.3).
- Confirm priority-sequence IDs exist in the issue table and that listed counts match.
- Check IDs for duplicates and gaps in the project's defined sequence (§26.12).
- Verify each table row has the expected nine fields (§26.2).

For legacy logs, run the equivalent checks supported by their format without imposing canonical
headings or columns.

### 26.14 Required Validation Workflow

Do these five steps before you finish an edit to an issue log:

1. Confirm the target is the active log, and note its format and ID scheme (§26.12). Review its local conventions before you edit.
2. Check required fields, status and approval evidence, and references for the changed issue.
3. Recalculate canonical summaries and priority counts where present (§26.3).
4. Check ID uniqueness and sequence across the active log set, and verify table formatting where
   applicable.
5. Confirm that no unrelated entries or historical content were removed or rewritten.

## 27. Project Logs

Every project keeps **three logs**. Write to them as work proceeds, not at the end of a phase.

| Log | Records | Entry ID |
|:----|:--------|:---------|
| `issue_log.md` | one record per issue, from discovery to closure | `Ixxx` |
| `update_log.md` | one entry per file revision | `Uxxx` |
| `test_log.md` | one entry per test run | `TLxxx` |

- For these three EMS logs, use fixed filenames and sequential record IDs. Keep dates, evidence links and issue history. Append updates and tests. Edit issue status and resolution in the existing row and keep prior decision or closure evidence. Do not increment a file revision, archive a copy after a routine entry or log changes to the logs themselves.
- Keep all three in `<project>/log/`. §26.12 names `<project>/log/issue_log.md` as the canonical
  issue log; §13 requires an `update_log.md` entry on every controlled file revision. Routine edits to the three EMS logs are recorded by their own entries.
- An issue's Resolution references its `Uxxx` (§26.9 Rule 1). A workplan task's Tests column
  references a `TLxxx` (§26.10).
- Do not create a log entry without the artifact it references: §26.9 Rule 3 requires every `Uxxx`
  marked done to reference at least one `Ixxx` and one `T{phase}.{seq}`.
- A project that names or locates its logs differently must record that in `knowledge.json`.
- `*_log.md` files exist in this repository. Treat §27 as the convention for new projects and for migration.

## 28. Relocation and Import-Path Integrity

When any file or package is relocated:

1. Run a project-wide `grep` for every import path that references the old location.
2. Update every match **in the same edit cycle**.
3. Run the full test suite after the change.
4. If no test exercises the relocated code, add one before you close the migration task.

A relocation is not complete until all four steps are done.

## 29. Pattern-Defect Fix Breadth

When you fix a pattern-based defect — not a single-instance bug:

1. Use `grep` to find **all** occurrences of the broken pattern across the entire project.
2. Update all matches **in the same edit**.
3. Record the search pattern in the task description, so the same fix can be re-applied if the
   pattern returns.

§13 applies the same breadth rule to revision metadata: when a file's version or revision changes,
every file that references it updates in the same edit cycle.

## 30. Paths and configuration

Use the owning project's documented source for paths and configuration. Reuse configured defaults and required values. Report missing required configuration. Avoid hardcoded copies of paths, dependencies, and lists.
