# Compressed air system | EPC design review and development plan

**CAS-EPC-PLAN-001** · Revision 1.3 · 2026-12-31 · Author: CodeBuddy (AI) · Status: Awaiting decision · Stage A basis freeze

Singapore wastewater treatment · WIL00 · Preliminary engineering review · Supersedes `archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.2.md`

<a id="section-0"></a>
## 0. Document control

<a id="section-0-1"></a>
### 0.1 Revision history

<a id="table-0-1"></a> **Table 0-1 · Revision history**

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.3 | 2026-12-31 | CodeBuddy (AI) | Reordered the plan: index, objective, scope, design requirements, workflow, modules and functions first; phases, tasks and success criteria next; governance and references last. No issue details added. |
| 1.2 | 2026-12-30 | CodeBuddy (AI) | Consolidated all issue details in `../log/issue_log.md` and replaced §2 with a register reference. |
| 1.1 | 2026-12-30 | CodeBuddy (AI) | Established CAS governance records under AGENTS.md §§4, 7, 13, 15, 26 and 27; corrected §6 prototype boundary after physical HTML check; added §15.1 workflow chart and phase register; recorded TL001 verification evidence. |
| 1.0 | 2026-12-30 | Engineering author | Initial EPC review, correction register, proposed page and calculation engine, release sequence and research basis. Archived as `archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.0.md` (26,369 bytes). |

<a id="section-0-2"></a>
### 0.2 Linked contents

- [§1 Objective and decision requested](#section-1)
- [§2 Scope](#section-2)
- [§3 Design requirements](#section-3)
- [§4 Workflow](#section-4)
- [§5 Modules and functions](#section-5)
- [§6 Implementation phases, tasks and success criteria](#section-6)
- [§7 Governance and issue register reference](#section-7)
- [§8 Verification evidence](#section-8)
- [§9 References and research basis](#section-9)

<a id="section-1"></a>
## 1. Objective and decision requested

**Decision requested.** Retain the workbook as a controlled reference case and reuse the portal navigation and interactive schematic. Develop a single calculation model behind the page. Hold acceptance of the selected plant until the process events, air delivery and end pressures have been reconciled. A larger compressor is only one of several possible responses.

**Objective.** Produce a traceable preliminary compressed air design basis and calculation tool for WIL00, and define the release path to an offline EPC issue package. The tool is a screening study, not a certified equipment selection or mechanical pressure approval.

Reviewed the formulas, stored results and JavaScript in `131236-WIL00-CL-M-0001- 5 mins priming.xlsx` (13 sheets) and `compressed_air_system_portal-v3.html`. Sheet references below use the tab prefixes. The two specifications and BIM model named on sheet I were unavailable for independent review. Contract requirements, vendor guarantees and embedded illustration details require confirmation. Public source links in §9 support the methods. Numerical findings are from the supplied files and independent calculations.

Sheet III B8:B18 gives 454.205 Nm³/day, 0.31542 Nm³/min average and 0.37850 Nm³/min with 20% allowance. One selected duty machine delivers a stated 1.2 Nm³/min at 8 barg, with one standby. The ratio of nominal supply to average demand does not establish peak adequacy. Sheet IV assumes 20 NL/s immediately available at the start, with no explicit dryer consumption.

<a id="table-1-1"></a> **Table 1-1 · First second, sheet IV row 39**

| Valve group | NL/s |
|---|---:|
| Integrity test | 66.098 |
| Relaxation priming | 14.000 |
| Post-cleaning priming | 14.000 |
| Instrument | 2.094 |
| Valve group total | 12.081 |
| Total / gross supply / net draw | 108.273 / 20.000 / 88.273 |

The governing event is a sustained inventory deficit. At 208 s, cumulative withdrawal has reached 10.2052 Nm³. The two connected 6 m³ vessels lose 1.013 × 10.2052 / 12 = 0.86149 bar. Sheet IV N246 gives **5.18851 barg**. Pressure is below 6.05 barg at 998 one-second samples, recovering to that threshold at second 999. O39 checks only through second 720. The full record has the same minimum.

<a id="table-1-2"></a> **Table 1-2 · Screening cases**

| Screening case | Minimum barg | Time s | Interpretation |
|---|---:|---:|---|
| Stored schedule, 12 m³ | 5.189 | 208 | Original case |
| One 6 m³ receiver online | 4.327 | 208 | Same imposed draws and automatic control |
| Integrity test delayed 600 s | 5.639 | 720 | Reduces overlap but misses target |
| Integrity test starts with atmospheric air | 5.528 | 208 | Incremental fill only |
| Integrity test fills initially water-filled space | 4.858 | 208 | Full final gas inventory, negligible starting gas |
| Zero supply, all events retained | 3.671 | 3630 | Stress case only. Real trips may shed loads |

Except for replay, these are individual sensitivities with simple automatic loading, 6.05/8 barg control, zero lag, zero purge and no leakage. They impose unchanged flows below minimum pressure. Actual actuators and ejectors may slow or stop. Never credit that reduction as successful operation.

**Control implication.** Starting at the minimum acceptable pressure leaves zero usable reserve above that limit. With a positive net draw, no finite increase in vessel size alone can keep pressure at that limit. For the unchanged first event and continuous 20 NL/s supply, the initial pressure needed is at least 6.05 + 0.8615 = **6.912 barg**. If 6.5 governs, it becomes **7.362 barg**. These are initial-condition bounds. Starting above cut-in with an unloaded compressor changes the supply history. Verify precharge permissive, loading delay, piping loss, pressure ratings and repeated cycles before selecting settings.

Evaluate options in order (1) validated event quantities, (2) process-approved sequencing or precharge permissives, (3) pressure band and net delivery, (4) dedicated dry storage near the dominant load with controlled refill and (5) package capacity. Compare downtime, process throughput, energy, reliability and installed cost for options that pass.

<a id="section-2"></a>
## 2. Scope

<a id="section-2-1"></a>
### 2.1 Scope summary

<a id="table-2-1"></a> **Table 2-1 · Scope summary**

| ID | Details | Category | Status | Related phase |
|---|---|---|---|---|
| S01 | Establish §7 folders, `knowledge.json`, three logs and revision records | Governance | ✅ COMPLETE | 0 |
| S02 | Reconcile 6 P0 basis and event contradictions | Engineering basis | 🔷 PLANNED | A |
| S03 | Reconcile 6 P1 register, sizing and portal defects | Calculation | 🔷 PLANNED | B, C, D |
| S04 | Close P2 editor and export defect | Delivery | 🔷 PLANNED | E |
| S05 | Unit tests, legacy and corrected modes, JSON round trip | Testing | 🔷 PLANNED | B |
| S06 | Browser layout, print and download verification | Verification | 🔷 PLANNED | B |
| S07 | Keyboard paths for diagram interactions | Interaction | 🔷 PLANNED | B |
| S08 | Vendor curves, local storage coupling, V8B mixed network | Calculation | 🔷 PLANNED | C, D |
| S09 | Offline issue package, FAT/SAT and checker sign-off | Release | 🔷 PLANNED | E |

<a id="section-2-2"></a>
### 2.2 Included and excluded work

**Included.** Controlled workbook replay as a regression fixture; one versioned project object; daily and one-second transient demand; supply, treatment, storage and distribution screening; end-user pressure margin; offline JSON, CSV and print outputs; Singapore vessel registration screening.

**Excluded.** Certified equipment selection, relief sizing, mechanical pressure approval, fast wave or CFD analysis, statutory sign-off, and delivery of a ZIP package without an explicit user instruction (§25.3). The calculation book states one dry receiver source and steady snapshots that neglect line pack, heat exchange transients, choking and regulator curves.

<a id="section-2-3"></a>
### 2.3 Static storage cross-check

For comparison only, use the workbook’s equal-temperature assumption and no refill. V = 1.013 × required normal volume / (initial − minimum). Each row assumes a full initial charge. The main row tests the valve reserve alone.

<a id="table-2-2"></a> **Table 2-2 · Static storage screen**

| Duty | Initial barg | Draw Nm³ | V at 6.05 m³ | V at 6.50 m³ | Selected m³ |
|---|---:|---:|---:|---:|---:|
| Main, four strokes | 8 | 11.285 | 5.863 | 7.621 | 6 each, 12 combined |
| Penstock, four strokes | 7.5 | 0.631 | 0.441 | 0.639 | 0.5 |
| Hopper, workbook grouping | 7.5 | 7.980 | 5.575 | 8.084 | 6 |
| Hopper, two large gates × four strokes | 7.5 | 13.400 | 9.362 | 13.574 | 6 |

One large and one small gate × four strokes gives the same 7.980 Nm³ as the workbook. Resolve which pair can operate. Do not declare an undersized hopper from stroke count alone. At a 6.50 barg limit both local selections miss even the original duties. Confirm separate local limits. Verify emergency reserve at the lowest credible **initial** pressure, including any prior depletion.

<a id="section-2-4"></a>
### 2.4 Case library and regulatory boundary

Minimum case library: normal 24-hour operation, coincident relaxation and drained restart plus test, startup after outage, one receiver isolated, duty trip and standby delay, dryer regeneration with dirty filters, one ring leg isolated, loss of power with emergency strokes, local refill during another peak, future expansion and minimum-load cycling. Track mutually exclusive events through verified PLC interlocks. Run repeated periods until the starting inventory is demonstrably sustainable.

**Singapore review.** Screen each vessel using safe working pressure and litres. MOM lists registration exceptions for SWP ≤ 0.5 bar or SWP × volume ≤ 100 bar-litres. At the stated operating duties even the 500 L vessel is well above the product threshold. Verify actual SWP, classification and registration with the project’s Authorised Examiner. Track examination, protective devices and documentation separately. Do not derive relief settings or mechanical design approval from this sizing page. Confirm contract applicability and editions of piping and vessel codes.

<a id="section-2-5"></a>
### 2.5 Dependencies

- T1.1 depends on owner acceptance of the §1 decision and on the signed input records named in Table 4-2.
- T2.1, T2.2, T3.1 and T3.2 depend on the accepted basis from T1.2 for any value change. Structure and verification work may start in parallel with T1.1.
- T4.1 and T4.2 depend on vendor data and on passing T3.1 and T3.2.
- T5.1 depends on T4.2 and on independent checker appointment.
- No other project in this repository supplies data to CAS. The shared `docs/UI-Design-Spec.md` describes EMS views and does not govern this standalone page.

<a id="section-3"></a>
## 3. Design requirements

<a id="section-3-1"></a>
### 3.1 Data contract

Use an offline HTML file with embedded styles, JavaScript, diagrams and project data. Maintain source modules and tests separately during development. Release a reproducible single-file build. Store one versioned project object. All tables, diagrams and exports read the same solved case. Preserve the original workbook as a regression fixture. Avoid permanent dual entry.

Use immutable IDs for projects, revisions, services, nodes, edges, equipment, consumers, events and cases. Keep drawing number and revision, vendor document/page, original units, reference state, uncertainty, owner and status on each input. A case overrides only named fields. Preserve zero, reject blanks for required fields, duplicate tags, unknown IDs and impossible pressure bands. Keep screen coordinates separate from lengths. Include solver version, tolerances, source revision and case inputs with every issued result. Treat imported text as data and escape spreadsheet formulas on export.

<a id="section-3-2"></a>
### 3.2 Calculation specification

1. **Flow basis.** Internally conserve dry air mass. For ideal gas, convert actual volume to reference volume using Qref = Qactual × (Pabs − Pv)/Pref × Tref/Tactual for a dry reference. Use kelvin, absolute pressures and consistent units. Add compressibility factors if material. Record whether an input is actual, free air delivery (FAD), normal or standard. Never convert vendor-normalized litres twice. Establish whether the project uses 0°C, 20°C or another reference. V3 uses 293.15 K while the workbook largely omits temperature correction.
2. **Demand.** Daily volume = sum of continuous rates × operating time plus event volumes × repetitions. Build transient flow from the same records. For double acting cylinders calculate cap and rod-side swept volumes separately, add dead volume and use vendor data when available. For valves include pilot, positioner bleed and fail action. Assign realistic stroke profiles. For integrity tests use final minus initial gas inventory plus venting. For ejectors distinguish vacuum suction from motive air. Use verified curves with bounded interpolation, identify target vacuum from static lift, TMP and losses, and flag out-of-range operation.
3. **Supply.** Use package FAD at required discharge pressure and site conditions. Count only available duty units. Deduct timed purge, drain and leakage at their physical nodes. For a steady fractional purge f of gross delivery, gross required = (consumer demand + fixed losses + required recharge)/(1 − f). Apply project growth once, track the workbook 20% separately and avoid adding coincident peak to a daily average already included in it. Check compressor inlet restriction, room heat rejection, ventilation, noise, power starting and standby power interfaces.
4. **Air treatment.** Specify particles, water and total oil separately at defined points. Replace “Class 0 / 1” with an agreed measurable limit. Determine pressure dew point from service, vendor limits and coldest exposed piping. Check minimum pressure, worst inlet and ambient temperatures, saturation, fouling, regeneration and single-train outage. Calculate condensate from dry-air mass × humidity-ratio reduction by stage. Record drain type, oil-water treatment and disposal route. Check dry storage downstream versus wet storage upstream under peak discharge.
5. **Storage.** Isothermal screen V = ΔVref × Pref × Tvessel / [ΔP × Tref]. For variable flows integrate mass in minus mass out per vessel. Compute absolute pressure from mass, temperature and physical volume. Evaluate thermal sensitivity for rapid discharge. Include local check valves, regulator capacity, refill priority, minimum pressure valves and actual isolated volumes. Check emergency strokes, peak buffering, cycles and recovery separately. Combine duties when simultaneous. Never credit isolated gas twice.
6. **Network.** Start with a verified radial solver. For small losses use ΔP = (fD L/D + ΣK)ρv²/2, v = Qactual/A. Calculate Darcy friction from Reynolds number and roughness. For significant pressure change use a validated compressible model with absolute pressures and iterative density. For a ring solve continuity at every junction and consistent branch pressure differences including reverse flow. Apply vendor curves for filters, dryers, valves, regulators and tubing. Flag choked conditions and invalid curve ranges. Couple quasi-steady network snapshots to each storage integration step. Fast wave effects need separate transient assessment.
7. **Acceptance.** Evaluate Pnode(t) − Pminimum for every required tag while active, including continuously critical users. Report limiting tag, timestamp, duration below limit, maximum pressure, recharge before next event, availability and quality. Separate hydraulic capacity, mechanical pressure rating, statutory status and energy. Flag missing evidence and nonconvergence. Display FAIL, UNVERIFIED or PASS with traceable criteria. No overall green status with unresolved critical data.
8. **Energy and cost.** Integrate measured or vendor kW at each running, unloaded and standby state. Compare annual kWh, peak electrical demand, purge and leak cost in SGD using project operating hours and tariffs. Compare installed options on equal availability and service scope.

<a id="section-3-3"></a>
### 3.3 Distribution design for non-loop and mixed networks

**V5 data entry.** Assign each consumer to a service and connection node. Record source, tee, valve, receiver and terminal IDs. Permit a single open-ended route without requiring a return link. Keep unassigned tags visible as incomplete. Use the same IDs for the operating schedule, drawings and MTO.

**V8A single-source radial networks.** Offer three drawing templates. A dedicated line feeds one user or package. A dead-end header has successive take-offs and a capped end. A branched tree has subheaders with their own take-offs. A capped stub has no steady through-flow unless a draw or leak is assigned. Include its installed length in the MTO.

1. Build the available paths from valve positions and flow direction constraints. Identify users separated from supply before solving. An isolated local receiver can supply only its connected users until its pressure limit is reached.
2. At each time step work from terminals back to the source. Sum simultaneous downstream mass flows at every tee, including leakage and actual local receiver recharge. Avoid counting a locally supplied event again upstream. For pressure-dependent equipment iterate flow and pressure to convergence.
3. Work from source to terminals using each segment’s own flow, actual ID and local air state. Include tee run and branch losses on the applicable paths. Check pressure downstream of filters, regulators, solenoids and final tubing at the required flow.
4. Rank users by available pressure minus their individual required pressure. Highlight the controlling path and time. Show each segment’s flow, velocity, loss, cumulative path loss and selected DN. Recheck every route after changing any shared header size.

**V8B mixed systems.** Allow ring-fed dead-end spurs, cross-ties and multiple feeds. Rebuild connectivity after each isolation. Use the general network solver for multiple sources or open cycles. A single-source ring with one leg closed should reproduce the equivalent branched calculation. Compare cases on identical demand schedules and report disconnected critical users, reserve time, minimum pressure margin and installed quantities.

**Acceptance example.** For a single feed serving three successive take-offs A, B and C at 10, 20 and 30 NL/s simultaneously, with no leakage or storage exchange, the incoming, post-A and post-B segments carry 60, 50 and 30 NL/s. Closing only B’s branch gives 40, 30 and 30 NL/s, with B flagged unavailable if required. Closing the main immediately after A leaves B and C disconnected and the incoming flow at 10 NL/s. A disconnected required load must remain visible even if pressure improves elsewhere.

<a id="section-3-4"></a>
### 3.4 Interaction and delivery requirements

AGENTS.md §18.2 applies to the exact delivered HTML. Check three areas: data handling (supported inputs, validation, correct output, invalid input and recovery), layout (startup, dialogs, warnings and error states with no overlap, clipping or unreachable controls), and interaction (keyboard and pointer operation, focus order and return, navigation, feedback and recovery). Record passes, failures and uncovered cases separately. Correct failures and repeat the affected checks.

Provide offline JSON save and load, CSV schedules and pipe MTO, and a self-contained print report. Escape spreadsheet formula prefixes on CSV export. No ZIP in `cas/output/` is created, replaced or removed without an explicit user instruction (§25.3).

<a id="section-4"></a>
## 4. Workflow

<a id="section-4-1"></a>
### 4.1 Workflow chart

<a id="figure-4-1"></a> **Figure 4-1 · CAS review and release workflow**

```mermaid
flowchart TD
    G0[T0.1-T0.4 Governance and TL001 baseline] --> A[T1.1 Reconcile P0 items]
    A --> D1{Stage A basis accepted?}
    D1 -- No --> A
    D1 -- Yes --> B[T2.1-T2.2 Unit tests and HTML revision metadata]
    B --> C[T3.1-T3.2 Browser checks and keyboard paths]
    C --> CD[T4.1-T4.2 Packages, local storage and mixed network]
    CD --> E[T5.1 Issue package and FAT/SAT]
    E --> D2{Independent checker sign-off?}
    D2 -- No --> CD
    D2 -- Yes --> R[Release]
```

<a id="section-4-2"></a>
### 4.2 Assurance stages

<a id="table-4-2"></a> **Table 4-2 · Assurance stages**

| Stage | Scope | Exit evidence |
|---|---|---|
| A · Basis freeze | Process, mechanical, piping and controls reconcile P0 items | Signed consumer matrix, approved P&ID topology, event table, minimum pressure and service quality per tag |
| B · Calculation core | Import workbook, unit tests, separate legacy and corrected modes, project save/load | Reproduce 454.205 Nm³/day and 5.18851 barg legacy case. Explain every corrected delta. Test duplicate, zero, missing and invalid data |
| C · Packages and controls | Model vendors, storage and PLC sequences | Independent hand checks for fill, drawdown, recharge, failure and starts. Vendor acceptance of boundary conditions |
| D · Network | V8A dedicated and branched piping, then V8B ring and mixed networks, isolation and storage coupling | Symmetric ring splits evenly. Closed leg matches radial case. Check mass residuals, time-step refinement and independent software comparison |
| E · Issue and commissioning | Offline release, calculation book, procurement and site testing | Independent checker sign-off, offline browser tests, JSON round trip, named revisions, FAT/SAT records and as-built recalibration |

<a id="section-4-3"></a>
### 4.3 Issue gate

Issue details, status codes and priority order reside in `../log/issue_log.md`. An issue moves from `OPEN` to `APPROVED` only when tasks are defined and explicitly approved with `Approved: date by author` in its Resolution (§26.6). Do not mark an issue `RESOLVED` on planned work. Mark a feature `✅ COMPLETE` only when its core business logic is implemented and tested; mark stubs as `🔶 PARTIAL` or `🔷 PLANNED` (§15).

<a id="section-5"></a>
## 5. Modules and functions

<a id="section-5-1"></a>
### 5.1 Page and module plan

<a id="table-5-1"></a> **Table 5-1 · Page plan**

| Page | User action | Calculation or deliverable |
|---|---|---|
| 00 Project and revision | Enter project, contract clauses, editions, authors, dates and approvals | Basis register, change log, open items and affected calculations |
| 01 Design basis | Set site pressure, ambient envelope, RH, intake conditions, normal reference, service classes and margins | Unit conversions, design cases and data completeness |
| 02 Consumer register | Import P&ID tags, select consumer type and associate node, service and source | Normalized continuous rate, directional event quantity, peak, daily volume and minimum pressure |
| 03 Operating sequence | Edit a train timeline, repetition, interlocks, outage and recovery events | Concurrent events, critical time, overlap matrix and daily reconciliation |
| 04 Supply and treatment | Configure lead/lag units, curves, dryer location, filters, purge, drains and bypasses | Firm net flow, treatment throughput, dew point, package pressure and power |
| 05 Storage and controls | Place wet, dry and local vessels, check valves, sensors and refill restrictions | Autonomy, minimum inventory, recovery, low-pressure duration and starts |
| 06 Distribution | Draw dedicated lines, branched headers, rings or mixed networks and isolate any section | Signed segment flows, velocities, pressure profiles, controlling node and MTO |
| 07 Results and comparison | Select base and alternative cases, click a low-pressure time | Active consumers, deficits, pressure waterfall and ranked remedial options |
| 08 Calculation book | Click any input or result | Definition, source, selection guidance, formula, substitution, units, result, criterion, status and return link |
| 09 Issue package | Save, reload, compare revisions and print | Project JSON, CSV schedules, self-contained report, datasheets, line list and test plan |

<a id="section-5-2"></a>
### 5.2 Delivered v7 architecture and data flows

`cas/Compressed-Air-Designer-v7.html` is a standalone offline HTML5 file: 155,665 bytes, 426 lines, 96 functions, 10 tabs, zero runtime external dependencies and 4 reference links.

<a id="table-5-2"></a> **Table 5-2 · Data flows**

| ID | Name | Path |
|---|---|---|
| DF1 | Embedded legacy fixture to replay | `raw[6]` → `ref` (3,652 stored barg values); `raw[0..5]` → `hist` (6 one-second traces) → `replay()` → `legacy` |
| DF2 | Seed register to dynamic case | `seed` (168 consumers) + `base` + `pipes(0)` + 8 events → `initial()` → `makeMain()` → `P` (v:5 project object) |
| DF3 | Project object to solution | `P` → `validate()` → `simulate()` → `network()` spanning tree with loop bisection and 1 s isothermal integration → `R` |
| DF4 | Solution to views and exports | `R` → `metrics()`, `checks()`, `chart()`, `diagram()`, `lineData()`, `sizing()`, `localRows()`, `book()`, `mto()`, `schedule()`, `csv()`, `save()`, `printReport()` |

<a id="section-5-3"></a>
### 5.3 Function index

| Function | Role |
|---|---|
| `replay`, `legacy` | Sheet IV pressure replay and error check against 3,652 stored values |
| `network`, `props`, `loss` | Spanning tree, loop bisection, Darcy friction and pressure-squared loss |
| `profile`, `validate`, `simulate` | Event traces, input contract, one-second receiver and network integration |
| `sizing`, `localRows`, `days` | Design capacity, annual energy screen and static local storage screens |
| `diagram`, `mainPanel`, `freeDiagram`, `lineEditor`, `pointForm` | Interactive header, ring and free-drawing diagrams and segment editor |
| `setMain`, `syncMain`, `moveTee`, `addMainBranch`, `removeMain`, `manual` | Header layout, take-off order and branch management |
| `teeDown`, `teeMove`, `teeUp`, `mapDown`, `mapMove`, `mapUp` | Pointer drag handlers for tees and free-diagram nodes |
| `preset`, `blank`, `change`, `snapshot`, `compare` | Sensitivity presets, project reset, validated edit and case snapshots |
| `book`, `formulas`, `mto`, `schedule`, `lineData`, `staticTable` | Calculation book, pipe MTO, consumer schedule and segment results |
| `render`, `go`, `chart`, `metrics`, `warnings`, `checks`, `overview` | Page navigation, pressure chart, KPIs, warnings and check table |
| `save`, `csv`, `download`, `preparePaper`, `printReport` | JSON, CSV and print report output |
| `initial`, `originalInputs`, `makeMain`, `pipes`, `base`, `seed` | Default project object and embedded workbook fixture |

<a id="section-5-4"></a>
### 5.4 Implemented scope and cross-source alignment

**Implemented and exercised in Node (TL001).** Ten pages, 96 functions, 168-consumer register, 8 scheduled events, 5 take-offs, 10 pipes, 11 nodes, 3,652 stored pressure values, sheet IV replay, seven sensitivity presets, automatic loading, spanning-tree network with loop bisection, local storage screens, case snapshots, CSV export, project JSON save and load, and print report. `csv()` escapes spreadsheet formula prefixes. No TODO or stub markers.

**Implemented but not verified in a browser.** Layout, printing, JSON download and CSV download. Keyboard operation for tee reorder and free-diagram node placement is absent.

**Not implemented relative to §3.** Vendor curves, timed purge events, local receiver coupling in the dynamic integration, regulator and filter curves, choking flags, pressure-dependent demand, certified equipment selection, per-input calculation-book traceability and mixed multi-source networks (V8B).

**Cross-source audit (§24).** Sources checked: archived plan §4 and §6, this plan §5.4, HTML header `V7.0`, HTML code lines 1–426, `cas/knowledge.json`, `cas/log/issue_log.md` and `cas/log/test_log.md`. §6 of the archived v1.0 plan denied a network solver, editable tag database and project persistence; that historical claim is superseded by §5.2 and §5.4. Names, counts, versions and claims now agree. The archived copy remains read-only history.

<a id="section-6"></a>
## 6. Implementation phases, tasks and success criteria

<a id="section-6-1"></a>
### 6.1 Phase register

Register date: 2026-12-31. Proposed dates are proposals, not approved commitments. Status terms follow §15.1.

<a id="table-6-1"></a> **Table 6-1 · Phase register**

| Task ID | Phase / stage | Accountable lead | Dependency | Proposed window | Status | Expected output | Measurable exit criteria |
|---|---|---|---|---|---|---|---|
| T0.1 | 0 / Governance | Documentation controller | Owner instruction 2026-12-30 | 2026-12-30 | Complete | §7 folders and `knowledge.json` | Ten §7 directories exist; `knowledge.json` records metadata, architecture, data flows, schemas, concepts, dependencies, functions, workflows, artifacts and active log |
| T0.2 | 0 / Governance | Documentation controller | T0.1 | 2026-12-30 | Complete | Three logs in `cas/log/` | Canonical nine-field issue log with ten status codes and priority sequence; `update_log.md` and `test_log.md` with record IDs |
| T0.3 | 0 / Governance | Documentation controller | T0.1 | 2026-12-30 to 2026-12-31 | Complete | Archived v1.0, v1.1 and v1.2; active v1.3 plan | Old files archived byte-for-byte before update; active plan ends in `-v1.3.md` with §0.1, §0.2, §15 sections and §15.1 register; issue details remain in the issue log only |
| T0.4 | 0 / Verification | Regression tester | T0.1 | 2026-12-30 | Complete | TL001 baseline evidence | Embedded JS replay matches 3,652 stored values within 1e-6 bar; presets and local storage screens match §1 and §2.3 |
| T1.1 | A / Basis freeze | Process, piping, mechanical, controls and vendor | T0.3, owner decision | Proposed 2026-12-31 to 2027-01-15 | Awaiting decision | Dispositions for I002–I007 | Six P0 rows have signed values for minimum pressure, test volume and duration, ejector count, gate count and dryer net delivery |
| T1.2 | A / Basis freeze | Process lead | T1.1 | Proposed 2027-01-15 | Planned | Signed basis records | Table 4-2 Stage A exit evidence recorded; I002–I007 transition from OPEN to APPROVED or RESOLVED with recorded evidence |
| T2.1 | B / Calculation core | Regression tester | T1.2 | Proposed 2027-01-20 | Planned | Node unit test suite in `cas/test/` | Tests cover replay, presets, loop bisection, time-step refinement, invalid inputs and JSON round trip; results in `TLxxx` |
| T2.2 | B / Calculation core | Code owner | T0.3 | Proposed 2027-01-20 | Planned | HTML revision metadata and validation cleanup | Header or comment states revision, date, author and summary; dead `marginX` filter removed; version contract aligned |
| T3.1 | B / Verification | Regression tester | T2.2 | Proposed 2027-01-22 | Planned | §18.2 browser verification report in `cas/workplan/reports/` | Data handling, layout, print, JSON save and CSV download pass on exact deliverable |
| T3.2 | B / Verification | Code owner | T2.2 | Proposed 2027-01-22 | Planned | Keyboard paths for diagram interactions | Keyboard operation and focus order pass §18.2 checks |
| T4.1 | C,D / Packages and network | Code owner and vendor | T1.2, T3.1 | Proposed 2027-02-05 | Planned | Vendor curves, local storage coupling, regulator curves | Independent hand checks for fill, drawdown, recharge, failure and starts; §3.3 V8A acceptance example passes |
| T4.2 | D / Mixed network | Code owner | T4.1 | Proposed 2027-02-12 | Planned | V8B mixed and multi-source solver | Symmetric ring split; closed leg matches radial case; mass residuals and time-step refinement recorded |
| T5.1 | E / Issue and commissioning | Independent checker and EPC lead | T4.2 | Proposed 2027-02-26 | Planned | Offline issue package, named revisions, FAT/SAT records | §18.2 checks, JSON round trip, checker sign-off and FAT/SAT deviation closure |

<a id="section-6-2"></a>
### 6.2 Task breakdown

<a id="table-6-2"></a> **Table 6-2 · Task table (§26.10 Tests column policy)**

| Task | Category | Timeline and milestone | Deliverables | Updates or creates | Risks and mitigation | Future issues | Success criteria | References | Tests | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| T0.1 | [Init] | 2026-12-30 | §7 folders and `knowledge.json` | `cas/*` folders, `cas/knowledge.json` | Shared schema absent;mitigate by recording the gap in `knowledge.json` | Add schema validation when shared schema is supplied | Ten folders exist; file parses; §4 fields present | AGENTS.md §4, §7 | — | ✅ COMPLETE |
| T0.2 | [Docs] | 2026-12-30 | Three logs | `cas/log/issue_log.md`, `update_log.md`, `test_log.md` | Status count drift;mitigate with §26.13 recount | Keep canonical log updated per issue transition | 17 issues, 16 OPEN and 1 ALIGNED; U001–U009 and TL001 recorded | AGENTS.md §§26–27 | — | ✅ COMPLETE |
| T0.3 | [Docs] | 2026-12-30 to 2026-12-31 | Archived v1.0, v1.1 and v1.2; active v1.3 | `cas/archive/...-v1.0.md` through `...-v1.2.md`, `cas/workplan/...-v1.3.md` | Broken links;mitigate with §0.2 link check and §13 cross-reference scan | Version bump on next approved change | Outgoing copies archived byte-for-byte; v1.3 has §0.1, §0.2, §15.1, requested order and issue details in the log only | AGENTS.md §§13, 15 | — | ✅ COMPLETE |
| T0.4 | [Testing] | 2026-12-30 | TL001 baseline | `cas/log/test_log.md` TL001 | Node stub differs from browser DOM;mitigate by scheduling T3.1 | Browser behavior remains open | Replay error 4.991e-8 bar over 3,652 values; presets match §1 | AGENTS.md §21, §18.2 | TL001 | ✅ COMPLETE |
| T1.1 | [Docs] | Proposed 2026-12-31 to 2027-01-15 | P0 dispositions | Updated `issue_log.md` I002–I007 | Missing vendor data;mitigate by holding Stage A decision | Equipment selection stays on hold | Six P0 rows have signed values and owners | `../log/issue_log.md`, I002–I007 | — | 🔷 PLANNED |
| T1.2 | [Docs] | Proposed 2027-01-15 | Signed basis records | Basis register and issue status updates | Late P&ID revision;mitigate with document revision control | Stage B start slips | Table 4-2 Stage A exit evidence recorded | §4.2, Table 4-2 | — | 🔷 PLANNED |
| T2.1 | [Testing] | Proposed 2027-01-20 | Unit test suite | `cas/test/test_*.mjs`, new `TLxxx` | Input contract drift;mitigate with fixed fixtures | Performance at 86,400 s horizon | Replay, presets, loops, invalid data and JSON round trip pass | AGENTS.md §7.1, §21 | — | 🔷 PLANNED |
| T2.2 | [Fix] | Proposed 2027-01-20 | Revision metadata and cleanup | `cas/Compressed-Air-Designer-v7.html` or successor | Cross-reference staleness;mitigate with §13 grep | Version bump across artifacts | Revision block present; `marginX` removed; `v` contract aligned | AGENTS.md §13 | — | 🔷 PLANNED |
| T3.1 | [Testing] | Proposed 2027-01-22 | Browser verification report | `cas/workplan/reports/` report, `TLxxx` | Print and download differences across browsers;mitigate with named browser versions | Responsive edge cases | §18.2 data, layout and interaction checks pass on exact deliverable | AGENTS.md §18.2, §3.4 | — | 🔷 PLANNED |
| T3.2 | [Code] | Proposed 2027-01-22 | Keyboard diagram paths | HTML interaction handlers | SVG focus complexity;mitigate with native focusable controls | Touch-screen behavior | Keyboard reorder and placement pass focus-order checks | AGENTS.md §18.2, §3.4 | — | 🔷 PLANNED |
| T4.1 | [Code] | Proposed 2027-02-05 | Vendor and local storage model | HTML calculation engine | Vendor data gaps;mitigate with UNVERIFIED status | Regulator and choking models | §3.2 items 3, 5, 6 and §3.3 V8A example pass | §3.2, §3.3, §4.2 | — | 🔷 PLANNED |
| T4.2 | [Code] | Proposed 2027-02-12 | Mixed network solver | HTML calculation engine | Convergence at large networks;mitigate with residuals and time-step refinement | Fast wave effects | Symmetric ring split; closed leg matches radial case | §3.3 V8B, §4.2 | — | 🔷 PLANNED |
| T5.1 | [Docs] | Proposed 2027-02-26 | Issue package and site records | `cas/output/` package, reports, FAT/SAT records | Checker availability;mitigate with early appointment | As-built recalibration | §18.2 checks, JSON round trip, sign-off and FAT/SAT closure | §4.2, §6.4, §25.3 | — | 🔷 PLANNED |

<a id="section-6-3"></a>
### 6.3 Success criteria and closure rules

1. **Phase closure (§15.1).** Before marking a phase Complete, verify chart and register coverage, link targets, scope traceability, status and exit evidence. Record the check under §§16 and 27. Preserve completed history and add subsequent work as a follow-up phase.
2. **Feature completion (§15).** Mark `✅ COMPLETE` only when core business logic is implemented and tested. Mark stubs, placeholder returns and fixed-value outputs as `🔶 PARTIAL` or `🔷 PLANNED` with a link to the deferred issue.
3. **Verification (§18.2).** Run checks on the exact HTML proposed for delivery. Record passes, failures and uncovered cases separately. Correct failures and repeat the affected checks. Obtain explicit approval for any change to acceptance scope.
4. **Issue closure (§26.6).** `OPEN` → `APPROVED` requires defined tasks and recorded approval. `IN_PROGRESS` → `RESOLVED` requires implemented and verified tasks. `RESOLVED` → `ALIGNED` requires workplan and documentation synchronization.
5. **Revision control (§13).** On any revision metadata change, update all files that reference it in the same edit cycle. Use `grep` across `cas/` before committing.

<a id="section-6-4"></a>
### 6.4 Procurement and site evidence

Obtain compressor curves and part-load power, guaranteed net dryer performance, vessel drawings and ratings, relief and isolation review, instrument ranges, cause-and-effect schedule, pipe class and MTO. During SAT synchronize logged compressor state, receiver pressure, remote user pressure, flow, dew point, valve travel and priming completion. Choose sampling faster than the shortest significant event. Compare predicted and measured minima, recovery and purge before closing deviations. Confirm filtration quality by agreed sampling methods.

<a id="section-7"></a>
## 7. Governance and issue register reference

All issue details, findings, dispositions, owners, status codes and closure evidence reside in the canonical register at [`../log/issue_log.md`](../log/issue_log.md). This plan holds task assignments and phase control only. Do not duplicate issue descriptions here.

The register contains 17 issues: 16 `OPEN` and 1 `ALIGNED`. The 6 P0 items (I002–I007) control Stage A basis freeze; the 6 P1 items (I008–I013) and 1 P2 item (I014) follow in priority order (§3 of the issue log).

<a id="table-7-1"></a> **Table 7-1 · Governance records**

| Record | Path | Purpose |
|---|---|---|
| Knowledge base | `../knowledge.json` | §4 metadata, architecture, data flows, schemas, concepts, dependencies, functions, workflows, generated artifacts and active log identification |
| Issue log | `../log/issue_log.md` | §26 canonical nine-field issue register, status summary and priority sequence |
| Update log | `../log/update_log.md` | §13 and §27 controlled file revisions (`Uxxx`) |
| Test log | `../log/test_log.md` | §21 and §27 test runs, coverage and uncovered cases (`TLxxx`) |
| Archived plans | `../archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.0.md` through `...-v1.2.md` | Read-only revision history |

**Open governance conditions.** Two rule files named in AGENTS.md §1 Rules 18 and 19 are absent from this repository: `.codebuddy/rules/approval-gate.md` and `.codebuddy/rules/asd-ste100-reply-style.md`. The shared schema `config/schemas/knowledge_base_schema.json` is also absent; `../knowledge.json` records this gap. No ZIP in `cas/output/` is created, replaced or removed without an explicit user instruction (§25.3).

<a id="section-8"></a>
## 8. Verification evidence

TL001 in `../log/test_log.md` records the physical Node v20.18.0 check of `Compressed-Air-Designer-v7.html`. Key results: legacy replay minimum 5.18851 barg at 208 s with maximum absolute error 4.991e-8 bar over 3,652 stored values; daily demand 454.2048 Nm³/day; initial peak 108.273 NL/s at 1 s; 997 samples below 6.05 barg; worst user margin −0.8623 bar for WIL23-044-AV-0105 at 208 s; `validate(initial())` OK; presets 0, 1, 2, 3, 5 and 6 reproduce Table 1-2; local storage screens 5.863, 0.441 and 5.575 m³ reproduce Table 2-2.

Browser layout, print, download and keyboard interaction remain uncovered. The issue log holds those gaps. No issue is marked RESOLVED on planned work (§26.6).

<a id="section-9"></a>
## 9. References and research basis

<a id="table-9-1"></a> **Table 9-1 · Public sources**

| Source | Application |
|---|---|
| [Kaeser Compressed Air Engineering Guide, p. 23](https://us.kaeser.com/download.ashx?id=tcm%3A46-37776#page=23) | Branch, ring and network configurations; supports §3.3 |
| [ISO 11011, compressed air assessment](https://www.iso.org/standard/46580.html) | Supply, transmission and demand framework for the model and energy assessment |
| [US DOE, Improving Compressed Air System Performance, third edition](https://www.energy.gov/sites/default/files/2016/03/f30/Improving%20Compressed%20Air%20Sourcebook%20version%203.pdf) | Fact sheets on pressure loss, controls and storage. Receiver screens depend on usable pressure differential and available flow |
| [CAGI compressor performance sheet](https://www.cagi.org/assets/documents/pdfs/RotaryVFDCompressorsUniformTestMethodNotApplicable.pdf) and [Atlas Copco FAD example](https://www.atlascopco.com/content/dam/atlas-copco/local-countries/sweden/documents/Marine_antwerp_leaflet_EN_2935194645.pdf) | ISO 1217 test basis, package flow, power and reference-condition reconciliation |
| [ISO 8573-1](https://www.iso.org/standard/46418.html) and [ISO 7183](https://www.iso.org/standard/39401.html) | Purity specification and dryer verification parameters. Project service requirements determine actual limits |
| [CAGI handbook, air treatment](https://www.cagi.org/assets/documents/pdfs/handbook/Chapter3CompressedAirGasHandbook.pdf) | Dryer rating conditions, limitations and treatment layout |
| [Atlas Copco Compressed Air Manual, 9th edition](https://www.atlascopco.com/content/dam/atlas-copco/local-countries/australia/documents/Compressed-Air-Manual-9th-edition_compressed.pdf) | Distribution sizing, internal diameter, bends and pressure-loss allocation |
| [Piab vacuum automation catalogue, p. 152](https://www.piab.com/globalassets/productimages/vacuumautomation50_kr.pdf%3Fref%3D30B7BE0AAF) | Illustrates performance variation with motive pressure and cartridge count. The example does not establish the purchased assembly |
| [ASME B31.3 scope](https://www.asme.org/codes-standards/find-codes-standards/b31-3-process-piping) | Air is included in scope. Confirm contractual code boundaries and applicable edition |
| [MOM registration FAQ](https://www.mom.gov.sg/faq/pressure-vessels/what-types-of-air-receivers-need-to-be-registered-with-mom), [registration guidelines](https://www.mom.gov.sg/-/media/mom/documents/safety-health/guidelines-on-the-registration-of-pressure-vessels.pdf) and [Authorised Examiners](https://www.mom.gov.sg/workplace-safety-and-health/wsh-professionals/find-wsh-professionals/find-authorised-examiner-for-pressure-vessels) | Singapore registration screening and inspection responsibilities |

Public standard abstracts and engineering guides support the proposed scope. Obtain controlled project editions for clause-level checking. No source above establishes a universal 6.5 barg receiver limit, 15 m/s velocity limit or 20% design margin.

<a id="table-9-2"></a> **Table 9-2 · Project document references**

| Document | Location |
|---|---|
| Repository rules | `../../AGENTS.md` (rev 1.90) |
| Delivered HTML study | `../Compressed-Air-Designer-v7.html` |
| Knowledge base | `../knowledge.json` |
| Issue, update and test logs | `../log/issue_log.md`, `../log/update_log.md`, `../log/test_log.md` |
| Source workbook and v3 portal | `131236-WIL00-CL-M-0001- 5 mins priming.xlsx`, `compressed_air_system_portal-v3.html` (external to this repository) |
