# MBR Tank Bottom-Baffle Stream Pressure & Jet Impingement Calculator — Workplan

## 1. Project Objective & Scope
Develop a **standalone, single-file interactive HTML5 engineering tool** (`mbr_baffle_calculator.html`) to perform preliminary hydraulic screening and 3D visualization for a concrete Membrane Bioreactor (MBR) tank with:
- Bottom inlet and bottom outlet openings (narrower than tank width $W$).
- A **floor-anchored, partial-width baffle plate** positioned in front of the first membrane cassette ($W_b < W$).
- Multiple submerged membrane cassettes arranged in series with coarse-bubble aeration diffusers below.

### Overall Hydraulic Profile Scope (Design Basis Clarification)
- **Covered (Local Screening Only):** Continuity velocities through fixed inlet/outlet ports, first-order equal-loss flow split around a partial-width floor baffle, submerged jet decay toward Cassette 1, Bernoulli dynamic/stagnation pressure ($q$), and lateral frame drag force ($F_{\text{lat}}$).
- **Not Covered:** Upstream feed-channel backwater, submerged/free-discharge weir control curves, iterative HGL/EGL closure across the full treatment train, and two-phase multiphase CFD pressure fields.
- **Boundary Input Assumption:** Fixed water depth ($H_w$), inlet size ($W_{\text{in}} \times H_{\text{in}}$), and outlet size ($W_{\text{out}} \times H_{\text{out}}$) are treated as **boundary inputs** for local jet/pressure screening. A separate overall hydraulic profile check is required to confirm no upstream surcharging or outlet throttling.

---

## 2. Application Architecture & UI Layout
Single self-contained HTML file (HTML5, CSS3, SVG, and vanilla JavaScript — zero external dependencies or build steps):
1. **Sticky Title Bar (Top):** Tool title, live geometry/flow summary badge, and screening status badge (`PASS` / `CAUTION` / `CHECK`).
2. **Sticky Sub-Menu Bar (Below Title Bar):**
   - Left panel toggle (`☰ Parameters`).
   - 3D camera presets (`Isometric`, `Front Section`, `Side Elevation`, `Top Plan`, `Reset Camera`).
   - Layer toggles (`Water`, `Streams`, `Aeration`, `Near Walls` cutaway).
   - 3D Dimension label density (`All Labels` / `Key Only` / `Off`).
   - Animation controls (`Play / Pause`, speed selector `0.5× / 1× / 2×`).
   - Utility actions (`↺ Defaults`, `🖨 Print / Export`).
3. **Left Collapsible Parameter Panel:** Sliders + numeric inputs synced in real time to both the 3D SVG model and the calculation sheet.
4. **Main Content Area (Right):**
   - **Interactive 3D SVG Canvas:** Complete 4-wall + floor concrete tank, bottom inlet/outlet ports, partial-width baffle, membrane cassettes, diffusers, animated streamlines, aeration bubbles, velocity legend, and zoom buttons.
   - **KPI Summary Strip:** Quick readout of crest jet velocity/pressure, side-bypass jet velocity/pressure, governing lateral force on Cassette 1, and flow split percentage.
   - **Step-by-Step Calculation Sheet:** Structured table showing Parameter, Symbol, Formula & Substituted Values, Result, and Engineering Reference/Assumption Notes.

---

## 3. Design Parameter Inputs (Left Panel)
| Category | Parameters | Notes |
| :--- | :--- | :--- |
| **1. Tank Geometry** | Length ($L$), Width ($W$), Water Depth ($H_w$), Wall Thickness ($t_w$) | Fixed $H_w$ defines the screening free surface. |
| **2. Bottom Inlet & Outlet** | Inlet Width/Height/Invert ($W_{\text{in}}, H_{\text{in}}, z_{\text{in}}$); Outlet Width/Height/Invert ($W_{\text{out}}, H_{\text{out}}, z_{\text{out}}$) | Constrained so openings stay within $W$ and $H_w$. |
| **3. Bottom Baffle Plate** | Width ($W_b$), Height ($h_b$), Thickness ($t_b$), Distance from Inlet Wall ($x_b$), Lateral Offset ($\Delta y$) | Auto-computes clear side bypass gap $W_{\text{gap}} = W - W_b$ (Left & Right). |
| **4. Membrane Cassettes** | Count ($N$), Stand-off Distance from Baffle to C1 ($x$), Width ($W_c$), Depth ($D_c$), Height ($H_c$), Spacing ($s$), Bottom Clearance ($c$) | Dynamically repositions racks and checks tank fit. |
| **5. Hydraulics & Screening** | Peak Inflow incl. RAS ($Q_{\text{peak}}$), MLSS Density ($\rho$), Jet Decay Factor ($K$), Drag Coefficient ($C_d$), OEM Velocity Limit ($v_{\text{lim}}$) | $K$ is flagged as an adjustable heuristic screening factor, not a fixed code constant. |

---

## 4. Hydraulic Calculation Methodology (Step-by-Step Sheet)
1. **Inlet & Outlet Port Continuity Check:**
   $$v_{\text{in}} = \frac{Q_{\text{peak}}}{W_{\text{in}} \cdot H_{\text{in}}}, \qquad v_{\text{out}} = \frac{Q_{\text{peak}}}{W_{\text{out}} \cdot H_{\text{out}}}$$
2. **Effective Flow Areas at Baffle Plane (Partial-Width):**
   - Over-crest open area: $A_{\text{crest}} = (H_w - h_b) \cdot W_b$
   - Combined side-bypass area: $A_{\text{side}} = H_w \cdot (W - W_b)$
   - Total open area: $A_{\text{total}} = A_{\text{crest}} + A_{\text{side}}$
3. **First-Order Flow Split Estimate (Equal-Loss Screening):**
   - $Q_{\text{crest}} = (A_{\text{crest}} / A_{\text{total}}) \cdot Q_{\text{peak}}$
   - $Q_{\text{side}} = (A_{\text{side}} / A_{\text{total}}) \cdot Q_{\text{peak}}$
4. **Initial Velocities at Baffle Plane:**
   - $v_{\text{crest},0} = Q_{\text{crest}} / A_{\text{crest}}$
   - $v_{\text{side},0} = Q_{\text{side}} / A_{\text{side}}$
5. **Submerged Jet Velocity Decay at Cassette 1 (Stand-off $x$):**
   - Based on classical 2D turbulent jet $x^{-1/2}$ momentum-flux scaling (bounded by initial velocity $v_0$):
     $$v_{\text{crest}}(x) = \min\!\left(v_{\text{crest},0},\; v_{\text{crest},0}\cdot(0.35 K)\sqrt{\frac{h_b}{x}}\right)$$
     $$v_{\text{side}}(x) = \min\!\left(v_{\text{side},0},\; v_{\text{side},0}\cdot(0.35 K)\sqrt{\frac{w_{\text{gap}}}{x}}\right)$$
   - *Note:* Classical $x^{-1/2}$ scaling is an unbounded-jet screening check. Confinement, concrete walls, and coarse-bubble aeration modify real decay—verify final sizing in 3D CFD.
6. **Dynamic / Stagnation Pressure (Bernoulli):**
   $$q = \frac{1}{2}\rho \, v(x)^2 \quad (\text{reported in Pa, kPa, and mm H}_2\text{O})$$
7. **Lateral Impact Force on Cassette 1 Frame:**
   $$F_{\text{lat}} = C_d \cdot q \cdot A_{\text{proj}}$$
8. **Screening Summary & Reference Notes:**
   - `PASS`: $v_{\text{gov}} \le 0.8\,v_{\text{lim}}$
   - `CAUTION`: $0.8\,v_{\text{lim}} < v_{\text{gov}} \le v_{\text{lim}}$
   - `CHECK`: $v_{\text{gov}} > v_{\text{lim}}$

---

## 5. 3D SVG Modeling & Dynamic Stream Visualization
- **Projection Engine:** Custom pure-JS 3D-to-2D perspective projection with Painter's algorithm depth sorting (no WebGL or external libraries).
- **Camera Controls:** Left-drag to rotate (yaw/pitch), Right-drag / Shift+drag to pan, Mouse wheel or `+` / `−` buttons to zoom.
- **Complete Concrete Tank:** All 4 walls + floor slab rendered; camera-facing near wall(s) dynamically switch to translucent cutaway mode (toggleable via **Near Walls**).
- **3D Dimension Callouts:** Extension-line callouts for `L`, `W`, `H_w`, `W_in × H_in`, `W_out × H_out`, `W_b × h_b`, `x_b`, side gap, stand-off `x`, bottom clearance `c`, and cassette spacing `s`.
- **Kinematic Stream Simulation (Not CFD):**
  - Central streamlines deflecting upward over the baffle crest toward Cassette 1.
  - Flanking streamlines curving around the left and right side bypass gaps.
  - Velocity-linked color mapping (`blue` → `cyan` → `amber` → `red`).
  - Rising coarse-bubble aeration plumes beneath each cassette diffuser header.

---

## 6. Known Issue & Next Action Checklist
- [ ] **Fix missing animated stream & bubble rendering in `mbr_baffle_calculator.html`:** The `renderScene()` function currently has a placeholder comment where the animated streamline `<path>` / moving particle `<circle>` elements and rising aeration bubble `<circle>` elements need to be injected into `svgHtml` using `animPhase`.
- [ ] **Verify Console & Controls:** Confirm zero JS runtime errors on load, slider updates, view preset switches, and `Play / Pause` / `Speed` changes.
- [ ] **Design Review Sign-Off:** Validate with project-specific peak flow (incl. RAS), MLSS density, OEM velocity/load limits, and follow up with 3D two-phase CFD (porous-media cassettes + coarse-bubble aeration) before final construction issue.