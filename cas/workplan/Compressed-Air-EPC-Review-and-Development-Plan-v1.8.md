# Compressed air system | EPC design review and development plan

**CAS-EPC-PLAN-001** · Revision 1.8 · 2026-12-31 · Author: CodeBuddy (AI) · Status: Awaiting decision · Phase 1 basis freeze

Singapore wastewater treatment · WIL00 · Preliminary engineering review · Supersedes `archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.7.md`

<a id="section-0"></a>
## 0. Document control

<a id="section-0-1"></a>
### 0.1 Revision history

<a id="table-0-1"></a> **Table 0-1 · Revision history**

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.8 | 2026-12-31 | CodeBuddy (AI) | Closed T5.2 and Phase 5: updated deliverable to V7.2 (667 lines, 183,090 bytes) with a general multi-source loop solver, optional auxiliary fixed-pressure sources, coupled local receiver storage and substep refinement; added Node suite `cas/test/test_v8b_mixed.mjs` (TL005, 7/7 pass; all suites 16/16); verified mixed-mode browser source switch (pointer/keyboard), isolation, local coupling (pointer/keyboard) and 1080/760 layout; aligned I019; recorded Phase 5 closure in `reports/Phase-5-Verification-Report.md`. |
| 1.7 | 2026-12-31 | CodeBuddy (AI) | Closed T5.1 ring and loop verification: added Node suite `cas/test/test_v8b_ring.mjs` (TL004, 5/5 pass) covering default-ring convergence, symmetric flow split, closed-leg radial match, loop residuals and isolation; verified ring-mode browser L/E checks (`Ring main`, tee reorder by keyboard and pointer, `+ User point` by trusted Enter and pointer, `Isolate`/`Reopen`) and 1080/760 layout; Phase 5 remains In progress pending T5.2 and I019. |
| 1.6 | 2026-12-31 | CodeBuddy (AI) | Closed T4.2 and Phase 4: added Node acceptance suite `cas/test/test_v8a_acceptance.mjs` (TL003, 4/4 pass) and browser element checks (insert tee, segment select/edit, isolate/reopen with disconnected warning, pointer node drag); aligned I013; recorded Phase 4 closure in `reports/Phase-4-Verification-Report.md`; corrected HTML line-count reference to 510 lines. |
| 1.5 | 2026-12-31 | CodeBuddy (AI) | Completed approved HTML page design to V7.1: fixed `template()`; added keyboard paths and modal focus return; added provenance and revision metadata; added per-input calculation trace; added datasheets, line list and test plan; completed §18.2 browser verification (TL002, `reports/Browser-Verification-Report-V7.1.md`); aligned statuses in `log/issue_log.md`, `log/update_log.md`, `log/test_log.md` and `knowledge.json`. |
| 1.4 | 2026-12-31 | CodeBuddy (AI) | Integrated the missing phase scope under numeric phases 0–8; dropped V5–V11 phase identity; revised §6.1 to phase details only with `Related tasks` before `Status`; added `Phase` and `Status` to §6.2 and required page layout, element physical operation and function tests in task success criteria; updated the §4.1 workflow chart. |
| 1.3 | 2026-12-31 | CodeBuddy (AI) | Reordered the plan: contents, objective, scope, design requirements, workflow, modules and functions first; phases, tasks and success criteria next; governance and references last. No issue details added. |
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
|---|---|---|---|---:|
| S01 | Establish §7 folders, `knowledge.json`, three logs and revision records | Governance | ✅ COMPLETE | 0 |
| S02 | Reconcile 6 P0 basis and event contradictions | Engineering basis | 🔷 PLANNED | 1 |
| S03 | Reconcile 6 P1 register, sizing and portal defects | Calculation | 🔷 PLANNED | 1, 3, 4 |
| S04 | Close P2 editor and export defect | Delivery | 🔷 PLANNED | 7 |
| S05 | Unit tests, legacy and corrected modes, JSON round trip | Testing | 🔷 PLANNED | 2, 8 |
| S06 | Browser layout, element physical operation and function verification | Verification | 🔷 PLANNED | 7, 8 |
| S07 | Keyboard paths for diagram interactions | Interaction | 🔷 PLANNED | 4, 5, 8 |
| S08 | Vendor curves, local storage coupling, V9 failure analysis and V8B mixed network | Calculation | 🔷 PLANNED | 3, 5, 6 |
| S09 | Offline issue package, FAT/SAT and checker sign-off | Release | 🔷 PLANNED | 8 |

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
- T2.1–T2.3, T3.1–T3.3, T4.1 and T7.1–T7.3 depend on the accepted basis from T1.2 for any value change. Structure and verification work may start in parallel with T1.1.
- T4.2 depends on T4.1; T5.1 depends on T4.2; T5.2 depends on T5.1.
- T6.1 depends on T5.2 and T3.1; T6.2 depends on T6.1; T6.3 depends on T6.2.
- T7.1–T7.2 depend on T6.3; T7.3 depends on T7.1 and T7.2.
- T8.1 depends on T7.3; T8.2 depends on T8.1; T8.3 depends on T8.2 and on independent checker appointment.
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

<a id="figure-4-1"></a> **Figure 4-1 · CAS phased workflow (phase numbers match §6.1 and §6.2)**

```mermaid
flowchart TD
    P0[Phase 0 · T0.1-T0.4 · Governance and TL001 baseline] --> P1[Phase 1 · T1.1-T1.4 · Basis, register and connection data]
    P1 --> D1{Phase 1 basis accepted?}
    D1 -- No --> P1
    D1 -- Yes --> P2[Phase 2 · T2.1-T2.3 · Sequence and demand simulation]
    P2 --> P3[Phase 3 · T3.1-T3.3 · Compressor, dryer and receiver sizing]
    P3 --> P4[Phase 4 · T4.1-T4.2 · Dedicated, dead-end and branched networks]
    P4 --> P5[Phase 5 · T5.1-T5.2 · Ring, loop and hybrid networks]
    P5 --> P6[Phase 6 · T6.1-T6.3 · Dynamic simulation and failure analysis]
    P6 --> P7[Phase 7 · T7.1-T7.3 · Reports, help system and MTO]
    P7 --> P8[Phase 8 · T8.1-T8.3 · Verification and release]
    P8 --> D2{Independent checker sign-off?}
    D2 -- No --> P6
    D2 -- Yes --> R[Release]
```

<a id="section-4-2"></a>
### 4.2 Assurance stages

<a id="table-4-2"></a> **Table 4-2 · Assurance stages**

| Phase | Stage | Scope | Exit evidence |
|---:|---|---|---|
| 0 | Governance and baseline | Establish §7 folders, knowledge base, three logs and physical baseline | Ten §7 directories, `knowledge.json`, `issue_log.md`, `update_log.md`, `test_log.md`, TL001 |
| 1 | Basis freeze | Process, mechanical, piping and controls reconcile P0 items | Signed consumer matrix, approved P&ID topology, event table, minimum pressure and service quality per tag |
| 2 | Sequence and demand | Reconcile event traces and interlocks; separate legacy and corrected modes | Reproduce 454.205 Nm³/day and 5.18851 barg legacy case; explain every corrected delta; test duplicate, zero, missing and invalid data |
| 3 | Sizing | Model vendors, storage and PLC sequences | Independent hand checks for fill, drawdown, recharge, failure and starts; vendor acceptance of boundary conditions |
| 4 | Branched networks | Fix template defect; dedicated, dead-end and branched piping | §3.3 V8A acceptance example passes; page layout and element physical operation pass |
| 5 | Ring and hybrid networks | Ring main, loops, isolation, multiple sources and local storage coupling | Symmetric ring splits evenly; closed leg matches radial case; mass residuals and time-step refinement |
| 6 | Dynamic and failure analysis | Minimum case library, failure modes and dynamic coupling | Repeated periods reach sustainable starting inventory; residuals and independent software comparison recorded |
| 7 | Issue package | Calculation book, help, datasheets, MTO, JSON, CSV and print | Per-input traceability; offline browser delivery; all exports read the same solved case |
| 8 | Verification and release | Unit tests, §18.2 browser checks, named revision, FAT/SAT | Independent checker sign-off, offline browser tests, JSON round trip, named revisions, FAT/SAT and as-built recalibration |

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

`cas/Compressed-Air-Designer-v7.html` (V7.1) is a standalone offline HTML5 file: 167,111 bytes, 510 lines, 107 named functions, 10 tabs, zero runtime external dependencies and 4 reference links.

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
| `setMain`, `syncMain`, `moveTee`, `addMainBranch`, `removeMain`, `manual`, `template` | Header layout, take-off order, branch management and example layouts |
| `teeDown`, `teeMove`, `teeUp`, `mapDown`, `mapMove`, `mapUp` | Pointer drag handlers for tees and free-diagram nodes |
| `teeKey`, `mapKey`, `modalFocusSelector`, `openModal` | Keyboard reorder and node placement, modal focus and return |
| `preset`, `blank`, `change`, `snapshot`, `compare` | Sensitivity presets, project reset, validated edit and case snapshots |
| `book`, `formulas`, `trace`, `traceSelect`, `mto`, `schedule`, `lineData`, `staticTable` | Calculation book, per-input trace, pipe MTO, consumer schedule and segment results |
| `datasheets`, `lineList`, `testPlan` | Equipment datasheets, line list with fittings and valves, verification test plan |
| `render`, `go`, `chart`, `metrics`, `warnings`, `checks`, `overview` | Page navigation, pressure chart, KPIs, warnings and check table |
| `save`, `csv`, `download`, `preparePaper`, `printReport` | JSON, CSV and print report output |
| `initial`, `originalInputs`, `makeMain`, `pipes`, `base`, `seed` | Default project object and embedded workbook fixture |

<a id="section-5-4"></a>
### 5.4 Implemented scope and cross-source alignment

**Implemented and exercised (TL001, TL002, TL003, TL004, TL005).** `Compressed-Air-Designer-v7.html` V7.2 (667 lines, 183,090 bytes): ten pages, 168-consumer register, 8 scheduled events, 5 take-offs, 10 pipes, 11 nodes, 3,652 stored pressure values, sheet IV replay, seven sensitivity presets, automatic loading, spanning-tree network with loop bisection, general multi-source loop solver with optional auxiliary fixed-pressure sources and coupled local receiver storage, local storage screens, case snapshots, CSV export, project JSON save and load, and print report. `csv()` escapes spreadsheet formula prefixes. No TODO or stub markers.

**HTML design completion added in V7.1.** Fixed `template(k)` so all five example layouts work from the default project (I018); added keyboard reorder and node placement with modal focus return (`teeKey`, `mapKey`, `modalFocusSelector`, I016); added revision metadata, provenance fields on consumers and revision fields on basis (I017); added per-input and per-result calculation trace (`trace`, `traceSelect`, I021); added equipment datasheets, fitting and valve counts, line list and verification test plan to the page and exports (`datasheets`, `lineList`, `testPlan`, I022). Layout, element physical operation, downloads and print were verified in the browser (I015, TL002).

**V8A acceptance verification added under T4.2.** `cas/test/test_v8a_acceptance.mjs` runs the §3.3 acceptance example through the embedded HTML solver in a Node VM (TL003): simultaneous A/B/C loads of 10/20/30 NL/s give H1/H2/H3 flows of 60/50/30 NL/s; closing B gives 40/30/30 NL/s with B unserved; closing the main after A gives 10 NL/s with B and C disconnected; a capped stub carries zero flow and remains in the MTO with its 15 m length. Browser element checks confirmed insert tee, segment select/edit, isolate/reopen with disconnected active tags shown Unavailable, and pointer node drag with zero console errors (TL003, `reports/Phase-4-Verification-Report.md`).

**V8B ring verification added under T5.1.** `cas/test/test_v8b_ring.mjs` exercises the existing ring solver in a Node VM (TL004, 5/5 pass): `setMain(true)` produces an 11-pipe ring with `RET`, one loop, 0 `bad` rows and 3,652/3,652 valid rows with minimum 5.18851317680311 barg at 208 s; a symmetric fixture splits 10 NL/s equally as +5/−5 NL/s on the two legs with residual 5.5e-14 bar²; closing either leg reproduces the radial pressures within 1e-9 bar; the maximum loop residual over the default simulation is 1.79e-11 bar²; isolating H1 keeps the ring connected through `RET` and reopening restores the loop. Browser ring-mode checks confirmed `Ring main`, tee reorder by keyboard and pointer, `+ User point` by trusted Enter and pointer, and `Isolate`/`Reopen`; 1080/760 layout checks show zero document overflow and the return path inside the SVG viewBox (TL004).

**V7.2 mixed-network and local-receiver implementation added under T5.2.** `network()` keeps the classic tree/loop solver for the default single-source project and uses a general nodal Newton solver when `sources` or `local` coupling is active. Optional `p.sources` entries hold fixed-pressure feeds at existing nodes with an On/Off switch; `b.local` couples the Penstock and Hopper tanks as dynamic pressure boundaries at their consumer nodes, so local supply and recharge are counted once in nodal mass balance. `simulate(p, substeps)` supports first-order storage sub-step refinement; `sourcePanel()`, `addSource()`, `toggleSource()`, `localDyn()` and the `Coupled local receivers` field expose the controls and results. Old v5–v7 JSON without `sources` remains valid; the default project has no auxiliary sources and keeps the classic path unchanged.

**Not implemented relative to §3.** Vendor curves, timed purge events, regulator and filter curves, choking flags, pressure-dependent demand, certified equipment selection, failure case library and PLC interlock model (I020), full unit test suite beyond V8A/V8B ring/V8B mixed (T8.1/T8.2) and JSON file round-trip test (I015, T8.2). P0 engineering basis items I002–I007 are deferred by owner instruction. The V8A acceptance case is covered by `test/test_v8a_acceptance.mjs` (TL003); V8B ring convergence, symmetric split, closed-leg radial match and isolation by `test/test_v8b_ring.mjs` (TL004); V8B mixed networks, multiple sources, local receiver recharge without double counting, residuals and substep refinement by `test/test_v8b_mixed.mjs` (TL005).

**Cross-source audit (§24).** Sources checked: archived plan §4 and §6, this plan §5.4, HTML revision header `V7.2`, HTML code lines 1–667, `cas/test/test_v8a_acceptance.mjs`, `cas/test/test_v8b_ring.mjs`, `cas/test/test_v8b_mixed.mjs`, `cas/knowledge.json`, `cas/log/issue_log.md`, `cas/log/update_log.md`, `cas/log/test_log.md`, `cas/workplan/reports/Phase-5-Verification-Report.md`, and the V7.1 historical reports `cas/workplan/reports/Browser-Verification-Report-V7.1.md` and `cas/workplan/reports/Phase-4-Verification-Report.md`. §6 of the archived v1.0 plan denied a network solver, editable tag database and project persistence; that historical claim is superseded by §5.2 and §5.4. Names, counts, versions and claims now agree. Archived copies remain read-only history.

<a id="section-6"></a>
## 6. Implementation phases, tasks and success criteria

<a id="section-6-1"></a>
### 6.1 Phase register

Register date: 2026-12-31. Proposed dates are proposals, not approved commitments. Status terms follow §15.1. This register holds phase details only; individual tasks are in §6.2.

<a id="table-6-1"></a> **Table 6-1 · Phase register**

| Phase | Phase name and scope | Accountable lead | Dependency | Proposed window | Related tasks | Status | Expected output | Measurable exit criteria |
|---:|---|---|---|---|---|---|---|---|
| 0 | Governance and baseline: §7 folders, knowledge base, three logs, physical baseline | Documentation controller and regression tester | Owner instruction 2026-12-30 | 2026-12-30 to 2026-12-31 | T0.1, T0.2, T0.3, T0.4 | Complete | §7 folders, `knowledge.json`, three logs, TL001, archived plans and active plan | Ten §7 directories exist; canonical issue log with ten status codes and priority sequence; TL001 replay error below 1e-6 bar; outgoing plans archived byte-for-byte |
| 1 | Design basis, consumer register and network connection data | Process, piping, mechanical, controls and vendor | Phase 0, owner decision | Proposed 2026-12-31 to 2027-01-15 | T1.1, T1.2, T1.3, T1.4 | Awaiting decision | Signed basis records, consumer matrix, approved P&ID topology, provenance fields, HTML revision metadata | Six P0 rows have signed values and owners; §4.2 Phase 1 exit evidence recorded; data contract fields and revision metadata present; I002–I007 transition from DEFERRED to APPROVED or RESOLVED (HTML provenance and revision metadata delivered in T1.3) |
| 2 | Operating sequence and demand simulation | Process lead and regression tester | Phase 1 | Proposed 2027-01-20 | T2.1, T2.2, T2.3 | Planned | Interlock logic, reconciled event traces, legacy and corrected modes | Reproduce 454.205 Nm³/day and 5.18851 barg legacy case; explain every corrected delta; 7 presets match §1 Table 1-2; daily and transient integrals agree |
| 3 | Compressor, dryer and receiver sizing | Mechanical and package vendor | Phase 2 | Proposed 2027-01-27 | T3.1, T3.2, T3.3 | Planned | Vendor curves, purge schedule, control band, local storage and cycling screen | Net delivery at required discharge pressure; initial pressure bound at least 6.912 barg or documented sequencing; localRows matches §2.3; cycling and energy screen recorded |
| 4 | Dedicated lines, dead-end headers and branched networks | Code owner | Phase 3 | 2026-12-31 | T4.1, T4.2 | Complete | Fixed template UI, V8A radial solver and acceptance example | T4.1 and T4.2 complete. All five template buttons verify in TL002; §3.3 V8A acceptance example passes 60/50/30 NL/s, then 40/30/30 NL/s with B unavailable, then 10 NL/s with B and C disconnected, plus capped-stub MTO retention (TL003); browser L/E checks of insert tee, segment select/edit, isolate/reopen with disconnected warning, and pointer node drag pass with zero console errors (TL002/TL003); Phase 4 closure check recorded in `reports/Phase-4-Verification-Report.md` |
| 5 | Ring mains, interconnected loops and hybrid networks | Code owner | Phase 4 | 2026-12-31 | T5.1, T5.2 | Complete | Ring and loop solver, multiple sources, local receiver coupling | T5.1 and T5.2 complete. Symmetric ring splits evenly; closed leg matches radial case; maximum loop residual 1.79e-11 bar²; mixed ring/cross-tie with auxiliary source solves with 2 loops and mass residual below 1e-6 NL/s; local receiver supply and recharge avoid double counting; substep refinement reduces error (TL004/TL005); disconnected loads stay visible; Phase 5 closure recorded in `reports/Phase-5-Verification-Report.md` |
| 6 | Integrated dynamic simulation and failure analysis | Process lead and code owner | Phase 5 | Proposed 2027-02-17 | T6.1, T6.2, T6.3 | Planned | Minimum case library, failure modes, dynamic coupling, residuals | Repeated periods reach sustainable starting inventory; duty trip, standby delay, dirty-filter regeneration and power loss cases pass; residuals decrease with step refinement |
| 7 | Calculation reports, help system and MTO | Documentation controller and code owner | Phase 6 | Proposed 2027-02-24 | T7.1, T7.2, T7.3 | In progress | Per-input calculation book, datasheets, line list, test plan, offline JSON/CSV/print | Click any input or result gives full trace; MTO includes fittings and valves; seven exports and print verified in TL002; JSON file round-trip import remains pending |
| 8 | Engineering verification and release | Independent checker and EPC lead | Phase 7 | Proposed 2027-03-03 | T8.1, T8.2, T8.3 | In progress | Unit test suite, §18.2 browser report, named revision, FAT/SAT records | `reports/Browser-Verification-Report-V7.1.md` and TL002 cover layout, keyboard operation, templates, trace, downloads and print; unit tests, JSON file round trip, checker sign-off and FAT/SAT remain; ZIP unchanged unless explicitly requested |

<a id="section-6-2"></a>
### 6.2 Task breakdown

Each task states its `Status` and the required test classes in `Success criteria`: **L** = page layout test, **E** = element physical operation test, **F** = function test. Definitions follow §6.3. `Tests` holds `TLxxx` for completed tasks and `—` for planned tasks (§26.10).

<a id="table-6-2"></a> **Table 6-2 · Task table (§26.10 Tests column policy)**

| Task | Category | Phase | Timeline and milestone | Deliverables | Updates or creates | Risks and mitigation | Future issues | Success criteria, including required tests | References | Tests | Status |
|---|---|---:|---|---|---|---|---|---|---|---|---|
| T0.1 | [Init] | 0 | 2026-12-30 | §7 folders and `knowledge.json` | `cas/*` folders, `cas/knowledge.json` | Shared schema absent;mitigate by recording the gap in `knowledge.json` | Add schema validation when shared schema is supplied | Governance artifact check: ten folders exist; file parses; §4 fields present. No L/E/F class applies. | AGENTS.md §4, §7 | — | ✅ COMPLETE |
| T0.2 | [Docs] | 0 | 2026-12-30 to 2026-12-31 | Three logs | `cas/log/issue_log.md`, `update_log.md`, `test_log.md` | Status count drift;mitigate with §26.13 recount | Keep canonical log updated per issue transition | Governance check: 22 issues, 7 OPEN, 6 DEFERRED, 1 OPEN_PARTIAL, 8 ALIGNED; U001–U027 and TL001–TL005 recorded. No L/E/F class applies. | AGENTS.md §§26–27 | TL005 | ✅ COMPLETE |
| T0.3 | [Docs] | 0 | 2026-12-30 to 2026-12-31 | Archived v1.0–v1.7; active v1.8 | `cas/archive/...-v1.0.md` through `...-v1.7.md`, `cas/workplan/...-v1.8.md` | Broken links;mitigate with §0.2 link check and §13 cross-reference scan | Version bump on next approved change | Governance check: outgoing copies archived byte-for-byte; v1.8 has §0.1, §0.2, §15.1, numeric phases 0–8 and issue details in the log only. No L/E/F class applies. | AGENTS.md §§13, 15 | — | ✅ COMPLETE |
| T0.4 | [Testing] | 0 | 2026-12-30 | TL001 physical JS baseline | `cas/log/test_log.md` TL001 | Node stub differs from browser DOM;mitigate by scheduling T8.2 | Browser layout and element operation uncovered | **F (partial):** replay error 4.991e-8 bar over 3,652 values; presets and local storage screens match §1 and §2.3; `validate(initial())` OK. **L and E subsequently covered by TL002.** | AGENTS.md §21, §18.2 | TL001/TL002 | ✅ COMPLETE |
| T1.1 | [Docs] | 1 | Proposed 2026-12-31 to 2027-01-15 | P0 dispositions | Updated `issue_log.md` I002–I007 | Missing vendor data;mitigate by holding Phase 1 decision | Equipment selection stays on hold | **F:** six P0 rows have signed values and owners; replay reproduces legacy case and every corrected delta is explained. **L/E:** not applicable to a signed basis record. | `../log/issue_log.md`, I002–I007 | — | 🔷 PLANNED |
| T1.2 | [Docs] | 1 | Proposed 2027-01-15 | Signed basis records and consumer matrix | Basis register and issue status updates | Late P&ID revision;mitigate with document revision control | Phase 2 start slips | **F:** Table 4-2 Phase 1 exit evidence recorded; consumer register validation rejects duplicate tags, blanks, unknown IDs and impossible pressure bands. **L/E:** not applicable to signed records. | §4.2, Table 4-2, §3.1 | — | 🔷 PLANNED |
| T1.3 | [Code] | 1 | 2026-12-31 | Provenance fields and HTML revision metadata | HTML `Compressed-Air-Designer-v7.html` V7.1, `validate()`, `addUser()`, `schedule()`, `fields()` | Cross-reference staleness;mitigate with §13 grep | Version bump across artifacts | **F:** Drawing, Vendor ref, Uncertainty, Owner and Status columns plus `by`, `checker`, `remarks` metadata present; revision block states V7.1, date, author and summary; `marginX` removed and `v` contract aligned to `[5,7]` (I017). **L:** all 10 tabs render without document overflow at 1080 and 760 (TL002). **E:** basis labels and help buttons operate by keyboard and pointer (TL002). | AGENTS.md §13, §3.1, I017 | TL002 | ✅ COMPLETE |
| T1.4 | [Code] | 1 | Proposed 2027-01-20 | Network connection data from approved P&IDs | HTML nodes, edges and `pointForm()` | P&ID tag mismatch;mitigate with ID cross-check | Unassigned tags remain visible as incomplete | **F:** node and edge IDs match P&ID tags; connectivity validation follows §3.3 V5; unassigned tags stay visible. **E:** `pointForm` creates, branches and reassigns nodes by keyboard and pointer. **L:** diagram labels do not clip at 1080 and 760. | §3.3 V5, §3.1 | — | 🔷 PLANNED |
| T2.1 | [Code] | 2 | Proposed 2027-01-20 | Interlock and mutually exclusive event logic | HTML `profile()`, `sequence()` | Undocumented PLC logic;mitigate with signed interlock schedule | Dynamic failure cases depend on interlocks | **F:** concurrent and mutually exclusive events produce expected overlap matrix and peak; invalid intervals rejected with actionable message. **E:** event add, edit, remove and preset buttons operate by keyboard and pointer. **L:** timeline SVG has no clipping at 760 viewport. | §2.4, §3.2 item 2 | — | 🔷 PLANNED |
| T2.2 | [Testing] | 2 | Proposed 2027-01-20 | Event trace reconciliation | `TLxxx`, reconciled IV traces | Disputed IV quantities;mitigate with P0 dispositions from Phase 1 | Daily and transient mismatch remains open | **F:** seven presets match §1 Table 1-2; daily and transient integrals agree; I003–I006 closed with evidence. **L:** timeline and chart render without overlap in normal and warning states. **E:** preset and time-window controls operate by keyboard and pointer. | §1 Table 1-2, I003–I006 | — | 🔷 PLANNED |
| T2.3 | [Testing] | 2 | Proposed 2027-01-20 | Legacy and corrected mode separation | `TLxxx`, test fixtures | Mode drift;mitigate with fixed workbook fixture | Performance at 86,400 s horizon | **F:** 3,652 stored values reproduced within 1e-6 bar; automatic loading delta explained (997 vs 998 s); JSON round trip preserves event traces; invalid input rejected and recovery verified. **L/E:** not applicable to Node test fixtures. | §4.2 Phase 2, TL001 | — | 🔷 PLANNED |
| T3.1 | [Code] | 3 | Proposed 2027-01-27 | Vendor compressor and dryer curves, purge schedule, part-load power | HTML supply and treatment model | Vendor data gaps;mitigate with UNVERIFIED status | Regulator and choking models | **F:** net delivery at required discharge pressure; dryer corrected; purge deducted at physical node; out-of-range curve flagged; I007 closed. **E:** supply tab fields recalculate on keyboard and pointer input. **L:** supply cards and tables have no overlap at 1080 and 760. | §3.2 items 3, 4, I007 | — | 🔷 PLANNED |
| T3.2 | [Code] | 3 | Proposed 2027-01-27 | Receiver control band and static local storage | HTML `simulate()`, `localRows()` | Starting inventory assumption;mitigate with lowest credible charge | Thermal sensitivity model | **F:** initial pressure bound at least 6.912 barg for unchanged event, or accepted sequenced permissive; `localRows()` matches §2.3; thermal sensitivity screened; I002 closed. **E:** receiver and local storage fields operate by keyboard and pointer. **L:** local storage table has no clipping. | §1, §2.3, §3.2 item 5, I002 | — | 🔷 PLANNED |
| T3.3 | [Testing] | 3 | Proposed 2027-01-27 | Cycling and annual energy screen | `TLxxx`, energy screen | Ideal load assumption;mitigate with vendor cycle data | Motor start limits | **F:** motor starts, unloads and VSD separated; annual kWh and SGD cost reconcile with §3.2 item 8; I011 closed. **L/E:** energy card updates without overlap when keyboard or pointer edits fields. | §3.2 item 8, I011 | — | 🔷 PLANNED |
| T4.1 | [Fix] | 4 | 2026-12-31 | Fix `template()` defect at HTML line 441 | HTML `template()`, `manual()`, `pipes()`, `teeKey()`, `openModal()` | Node A absent in default header;mitigate by restoring or remapping node and clearing `P.main` | Custom node reconnection | **F:** all five template buttons produce 6/7/6/8/6 pipes and 0/1/0/2/0 loops with zero alerts; `validate(initial())` OK; I018 closed. **E:** all five template buttons, `manual()`, keyboard tee reorder and take-off edit, and modal focus return pass (TL002). **L:** diagram and tables have no document overflow at 1080 and 760. | HTML line 441, I018, I016, §3.3 | TL002 | ✅ COMPLETE |
| T4.2 | [Code] | 4 | 2026-12-31 | V8A radial solver and acceptance example | HTML `network()`, `lineEditor()`, `cas/test/test_v8a_acceptance.mjs` | Example geometry unconfirmed;mitigate with approved P&ID lengths | Shared header recalculation | **F:** `test/test_v8a_acceptance.mjs` passes 4/4: §3.3 example gives 60/50/30 NL/s, then 40/30/30 NL/s with B unserved, then 10 NL/s with B and C disconnected; capped stub carries zero flow and retains 15 m in MTO; I013 closed. **E:** keyboard tee reorder and node placement verified in TL002; browser pointer tee reorder, isolate/reopen, insert tee (H1 splits into 10 m + 15 m, MTO 12 rows), segment select/edit, disconnected active tag warning, and node drag pass with zero console errors (TL003). **L:** header diagram and `lineEditor` have no document overlap at 1080 and 760 (TL002). | §3.3 V8A, I013, TL003 | TL002/TL003 | ✅ COMPLETE |
| T5.1 | [Code] | 5 | 2026-12-31 | Ring and loop bisection verification | HTML `setMain(true)`, `network()`, `cas/test/test_v8b_ring.mjs` | Loop convergence;mitigate with residuals below 1e-6 bar² | Fast wave effects | **F:** `test/test_v8b_ring.mjs` passes 5/5: `setMain(true)` converges with 11 pipes, one loop and 3,652/3,652 valid rows; symmetric ring splits 10 NL/s as +5/−5 NL/s with residual 5.5e-14 bar²; closing either leg matches radial pressures within 1e-9 bar; all default-simulation seconds converge within the 90-sweep limit with maximum loop residual 1.79e-11 bar² < 1e-6 bar²; isolating H1 keeps the ring connected through `RET` and reopening restores the loop. **E:** browser `Ring main`, tee reorder by keyboard and pointer, `+ User point` by trusted Enter keyboard event and pointer click, and `Isolate`/`Reopen` pass with zero alerts. **L:** ring diagram and return line have no clipping at 1080 and 760 (TL004). | §3.2 item 6, §4.2 Phase 5, TL004 | TL004 | ✅ COMPLETE |
| T5.2 | [Code] | 5 | 2026-12-31 | V8B mixed systems, multiple sources and local receiver coupling | HTML general network solver, `cas/test/test_v8b_mixed.mjs` | Local supply double counting;mitigate with mass balance at every tee | Pressure-dependent demand | **F:** `test/test_v8b_mixed.mjs` passes 7/7 and all suites pass 16/16 on V7.2. Mixed ring, cross-tie and auxiliary-source fixture has 2 loops, 21 NL/s total demand split across two positive sources with mass residual below 1e-6 NL/s and head residual below 1e-6 bar²; source switch off and closing cross-tie/spur preserve mass balance and report the disconnected active tag; isolated Penstock tank supplies 10 NL/s with S injection 0 and tank discharge 20 NL; connected tank gives S supply = load + recharge and tank recharge without double counting; floor clamps the tank at 6.5 barg and leaves demand visible as unserved; substep refinement 1/2/4/8 reduces local pressure error to finest from 0.03815 to 0.00474; optional sources and local coupling validate and survive JSON round trip; I019 closed. Closed-leg radial match remains covered by `test/test_v8b_ring.mjs` (TL004). **E:** browser TL005: `+ Aux source`, pointer source toggle Off, trusted Enter toggle On, Isolate/Reopen H1, local coupling checkbox pointer On and trusted Space Off all operate; source panel and local dynamic table present; zero alerts and runtime errors. **L:** mixed ring diagram with AUX/LOCAL labels and source panel at 1080/760 has zero document overflow, sections inside main, SVG labels inside viewBox, and the diagram in its horizontal scroll container (TL005). | §3.3 V8B, §4.2 Phase 5, I019, TL005 | TL005 | ✅ COMPLETE |
| T6.1 | [Code] | 6 | Proposed 2027-02-17 | Failure case library and PLC interlocks | HTML case library, `preset()` | Interlock uncertainty;mitigate with signed cause-and-effect schedule | Repeated-period sustainability | **F:** minimum case library of §2.4 runs with repeated periods until starting inventory sustainable; duty trip with standby delay, dryer regeneration with dirty filters and power loss with emergency strokes pass; I020 closed. **E:** case selection and edit controls operate by keyboard and pointer. **L:** case comparison table has no clipping. | §2.4, §4.2 Phase 6, I020 | — | 🔷 PLANNED |
| T6.2 | [Code] | 6 | Proposed 2027-02-17 | Dynamic coupling, line pack and transient assessment | HTML `simulate()`, `network()` | Steady snapshot limit;mitigate with documented scope and UNVERIFIED flag | Choked flow model | **F:** quasi-steady snapshots coupled to storage integration; choking and invalid curve ranges flagged; missing evidence shows UNVERIFIED; no overall green status with unresolved critical data. **L/E:** warnings and error states render without overlap and recover by keyboard and pointer. | §3.2 items 6, 7, §3.4 | — | 🔷 PLANNED |
| T6.3 | [Testing] | 6 | Proposed 2027-02-17 | Mass residuals and time-step refinement | `TLxxx`, independent comparison | Solver convergence;mitigate with step-halving study | Fast wave effects | **F:** mass residuals decrease with step refinement; closed leg matches radial case; independent software comparison recorded. **L/E:** not applicable to Node test fixtures. | §4.2 Phase 6, §21 | — | 🔷 PLANNED |
| T7.1 | [Code] | 7 | 2026-12-31 | Per-input calculation book traceability | HTML `book()`, `trace()`, `traceSelect()`, `traceUnits`, `traceFormula` | Trace link drift;mitigate with one solved case source | Datasheet generation | **F:** clicking any underlined basis label or selecting an input/result shows definition, source, formula, substitution, units, result, criterion, status and return link; `r.low` trace shows 5.18851 barg and FAIL (§5.1 page 08, I021). **E:** `Trace target`, `Show trace` and `Return` operate by keyboard and pointer with focus return (TL002). **L:** book table readable at 1080 and 760 (TL002); A4 landscape print pending. | §5.1 page 08, I021 | TL002 | ✅ COMPLETE |
| T7.2 | [Docs] | 7 | 2026-12-31 | Datasheets, line list with fittings and valves, test plan | HTML `datasheets()`, `lineList()`, `testPlan()`, `report()`, `preparePaper()` | Missing vendor schedules;mitigate with UNVERIFIED flag | As-built recalibration | **F:** `Valves · count` added to `lineEditor()`; 6 datasheet rows, 7–11 line-list rows and 4 test-plan rows plus CSV exports and print sections read the same solved case; I022 closed. **E:** `Datasheets CSV`, `Line list CSV`, `Test plan CSV` and `Print / PDF` operate (TL002). **L:** no document overflow on Reports & MTO at 1080 and 760; A4 landscape check pending. `cas/output/` package deferred to T8.3 per §25.3. | §3.3 V8A, §4.2 Phase 7, I022, §25.3 | TL002 | ✅ COMPLETE |
| T7.3 | [Testing] | 7 | 2026-12-31 | Offline JSON, CSV and print delivery | `TL002`, `reports/Browser-Verification-Report-V7.1.md` | Browser differences;mitigate with named browser versions | Responsive edge cases | **L:** startup and all 10 tabs pass at 1080 and 760 with no document overflow (TL002); warnings/error states and A4 print layout pending. **E:** `Save project`, `Print / PDF`, all six CSV buttons and trace/Return pass with focus return (TL002); `Open JSON` file selection and dialog cancel pending. **F:** seven exports produce correct filenames, MIME types and nonzero sizes; `csv()` formula escape unchanged; JSON file round trip pending; I015 remains OPEN_PARTIAL. | AGENTS.md §18.2, §3.4, I015 | TL002 | 🔷 PLANNED |
| T8.1 | [Testing] | 8 | Proposed 2027-03-03 | Node unit test suite in `cas/test/` | `cas/test/test_*.mjs`, `TLxxx` | Input contract drift;mitigate with fixed fixtures | Performance at 86,400 s horizon | **F:** replay, presets, loops, invalid data, JSON round trip and mass residuals pass; zero test files outside `cas/test/` (§7.1). **L/E:** not applicable to Node test fixtures. | AGENTS.md §7.1, §21 | — | 🔷 PLANNED |
| T8.2 | [Testing] | 8 | 2026-12-31 | §18.2 browser verification report | `cas/workplan/reports/Browser-Verification-Report-V7.1.md`, `TL002` | Browser and assistive technology differences;mitigate with named browser versions | Touch-screen behavior | **L:** page layout check passes on exact V7.1 deliverable at 1080 and 760 for startup and all 10 tabs (TL002); dialogs, warnings and error states pending. **E:** keyboard tee reorder and node placement, modal focus return, template buttons, trace modal, downloads and print pass (TL002, I016 closed); file selection, cancellation and remaining controls pending. **F:** data handling, templates, trace and downloads pass; invalid input recovery and JSON file round trip pending; I015 remains OPEN_PARTIAL. | AGENTS.md §18.2, §3.4, I015, I016 | TL002 | 🔷 PLANNED |
| T8.3 | [Docs] | 8 | Proposed 2027-03-03 | Named revision, checker sign-off, FAT/SAT records | `cas/output/` package, reports, FAT/SAT records | Checker availability;mitigate with early appointment | As-built recalibration | **F:** JSON round trip, checker sign-off and FAT/SAT deviation closure recorded. **L:** named revision verified in browser. **E:** final delivery controls operate by keyboard and pointer. ZIP in `cas/output/` unchanged unless explicitly requested (§25.3). | §4.2 Phase 8, §25.3 | — | 🔷 PLANNED |

<a id="section-6-3"></a>
### 6.3 Success criteria and closure rules

**Required test classes.** Every task in §6.2 names the classes that apply and the pass threshold:
- **L · Page layout test (§18.2 layout).** Check startup, all 10 tabs, dialog `#modal`, warnings and error states at 1080 and 760 viewports, and A4 landscape print. No overlap, clipping or unreachable controls. Record required visual checks when the harness cannot measure a case.
- **E · Element physical operation test (§18.2 interaction).** Operate every control by keyboard and pointer: header `Open JSON`, `Save project`, `Print / PDF`; nav tabs; `Header`, `Ring main`, `+ User point`, `metric` select, `Peak draw`, `Worst margin`, range sliders; `Isolate`/`Reopen`, `+ Segment`, `Insert tee`, `pointForm` submit and cancel; `+ Consumer`, search, service filter; 7 presets; `Capture current case`, `Restore`, `Delete`; CSV and JSON download triggers. Check focus order and return, file cancel and recovery.
- **F · Function test (§18.2 data handling; §21).** Check supported inputs, validation, correct output, invalid input and recovery. Required fixtures: replay within 1e-6 bar over 3,652 values; 7 presets against §1 Table 1-2; §3.3 V8A acceptance example (60/50/30, 40/30/30, 10 NL/s); V8B symmetric ring split and closed leg radial match; JSON round trip; CSV formula escape; mass residuals and time-step refinement.

**Closure rules.**
1. **Phase closure (§15.1).** Before marking a phase Complete, verify chart and register coverage, link targets, scope traceability, status and exit evidence. Record the check under §§16 and 27. Preserve completed history and add subsequent work as a follow-up phase.
2. **Feature completion (§15).** Mark `✅ COMPLETE` only when core business logic is implemented and tested. Mark stubs, placeholder returns and fixed-value outputs as `🔶 PARTIAL` or `🔷 PLANNED` with a link to the deferred issue.
3. **Verification (§18.2).** Run checks on the exact HTML proposed for delivery. Record passes, failures and uncovered cases separately. Correct failures and repeat the affected checks. Obtain explicit approval for any change to acceptance scope.
4. **Issue closure (§26.6).** `OPEN` → `APPROVED` requires defined tasks and recorded approval. `IN_PROGRESS` → `RESOLVED` requires implemented and verified tasks. `RESOLVED` → `ALIGNED` requires workplan and documentation synchronization.
5. **Revision control (§13).** On any revision metadata change, update all files that reference it in the same edit cycle. Use `grep` across `cas/` before committing.

<a id="section-6-4"></a>
### 6.4 Procurement and site evidence (Phase 8)

Obtain compressor curves and part-load power, guaranteed net dryer performance, vessel drawings and ratings, relief and isolation review, instrument ranges, cause-and-effect schedule, pipe class and MTO. During SAT synchronize logged compressor state, receiver pressure, remote user pressure, flow, dew point, valve travel and priming completion. Choose sampling faster than the shortest significant event. Compare predicted and measured minima, recovery and purge before closing deviations. Confirm filtration quality by agreed sampling methods.

<a id="section-7"></a>
## 7. Governance and issue register reference

All issue details, findings, dispositions, owners, status codes and closure evidence reside in the canonical register at [`../log/issue_log.md`](../log/issue_log.md). This plan holds task assignments and phase control only. Do not duplicate issue descriptions here.

The register contains 22 issues: 7 `OPEN`, 6 `DEFERRED`, 1 `OPEN_PARTIAL` and 8 `ALIGNED`. The 6 P0 items (I002–I007) are `DEFERRED` by owner instruction on 2026-12-31 and control Phase 1 basis freeze when resumed; the remaining 5 P1 items (I008–I012), 1 P2 item (I014), 1 open engineering item (I020) and 1 partial verification item (I015) follow in priority order (§3 of the issue log).

<a id="table-7-1"></a> **Table 7-1 · Governance records**

| Record | Path | Purpose |
|---|---|---|
| Knowledge base | `../knowledge.json` | §4 metadata, architecture, data flows, schemas, concepts, dependencies, functions, workflows, generated artifacts and active log identification |
| Issue log | `../log/issue_log.md` | §26 canonical nine-field issue register, status summary and priority sequence |
| Update log | `../log/update_log.md` | §13 and §27 controlled file revisions (`Uxxx`) |
| Test log | `../log/test_log.md` | §21 and §27 test runs, coverage and uncovered cases (`TLxxx`) |
| Archived plans | `../archive/Compressed-Air-EPC-Review-and-Development-Plan-v1.0.md` through `...-v1.7.md` | Read-only revision history |
| §18.2 browser report | `reports/Browser-Verification-Report-V7.1.md` | Historical layout, element operation and function evidence for V7.1 |
| Phase 4 verification report | `reports/Phase-4-Verification-Report.md` | T4.1/T4.2 L/E/F evidence and Phase 4 closure check |
| Phase 5 verification report | `reports/Phase-5-Verification-Report.md` | T5.1/T5.2 L/E/F evidence, V8B ring/mixed/local results and Phase 5 closure check |

**Open governance conditions.** Two rule files named in AGENTS.md §1 Rules 18 and 19 are absent from this repository: `.codebuddy/rules/approval-gate.md` and `.codebuddy/rules/asd-ste100-reply-style.md`. The shared schema `config/schemas/knowledge_base_schema.json` is also absent; `../knowledge.json` records this gap. No ZIP in `cas/output/` is created, replaced or removed without an explicit user instruction (§25.3).

<a id="section-8"></a>
## 8. Verification evidence

TL001 in `../log/test_log.md` records the physical Node v20.18.0 check of `Compressed-Air-Designer-v7.html`. Key results: legacy replay minimum 5.18851 barg at 208 s with maximum absolute error 4.991e-8 bar over 3,652 stored values; daily demand 454.2048 Nm³/day; initial peak 108.273 NL/s at 1 s; 997 samples below 6.05 barg; worst user margin −0.8623 bar for WIL23-044-AV-0105 at 208 s; `validate(initial())` OK; presets 0, 1, 2, 3, 5 and 6 reproduce Table 1-2; local storage screens 5.863, 0.441 and 5.575 m³ reproduce Table 2-2.

TL002 and `reports/Browser-Verification-Report-V7.1.md` record §18.2 browser L/E/F verification of the exact V7.1 deliverable: zero document overflow at 1080 and 760 on all 10 pages; keyboard tee reorder, node move, modal focus return, all five template buttons, trace modal, seven downloads and Print / PDF all operated; zero console errors after two keyboard/focus fixes. JSON file round-trip import, warnings and error-state layout, A4 landscape print check, full unit test suite and independent checker sign-off remain uncovered (I015, T7.3, T8.2, T8.3). No issue is marked RESOLVED on planned work (§26.6).

TL003 in `../log/test_log.md` records T4.2 verification of the exact V7.1 deliverable. The Node v20.18.0 VM suite `cas/test/test_v8a_acceptance.mjs` passes 4/4: simultaneous A/B/C loads of 10/20/30 NL/s give 60/50/30 NL/s on H1/H2/H3; closing only B gives 40/30/30 NL/s with B unserved, active-miss and disconnected; closing H2 after A gives 10 NL/s on H1 with B and C disconnected; a capped stub carries zero flow and retains its 15 m length in the MTO. Browser E checks on V7.1 confirmed pointer tee reorder, isolate/reopen of H1, length edit effect, insert tee of H1 (N1 Mid tee; segments 10 m and 15 m; valid; 12 MTO rows), segment select and edit of H2 (30→60 m; ΔP 0.00014288→0.00026342 bar), H2 isolation warning (`Disconnected nodes C, D, E, F, T2, T3, T4, T5 · 4 active tags without supply`, margins `Unavailable`) and reopening, pointer node drag (T3 x 459→341 with line path updated), and zero console errors. I013 is ALIGNED; evidence is in `reports/Phase-4-Verification-Report.md`.

TL004 in `../log/test_log.md` records T5.1 verification of the exact V7.1 deliverable. The Node v20.18.0 VM suite `cas/test/test_v8b_ring.mjs` passes 5/5: default `setMain(true)` ring has 11 pipes, `RET`, one loop, `bad=false`, 3,652/3,652 valid rows and minimum 5.18851317680311 barg at 208 s; a symmetric two-leg fixture splits 10 NL/s as +5/−5 NL/s with loop residual 5.5e-14 bar²; closing either leg reproduces the radial pressures within 1e-9 bar with zero loops; every default-simulation second converges within the 90-sweep limit with maximum loop residual 1.79e-11 bar² at 6 s; isolating H1 keeps the ring connected through `RET` and reopening restores the loop. Browser ring-mode E checks on V7.1 confirmed `Ring main` activation, tee reorder by keyboard and pointer, `+ User point` opening the modal by trusted Enter keyboard event and by pointer click (creation produced 13 pipes with `RET` at `T6` and valid results), and `Isolate`/`Reopen` of H1 (0 loops while isolated, 1 loop after reopening, no disconnected or active-miss tags, zero alerts). Layout checks at 1080 and 760 show document scroll width equal to client width (no page overflow), the ring SVG inside its `.scroll` container with `overflow-x: auto`, and the return path `M902 224h72v117H82V224` within the `0 0 1016 402` viewBox. Phase 5 remains In progress pending T5.2 and I019; no phase closure is claimed.

Phase 4 closure check (2026-12-31, AGENTS.md §15.1 item 5): workflow chart includes T4.1–T4.2; phase register row 4 and task rows T4.1/T4.2 show Complete/✅ COMPLETE; §0.2 links resolve; scope traces to §3.3 V8A and I013; exit evidence is recorded in TL002/TL003 and `reports/Phase-4-Verification-Report.md`; no Phase 4 task remains open. Phase 4 is closed and history is preserved in `archive/...-v1.5.md`.

TL005 in `../log/test_log.md` records T5.2 verification of V7.2. Node v20.18.0 `node --test` on all suites passes 16/16 (V8A 4/4, V8B ring 5/5, V8B mixed/local 7/7). Mixed ring/cross-tie/auxiliary-source fixture has 2 loops and 21 NL/s total load split across both positive sources with mass residual below 1e-6 NL/s and head residual below 1e-6 bar²; source switch off and cross-tie/spur isolation preserve mass balance and report the disconnected active tag; isolated local tank supplies 10 NL/s with S injection 0 and tank discharge 20 NL; connected local tank gives S supply = load + recharge with tank recharge negative boundary flow and no double counting; floor clamps tank at 6.5 barg and leaves demand visible as unserved; substep refinement 1/2/4/8 decreases local pressure error to finest from 0.03815 to 0.00474 and main pressure error from 6.4e-4 to 7.8e-5; source/local validation and JSON round trip pass. Default project remains on the classic single-source path: 3,652 rows, 3,652 valid, minimum 5.18851317680311 barg at 208 s, legacy replay error 4.991e-8 bar. Browser TL005 on V7.2 confirmed `+ Aux source`, pointer source toggle Off, trusted Enter toggle On (S 78.366 and B 29.906 NL/s with mass residual 3.85e-9 NL/s), Isolate/Reopen H1 (loops 1→0→1, valid, no active-miss tags, mass residual 9.2e-9/3.85e-9 NL/s), local coupling pointer On and trusted Space Off (2 coupled tanks, dynamic table, mass residual 8.43e-9 NL/s), zero alerts/runtime errors, and 1080/760 layout with no document overflow, sections inside main, SVG labels inside the 1016×402 viewBox and the diagram in its horizontal scroll container. I019 is ALIGNED; evidence is in `reports/Phase-5-Verification-Report.md`.

Phase 5 closure check (2026-12-31, AGENTS.md §15.1 item 5): workflow chart includes T5.1–T5.2; phase register row 5 and task rows T5.1/T5.2 show Complete/✅ COMPLETE; §0.2 links resolve; scope traces to §3.3 V8B and I019; exit evidence is recorded in TL004/TL005 and `reports/Phase-5-Verification-Report.md`; no Phase 5 task remains open. Phase 5 is closed and history is preserved in `archive/...-v1.7.md`.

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
| V8A acceptance suite | `../test/test_v8a_acceptance.mjs` |
| V8B ring suite | `../test/test_v8b_ring.mjs` |
| V8B mixed and local-receiver suite | `../test/test_v8b_mixed.mjs` |
| Knowledge base | `../knowledge.json` |
| Issue, update and test logs | `../log/issue_log.md`, `../log/update_log.md`, `../log/test_log.md` |
| Phase 4 verification report | `reports/Phase-4-Verification-Report.md` |
| Phase 5 verification report | `reports/Phase-5-Verification-Report.md` |
| Source workbook and v3 portal | `131236-WIL00-CL-M-0001- 5 mins priming.xlsx`, `compressed_air_system_portal-v3.html` (external to this repository) |
