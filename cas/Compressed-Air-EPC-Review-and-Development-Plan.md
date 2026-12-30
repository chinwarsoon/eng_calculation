# Compressed air system | EPC design review and development plan

**Singapore wastewater treatment • WIL00 • 30 December 2026 • Preliminary engineering review**

**Decision requested.** Retain the workbook as a controlled reference case and reuse the portal’s navigation and interactive schematic. Develop a single calculation model behind the page. Hold acceptance of the selected plant until the process events, air delivery and end pressures have been reconciled. A larger compressor is only one of several possible responses.

Reviewed the formulas, stored results and JavaScript in 131236-WIL00-CL-M-0001- 5 mins priming.xlsx (13 sheets) and compressed_air_system_portal-v3.html. Sheet references below use the tab prefixes. The two specifications and BIM model named on sheet I were unavailable for independent review. Contract requirements, vendor guarantees and embedded illustration details require confirmation. Public source links at the end support the methods. Numerical findings are from the supplied files and independent calculations.

## 1. What governs selection

Sheet III B8:B18 gives 454.205 Nm³/day, 0.31542 Nm³/min average and 0.37850 Nm³/min with 20% allowance. One selected duty machine delivers a stated 1.2 Nm³/min at 8 barg, with one standby. The ratio of nominal supply to average demand does not establish peak adequacy. Sheet IV assumes 20 NL/s immediately available at the start, with no explicit dryer consumption.

| First second, sheet IV row 39 | NL/s |
|---|---:|
| Valve group | 12.081 |
| Integrity test | 66.098 |
| Relaxation priming | 14.000 |
| Post-cleaning priming | 14.000 |
| Instrument | 2.094 |
| Total / gross supply / net draw | 108.273 / 20.000 / 88.273 |

The governing event is a sustained inventory deficit. At 208 s, cumulative withdrawal has reached 10.2052 Nm³. The two connected 6 m³ vessels lose 1.013 × 10.2052 / 12 = 0.86149 bar. Sheet IV N246 gives **5.18851 barg**. Pressure is below 6.05 barg at 998 one-second samples, recovering to that threshold at second 999. O39 checks only through second 720. The full record has the same minimum.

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

Evaluate in order (1) validated event quantities, (2) process-approved sequencing or precharge permissives, (3) pressure band and net delivery, (4) dedicated dry storage near the dominant load with controlled refill and (5) package capacity. Compare downtime, process throughput, energy, reliability and installed cost for options that pass.

## 2. Correction register

| Priority and location | Finding | Required disposition and owner |
|---|---|---|
| P0 · III B24/B34/B44, B53 | 6.05 barg is used for receiver minimum and cut-in. Notes say 6 barg plus 0.5 bar in two locations. | Process and piping to confirm pressure at each active user. 6.05 implies 0.05 bar loss. 6.50 follows only if 0.50 applies. Distinguish discharge, receiver, sensor, regulator inlet and end user. |
| P0 · VI B8:B16 and IV C39:C158 | B16 divides 7.932 m³ by 120 seconds, labels it Nm³/min and feeds the peak model as Nm³/s. B15 instead counts 11.847 Nm³ per test. B9 uses 3.4 m and 103 mm ID while the note cites 17 m and DN150. | Confirm gas space, lengths, trapped gas, membrane test sequence, venting, test pressure and injection duration. A closed atmospheric fill needs 3.915 Nm³ or 32.62 NL/s. Full displacement needs 11.847 Nm³ or 98.72 NL/s. Include actual vent losses. Reconcile daily and transient integrals. |
| P0 · VII B8:B29, XI rows 59,85,108–127, IV D:E | Labels include ×5, ×10, two sets of four, and two sets of six. Flow is 8 × 1.75 NL/s. B22 multiplies by two again. Data mention 0.5, 0.55 and 0.6 MPa. | Vendor to supply exact assembly, gauge basis, motive flow and evacuation curves at minimum available pressure. Identify per-cartridge, per-assembly and per-train quantities. Verify whether IV’s two simultaneous relaxation trains are represented by 14 NL/s. Do not double a grouped flow. |
| P0 · VII B14:B20, XI B114:B115/B127 | 103.3 s evacuation, 206.6 s priming and 480.3 s drained priming coexist with 60, 90 and 150 s statements. The filename suggests 300 s. The daily and peak schedules differ. | Process to issue separate acceptance times for relaxation and drained restart. If 300 s applies to both, the first passes on time alone and the second exceeds it by 180.3 s. Verify the ×2 multiplier with vendor tests. Do not infer a contractual limit from a filename. |
| P0 · III B21:B48, I L14, IX D8:D13 | Main formula uses valves only. Hopper sums four gate strokes then multiplies by two. Narrative calls for two gates and two full cycles. | Define isolation boundaries and exact simultaneous tags. Count opening and closing separately. Model non-return valves, local refill and main-header recovery. |
| P0 · II C7:C8, III B17, IV J | Two 3 Nm³/min dryers appear as fixed selections. The model credits gross capacity and manually switches supply, including one-second interruptions at 949 and 1309 s. | Package vendor to give corrected net delivery, purge schedule, pressure drop and delay. Establish wet/dry storage locations. A downstream dryer may see receiver discharge well above compressor flow. |
| P1 · V PG 1 D:F, PG 2 F6:I164, N160 | Stroke volume and time average directions. Extra 12 actuators are included in totals. N160 contains broken references in a side calculation outside the direct total. | Reconcile tags against P&IDs, separate spare allowance from connected loads, resolve or retire N160, use directional data and confirm whether vendor litres are already normalized. |
| P1 · VIII I9/B13/D16 | Calculated minimum bore drives consumption. Headings mix 4 and 5 barg. | Use purchased bore, rod, stroke, dead volume and guaranteed thrust at minimum inlet pressure. Check opening and closing forces including seating and friction. |
| P1 · X D9:G9, F13, IV H | 1.27 L/cycle is used numerically as 1.27 m³/h. F13 sums two loads despite the one-at-a-time note. | At 5 units × 20 cycles/day × 1.27 L, the result is 0.127 m³/day at the stated volumetric basis, about 0.754 Nm³/day if actual at 5 barg and equal temperatures. Confirm the basis and pulse duration. |
| P1 · III B51:B56 | 1.208 cycles/h uses one vessel and average demand. | Separate motor starts, unloads and VSD operation. For ideal start/stop at half capacity the same assumptions give 1.558 cycles/h. Check rolling-hour starts and minimum run times against vendor and contract. |
| P1 · v3 state and calcPoint | Example points total 560 Nm³/h versus 72 Nm³/h duty rating if simultaneous on the same basis. Portal shows two wet plus one main receiver. Workbook lists two main and two local vessels. | Keep demonstration points outside project data. Rebuild equipment connectivity from approved P&IDs. A point may represent many consumers. |
| P1 · v3 calcPoint and renderLoop | Independent pipe runs, fixed Darcy factor 0.022, nominal fallback ID, constant pressure and approximate density. Duty changes graphics only. Status uses velocity alone. | Require ID and roughness by pipe class. Solve shared segments, fittings, equipment losses, isolation and end pressure. Missing data must display UNVERIFIED. |
| P2 · v3 renderEditor and export | Nine tabs expose two editor paths. Zero values can be replaced by defaults. Export includes three input sheets and depends on online SheetJS. | Implement real modules, safe text rendering, explicit validation, offline persistence, round-trip import and full calculation export. |

## 3. Static storage cross-check

For comparison only, use the workbook’s equal-temperature assumption and no refill. V = 1.013 × required normal volume / (initial − minimum). Each row assumes a full initial charge. The main row tests the valve reserve alone.

| Duty | Initial barg | Draw Nm³ | V at 6.05 m³ | V at 6.50 m³ | Selected m³ |
|---|---:|---:|---:|---:|---:|
| Main, four strokes | 8 | 11.285 | 5.863 | 7.621 | 6 each, 12 combined |
| Penstock, four strokes | 7.5 | 0.631 | 0.441 | 0.639 | 0.5 |
| Hopper, workbook grouping | 7.5 | 7.980 | 5.575 | 8.084 | 6 |
| Hopper, two large gates × four strokes | 7.5 | 13.400 | 9.362 | 13.574 | 6 |

One large and one small gate × four strokes gives the same 7.980 Nm³ as the workbook. Resolve which pair can operate. Do not declare an undersized hopper from stroke count alone. At a 6.50 barg limit both local selections miss even the original duties. Confirm separate local limits. Verify emergency reserve at the lowest credible **initial** pressure, including any prior depletion.

## 4. Proposed page and calculation engine

Use an offline HTML file with embedded styles, JavaScript, diagrams and project data. Maintain source modules and tests separately during development. Release a reproducible single-file build. Store one versioned project object. All tables, diagrams and exports read the same solved case. Preserve the original workbook as a regression fixture. Avoid permanent dual entry.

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

**Data contract.** Use immutable IDs for projects, revisions, services, nodes, edges, equipment, consumers, events and cases. Keep drawing number and revision, vendor document/page, original units, reference state, uncertainty, owner and status on each input. A case overrides only named fields. Preserve zero, reject blanks for required fields, duplicate tags, unknown IDs and impossible pressure bands. Keep screen coordinates separate from lengths. Include solver version, tolerances, source revision and case inputs with every issued result. Treat imported text as data and escape spreadsheet formulas on export.

### Calculation specification

1. **Flow basis.** Internally conserve dry air mass. For ideal gas, convert actual volume to reference volume using Qref = Qactual × (Pabs − Pv)/Pref × Tref/Tactual for a dry reference. Use kelvin, absolute pressures and consistent units. Add compressibility factors if material. Record whether an input is actual, free air delivery (FAD), normal or standard. Never convert vendor-normalized litres twice. Establish whether the project uses 0°C, 20°C or another reference. V3 uses 293.15 K while the workbook largely omits temperature correction.
2. **Demand.** Daily volume = sum of continuous rates × operating time plus event volumes × repetitions. Build transient flow from the same records. For double acting cylinders calculate cap and rod-side swept volumes separately, add dead volume and use vendor data when available. For valves include pilot, positioner bleed and fail action. Assign realistic stroke profiles. For integrity tests use final minus initial gas inventory plus venting. For ejectors distinguish vacuum suction from motive air. Use verified curves with bounded interpolation, identify target vacuum from static lift, TMP and losses, and flag out-of-range operation.
3. **Supply.** Use package FAD at required discharge pressure and site conditions. Count only available duty units. Deduct timed purge, drain and leakage at their physical nodes. For a steady fractional purge f of gross delivery, gross required = (consumer demand + fixed losses + required recharge)/(1 − f). Apply project growth once, track the workbook 20% separately and avoid adding coincident peak to a daily average already included in it. Check compressor inlet restriction, room heat rejection, ventilation, noise, power starting and standby power interfaces.
4. **Air treatment.** Specify particles, water and total oil separately at defined points. Replace “Class 0 / 1” with an agreed measurable limit. Determine pressure dew point from service, vendor limits and coldest exposed piping. Check minimum pressure, worst inlet and ambient temperatures, saturation, fouling, regeneration and single-train outage. Calculate condensate from dry-air mass × humidity-ratio reduction by stage. Record drain type, oil-water treatment and disposal route. Check dry storage downstream versus wet storage upstream under peak discharge.
5. **Storage.** Isothermal screen V = ΔVref × Pref × Tvessel / [ΔP × Tref]. For variable flows integrate mass in minus mass out per vessel. Compute absolute pressure from mass, temperature and physical volume. Evaluate thermal sensitivity for rapid discharge. Include local check valves, regulator capacity, refill priority, minimum pressure valves and actual isolated volumes. Check emergency strokes, peak buffering, cycles and recovery separately. Combine duties when simultaneous. Never credit isolated gas twice.
6. **Network.** Start with a verified radial solver. For small losses use ΔP = (fD L/D + ΣK)ρv²/2, v = Qactual/A. Calculate Darcy friction from Reynolds number and roughness. For significant pressure change use a validated compressible model with absolute pressures and iterative density. For a ring solve continuity at every junction and consistent branch pressure differences including reverse flow. Apply vendor curves for filters, dryers, valves, regulators and tubing. Flag choked conditions and invalid curve ranges. Couple quasi-steady network snapshots to each storage integration step. Fast wave effects need separate transient assessment.
7. **Acceptance.** Evaluate Pnode(t) − Pminimum for every required tag while active, including continuously critical users. Report limiting tag, timestamp, duration below limit, maximum pressure, recharge before next event, availability and quality. Separate hydraulic capacity, mechanical pressure rating, statutory status and energy. Flag missing evidence and nonconvergence. Display FAIL, UNVERIFIED or PASS with traceable criteria. No overall green status with unresolved critical data.
8. **Energy and cost.** Integrate measured or vendor kW at each running, unloaded and standby state. Compare annual kWh, peak electrical demand, purge and leak cost in SGD using project operating hours and tariffs. Compare installed options on equal availability and service scope.

### Distribution design for non-loop and mixed networks

**V5 data entry.** Assign each consumer to a service and connection node. Record source, tee, valve, receiver and terminal IDs. Permit a single open-ended route without requiring a return link. Keep unassigned tags visible as incomplete. Use the same IDs for the operating schedule, drawings and MTO.

**V8A single-source radial networks.** Offer three drawing templates. A dedicated line feeds one user or package. A dead-end header has successive take-offs and a capped end. A branched tree has subheaders with their own take-offs. A capped stub has no steady through-flow unless a draw or leak is assigned. Include its installed length in the MTO.

1. Build the available paths from valve positions and flow direction constraints. Identify users separated from supply before solving. An isolated local receiver can supply only its connected users until its pressure limit is reached.
2. At each time step work from terminals back to the source. Sum simultaneous downstream mass flows at every tee, including leakage and actual local receiver recharge. Avoid counting a locally supplied event again upstream. For pressure-dependent equipment iterate flow and pressure to convergence.
3. Work from source to terminals using each segment’s own flow, actual ID and local air state. Include tee run and branch losses on the applicable paths. Check pressure downstream of filters, regulators, solenoids and final tubing at the required flow.
4. Rank users by available pressure minus their individual required pressure. Highlight the controlling path and time. Show each segment’s flow, velocity, loss, cumulative path loss and selected DN. Recheck every route after changing any shared header size.

**V8B mixed systems.** Allow ring-fed dead-end spurs, cross-ties and multiple feeds. Rebuild connectivity after each isolation. Use the general network solver for multiple sources or open cycles. A single-source ring with one leg closed should reproduce the equivalent branched calculation. Compare cases on identical demand schedules and report disconnected critical users, reserve time, minimum pressure margin and installed quantities.

**Acceptance example.** For a single feed serving three successive take-offs A, B and C at 10, 20 and 30 NL/s simultaneously, with no leakage or storage exchange, the incoming, post-A and post-B segments carry 60, 50 and 30 NL/s. Closing only B’s branch gives 40, 30 and 30 NL/s, with B flagged unavailable if required. Closing the main immediately after A leaves B and C disconnected and the incoming flow at 10 NL/s. A disconnected required load must remain visible even if pressure improves elsewhere.

Design reference — [Kaeser Compressed Air Engineering Guide, p. 23](https://us.kaeser.com/download.ashx?id=tcm%3A46-37776#page=23) discusses branch, ring and network configurations. The numerical example is a proposed software test.

## 5. EPC assurance and release sequence

| Stage | Scope | Exit evidence |
|---|---|---|
| A · Basis freeze | Process, mechanical, piping and controls reconcile P0 items | Signed consumer matrix, approved P&ID topology, event table, minimum pressure and service quality per tag |
| B · Calculation core | Import workbook, unit tests, separate legacy and corrected modes, project save/load | Reproduce 454.205 Nm³/day and 5.18851 barg legacy case. Explain every corrected delta. Test duplicate, zero, missing and invalid data |
| C · Packages and controls | Model vendors, storage and PLC sequences | Independent hand checks for fill, drawdown, recharge, failure and starts. Vendor acceptance of boundary conditions |
| D · Network | V8A dedicated and branched piping, then V8B ring and mixed networks, isolation and storage coupling | Symmetric ring splits evenly. Closed leg matches radial case. Check mass residuals, time-step refinement and independent software comparison |
| E · Issue and commissioning | Offline release, calculation book, procurement and site testing | Independent checker sign-off, offline browser tests, JSON round trip, named revisions, FAT/SAT records and as-built recalibration |

Minimum case library should include normal 24-hour operation, coincident relaxation and drained restart plus test, startup after outage, one receiver isolated, duty trip and standby delay, dryer regeneration with dirty filters, one ring leg isolated, loss of power with emergency strokes, local refill during another peak, future expansion and minimum-load cycling. Track mutually exclusive events through verified PLC interlocks. Run repeated periods until the starting inventory is demonstrably sustainable.

**Procurement and site evidence.** Obtain compressor curves and part-load power, guaranteed net dryer performance, vessel drawings and ratings, relief and isolation review, instrument ranges, cause-and-effect schedule, pipe class and MTO. During SAT synchronize logged compressor state, receiver pressure, remote user pressure, flow, dew point, valve travel and priming completion. Choose sampling faster than the shortest significant event. Compare predicted and measured minima, recovery and purge before closing deviations. Confirm filtration quality by agreed sampling methods.

**Singapore review.** Screen each vessel using safe working pressure and litres. MOM lists registration exceptions for SWP ≤ 0.5 bar or SWP × volume ≤ 100 bar-litres. At the stated operating duties even the 500 L vessel is well above the product threshold. Verify actual SWP, classification and registration with the project’s Authorised Examiner. Track examination, protective devices and documentation separately. Do not derive relief settings or mechanical design approval from this sizing page. Confirm contract applicability and editions of piping and vessel codes.

## 6. Research basis and limits

| Source | Application |
|---|---|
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

**Prototype boundary.** The accompanying offline study implements the sheet IV replay and limited sensitivity cases only. It has no general network solver, editable tag database, project persistence or certified equipment selection. The JavaScript calculation was exercised in Node against 3,652 stored pressure values with maximum absolute error below 0.000001 bar. Browser layout, printing and download behavior remain to be verified.
