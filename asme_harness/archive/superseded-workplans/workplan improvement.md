# Harness Configuration and Calculation Application

# Revision B Integration Package

**Document Status:** Rev B Integration Summary  
**Base Document:** Harness_Configuration_and_Calculation_Workplan.md  
**Purpose:** Consolidate Rev B engineering, calculation governance, verification, fabrication, reporting and lifecycle management enhancements.

---

# 1. Revision Objectives

The current workplan establishes a strong foundation for:

- Parametric geometry
- Four harness configurations
- Variable harness-to-lug angle β
- Independent calculation modules
- Interactive 3D modelling
- Calculation reporting
- Verification testing

Rev B extends the workplan to improve:

- Engineering traceability
- Design governance
- Load-path definition
- Fabrication practicality
- Quantity take-off capability
- Fatigue awareness
- Numerical robustness
- Long-term maintainability

---

# 2. New Module A.1 – Load Path Matrix

## Purpose

Create a formal load-path register for every supported configuration.

Required configurations:

- P-1
- P-2
- PR-1
- PR-2
- Approved custom arrangements

## Required Data

For every configuration record:

- Load source
- Effective pressure area basis
- Pressure thrust methodology
- Primary load path
- Secondary load path
- Tie-rod force allocation assumptions
- Back-member participation
- Weld groups involved
- Governing calculations
- Method limitations

## Reporting

The load-path matrix shall be included in:

- Calculation reports
- Design reviews
- Verification documentation

## Status Control

Where no validated load path exists:

**Status = REVIEW REQUIRED**

---

# 3. New Design Basis Assumptions Register

Maintain a controlled register of all assumptions.

## Categories

### Structural Assumptions

- Linear-elastic behaviour
- Small deflection assumptions
- Member idealisation

### Loading Assumptions

- Static loading
- Surge loading
- Hydrotest loading
- Cyclic loading assumptions

### Material Assumptions

- Material property source
- Corrosion allowance assumptions
- Temperature assumptions

### Fabrication Assumptions

- Weld quality
- Plate tolerances
- Fit-up tolerances

### Installation Assumptions

- Tie-rod alignment
- Assembly sequence
- Access limitations

### Pipe Shell Assumptions

- Local shell behaviour
- Reinforcement assumptions

## Reporting Requirement

All reports shall automatically display active assumptions.

---

# 4. New Governing Standards Matrix

Each design check shall be assigned a governing standard.

| Check | Governing Standard |
|---------|---------|
| Pressure Thrust | AWWA M11 |
| Tie Rods | AISC 360 |
| Lug Plates | AISC 360 |
| Harness Plates | AISC 360 |
| Weld Groups | AWS D1.1 |
| Pipe Shell Assessment | WRC 537 / WRC 107 |
| Material Properties | ASME BPVC Section II |
| Pipe Dimensions | ASME B36.10M / B36.19M |

## Requirements

Every report shall identify:

- Governing standard
- Applicable clause
- Methodology used
- Acceptance criteria

---

# 5. Calculation Engine Enhancements

## 5.1 Fatigue Screening Module

Add fatigue awareness to the calculation workflow.

### Inputs

- Pressure cycling
- Surge frequency
- Pump start/stop frequency
- Operating cycle data

### Outcomes

- NOT EVALUATED
- LOW FATIGUE CONCERN
- DETAILED FATIGUE ASSESSMENT REQUIRED

### Limitation

The software shall not imply fatigue adequacy without a dedicated fatigue assessment.

---

## 5.2 Material Quantity Take-Off Module

Automatically generate:

### Steel Components

- Harness plate weight
- Lug plate weight
- Gusset plate weight
- Back-member weight
- Reinforcement weight

### Fasteners

- Tie-rod count
- Tie-rod length
- Nut quantities
- Washer quantities

### Welding

- Weld lengths
- Weld volumes

### Summary Outputs

- Total assembly weight
- Total steel tonnage
- Material summary

### Export Formats

- CSV
- PDF summary schedules
- Report appendices

---

# 6. Expanded Fabrication Validation

In addition to geometric collision detection, validate:

## Installation Access

- Nut installation clearance
- Washer installation clearance
- Tie-rod insertion path
- Tool access

## Welding Access

- Welding torch access
- Continuous weld feasibility
- Weld termination access

## Inspection Access

- Visual inspection access
- NDT access where applicable

## Assembly Sequence

- Constructability review
- Fit-up sequence validation
- Back-member installation sequence

## Reporting

Fabrication failures shall be reported separately from structural failures.

---

# 7. Configuration Comparison Enhancements

Expand comparison reports to include:

- Geometry
- Total assembly weight
- Material quantities
- Maximum utilisation
- Governing failure mode
- Weld requirements
- Fabrication complexity
- Installation complexity
- Fatigue screening result
- Outstanding reviews
- Open engineering actions

---

# 8. Software Architecture Extensions

Add governance modules:

```text
governance/
├── loadPathMatrix.js
├── assumptionsRegister.js
├── standardsRegister.js
└── calculationRegister.js
```

Add fabrication modules:

```text
fabrication/
├── accessValidation.js
├── assemblyChecks.js
└── installationChecks.js
```

Add quantity take-off modules:

```text
quantityTakeoff/
├── weights.js
├── weldLengths.js
├── materialSummary.js
└── boqExport.js
```

## Architecture Principle

Geometry, calculations, validation, governance and reporting shall remain independent modules.

---

# 9. Schedule Revision

Replace:

> Indicative total: 41–61 working days

With:

| Programme Scenario | Duration |
|------------|------------|
| Optimistic | 50–60 working days |
| Realistic | 60–80 working days |
| Full Validation Programme | 80–100 working days |

## Basis

Additional scope now includes:

- Governance controls
- Quantity take-off
- Fatigue screening
- Fabrication validation
- Enhanced verification
- Numerical stability testing

---

# 10. Verification Programme Expansion

Additional benchmark cases:

1. Minimum β
2. Maximum β
3. DN2000+ pipe
4. Extreme D/t ratio pipe
5. High-pressure governing case
6. Maximum tie-rod arrangement
7. Fabrication-access failure case
8. Weld-access failure case
9. Extreme back-member geometry
10. Maximum gusset configuration

---

# 11. Numerical Stability Programme

Mandatory regression checks:

- β = 90°
- β = 89.9°
- β = 89.8°
- β = 89.5°

## Verification Criteria

- No discontinuities
- No sign reversals
- No divide-by-zero conditions
- Stable weld calculations
- Stable utilisation ratios
- Force equilibrium maintained

---

# 12. Release 1 Scope Expansion

The following are promoted into Release 1:

- Load Path Matrix
- Design Basis Assumptions Register
- Governing Standards Matrix
- Fabrication Feasibility Validation
- Material Quantity Take-Off
- Numerical Stability Test Suite

These items are considered baseline engineering controls.

---

# 13. Risk Register Expansion

| Risk | Mitigation |
|-----------|-----------|
| Incorrect load-path assumptions | Controlled Load Path Matrix |
| Numerical instability | Numerical stability testing |
| Fabrication impossible despite structural PASS | Fabrication feasibility validation |
| Fatigue loading overlooked | Fatigue screening module |
| Weight estimation errors | Automated quantity take-off |
| Inconsistent standards application | Governing Standards Matrix |
| Assumptions not documented | Design Basis Assumptions Register |

---

# 14. Additional Deliverables

Rev B introduces the following controlled deliverables:

- Calculation Register
- Load Path Matrix
- Assumptions Register
- Standards Matrix
- Quantity Take-Off Report
- Fabrication Validation Report
- Numerical Stability Verification Report
- Release Verification Report

---

# 15. Rev B Outcome

Following integration of Rev B:

- Engineering traceability is improved.
- Design assumptions become auditable.
- Configuration load paths become controlled.
- Fabrication feasibility becomes visible during design.
- Quantity take-off becomes automatic.
- Fatigue considerations are highlighted.
- Numerical stability is formally verified.
- The application becomes suitable as a controlled engineering design platform.

## Estimated Readiness

Implementation readiness after Rev B integration:

**95–98%**

Remaining effort is primarily:

- Formula validation
- Independent engineering review
- Software implementation
- User acceptance testing

