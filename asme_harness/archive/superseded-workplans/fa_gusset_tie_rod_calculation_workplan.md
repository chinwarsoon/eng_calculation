# Flange Adaptor (FA) Gusset & Tie-Rod Thrust Restraint — Engineering Calculation Workplan

**Document Purpose:** Master engineering calculation workplan, technical basis of design, step-by-step structural walkthrough, and complete HTML5 software design specification for tie-rod, lug plate, and taper gusset thrust restraint assemblies on ASME/AWWA flange adaptors.

**Target Audience:** Chemical / Process & Piping Engineers with foundational mechanical design background, and developers reproducing or maintaining the standalone calculation application.

**Current Revision:** **v6** — Retains all 10 v5 engineering decisions (seal-diameter thrust basis, selectable $k_{\text{bend}}$, hydrotest/surge hierarchy, selectable $k_e = 1.10$, W1/W2/W3 weld groups, M11 independent cross-check, WRC/FEA advisory) and adds the **four AWWA M11 harness types on two independent axes**: member family (**continuous ring** / **local plug plate**) × rear member (**two** / **one**). The engine now switches $L_{\text{member}}$, $k_{\text{circ}}$, $k_{\text{ring}}$, the M11 weld-length basis, and the $\sigma_{\text{shell}}$ width with the selection, so all four types give genuinely different results; the three v5 branches are retained as `Legacy v5 / custom` with numerically identical output. Dedicated local-plate three-view schematics replace the ring drawing for the two Type P types. §1–§6 are revised in place to the v6 model; §7 records the v4 → v5 → v6 change log and archives superseded equations. **Effective calculator:** `ASME_Harness_Lug_Calculator-v6.html`.

## 1. Applicable Codes, Standards & Engineering References

The calculation methodology, material allowables, dimensional lookup tables, and weld sizing criteria in this workplan are governed by the following industry codes and standards:

| Code / Standard | Edition / Section | Scope & Application in Calculation |
| ----- | ----- | ----- |
| **ASME B31.3** | Process Piping (§302.3.6, §345.4) | Governs design vs. hydrotest load cases ($p_{\text{test}} = k_{\text{test}} \cdot p$), the independent surge case ($p_{\text{surge}} = k_{\text{wh}} \cdot p$), occasional stress allowance factor ($k_{\text{occ}} = 1.33$, capped at $0.90 F_y$), and combined hoop + local shell von Mises stress limits ($1.50 F_y$ design / $1.80 F_y$ hydrotest/surge). |
| **ASME B36.10M & B36.19M** | Welded & Seamless Wrought Steel / Stainless Steel Pipe | Provides standard outside diameters ($D_o$) and nominal wall thicknesses ($t$) across Schedules 10S, 40S/STD, and 80S/XS from NPS 2" (DN50) through NPS 80" (DN2000). |
| **AWWA Manual M11 (5th ed.)** | *Steel Water Pipe — A Guide for Design and Installation*, Ch. 8 (thrust), Ch. 7 (Fig. 7-25, Table 7-3 / 7-4), Appendix B | Governs the bend thrust factor ($T = 2\,p\,A\sin(\theta/2)$, $A$ on pipe OD, $p$ at test pressure), the tabulated dead-end **"Maximum Force"** ($p \cdot A_{OD}$ — **must be multiplied by** $k_{\text{bend}}$ **for a bend**), and the Type-P harness lug overturning unit moment ($M_r$), direct axial weld shear ($f_v$), bending weld shear ($f_b$), resultant unit shear ($f_{r,\text{back}}$), and required fillet weld leg sizing ($t_b, t_f$). |
| **ASTM / ASME Material Specs** | A312, A240, A193, A194, A276, A106, A36 | Defines minimum yield strength ($F_y$), ultimate tensile strength ($F_u$), and allowable stresses for SS316, SS316L, and Carbon Steel pipes, lug/gusset plates, tie-rods, and heavy hex nuts. |
| **ISO 898-1 / ISO 3506-1 & Metric Coarse Thread Standards** | M12 to M64 | Defines nominal fastener diameter ($d_{\text{rod}}$), clearance hole diameter ($d_h = d_{\text{rod}} + 2\text{ mm}$), and threaded tensile stress area ($A_t$) used in tie-rod tension checks. |
| **AWS D1.1 / D1.6 & AISC 360** | Structural Welding Code (Steel / Stainless) & Steel Construction Manual | Provides fillet weld effective throat factor ($0.707 \cdot w$), allowable weld shear stress ($0.30 F_{\text{exx}}$), net-section tension ($0.60 F_y$), pin bearing ($1.50 F_y$), double-plane tear-out shear ($0.40 F_y$), and plate bending ($0.66 F_y$) criteria. |
| **ASME BPVC VIII-2 Ann. 4-1, WRC 107 / 297 & ASCE 2024** | Stress linearisation / local loads on cylindrical shells; *"A Closer Look at the AWWA M11 Harness"* | When $D_o/t > 40$ the closed-form $\sigma_{\text{vm}}$ is **indicative only**: verify local shell stresses with WRC 107/297 or FEA against $P_L / P_b / Q$ limits ($1.5S / 3S$). ASCE 2024 flags the three-weld intersection and single-leg weld-group defects that drive the W1/W2/W3 split and the R12 access holes. |

> **Code Edition & Certification Note:** v5 aligns with **AWWA Manual M11 (5th ed.)** (thrust in Ch. 8, harness details in Ch. 7), superseding the 4th-edition pagination cited in v4. Confirm the specific editions and addenda of ASME B31.3, B36.10M/19M, AWS D1.1/D1.6, and ASME BPVC VIII-2 held by the project before issuing a certified calculation; this workplan does not re-certify material allowables.

## 2. Workplan Overview & Scope of Calculation

In process and chemical piping systems, an unrestrained **flange adaptor (FA)** seals radially on the pipe outside diameter via an elastomeric gasket, meaning it **cannot transmit axial tension** across the joint. When pressurized, internal fluid pressure generates a hydrostatic thrust force ($F_t$) tending to push the pipe out of the adaptor. Tie-rods bridge between the flange adaptor (or restrained mating/anchor point) and the harness lug/ring assembly on the pipe barrel to restrain axial separation.

This workplan establishes the complete verification sequence across **four selectable AWWA M11 harness types** on two independent axes — member family (**Type PR** = continuous ring / **Type P** = local plug plate) × rear member present (**two**) or absent (**one**): `TYPE_PR_2RING`, `TYPE_PR_1RING`, `TYPE_P_2PLATE`, `TYPE_P_1PLATE`. Three legacy v5 branches (`TWO_RING`, `ONE_RING`, `RECT_PLUG_TAPER`) and the reference-only flared / notched lug (`FLARED_NOTCHED_LUG` from `VIEW X / VIEW Y / DETAIL Z`) are retained for traceability — all with plates welded to the pipe:

1. **Load Case, Fitting Factor & Thrust Area:** Design/Operating pressure ($p$), Hydrostatic Test pressure ($p_{\text{test}} = k_{\text{test}} \cdot p$), Water Hammer / Surge pressure ($p_{\text{surge}} = k_{\text{wh}} \cdot p$), and Envelope governing modes; thrust area selectable on the **FA gasket seal diameter** (default), pipe OD (AWWA M11 Ch. 8), or pipe bore; fitting factor $k_{\text{bend}} = 2\sin(\theta/2)$ selectable for dead end / $90^\circ$ / $45^\circ$ / tee / custom bend.

2. **Tie-Rod Sizing & Load Distribution:** Axial force per rod using a **selectable Load Distribution Factor (**$k_e$**, default** $1.10$**)**, verified against the thread tensile stress area ($A_t$).

3. **Lug / Plug Plate Verification:** Net-section tension, pin/washer bearing, double-plane tear-out shear, and out-of-plane cantilever bending for the selected configuration.

4. **Design-Dependent Gusset Mechanics:** Weld force couple (legacy `RECT_PLUG_TAPER` only), inclined strut at $15^\circ$ for all four v6 types with a family-dependent circumferential load factor $k_{\text{circ}} = 0.85$ (ring) / $1.15$ (local plate) and a single-member penalty $k_{\text{ring}} = 1.25$ (single ring) / $1.40$ (single local plate), or flared side-gusset / notch-clearance mechanics (`FLARED_NOTCHED_LUG` reference); gusset count ($n_g = 0, 1, 2, 4, 6$), taper/flare angle ($\alpha_g$), and gusset-to-plate weld ($w_3$).

5. **W1 / W2 / W3 Weld Groups & AWWA M11 Cross-Check:** Individual plate/ring-to-pipe, gusset/back-ring-to-pipe, and gusset-to-plate weld groups, each with its own leg, effective length, throat stress, and utilization; M11 Type-P $M_r / f_b / f_v / f_{r,\text{back}} / t_b / t_f$ retained **in parallel** as an independent cross-check with $p_{\text{psi}}$ multiplied by $k_{\text{bend}}$.

6. **Pipe Wall Hoop & Local Shell Bending Check:** Combined von Mises stress ($\sigma_{\text{vm}}$) on thin-walled pipes (e.g., Sch 10S), reinforcing pad sizing ($t_{\text{pad}}$), envelope/clearances (`A1`, `W`, `E`, `B1`, `TB`, `K`, `D`, bolt notch), and a mandatory WRC 107/297 or FEA advisory when $D_o/t > 40$.

## 3. Structural Configuration, Four-Type Consolidation & Design Philosophy

### 3.1 Four Selectable AWWA M11 Types on Two Independent Axes

The interactive calculator v6 (`inDesignType`) offers two `<optgroup>`s. The primary group holds **four** selectable M11 types built from two independent axes:

* **Axis 1 — Member family:** `CONTINUOUS_RING` (Type PR, a 360° ring that spreads the rod load around the pipe circumference) vs. `LOCAL_PLUG_PLATE` (Type P, a curved plate segment on the TOP arc only, width $X$, load concentrated).
* **Axis 2 — Rear member:** present (**two** members, front + back) vs. absent (**one** member, $T_{s,\text{eff}} = 0$, single weld group carries the full moment).

| Design Type | Family (axis 1) | Rear (axis 2) | $T_{s,\text{eff}}$ | $L_{\text{member}}$ | $k_{\text{circ}}$ | $k_{\text{ring}}$ | Gusset / Load-Transfer Model | Sketch |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| `TYPE_PR_2RING` *(v6 default)* | Continuous ring | Two | $T_s$ | $\pi D_o/n$ | $0.85$ | $1.00$ | $15^\circ$ inclined strut, 360° load spread; hidden rear ring arc | `viewsPlateTwo` ring family (`viewsTwo`) |
| `TYPE_PR_1RING` | Continuous ring | One | $0$ | $\pi D_o/n$ | $0.85$ | $1.25$ | $15^\circ$ inclined strut, single ring root carries full moment | ring family (`viewsOne`) |
| `TYPE_P_2PLATE` | Local plug plate | Two | $T_s$ | $X$ | $1.15$ | $1.00$ | $15^\circ$ inclined strut, concentrated load; curved top arc + hidden rear plate | **`viewsPlateTwo`** (dedicated) |
| `TYPE_P_1PLATE` | Local plug plate | One | $0$ | $X$ | $1.15$ | $1.40$ | $15^\circ$ inclined strut, single local plate, worst root concentration | **`viewsPlateOne`** (dedicated) |
| `TWO_RING` *(legacy)* | Continuous ring | Two | $T_s$ | $X$ (legacy) | $1.00$ | $1.00$ | Inclined strut, M11 Type-P couple (`viewsTwo`) | ring family |
| `ONE_RING` *(legacy)* | Continuous ring | One | $0$ | $X$ (legacy) | $1.00$ | $1.25$ | Inclined strut, single-root penalty (`viewsOne`) | ring family |
| `RECT_PLUG_TAPER` *(legacy)* | Legacy rect plug | One (N/A) | $T_s$ | $X$ (legacy) | $1.00$ | $1.00$ | $90^\circ$ weld force couple, P1 root $\leftrightarrow$ gusset root | `viewsRect` (front elevation) |
| `FLARED_NOTCHED_LUG` *(reference drawings)* | Formed tie-lug with $15^\circ$ side flare (`A1`) & bolt/gasket notch (`DETAIL Z`) | — | datum | — | — | $1.00$ | Gradual axial load spread along `A1` + notch/gasket clearance | `VIEW X`, `VIEW Y`, `DETAIL Z` |

The legacy group is preserved verbatim: `legacy = true` fixes $k_{\text{circ}} = 1.00$, $L_{\text{member}} = X$ and the $\sigma_{\text{shell}}$ width to $A$, so all three reproduce their v5 numbers exactly (verified: 61 calculation-sheet rows, 0 numeric differences).

In v6, `isRing / isPlate / hasRear / v6 / legacy` drive $T_{s,\text{eff}}$, $\text{effSpan}$, $L_{\text{gus}}$, $k_{\text{circ}}$, $k_{\text{ring}}$, $L_{\text{member}}$, the M11 weld-length basis, the W1/W2/W3 effective lengths, the local-plate FEA advisory, and the schematic branch (`viewsPlateTwo / viewsPlateOne / viewsTwo / viewsOne / viewsRect`). The *"Selected Configuration"*, *"Member Family"*, *"Rear Member Present"*, *"Effective Circumferential Width"*, *"Circumferential Load Factor"* and *"Gusset Mechanical Model"* rows of the calculation sheet all switch with the input. **A local plug plate is an ARC SEGMENT on the top of the pipe (REV2 CAD convention: 200°→340°, curved to the pipe OD), never a continuous ring.**

### 3.2 Consolidation of the Four Harness Designs & Calculation Impact

Reconciling the four selectable AWWA M11 types (Type PR / Type P × two / one), the three legacy v5 branches, and the flared/notched side-gusseted lug clarifies how geometry changes the calculation inputs and governing equations:

1. **Effective Span & Gusset Footprint (**$L_{\text{gus}}$**):**
   * **Two-member types (`TYPE_PR_2RING`, `TYPE_P_2PLATE`, legacy `TWO_RING`):** span directly between front and rear members ($\text{effSpan} = A - t_p - T_s$, $L_{\text{gus}} = \text{effSpan}$).
   * **One-member types (`TYPE_PR_1RING`, `TYPE_P_1PLATE`, legacy `ONE_RING`):** remove the rear member ($T_{s,\text{eff}} = 0$) and add taper projection ($L_{\text{gus}} = \max(12, \text{effSpan} + 0.5\,h_g\tan\alpha_g)$).
   * **`RECT_PLUG_TAPER` (legacy):** uses $\text{effSpan} = A - t_p - T_{s,\text{eff}}$ and the same taper-projection form; set $T_s = 0$ if no separate rear plate is fitted.
   * **`FLARED_NOTCHED_LUG`:** the lug axial length `A1` and flare angle (e.g., $15^\circ$ in `VIEW X`) govern the base length over which side gussets transfer shear into the pipe/adaptor, while `B1` and `TB` define axial clearance behind the rubber sealing ring and flange adaptor body (`DETAIL Z`).

2. **Gusset Force & Overturning Mechanics (**$F_{\text{gus}}, k_{\text{ring}}, k_{\text{circ}}$**):**
   * **All four v6 types** use the $15^\circ$ **inclined-strut** model. The strut force carries a circumferential factor $k_{\text{circ}} = 0.85$ for a continuous ring (load spreads into the full $360^\circ$) and $k_{\text{circ}} = 1.15$ for a local plug plate (load concentrates over the plate width $X$), plus the family-dependent single-member penalty $k_{\text{ring}}$.
   * **`TYPE_PR_2RING` / `TYPE_PR_1RING`:** ring family, $k_{\text{circ}} = 0.85$; $k_{\text{ring}} = 1.00$ / $1.25$ respectively.
   * **`TYPE_P_2PLATE` / `TYPE_P_1PLATE`:** local plate family, $k_{\text{circ}} = 1.15$; $k_{\text{ring}} = 1.00$ / $1.40$ (a single local plate has a worse root stress concentration than a single ring).
   * **`RECT_PLUG_TAPER` (legacy only):** Resists overturning via a **weld force couple** between the plug plate root (W1) and gusset root (W2) separated by $L_{\text{gus}}$, omitting `braceFactor` and with $k_{\text{circ}} = 1.00$.
   * **`FLARED_NOTCHED_LUG`:** A shallow side flare (such as $15^\circ$ in `VIEW X`) distributes reaction forces gradually along `A1`, lowering local peel/prying and weld shear per unit length compared to a steep angle, provided the bolt-clearance notch does not reduce net bearing/tear-out section below allowable limits.

3. **Weld Groups (W1 / W2 / W3) & AWWA M11 Cross-Check:**
   * All configurations with plates welded to the pipe (`W_bot = YES`) are checked across **W1** (plate/ring $\to$ pipe), **W2** (gusset/back-ring $\to$ pipe), and **W3** (gusset $\to$ plug plate), with **R12 weld-access holes** at W1/W2/W3 junctions to avoid a three-weld intersection (ASCE 2024).
   * $L_{w1} = L_{\text{member}} + t_p$; for two-member ring types $L_{w2} = \pi D_o/n + T_s$, else $Y + T_s$ or $n_g L_{\text{gus}}$. $L_{\text{member}} = \pi D_o/n$ for continuous rings and $X$ for local plates (legacy fixes $X$).
   * The AWWA M11 Type-P empirical weld check ($M_r, f_b, f_v, f_{r,\text{back}}, t_b, t_f$) runs **in parallel** as an independent cross-check with $p_{\text{psi}}$ multiplied by $k_{\text{bend}}$. For v6 ring types the M11 weld-length basis is the **full circumference** $\pi D_o$ (and $f_b$ uses $b_{\text{back}} = \pi D_o/2$); for local plates it remains the transverse weld lines $X + Y$. Legacy keeps $X + Y$.

4. **Pipe Shell Stress & Envelope / Clearance Checks:**
   * All types check combined hoop and local shell bending ($\sigma_{\text{vm}}$) with optional reinforcing pad thickness ($t_{\text{pad}}$) and require WRC 107/297 or FEA when $D_o/t > 40$.
   * In v6 the $\sigma_{\text{shell}}$ denominator width is $L_{\text{member}}$ (ring $\pi D_o/n$, plate $X$) rather than the legacy span $A$, and the overturning moment includes $k_{\text{circ}}$; the moment arm is smaller for a continuous ring sector but the local plate concentrates the same load over a shorter width. **Local plug plates force an additional advisory** — the closed-form $\sigma_{\text{vm}}$ is indicative only and must be verified by WRC 107/297 or FEA with $t_{\text{pad}} > 0$.
   * For `FLARED_NOTCHED_LUG`, designers must additionally verify physical clearance of the tie-bolt notch, rubber sealing ring, and flange adaptor envelope (`D`, `K`, `ID`, `TB`, `T`, `B`, `C`) so tie-rods and nuts do not foul the adaptor body or gasket seat.

### 3.3 Key Design Parameters & Physical Meaning

* **Load Distribution Factor (**$k_e \ge 1.0$**, selectable, default** $1.10$**):** Accounts for uneven load sharing among the $n$ tie-rods caused by tightening tolerances, thread friction variance, pipe out-of-roundness, and fit-up differences. `inKePreset` offers `1.00 / 1.05 / 1.10 / 1.15 / 1.20 / 1.25 / CUSTOM`, two-way synced with the numeric `inKe`. $k_e = 1.00$ represents ideal sharing; $1.25$ is recommended for wide alignment tolerance or $n = 2$.

* **Occasional Stress Factor (**$k_{\text{occ}}$ **per ASME B31.3 §302.3.6):** Design $k_{\text{occ}} = 1.00$; Hydrotest and Surge $k_{\text{occ}} = 1.33$, evaluating $p_{\text{test}}$ or $p_{\text{surge}}$ with the occasional allowable increase, capped at $0.90 F_y$ (and $1.80 F_y$ for local secondary shell bending).

* **Single-Member Penalty (**$k_{\text{ring}}$**):** Applied to the overturning moment, gusset demand and $F_{\text{couple}}$ when no rear member exists. $k_{\text{ring}} = 1.25$ for a single continuous ring (`TYPE_PR_1RING`, legacy `ONE_RING`) because one ring root carries the full moment; $k_{\text{ring}} = 1.40$ for a **single local plug plate** (`TYPE_P_1PLATE`) because a short curved plate segment has a worse root stress concentration than a full ring.

* **Circumferential Load Factor (**$k_{\text{circ}}$**, v6):** $0.85$ for `CONTINUOUS_RING` (the rod load spreads into one $\pi D_o/n$ circumferential sector) and $1.15$ for `LOCAL_PLUG_PLATE` (the load concentrates into the plate width $X$). It multiplies $F_{\text{gus}}$, $F_{\text{couple}}$, $M_{\text{over}}$, $M_{\text{lug,pipe}}$ and the local-shell moment; legacy v5 branches use $1.00$. This is an engineering factor — confirm for local plates by WRC 107/297 or FEA.

* **Effective Circumferential Width (**$L_{\text{member}}$**, v6):** $\pi D_o/n$ for continuous rings, $X$ for local plates (legacy $= X$). It drives $L_{w1}$, $L_{w2}$, the M11 weld-length basis and the $\sigma_{\text{shell}}$ denominator. For the DN100 default ($\pi D_o/n = 179.5\text{ mm}$, $X = 103\text{ mm}$) the four types return distinct $L_{\text{member}}$ / $k_{\text{circ}}$ / $F_{\text{gus}}$ / $\sigma_{\text{shell}}$ signatures.

### 3.4 Fitting / Bend Thrust Factor ($k_{\text{bend}}$)

`inFittingCase` selects `DEAD_END`, `BEND_90`, `BEND_45`, `TEE`, or `BEND_CUSTOM` (with `inBendAngle`); `computeKBend()` returns:

$$
k_{\text{bend}} = 2\sin(\theta/2) \quad \Rightarrow \quad 1.000\ (\text{dead end / tee}),\quad 1.414\ (90^\circ),\quad 0.765\ (45^\circ)
$$

$k_{\text{bend}}$ multiplies $F_t = P \cdot A_{\text{eff}} \cdot k_{\text{bend}}$ **and** the M11 empirical weld pressure $p_{\text{psi}} = p_{\text{bar}} \cdot 14.5038 \cdot k_{\text{bend}}$. **Caveat:** AWWA M11 Table 7-3 *"Maximum Force"* is a **dead-end** value $p \cdot A_{OD}$; applying it directly to a bend is unconservative. The sheet therefore prints both $F_{t,\text{dead\_od}} = P \cdot A_{OD}$ and $F_{t,\text{table}} = F_{t,\text{dead\_od}} \cdot k_{\text{bend}}$.

### 3.5 Weld Groups W1 / W2 / W3 & Local Shell Advisory

The former single weld leg $w_{\text{sel}}$ is split into three independently checked groups:

| Group | Joint | Leg | Effective Length |
| ----- | ----- | ----- | ----- |
| **W1** | Plate / ring $\to$ pipe | $w_1$ (`inW1`) | $L_{w1} = L_{\text{member}} + t_p$ (v6); $= X + t_p$ (legacy) |
| **W2** | Gusset / back ring $\to$ pipe | $w_2$ (`inW2`) | $L_{w2} = (\pi D_o/n + T_{s,\text{eff}})$ v6 ring two-member, $(Y + T_{s,\text{eff}})$ plate/legacy two-member, else $n_g L_{\text{gus}}$ |
| **W3** | Gusset $\to$ plug plate | $w_3$ (`inWg`) | $L_{w3} = n_g h_g$ two-member, else $h_g$ |

`inWeldBotPipe` (default **YES**) enforces that all plates are welded to the pipe. $U_{\text{weld\_groups}} = \max(U_{w1}, U_{w2}, U_{w3})$ is reported as a KPI and in the calculation sheet. When $D_o/t > 40$, the closed-form $\sigma_{\text{vm}}$ is indicative only — verify with WRC 107/297 or FEA against ASME VIII-2 Ann. 4-1 $P_L/P_b/Q$ limits ($1.5S / 3S$).

### 3.6 Pressure Hierarchy & Load Cases

Hydrotest ($p_{\text{test}} = k_{\text{test}} \cdot p$) is treated as the **potential highest pressure**; water hammer is assumed bounded by it by default ($k_{\text{wh}} = 1.00$). Setting $k_{\text{wh}} > k_{\text{test}}$ opens an independent, selectable `SURGE` case and turns the status banner red. `ENVELOPE` compares Design / Hydrotest / Surge by `maxOverallU`:

$$
p_{\text{test}} = k_{\text{test}}\,p,\qquad p_{\text{surge}} = k_{\text{wh}}\,p,\qquad \text{ENVELOPE} = \max(\text{resDesign},\ \text{resHydro},\ \text{resSurge})
$$

## 4. Step-by-Step Engineering Calculation Walkthrough

*(Written with practical mechanical and structural intuition tailored to a chemical engineering background)*

### Step 1: Hydrostatic Thrust (Seal Diameter, Bend Factor) & Tie-Rod Tensile Check

* **Physical Intuition:** Think of the pressurized fluid pushing against an imaginary blind cap at the **flange adaptor gasket seal**. Because the FA slips over the pipe without a rigid axial lock, that pressure force tries to blow the joint apart; the tie-rods act like parallel tension cables bridging the gap. At a bend, the vector change of momentum adds an extra thrust component captured by $k_{\text{bend}}$.

* **Governing Equations:**

  $$
  P = 0.1 \times p_{\text{active}} \quad [\text{MPa}]
  $$

  $$
  A_{\text{seal}} = \frac{\pi D_e^2}{4},\qquad A_{OD} = \frac{\pi D_o^2}{4},\qquad A_{ID} = \frac{\pi (D_o - 2t)^2}{4}
  $$

  $$
  A_{\text{eff}} = A_{\text{seal}}\ (\text{default}) \;\Big|\; A_{OD}\ (\text{M11 Ch. 8}) \;\Big|\; A_{ID} \quad [\text{mm}^2]
  $$

  $$
  k_{\text{bend}} = 2\sin(\theta/2),\qquad F_t = P \cdot A_{\text{eff}} \cdot k_{\text{bend}} \quad [\text{N}]
  $$

  $$
  F_{t,\text{dead\_od}} = P \cdot A_{OD},\qquad F_{t,\text{table}} = F_{t,\text{dead\_od}} \cdot k_{\text{bend}}
  $$

  $$
  T_{\text{rod}} = \left(\frac{F_t}{n}\right) k_e \quad [\text{N/rod}]
  $$

  $$
  \sigma_t = \frac{T_{\text{rod}}}{A_t} \le \sigma_{\text{allow,rod}} = \min\left(0.90 F_y,\; \frac{F_y}{\text{FS}} \cdot k_{\text{occ}}\right)
  $$

* **Key Checks & Code Compliance Notes:**

  * Always use the **threaded tensile stress area (**$A_t$**)** (e.g., $157\text{ mm}^2$ for M16), never the gross shank area. Set $D_e = D_o$ if the gasket seals on the pipe OD.

  * **Never apply M11 Table 7-3 "Maximum Force" directly to a bend** without multiplying by $k_{\text{bend}}$.

  * **High-Strength Fastener Cap:** For quenched-and-tempered alloy bolts (e.g., ASTM A193 B7 or ISO 898-1 Class 8.8/10.9 where $F_y/F_u$ is high), ensure $\sigma_{\text{allow,rod}}$ also respects the ASME B31.3 Table A-2 / AISC tensile fracture cap ($\le 0.75 F_u$ or code allowable $S_b$) in addition to $0.90 F_y$.

### Step 2: Harness Lug / Rectangular Plug Plate Checks (Tension, Bearing, Tear-Out & Bending)

* **Physical Intuition:** Each tie-rod pulls axially on its lug plate at an offset distance $E$ above the pipe wall—just like pulling on the end of a wrench handle. The lug plate must resist four distinct failure modes:

  1. **Net-Section Tension:** Pulling the plate apart across its narrowest cross-section through the bolt hole ($X - d_h$).

  2. **Pin / Washer Bearing:** Crushing the steel wall of the hole where the nut/washer bears against the plate.

  3. **Double-Plane Tear-Out Shear:** Ripping a plug of steel out of the free edge of the lug behind the bolt hole along two parallel shear planes.

  4. **Out-of-Plane Cantilever Bending:** Because the tie-rod pulls at height $E$ above the pipe, the lug tries to bend backward like a cantilever beam. Adding gussets shortens the unbraced lever arm ($L_{\text{arm}}$) and dramatically lowers bending stress.

* **Governing Equations:**

  $$
  \sigma_{\text{net}} = \frac{F_{\text{lug}}}{(X - d_h) t_p} \le \min(0.90 F_y,\; 0.60 F_y \cdot k_{\text{occ}})
  $$

  $$
  \sigma_{\text{brg}} = \frac{F_{\text{lug}}}{d_h \cdot t_p} \le \min(1.80 F_y,\; 1.50 F_y \cdot k_{\text{occ}})
  $$

  $$
  \tau_{\text{tear}} = \frac{F_{\text{lug}}}{2 \left(e - \frac{d_h}{2}\right) t_p} \le \min(0.54 F_y,\; 0.40 F_y \cdot k_{\text{occ}})
  $$

  $$
  \sigma_{b,\text{lug}} = \frac{F_{\text{lug}} \cdot L_{\text{arm}}}{X t_p^2 / 6} \le \min(0.90 F_y,\; 0.66 F_y \cdot k_{\text{occ}})
  $$

  where $L_{\text{arm}} = E$ (unstiffened, $n_g = 0$), $E - h_g$ ($n_g = 1$), or $E - 0.85 h_g$ ($n_g \ge 2$). *(Note: For bearing under hydrotest/surge where* $k_{\text{occ}} = 1.33$*, capping bearing at* $1.80 F_y$ *prevents excessive ovalization of the clearance hole; check* $e \ge 1.5 d_h$ *per AISC J3.4 to avoid edge splitting, and account for any notch cutout in flared/notched lugs.)*

* **Advisory:** With $n_g = 0$ the sheet reports the unbraced $\sigma_{b,\text{unbraced}} = F_{\text{lug}} E / Z_{\text{lug}}$; the worked example gave $\approx 864\text{ MPa}$ ($\approx 5.8\times$ allowable), confirming gussets are **primary load-carrying members**, not construction trim.

### Step 3: Design-Dependent Gusset Mechanics & W1/W2/W3 Weld Group Checks

* **Physical Intuition:** Gussets convert the overturning moment ($F_{\text{lug}} \cdot E$) into a force path down into the pipe barrel. For the rectangular plug plate, the moment is equilibrated by a **weld force couple** between the plate root (W1) and the gusset root (W2) separated by $L_{\text{gus}}$; for two-ring / one-ring harnesses, the gusset acts as an **inclined strut**; for flared/notched side gussets, load transfers gradually along the side flare (`A1`).

* **Governing Equations (Design-Dependent):**

  $$
  \text{effSpan} = A - t_p - T_{s,\text{eff}},\qquad L_{\text{gus}} = \begin{cases}\text{effSpan} & \text{two-ring}\\ \max\left(12,\ \text{effSpan} + 0.5\,h_g\tan\alpha_g\right) & \text{one-ring / rect}\end{cases}
  $$

  $$
  F_{\text{gus}} = \begin{cases}\dfrac{F_{\text{lug}} E}{L_{\text{gus}}\, n_g}\,k_{\text{ring}} & \text{legacy rect couple}\\[2.5ex] \dfrac{F_{\text{lug}} E}{h_g\cos\alpha_g\, n_g}\left(0.85+0.15\cos\alpha_g\right)k_{\text{ring}}\,k_{\text{circ}} & \text{all four v6 types (inclined strut)}\end{cases}
  $$

  $$
  k_{\text{circ}} = \begin{cases}0.85 & \text{continuous ring (Type PR, v6)}\\ 1.15 & \text{local plug plate (Type P, v6)}\\ 1.00 & \text{legacy v5 branches}\end{cases},\qquad
  k_{\text{ring}} = \begin{cases}1.00 & \text{two members}\\ 1.25 & \text{single ring}\\ 1.40 & \text{single local plate}\end{cases}
  $$

  $$
  F_{\text{couple}} = \frac{F_{\text{lug}} E\,k_{\text{ring}}\,k_{\text{circ}}}{L_{\text{gus}}},\qquad \sigma_{\text{gus}} = \frac{F_{\text{gus}}}{t_g\min(h_g,L_{\text{gus}})},\qquad \tau_{w,\text{gus}} = \frac{F_{\text{gus}}}{2(0.707)w_3 L_{\text{gus}}}
  $$

  All four v6 types use the $15^\circ$ inclined-strut model (the legacy $90^\circ$ force-couple survives only in `RECT_PLUG_TAPER`). `v6 = !legacy` and `isPlate` additionally raise the local-plate FEA / repad advisory.

* **W1 / W2 / W3 Weld Groups (All Plates Welded to Pipe):**

  $$
  L_{w1} = L_{\text{member}} + t_p,\qquad L_{w2} = \begin{cases}(\pi D_o/n) + T_{s,\text{eff}} & \text{v6 ring, two}\\ Y + T_{s,\text{eff}} & \text{plate / legacy, two}\\ n_g L_{\text{gus}} & \text{one member}\end{cases},\qquad L_{w3} = \begin{cases}n_g h_g & \text{two-member}\\ h_g & \text{otherwise}\end{cases}
  $$

  $$
  F_{\text{direct},i} = F_{\text{lug}}\frac{L_{wi}}{L_{w1}+L_{w2}},\qquad F_{\text{cpl}} = \frac{F_{\text{lug}} E\,k_{\text{ring}}\,k_{\text{circ}}}{L_{\text{couple}}}\quad \left(L_{\text{couple}} = A\ \text{two-member, else}\ L_{\text{gus}}\right)
  $$

  $$
  F_{w1} = F_{\text{direct},1} + F_{\text{cpl}},\qquad F_{w2} = F_{\text{direct},2} + F_{\text{cpl}},\qquad F_{w3} = n_g F_{\text{gus}}
  $$

  $$
  \tau_{wi} = \frac{F_{wi}}{2(0.707)w_i L_{wi}} \le 0.30 F_{\text{exx}} k_{\text{occ}},\qquad U_{\text{weld\_groups}} = \max(U_{w1},U_{w2},U_{w3})
  $$

* **Engineering & Code Compliance Notes:**

  * **Weld Throat & Base Metal Shear:** Under AWS D1.1 / AISC 360 J2.4, the fillet weld throat allowable is $0.30 F_{\text{exx}} k_{\text{occ}}$ (for E70XX, $F_{\text{exx}} = 482\text{ MPa}$; for E316L, $F_{\text{exx}} \approx 480\text{ MPa}$). Where thin pipe wall ($t < w_i$) governs base-metal shear along the weld toe, verify $0.707 w_i (0.30 F_{\text{exx}}) \le t (0.40 F_{y,\text{pipe}})$.

  * **W3 Effective Length (**$L_{w3}$**):** In `RECT_PLUG_TAPER`, $F_{w3} = n_g F_{\text{gus}}$ is divided over $L_{w3} = h_g$ (conservative single-seam baseline) or $n_g h_g$ when $n_g$ independent gusset seams each run full height $h_g$ along the plug plate. Keep $L_{w3} = h_g$ as a conservative lower bound unless full double-sided welds on every gusset are verified.

  * **Sizing Rule:** Start with $n_g = 2$. If $\sigma_{\text{gus}}$, $\tau_{w,\text{gus}}$, or any $U_{wi}$ exceeds $1.00$, increase $n_g$ ($2 \to 4 \to 6$), $t_g$, $h_g$, or the governing weld leg $w_i$.

### Step 4: AWWA M11 Type-P Fillet Weld Sizing (Independent Cross-Check)

* **Physical Intuition:** Following **AWWA Manual M11 (5th ed., Ch. 7)**, the weld group attaching the harness assembly to the pipe must resist two simultaneous actions:

  1. **Direct Axial Shear (**$f_v$**):** Uniformly distributed along the front and back transverse weld lines ($X + Y$).

  2. **Overturning Couple (**$f_b$**):** Created by $M_r$, pushing the front lug down against the pipe and peeling the back plate weld upward.
     Because $f_b$ and $f_v$ act perpendicular to one another at the back plate weld, they combine vectorially ($\sqrt{f_b^2 + f_v^2}$).

* **Governing Equations (US Customary / Metric Conversion, with Bend Factor Applied):**

  $$
  p_{\text{psi}} = p_{\text{bar}} \cdot 14.5038 \cdot k_{\text{bend}}
  $$

  $$
  M_r = \frac{p_{\text{psi}} \pi D_{o,\text{in}}^2 E_{\text{in}}}{4000 N_L} \quad [\text{kip}\cdot\text{in}]
  $$

  $$
  f_b = \frac{M_r}{2\,b_{\text{back}}\left(A_{\text{in}} - \frac{T_{s,\text{in}}}{2}\right)},\qquad
  f_v = \frac{p_{\text{psi}} \pi D_{o,\text{in}}^2}{8000\,w_{\text{weld}}\,N_L} \quad [\text{kip/in}]
  $$

  where for **v6 continuous rings** $b_{\text{back}} = \pi D_{o,\text{in}}/2$ and $w_{\text{weld}} = \pi D_{o,\text{in}}$ (the full circumference resists the weld shear); for local plates and all legacy branches $b_{\text{back}} = Y_{\text{in}}$ and $w_{\text{weld}} = X_{\text{in}} + Y_{\text{in}}$ (the transverse weld lines only). This is why a ring and a plate of otherwise identical geometry return different M11 $f_b / f_v$ and $U_{\text{weld}}$ in v6.

  $$
  f_{r,\text{back}} = \sqrt{f_b^2 + f_v^2},\qquad t_b = \frac{f_{r,\text{back}}}{0.30 \sigma_w k_{\text{occ}} (0.707)} \times 25.4 \quad [\text{mm}]
  $$

  *(Note:* $N_L = n$ *is the number of lug stations around the pipe circumference; ensure* $A_{\text{in}} > T_{s,\text{in}}/2$ *so the moment arm denominator remains positive.)*

* **Key Check:** The M11 empirical weld leg `inWsel` must satisfy $w_{\text{sel}} \ge \max(t_b, t_f)$. **This chain is an independent cross-check, not a substitute** for the W1/W2/W3 group checks of Step 3 — a single M11 $w_{\text{sel}}$ cannot reveal that W3 or the W1/W2 corner governs (ASCE 2024).

### Step 5: Pipe Wall Hoop Stress & Local Shell Bending Check (ASME B31.3)

* **Physical Intuition:** Even if the rods, lugs, gussets, and welds are oversized, a **thin-walled pipe** (e.g., SS Sch 10S) can locally dent, ovalize, or tear beneath the lug footprint. The shell experiences primary circumferential hoop tension ($\sigma_{\text{hoop}}$) plus localized plate bending from the lug overturning moment ($\sigma_{\text{shell}}$).

* **Governing Equations:**

  $$
  \sigma_{\text{hoop}} = \frac{P \cdot D_o}{2 t},\qquad
  \sigma_{\text{shell}} = \frac{1.5\,(F_{\text{lug}} \cdot E\, k_{\text{ring}}\, k_{\text{circ}})}{L_{\text{member}} \cdot (t + t_{\text{pad}})^2}\quad(\text{v6}),\qquad
  \sigma_{\text{shell}} = \frac{1.5\,(F_{\text{lug}} \cdot E\, k_{\text{ring}})}{A \cdot (t + t_{\text{pad}})^2}\quad(\text{legacy})
  $$

  For the DN100 default this gives $\sigma_{\text{shell}} = 240.4 / 300.5 / 567.0 / 793.8\text{ MPa}$ for `TYPE_PR_2RING / TYPE_PR_1RING / TYPE_P_2PLATE / TYPE_P_1PLATE` respectively — a 3.3× spread driven purely by the family and rear-member axes.

  $$
  \sigma_{\text{vm}} = \sqrt{\sigma_{\text{hoop}}^2 + \sigma_{\text{shell}}^2 + \sigma_{\text{hoop}} \sigma_{\text{shell}}} \le \sigma_{p,\text{allow}} \quad (1.50 F_y \text{ Design},\; 1.80 F_y \text{ Hydrotest / Surge})
  $$

* **Remediation & Code Compliance Advisory:**

  * Local shell bending scales inversely with $t_{\text{eff}}^2 = (t + t_{\text{pad}})^2$, so adding a curved **reinforcing pad (**$t_{\text{pad}} > 0$**)** rapidly reduces $U_{\text{pipe}} \le 1.00$. Note that $(t + t_{\text{pad}})^2$ assumes an integrally bonded shell; for a perimeter-welded unbonded pad (where bending stiffness acts closer to $t^2 + t_{\text{pad}}^2$), sizing $t_{\text{pad}} \ge t$ provides a conservative margin.

  * When $D_o/t > 40$, the closed-form $\sigma_{\text{vm}}$ is **indicative only** — verify with **WRC 107 / 297** or **FEA** against ASME BPVC Section VIII-2 Annex 4-1 $P_L / P_b / Q$ limits ($1.5S / 3S$) before final certification.

### Step 6: Load-Case Evaluation & Envelope

`recalculate()` evaluates three conditions and the governing envelope; `inLoadCase` selects which one drives the calculation sheet and schematic:

$$
\text{resDesign} = \text{eval}(p,\ 1.00,\ \text{ctx}),\qquad \text{resHydro} = \text{eval}(p_{\text{test}},\ 1.33,\ \text{ctx}),\qquad \text{resSurge} = \text{eval}(p_{\text{surge}},\ 1.33,\ \text{ctx})
$$

$$
\text{ENVELOPE} = \max\left(\text{resDesign},\ \text{resHydro},\ \text{resSurge}\right)\ \text{by}\ \text{maxOverallU}
$$

`#hydroStatusBanner` confirms that surge is bounded by hydrotest when $k_{\text{wh}} \le k_{\text{test}}$ and turns red when $k_{\text{wh}} > k_{\text{test}}$ opens an independent surge case. The active case name, $k_{\text{bend}}$, $k_{\text{wh}}$, $k_{\text{ring}}$, and design type are printed on the schematic and in the exported report.

## 5. Iterative Sizing & Execution Workflow Checklist

| Step | Action Item | Acceptance Criterion | Adjustment Lever if Check Fails ($U > 1.0$) |
| ----- | ----- | ----- | ----- |
| **1** | Define Pipe ($D_o, t, D_e$), **Thrust Area Basis**, **Fitting Case /** $k_{\text{bend}}$, Materials, Pressure ($p, k_{\text{test}}, k_{\text{wh}}$) | Design / Hydrotest / Surge / Envelope verified; M11 Table 7-3 bend caveat acknowledged | Confirm $D_e$ at the actual FA gasket seal diameter; set $D_e = D_o$ if sealing on pipe OD |
| **2** | Size Tie-Rods ($n, d_{\text{rod}}, k_e$) with selectable $k_e$ (default $1.10$) | $U_{\text{rod}} \le 1.00$ | Increase $d_{\text{rod}}$, $n$, or $k_e$ conservatism |
| **3** | Select one of the four M11 types (`TYPE_PR_2RING` / `TYPE_PR_1RING` / `TYPE_P_2PLATE` / `TYPE_P_1PLATE`), or a Legacy v5 branch / flared-notched reference variant; size Plate ($t_p, X, e$) | $U_{\text{net}}, U_{\text{brg}}, U_{\text{tear}}, U_{\text{bend}} \le 1.00$; notch & adaptor clearances verified; for local plates confirm FEA / repad | Increase $t_p$, $X$, $e$; adjust flare/notch geometry; increase $t_{\text{pad}}$; or switch configuration |
| **4** | Size Gussets per design model ($n_g, t_g, h_g, \alpha_g, w_3$) | $U_{\text{gus}} \le 1.00$ | Increase $n_g$ ($2 \to 4 \to 6$), $t_g$, $h_g$, or $w_3$ |
| **5** | Verify **W1 / W2 / W3** groups ($w_1, w_2, w_3$, all plates welded to pipe) and M11 cross-check ($w_{\text{sel}}$) | $U_{\text{weld\_groups}} \le 1.00$, $U_{\text{weld}} \le 1.00$ | Increase governing weld leg, span $A$ (or `A1`), or width $Y$; add R12 access holes |
| **6** | Check Thin-Wall Pipe Shell Combined Stress ($t_{\text{pad}}$) | $U_{\text{pipe}} \le 1.00$ | Add reinforcing pad ($t_{\text{pad}} \ge t$); if $D_o/t > 40$ run WRC 107/297 or FEA |

## 6. HTML Page Design Specification & Reproduction Blueprint

To guarantee that an **identical interactive web page** (`ASME_Harness_Lug_Calculator-v6.html`) and **calculation report** can be reproduced accurately in the future, every visual token, layout structure, interactive control, SVG coordinate rule, and export routine is documented below. The generator `v6_patch.py` derives v6 from v5 with 35 count-checked replacements; v4 / v4-updated / v5 remain unchanged.

### 6.1 Single-File Architecture & Zero-Dependency Rule

* **File Structure:** Pure HTML5 (`<!DOCTYPE html>`), embedded CSS3 (`<style>`), inline SVG schematic, and vanilla ES6+ JavaScript (`<script>`) inside a single self-contained `.html` file.

* **No External Assets:** Zero external fonts, icon libraries, CSS frameworks, or CDN scripts. Must run offline via `file://` in any modern desktop browser.

### 6.2 Exact CSS Design Tokens (`:root` Variables)

```css
:root {
  /* Surfaces & Backgrounds */
  --bg-canvas: #f1f5f9;
  --bg-surface: #ffffff;
  --bg-subtle: #f8fafc;
  --bg-eq: #eef2f6;

  /* Brand Navy & Accents */
  --navy-900: #0f2537;
  --navy-800: #1b365d;
  --navy-700: #2c4d75;
  --accent-blue: #2563eb;
  --accent-teal: #0d9488;

  /* Typography & Borders */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #64748b;
  --border-light: #cbd5e1;
  --border-subtle: #e2e8f0;

  /* Status Badges (PASS / WARN / FAIL) */
  --pass-bg: #dcfce7;  --pass-fg: #166534;  --pass-border: #86efac;
  --warn-bg: #fef3c7;  --warn-fg: #92400e;  --warn-border: #fcd34d;
  --fail-bg: #fee2e2;  --fail-fg: #991b1b;  --fail-border: #fca5a5;

  /* Geometry & Elevation */
  --radius-md: 8px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 3px rgba(15, 37, 55, 0.08);
  --shadow-md: 0 4px 14px rgba(15, 37, 55, 0.10);

  /* Font Stacks */
  --font-sans: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
  --font-mono: 'Consolas', 'SFMono-Regular', Menlo, Monaco, monospace;
}
```

### 6.3 Page Layout Hierarchy & Component Specifications

1. **Sticky Top Header Bar (`.app-header`):**

   * **Background:** `linear-gradient(135deg, #0f2537 0%, #1b365d 100%)`, `padding: 15px 26px`, `position: sticky; top: 0; z-index: 100`.

   * **Left Title Block:** `<h1>` (`17.5px`, `700` weight): *"ASME Piping Flange Adaptor Thrust Restraint Calculator"*; `<p>` (`12px`, `#cbd5e1`): *"Universal Harness Lug, Gusset & Tie-Rod Design | ASME B31.3 / B36.10M / B36.19M & AWWA M11 Type-P / Type RR"* plus a v6 badge: *"v6: 4 selectable M11 harness types (Type PR / Type P) - ring vs local-plate load basis, k_circ, W1/W2/W3"*.

   * **Right Action Buttons (`.header-actions`):**

     1. `Reset Sample (DN100 PN10)` (`.btn-outline` — translucent white border)

     2. `Export Sample Report (.html)` (`.btn-teal` — `#0d9488`)

     3. `Print / Save PDF Report` (`.btn-primary` — `#2563eb`)

2. **Navigation Tab Bar (`.nav-tabs`):**

   * White background (`#ffffff`), bottom border `1px solid #cbd5e1`, `padding: 0 26px`.

   * **Four tabs** (`.nav-tab`, active tab `color: #2563eb`, `border-bottom: 3px solid #2563eb`):

     1. `1. Design Inputs, Schematic & Calculation Sheet` (`#tab-calculator`)

     2. `2. ASME Pipe & Material Tables` (`#tab-database`)

     3. `3. Engineering Help & Hydrotest Guide` (`#tab-help`)

     4. `4. Comparison vs AWWA M11 / ASME Proposal` (`#tab-comparison`) — includes the 10-row v5 decision revision card plus **row 11** for the four selectable M11 harness types (v6). The Help tab carries a `1c. v6 — Four AWWA M11 Harness Types (selectable)` card.

3. **Main Container & KPI Summary Strip (`.container` & `.kpi-grid`):**

   * `.container`: `max-width: 1540px; margin: 18px auto; padding: 0 22px 40px`.

   * `.kpi-grid`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(215px, 1fr)); gap: 12px; margin-bottom: 18px`.

   * **Six** `.kpi-card` tiles with `4px` left status border (`#16a34a` pass, `#dc2626` fail, `#1b365d` neutral):

     1. *Axial Thrust* ($F_t$ in kN, Design vs. Hydrotest vs. Surge)

     2. *Tie-Rod Utilization* ($U_{\text{rod}}\%$, rod count/size, actual vs. allowable MPa)

     3. *Governing Lug & Gusset* ($\max(U_{\text{lug}})$, Bending % & Gusset %)

     4. *W1 / W2 / W3 Weld Groups* ($U_{w1}\% \mid U_{w2}\% \mid U_{w3}\%$)

     5. *AWWA M11 Fillet Weld* ($U_{\text{weld}}\%$, Required mm vs. Selected mm — cross-check)

     6. *Pipe Wall Local Stress* ($U_{\text{pipe}}\%$, $\sigma_{\text{vm}}$ vs. allowable MPa)

4. **Two-Column Asymmetric Workspace Grid (`.workspace-grid`):**

   * Desktop layout: `display: grid; grid-template-columns: 495px 1fr; gap: 18px; align-items: start` (collapses to `1fr` below `1220px`).

   * **Left Column (`.no-print`, `495px` fixed width):**

     * Card header: *"Design Inputs Table"* (`#1b365d` header bar).

     * Full-width quick-action button (`.auto-btn`, `#eff6ff` fill, `#2563eb` text): *"Auto-Size Tie-Rods, Lugs & Gussets for Selected Pipe & PN"*.

     * **4-Column Structured Design Input Table (`table.input-table`):**

       * Columns: `Design Input Parameter (45%)` | `Symbol (15%, monospace centered)` | `Input Value (27%)` | `Unit (13%, centered)`.

       * Editable `<input>` / `<select>` use warm cream (`#fffbeb`); `readonly` fields use `#f1f5f9`.

       * Grouped into 4 section rows (`tr.sec-row`, `#e2e8f0`):

         * **A. Project, Pressure Rating & Load Case:** `Tag`, `PN`, `p`, `Case` (`DESIGN / HYDRO / SURGE / ENVELOPE`), `k_test`, `p_test` (readonly), `Case_fit` (`DEAD_END / BEND_90 / BEND_45 / TEE / BEND_CUSTOM`), `θ` bend angle, `k_bend` (readonly), `k_wh`, `p_surge` (readonly).

         * **B. ASME Pipe Dimensions (B36.10M / B36.19M):** `NPS`, `Sch`, `Do` (readonly), `t`, `De` (FA Gasket Seal Diameter), `A_basis` (`SEAL / OD_M11 / ID`).

         * **C. Component Materials (ASME / ASTM):** `Mat_p`, `Mat_pl`, `Mat_r`, `Mat_n`.

         * **D. Tie-Rod, Lug, Gusset, Weld & Repad Geometry:** `n`, `d_rod`, `ke` (preset select + numeric), `tp`, `Ts`, `X`, `Y`, `W`, `A`, `E`, `e`, `Design` (two `<optgroup>`s: **AWWA M11 four harness types (v6)** = `TYPE_PR_2RING` (default) / `TYPE_PR_1RING` / `TYPE_P_2PLATE` / `TYPE_P_1PLATE`; **Legacy v5 / custom** = `TWO_RING` / `ONE_RING` / `RECT_PLUG_TAPER`), `G_style`, `ng`, `tg`, `hg`, `θ_preset`, `α_g`, `w3 = wg` (W3), `W_bot` (all plates welded to pipe), `w1` (W1), `w2` (W2), `w_sel` (M11 cross-check), `t_pad`.

     * **Hydrotest / Surge Status Banner (`#hydroStatusBanner`):** Green box (`#f0fdf4`) in Design mode previewing Hydrotest utilization, amber (`#fffbeb`, `.test-active`) for Hydrotest / Envelope, and a red surge warning when $k_{\text{wh}} > k_{\text{test}}$.

   * **Right Column (`1fr` fluid width):**

     * **Top Card — Live Engineering Assembly Schematic (`#svgDiagramMount`):**

       * Inline SVG (`viewBox="0 0 650 480"`), **four panels A / B / C / D** (Front or Longitudinal Elevation, Side Elevation, Plan View, Weld/Detail Legend) with live parameters, W1/W2/W3 badges, R12 access holes, the $90^\circ$ gusset-to-plate callout, and the active $k_{\text{bend}}$ / $k_{\text{wh}}$ / $k_{\text{ring}}$ / load case.

       * `renderSchematicSVG(st)` first sets `legacy`, `isRing`, `hasRear`, `isPlate`, `v6`, then selects `const views = (v6 && isPlate) ? (hasRear ? viewsPlateTwo : viewsPlateOne) : (isTwo ? viewsTwo : (isOne ? viewsOne : viewsRect));`. `viewsPlateTwo` / `viewsPlateOne` are **dedicated local-plate drawings** derived from the ring views by count-checked replacements: the end view shows a curved top ARC SEGMENT (path `M 422.1 116.7 A 68 68 0 0 1 549.9 116.7 L 544.3 118.8 A 62 62 0 0 0 427.7 118.8 Z`, pipe OD r=62, plate outer r=68, hidden rear r=76, arc 200°→340°), the solid bottom ring segment is removed, the two-member version shows a dashed hidden rear plate arc, the plan view plates are shortened to the top half (height 108→54) with the lower gusset removed, and all ring wording is replaced by plate wording. The schematic badge, panel A title and Panel D W1/W2 labels (`${isPlate ? 'plate' : 'plate/ring'}`, `${isPlate ? 'gusset' : 'gusset/back'}`) switch accordingly. Panel D was re-spaced so the added v6 `memberName | k_circ | L_member` line does not collide with neighbouring lines.

     * **Bottom Card — Detailed Engineering Calculation Sheet (`table.calc-table`):**

       * **6-Column Layout:** `Calculation Parameter (27%)` | `Symbol (9%, monospace centered)` | `Applicable Calculation Formula (28%, #eef2f6 monospace cell)` | `Result (11%, right-aligned tabular-nums)` | `Unit (7%, centered)` | `Engineering Basis / Status (18%)`.

       * Separated by **7** light-blue section banners (`tr.section-banner`, `#dbeafe`): (1) load case / fitting factor / thrust area / tie-rod, (2) lug plate, (3) gusset mechanics — v6 adds *Member Family*, *Rear Member Present*, *Effective Circumferential Width* and *Circumferential Load Factor* rows, (4) W1/W2/W3 weld groups, (5) M11 empirical cross-check (ring vs plate weld-length basis), (6) pipe shell stress ($L_{\text{member}}$ width), (7) engineering advisories (*v5 DECISIONS + v6 FOUR HARNESS TYPES*) — ending with color-coded `PASS (XX%)` / `FAIL (XX%)` badges.

### 6.4 Embedded Lookup Data Structures

To reproduce the calculator state identically, include the three JavaScript lookup constants:

* `ASME_PIPES`: 24 pipe sizes from `NPS 2" (DN50, Do=60.3 mm)` through `NPS 80" (DN2000, Do=2032.0 mm)` storing `{ nps, dn, do, t10s, t40s, t80s }`.

* `METRIC_RODS`: 15 metric coarse thread sizes (`M12` through `M64`) storing `{ label, d, at }` where `at` is tensile stress area in $\text{mm}^2$ (`M12=84.3`, `M16=157.0`, `M20=245.0`, `M24=353.0`, `M27=459.0`, `M30=561.0`, `M33=694.0`, `M36=817.0`, `M39=976.0`, `M42=1120.0`, `M45=1306.0`, `M48=1473.0`, `M52=1758.0`, `M56=2030.0`, `M64=2676.0`).

* `MAT_DB`: Material properties object keyed by `pipe`, `plate`, `rod`, and `nut` for `SS316`, `SS316L`, and `CS`.

* **Default Sample Preset (`loadSampleTP8DN100()`):** Tag `TP8DN100-FA-01`, `PN10`, $p = 8\text{ bar}$, `DESIGN` case ($k_{\text{test}} = 1.50$, $p_{\text{test}} = 12.0\text{ bar}$), `DEAD_END` fitting ($k_{\text{bend}} = 1.000$), $k_{\text{wh}} = 1.00$ ($p_{\text{surge}} = 8.0\text{ bar}$), thrust basis `SEAL`, `NPS 4" (DN100)`, `Sch 10S` ($D_o = 114.3\text{ mm}, t = 3.05\text{ mm}, D_e = 108.2\text{ mm}$), all `SS316` materials, $n = 2$ rods (`M16`), $k_e = 1.10$ (preset `1.10`), $t_p = 10\text{ mm}, T_s = 10\text{ mm}, X = 103\text{ mm}, Y = 114\text{ mm}, W = 28\text{ mm}, A = 86\text{ mm}, E = 77.85\text{ mm}, e = 30\text{ mm}$, design **`TYPE_PR_2RING`** (v6 default, family `CONTINUOUS_RING`, $L_{\text{member}} = \pi D_o/n = 179.5\text{ mm}$, $k_{\text{circ}} = 0.85$, $k_{\text{ring}} = 1.00$), $n_g = 2, t_g = 8\text{ mm}, h_g = 65\text{ mm}, \alpha_g = 15^\circ$ (gusset style `STANDARD`), all plates welded to pipe (`W_bot = 1`), $w_1 = w_2 = w_3 = 6\text{ mm}$, $w_{\text{sel}} = 6\text{ mm}$, $t_{\text{pad}} = 0\text{ mm}$. With these defaults $A_{\text{eff}} = 9194.8\text{ mm}^2$, $F_t = 7356\text{ N}$ and $T_{\text{rod}} = 4046\text{ N}$ are common to all four types; only the member response changes.

### 6.5 Final Calculation Report Export Mechanisms

The page provides **two built-in export workflows** for formal engineering documentation:

1. **Standalone Self-Contained HTML Report Export (`exportStandaloneReportHTML()`):**

   * **Trigger:** Clicking **"Export Sample Report (.html)"** in the header bar.

   * **Assembly Process:**

     1. Reads `latestCalcState` (Line/Tag ID, active governing load case, ISO date `YYYY-MM-DD`, plus the v5 inputs: thrust basis, fitting case, $k_{\text{bend}}$, $k_{\text{wh}}$, $p_{\text{surge}}$, design type, W1/W2/W3 legs) and the **v6** row `['v6 Member Family / Circumferential Basis', 'Family / k_circ / L_member', memberName / kCirc / L_member, '— / — / mm']`.

     2. Builds a static, 4-column **Design Input Parameter Summary Table** (`Design Input Parameter | Symbol | Specified Value | Unit`) from current input values, including the v5 fields and the v6 family row.

     3. Clones the rendered SVG schematic (`#svgDiagramMount.innerHTML`) and the complete 6-column calculation table (`#mainCalcTable.outerHTML`) with `PASS`/`FAIL` badges.

     4. Wraps the header, input summary table, schematic box, calculation sheet, and a **3-column Engineering Sign-Off Block** (*Prepared By*, *Checked By*, *Approved By*) into a clean HTML5 string with self-contained print-optimized CSS.

     5. Instantiates `new Blob([reportDoc], { type: 'text/html;charset=utf-8' })`, creates an object URL, and triggers a client-side download named `Calculation_Report_<Tag>.html`.

2. **Direct Print / Vector PDF Report Generation (`window.print()`):**

   * **Trigger:** Clicking **"Print / Save PDF Report"** in the header bar (`Ctrl+P` / `Cmd+P`).

   * **CSS `@media print` Rules:**

     * Hides `.app-header`, `.nav-tabs`, and `.no-print` (the left input column).

     * Displays `.print-header-banner` with `#printMetaSubtitle` (Tag, NPS/DN, OD, wall thickness, and active load case).

     * Collapses `.workspace-grid` to `display: block`, strips box shadows, sets clean `1px solid #94a3b8` card borders, and applies `page-break-inside: avoid` so the schematic and calculation tables print cleanly as vector graphics to PDF.

## 7. v4 $\to$ v5 $\to$ v6 Revision History (Change Log)

**Status:** Implemented and validated. **Effective deliverable:** `ASME_Harness_Lug_Calculator-v6.html`. Prior baseline files (`ASME_Harness_Lug_Calculator-v4.html`, `v4-updated.html` and `v5.html`) are retained unchanged. **§1–§6 of this workplan are revised in place to the v6 model** so the document is self-consistent with the current calculator. §7.1–7.3 archive the v4→v5 changes; §7.4 records the v5→v6 four-harness-type upgrade.

### 7.1 Revision Scope, Provenance & Archived v4 Equations

* **Standard Edition:** Section 1 now cites **AWWA Manual M11 (5th ed.)** (thrust in Ch. 8: $T = 2pA\sin(\theta/2)$, $A$ on pipe OD, $p$ at test pressure; harness details in Ch. 7, Fig. 7-25, Table 7-3 / 7-4, Appendix B). The 4th-edition citation (`Ch. 13 / Type-P Harness, pp. 141–142`) is archived here as historical provenance only.

* **Sections Revised in Place:** §1 (code table + edition note), §2 (scope / 4 consolidated designs & 6 workstreams), §3 (four-design consolidation & calculation impact + design philosophy), §4 (Steps 1, 3, 4, 5 + new Step 6 + compliance notes), §5 (checklist), §6 (file name, tabs, KPIs, inputs, schematic, preset, export).

* **Archived v4 Equations (Superseded — Do Not Use for Current Calculation):**

  ```
  v4 Step 1:  A_eff = π·De²/4 ;  F_t = P·A_eff                       (dead end only, no bend factor)
  v4 Step 3:  L_gus = (A − tp − Ts) + 0.5·hg·tanαg
              F_gus = [F_lug·E /(hg·cosαg·ng)] · (0.85 + 0.15·cosαg)  (applied to ALL designs)
  v4 Step 3:  τ_bot,p = F_lug /[2·0.707·w_sel·L_bot]                 (single weld leg)
  v4 Step 4:  p_psi = p_bar · 14.5038                                 (no k_bend)
  v4 cases:   DESIGN / HYDRO / ENVELOPE only                          (no surge case)
  ```

### 7.2 Decision-to-Implementation Map (The 10 Agreed Points)

| \# | Agreed Decision | v5 Implementation (Input `id` $\to$ Engine $\to$ Sheet / Sketch) | v4 Baseline (Revised in §1–§6) |
| ----- | ----- | ----- | ----- |
| **1** | Thrust force must consider the **flange adaptor seal diameter** | `inDe` relabelled *"FA Gasket Seal Diameter (thrust basis)"* (default `108.2 mm`). New `inThrustBasis` select: `SEAL` (default, $\pi D_e^2/4$), `OD_M11` ($\pi D_o^2/4$, AWWA M11 Ch. 8), `ID` ($\pi(D_o-2t)^2/4$). Engine computes $A_{\text{seal}}, A_{OD}, A_{ID}$ and picks $A_{\text{eff}}$; sheet prints all three plus $F_{t,\text{dead\_od}}$ (M11 Table 7-3 basis). If the gasket seals on the pipe OD, set $D_e = D_o$. | §4 Step 1 single $A_{\text{eff}} = \pi D_e^2/4$. |
| **2** | Bend factor per review; sheet must let user select the case | New `inFittingCase` (`DEAD_END`, `BEND_90`, `BEND_45`, `TEE`, `BEND_CUSTOM`) + `inBendAngle` + readonly `inBendFactor`. `computeKBend()` returns $2\sin(\theta/2)$ ($90^\circ \to 1.414$, $45^\circ \to 0.765$, dead end/tee $\to 1.000$). $F_t = P \cdot A_{\text{eff}} \cdot k_{\text{bend}}$. | §4 Step 1 $F_t = P \cdot A_{\text{eff}}$ (dead-end only). |
| **3** | Hydrotest = potential highest pressure; water hammer bounded by default, user uplift allowed | `inKwh` (default `1.00`) and readonly `inPsurge`. $p_{\text{test}} = k_{\text{test}} \cdot p$, $p_{\text{surge}} = k_{\text{wh}} \cdot p$. `inLoadCase` gains `SURGE`; `recalculate()` evaluates `resSurge` and `ENVELOPE` covers **Design / Hydrotest / Surge**. `#hydroStatusBanner` states surge is bounded when $k_{\text{wh}} \le k_{\text{test}}$ and turns red when $k_{\text{wh}} > k_{\text{test}}$. | §3.2 two-case hierarchy (`DESIGN / HYDRO / ENVELOPE`). |
| **4** | Load Distribution Factor **selectable, default** $1.10$ | New `inKePreset` (`1.00 / 1.05 / 1.10 / 1.15 / 1.20 / 1.25 / CUSTOM`, default `1.10`) paired with `inKe` numeric in two-way sync. | §3.2 free-entry $k_e$. |
| **5** | Sketch & engine must cover **three** configurations | New `inDesignType` (`TWO_RING`, `ONE_RING`, `RECT_PLUG_TAPER` default). `renderSchematicSVG(st)` branches `viewsTwo / viewsOne / viewsRect`; engine `isTwo / isOne / isRect` drives $T_{s,\text{eff}}$, $\text{effSpan}$, $L_{\text{gus}}$, $k_{\text{ring}}$, and weld lengths. | Single `RECT_PLUG_TAPER` configuration. |
| **6** | Gusset mechanics must be **design-dependent** | `RECT_PLUG_TAPER`: weld force couple ($F_{\text{gus}} = (F_{\text{lug}} E)/(L_{\text{gus}} n_g) \cdot k_{\text{ring}}$), removing `braceFactor`. `TWO_RING`: inclined strut (`braceFactor` retained, $k_{\text{ring}} = 1.00$). `ONE_RING`: inclined strut with $T_{s,\text{eff}} = 0$, $k_{\text{ring}} = 1.25$. | §4 Step 3 `braceFactor` applied to all designs. |
| **7** | **All plates welded to the pipe** | `inWeldBotPipe` default `YES`. W1/W2/W3 effective lengths include every plate ($L_{w1} = X + t_p$, $L_{w2} = Y + T_{s,\text{eff}}$ for two-ring or $n_g L_{\text{gus}}$ otherwise, $L_{w3} = n_g h_g$ for two-ring or $h_g$ otherwise). R12 weld-access holes prevent a three-weld intersection (ASCE 2024). | §4 Step 3 optional $W_{\text{bot}}$. |
| **8** | Split welds into W1/W2/W3 and add local stress advisory | Single $w_{\text{sel}}$ split into **W1** (`inW1`), **W2** (`inW2`), **W3** (`inWg`); $U_{\text{weld\_groups}} = \max(U_{w1}, U_{w2}, U_{w3})$ added to KPI strip and sheet. $D_o/t > 40$ emits WRC 107/297 / FEA / ASME VIII-2 Ann. 4-1 ($P_L, P_b, Q$ at $1.5S / 3S$) advisory. | §4 Step 3/4 single $w_{\text{sel}}$; five KPI cards $\to$ **six**. |
| **9** | Include the **bend factor** in the thrust path | $k_{\text{bend}}$ applied to $F_t$, to the M11 empirical weld via $p_{\text{psi}} = p_{\text{bar}} \cdot 14.5038 \cdot k_{\text{bend}}$, and exposed as $F_{t,\text{table}} = F_{t,\text{dead\_od}} \cdot k_{\text{bend}}$ with dead-end caveat. | §4 Step 1 / Step 4 (no bend term). |
| **10** | Merge the M11 calculation model as an independent cross-check | M11 Type-P $M_r, f_b, f_v, f_{r,\text{back}}, t_b, t_f, U_{\text{weld}}$ retained **alongside** W1/W2/W3 group checks, with $p_{\text{psi}}$ multiplied by $k_{\text{bend}}$. Comparison tab carries the 10-row v5 revision card. | §4 Step 4 as sole weld check; three tabs $\to$ **four**. |

### 7.3 Validation Evidence (v5 Variants)

Headless-browser DOM/SVG verification and Node JS syntax validation across four test variants confirm full rendering (`SVG populated: True`, `KPI cards: True`, `calc rows: True`, `SVG XML: VALID`, `JS SYNTAX OK`):

| Variant | Configuration | $k_{\text{bend}}$ | $A_{\text{eff}}$ ($\text{mm}^2$) | $F_t$ ($\text{N}$) | Table 7-3 $\times k$ ($\text{kN}$) | Case Badge | $U_{wg}$ | Sketch Panel A |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| `v5_default` | `RECT` / `DEAD_END` / $k_{\text{wh}}=1.00$ / `DESIGN` | $1.000$ | $9194.8$ | $7356$ | $8.21$ | Design ($8.0\text{ bar}$, $k_{\text{occ}}=1.00$) | $0.05$ | Front Elevation |
| `v5_tworing_bend90` | `TWO_RING` / `BEND_90` / `OD_M11` / `ENVELOPE` | $1.414$ | $10260.8$ | $17413$ | $17.41$ | Envelope — Hydrotest governs | $0.06$ | Longitudinal Elevation |
| `v5_onering_surge` | `ONE_RING` / custom $90^\circ$ / $k_{\text{wh}}=1.80$ / `SURGE` | $1.414$ | $9194.8$ | $18725$ | $20.90$ | Water Hammer / Surge ($14.4\text{ bar}$) | $0.13$ | Longitudinal Elevation |
| `v5_rect_ke` | `RECT` / `BEND_45` / $k_e=1.25$ / `HYDRO` | $0.765$ | $9194.8$ | $8445$ | $9.42$ | Hydrotest ($12.0\text{ bar}$, $k_{\text{occ}}=1.33$) | $0.05$ | Front Elevation |

### 7.4 v5 $\to$ v6: Four Selectable AWWA M11 Harness Types

**Motivation (user review):** The v5 `TWO_RING` branch was labelled "AWWA M11 Type-P" but the M11 plan drawing shows the **two continuous-ring** arrangement as Type RR / "Type PR" in the user's terminology, while Type P is a **front plate plus a local rear plate**; v5 also had no `isRing / isPlate` axis, so a Type PR two-ring and a Type P two-plate harness returned identical numbers. v6 separates the two axes and makes every type calculation-distinct.

| \# | v6 Change | Implementation (input `id` $\to$ engine $\to$ sheet / sketch) | v5 Baseline |
| ----- | ----- | ----- | ----- |
| **11** | Four M11 types selectable on **two axes** | `inDesignType` becomes two `<optgroup>`s: `TYPE_PR_2RING` (default) / `TYPE_PR_1RING` / `TYPE_P_2PLATE` / `TYPE_P_1PLATE`, plus `Legacy v5 / custom` (`TWO_RING` / `ONE_RING` / `RECT_PLUG_TAPER`). Engine adds `legacy / v6 / isRing / isPlate / hasRear / isRectLegacy`. | Three branches, `isTwo / isOne / isRect` only. |
| **12** | Circumferential load family | $L_{\text{member}} = \pi D_o/n$ (ring) vs. $X$ (plate, legacy); $k_{\text{circ}} = 0.85$ / $1.15$ / $1.00$ (legacy); $k_{\text{ring}} = 1.25$ single ring, $1.40$ single local plate. Multiplies $F_{\text{gus}}$, $F_{\text{couple}}$, $M_{\text{over}}$, $M_{\text{lug,pipe}}$. | No family axis; $L_{\text{member}} = X$, $k_{\text{circ}}$ absent. |
| **13** | M11 weld-length & shell-width basis | Ring: $b_{\text{back}} = \pi D_{o,\text{in}}/2$, $w_{\text{weld}} = \pi D_{o,\text{in}}$; plate/legacy: $Y_{\text{in}}$ and $X_{\text{in}}+Y_{\text{in}}$. $\sigma_{\text{shell}}$ denominator $L_{\text{member}}$ (v6) vs. $A$ (legacy). Local plates force a WRC/FEA + $t_{\text{pad}}>0$ advisory. | Always $X+Y$ and $A$. |
| **14** | Dedicated local-plate three-view schematics | `viewsPlateTwo` / `viewsPlateOne` with top ARC segment, no bottom ring, dashed hidden rear plate for two-member, top-half-only plan plates, plate wording throughout; `v6 && isPlate` selects them. | Type P reused ring drawing (`viewsTwo` / `viewsOne`) with contradictory "ring" labels. |

**Archived v5 equations superseded by v6 for the four M11 types (legacy branches retain them):**

```
v5 Step 3:  L_w1 = X + tp ;  L_w2 = Y + Ts ;  F_gus ... * k_ring        (no k_circ / family)
v5 Step 4:  f_b = Mr /[2·Y_in·(A_in − Ts_in/2)] ;  f_v .../[8000·(X_in+Y_in)·NL]
v5 Step 5:  σ_shell = 1.5·F_lug·E·k_ring /[A·(t+t_pad)²]                (width = A)
v5 sketch:  viewsTwo / viewsOne reused for all two/one designs
```

**Validation Evidence (v6, DN100 default inputs):**

Headless-browser DOM/SVG verification, `node --check`, four-variant axis-differentiation and a three-branch v5-vs-v6 legacy regression all pass: 7 variants with no JS error, valid SVG XML, KPI/calculation rows present; all four `(L_member, k_circ, F_gus, σ_shell)` signatures distinct; ring↔plate 9/9 and 8/9 watched values differ, two↔one 4/9 each; legacy branches 61 calculation-sheet rows with **0 numeric differences** (only the descriptive *Gusset Mechanical Model* label reworded).

| Variant | $L_{\text{member}}$ (mm) | $k_{\text{circ}}$ | $F_{\text{gus}}$ (N) | $\sigma_{\text{shell}}$ (MPa) | $A_{\text{eff}}$ / $F_t$ (shared) | Sketch family |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| `TYPE_PR_2RING` | $179.5$ | $0.85$ | $2121$ | $240.4$ | $9194.8\text{ mm}^2$ / $7356\text{ N}$ | Ring (`viewsTwo`) |
| `TYPE_PR_1RING` | $179.5$ | $0.85$ | $2651$ | $300.5$ | shared | Ring (`viewsOne`) |
| `TYPE_P_2PLATE` | $103.0$ | $1.15$ | $2870$ | $567.0$ | shared | **`viewsPlateTwo`** (top arc + hidden rear plate) |
| `TYPE_P_1PLATE` | $103.0$ | $1.15$ | $4018$ | $793.8$ | shared | **`viewsPlateOne`** (single top arc) |

A common input failure mode during development is also recorded for reproduction: the schematic scope must define both `isPlate` and `v6` (`const v6 = !legacy;`); omitting `v6` while using `v6 && isPlate` in the selector passes `node --check` but throws `ReferenceError: v6 is not defined` at runtime — the headless DOM title (`ERR:…`) is the required detection method, not syntax checking alone.