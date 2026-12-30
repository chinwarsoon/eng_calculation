# Engineering Management System UI Design Specification
**EMS-UI-001** · Revision 1.186 · 2026-12-22 · Document Control

<a id="document-control"></a>
## 0. Document control

<a id="revision-history"></a>
### 0.1 Revision history

<a id="table-0-1"></a> **Table 0-1 · Revision history**

| Revision | Date | Author | Summary |
|---|---|---|---|
| 1.186 | 2026-12-22 | Codex | Align document structure and define review access states. |
| 1.185 | 2026-12-22 | Codex | Specify numbered navigation and permanent references. |
| 1.184 | 2026-12-22 | Codex | Define sticky navigation, section selection and local search in the generated workplan reference. |
| 1.183 | 2026-12-21 | Codex | Define contextual counts and quiet table feedback for System 0.31 and Workplan 0.33. |
| 1.182 | 2026-12-21 | Codex | Group primary links by user task and define responsive headings for System 0.30 and Workplan 0.32. |
| 1.181 | 2026-12-21 | Codex | Identify System 0.29, Workplan 0.31 and the verified P7.22 plan. |
| 1.180 | 2026-12-21 | Codex | Define sidebar icons, compact desktop navigation, mobile drawers and UI-12 tests. |
| 1.179 | 2026-12-21 | Codex | Identify System 0.28, Workplan 0.30 and the verified P7.21 plan. |
| 1.178 | 2026-12-21 | Codex | Document the menu bar, one scoped search field, record matching and UI-11 checks. |
| 1.177 | 2026-12-21 | Codex | Identify System 0.27, Workplan 0.29 and the P7.20 evidence. |
| 1.176 | 2026-12-21 | Codex | Define card and list selection, category navigation and full-height panels. |
| 1.175 | 2026-12-20 | Codex | Consolidate the Activities table and keep words intact in table headings. |
| 1.174 | 2026-12-20 | Codex | Match the VR and SA legend badges and accessible labels to the map. |
| 1.173 | 2026-12-20 | Codex | Keep Stage as a Map focus control and remove path-type filters. |
| 1.172 | 2026-12-20 | Codex | Record schema 4 graph publication, viewer projection and typed record addresses. |
| 1.171 | 2026-12-20 | Codex | Define section-level borders and bulleted inspector details. |
| 1.170 | 2026-12-20 | Codex | Record the P7.14 viewer revisions and verified presentation. |
| 1.169 | 2026-12-20 | Codex | Give each right inspector detail its own bordered block. |
| 1.168 | 2026-12-20 | Codex | Define SVG map fills and text hierarchy for P7.14. |
| 1.167 | 2026-12-20 | Codex | Approve direct map selection in the inspector and path chips that partly cover their own line. |
| 1.166 | 2026-12-20 | Codex | Record the verified viewer editions and the versioned workflow numbering. |
| 1.165 | 2026-12-20 | Codex | Define the eleven execution workflows, VR and SA at gates, phase controls and issue-specific navigation. |
| 1.164 | 2026-12-20 | Codex | Define selectable project phases and JSON-backed phase overviews. |
| 1.163 | 2026-12-19 | Codex | Define a shared compact hero for every map selection in the right inspector. |
| 1.162 | 2026-12-19 | Codex | Make the G4 right turn and lower construction lane distinct at desktop Fit. |
| 1.161 | 2026-12-19 | Codex | Confirm four project phases and protect map labels from connectors and chips. |
| 1.160 | 2026-12-19 | Codex | Define main route strokes, cross-link chips and proportional SVG arrowheads. |
| 1.159 | 2026-12-19 | Codex | Standardize record lists, labels and status in the shared inspector. |
| 1.158 | 2026-12-19 | Codex | Approve in-map viewport buttons, a three-item legend and path filters. |
| 1.157 | 2026-12-19 | Codex | Approve the shared center stage, contextual menu bar and toggleable inspector for every current menu in both viewers. |
| 1.156 | 2026-12-19 | Codex | Approve the compact SVG, route tree, single-column details and collapsible workflow filters. |
| 1.155 | 2026-12-19 | Codex | Adopt the v0.6 project map and its work-package release rule. |
| 1.154 | 2026-12-19 | Codex | Put the existing overview introduction under the active title for every menu. |
| 1.153 | 2026-12-19 | Codex | Apply single visible titles across menus and define the published workflow confirmation state. |
| 1.152 | 2026-12-19 | Codex | Define the Engineering workflow title, instruction and design status in both viewers. |
| 1.151 | 2026-12-18 | Codex | Approve the Activities index and extend compact headings to all hero panels. |
| 1.150 | 2026-12-18 | Codex | Define the compact heading for top-level views. |
| 1.149 | 2026-12-18 | Codex | Record the proposed SVG workflow map, linked details and Activities and Gates navigation. |
| 1.148 | 2026-12-18 | Codex | Apply authoring and issued-data contracts and data-driven decision and navigation displays. |
| 1.147 | 2026-12-18 | Codex | Extend the schema-driven content rule to all EMS views. |
| 1.146 | 2026-12-18 | Codex | Identify the WF07 pilot viewers and implementation record. |
| 1.145 | 2026-12-17 | Codex | Link the pilot revision with confirmed project authorities. |
| 1.144 | 2026-12-17 | Codex | Define configurable workflow routes, decision evidence and navigation for the WF07 pilot. |
| 1.143 | 2026-12-17 | Codex | Identify the verified viewer revisions for reader-entry requirements. |
| 1.142 | 2026-12-17 | Codex | Define the non-modal reader startup and Data Management menu for I024. |
| 1.141 | 2026-12-16 | Codex | Record the implemented browser publisher and the issued-data handoff. |
| 1.140 | 2026-12-16 | Codex | Specify the planned offline Excel publisher, log intake and publication validation. |
| 1.139 | 2026-12-16 | Codex | Adopt Mode A2 for both pages. Verify local data selection, validation and recovery. |
| 1.138 | 2026-12-16 | Codex | Update active briefing and planning references. |
| 1.137 | 2026-12-16 | Codex | Update links to the current planning baseline. |
| 1.136 | 2026-12-16 | Codex | Align the briefing baseline with workplan v0.11. |
| 1.135 | 2026-12-16 | Codex | Align the briefing baseline with workplan v0.10. |
| 1.134 | 2026-12-16 | Codex | Align the briefing baseline with workplan v0.9. |
| 1.133 | 2026-12-16 | Codex | Align the briefing baseline and activity relationship count. |
| 1.132 | 2026-12-16 | Codex | Align briefing content and activity link totals with the confirmed planning basis. |
| 1.131 | 2026-12-16 | Codex | Open the workplan on the Master Tracker and link task details to the decision and evidence records. |
| 1.130 | 2026-12-16 | Codex | Define the pre-mobilisation editions, review requests, concurrent revisions and simulated issue tests. |
| 1.129 | 2026-12-15 | Codex | Use the EMS specification filename and align archive links. |
| 1.128 | 2026-12-15 | Codex | First EMS edition. Define two standalone pages, linked files, workflow navigation and acceptance tests. |
| [1.127](archive/Dashboard-UI-Design-Spec-rev-1.127.md) | 2026-12-09 | Codex | Imported dashboard reference. The snapshot contains its full revision history. |

<a id="contents-index"></a>
### 0.2 Index of contents

- [0. Document control](#document-control)
  - [0.1 Revision history](#revision-history)
  - [0.2 Index of contents](#contents-index)
- [1. Scope and authority](#scope)
- [2. Navigation and engineering relationships](#workflow)
  - [2.1 The project route](#21-the-project-route)
    - [2.1.1 Configurable workflow routes](#configured-workflows)
    - [2.1.2 SVG workflow map and linked details](#workflow-map-design)
    - [2.1.3 P7.13 · Integrated gate and phase controls](#integrated-controls)
  - [2.2 Decision rules](#22-decision-rules)
- [3. Application layout](#layout)
  - [3.1 Shared shell](#31-shared-shell)
    - [3.1.3 Inspector record lists](#shared-menu-workspace)
    - [3.1.4 Bordered inspector details](#inspector-detail-borders)
    - [3.1.5 Map inspector hero](#map-inspector-hero)
    - [3.1.6 Map inspector navigation and path chip placement](#map-inspector-and-chips)
    - [3.1.7 Map fills and text hierarchy](#map-visual-hierarchy)
    - [3.1.8 Map phase details](#map-phase-details)
    - [3.1.9 Stage and inspector by page](#stage-and-inspector-by-page)
    - [3.1.1 Cards and lists](#cards-and-lists)
    - [3.1.2 Menu bar and navigation](#menu-bar)
    - [3.1.10 Menu introductions](#engineering-workflow-titlebar)
    - [3.1.11 Engineering workflow title and guidance](#engineering-workflow-title-and-guidance)
  - [3.2 Sidebar](#sidebar-design)
    - [3.2.1 Modes and width](#321-modes-and-width)
    - [3.2.2 Icon assignments and order](#nav-groups)
    - [3.2.3 Layout, feedback and navigation](#323-layout-feedback-and-navigation)
  - [3.3 Content](#33-content)
  - [3.4 Resize and zoom](#34-resize-and-zoom)
  - [3.5 Notices](#35-notices)
  - [3.6 Status information](#36-status-information)
  - [3.7 Reader entry and Help](#reader-entry)
  - [3.8 Publication method](#38-publication-method)
  - [3.9 Standalone delivery](#39-standalone-delivery)
  - [3.10 Data Management in the Interactive System](#publisher)
- [4. Activity and development panels](#panels)
  - [4.1 Standard activity view](#41-standard-activity-view)
  - [4.2 Development task and phase views](#42-development-task-and-phase-views)
    - [4.2.1 Development and revision actions](#development-and-revision-actions)
  - [4.3 Registers](#43-registers)
  - [4.4 Detail and return](#44-detail-and-return)
  - [4.5 Worked acceptance example](#45-worked-acceptance-example)
- [5. Document access and issue control](#documents)
  - [5.1 Adding or replacing a file](#51-adding-or-replacing-a-file)
- [6. Visual standard](#visual)
- [7. Controls and accessibility](#controls)
  - [7.1 Actions and search](#71-actions-and-search)
    - [7.1.1 One search field with selectable scope](#unified-search)
    - [7.1.2 Result counts](#result-counts)
  - [7.2 Tables and keyboard use](#72-tables-and-keyboard-use)
  - [7.3 Print](#73-print)
- [8. Layout harness and acceptance tests](#tests)
  - [8.1 Harness setup](#81-harness-setup)
  - [8.2 Required cases](#82-required-cases)
  - [8.3 Pre-mobilisation evidence](#83-pre-mobilisation-evidence)
  - [8.4 Release evidence](#84-release-evidence)
  - [8.5 UI-09 Browser publication](#publication)
- [9. Publication and maintenance](#9-publication-and-maintenance)
- [10. Consolidated workplan reference](#reference-navigation)
  - [10.1 Controlled references](#101-controlled-references)
  - [10.2 Review access and decision boundaries](#102-review-access-and-decision-boundaries)

See the [reference specification](docs/EMS-Document-Control-and-Reference-Specification-v0.4.md).

**Design basis for review · Wastewater EPC · 16 December 2026**

[Scope](#scope) · [Workflow](#workflow) · [Layout](#layout) · [Activity and procedure panels](#panels) · [Documents](#documents) · [Visual standard](#visual) · [Controls](#controls) · [Tests](#tests) · [Publication](#publication)

<a id="1-scope-and-authority"></a>

<a id="scope"></a>
## 1. Scope and authority

Use this specification for the two EMS pages. Use [the development workplan](workplan/EMS-Master-Workplan-v0.24.md#s21) for engineering responsibilities and programme decisions. Use [the registers](workplan/EMS-Development-Registers-v0.21.md#e) for the activity and document relationships. The [UI Development Workplan](workplan/EMS-UI-Development-Workplan-v0.63.md#adoption) records adoption decisions and project exceptions to [AGENTS.md](AGENTS.md) §18.

<a id="table-1-1"></a> **Table 1-1 · 1. Scope and authority**

| File and first edition | Users and first view | User outcome |
|---|---|---|
| `EMS-Interactive-System-v0.31.html` | Project teams open Engineering workflow. | Find an activity, confirm inputs and authority, open the applicable documents and identify the next handoff. |
| `EMS-Interactive-Workplan-v0.33.html` | Development teams open Master Tracker. | Find the product to prepare, its author, dependencies, review route, pilot and decision evidence. |

Both first editions support the [pre-mobilisation briefing](workplan/EMS-Master-Workplan-v0.24.md#pm). Label each “Framework for discussion”. Display the application revision, data issue and status date. Show the publication time and input revisions in Notices. Identify unresolved duties and proposed processes. The workplan opens on the Master Tracker with PM and P0–P9 in programme order. The system opens on the project workflow.

Each viewer works independently with the same published data file. See the [Mode A2 procedure](workplan/EMS-UI-Development-Workplan-v0.63.md#operation). Use the same terms, identifiers, visual components and navigation behaviour for shared subjects. Identify the edition of the content separately from the HTML revision. Use the release record for each document's approval status.

<a id="2-navigation-and-engineering-relationships"></a>

<a id="workflow"></a>
## 2. Navigation and engineering relationships

Follow the [ordered groups in §3.2.2](#nav-groups). System starts with engineering execution and puts responsibilities beside approvals. Workplan starts with planning and document delivery. Keep the eight links from Master Tracker through Implementation together above change management and framework information.

Pin Settings and Help below the page links in both menus. Use the [application title link](#menu-bar) for direct return to each first view. Show a concise location trail inside detail panels. Use the browser's Back and Forward actions to restore the previous selection, scroll position and filters. Give each activity, document, phase and gate a stable fragment identifier. Opening a valid fragment must reveal and focus the exact item. Offer the index when a link uses an unknown identifier.

<a id="21-the-project-route"></a>
### 2.1 The project route

1. Show the project workflow from tender through handover. Provide both a diagram and a keyboard-accessible ordered list. Both must open the same activities.
2. Show the selected stage, incoming and outgoing handoffs, parallel work, return paths and applicable decisions. Label arrows with their meaning. Allow the user to follow the return path after a failed check.
3. Show the exchange of certified inputs between detailed engineering and supplier engineering. Make verification and release accessible wherever authorisation is required. Keep continuous controls available from the relevant steps.
4. From an activity, open each applicable procedure, criterion, standard, template, form, list and checklist. From any product, show all activities that use it. Provide reverse access from the responsible role, element and gate.
5. Keep the user in the current edition when following a relationship. Each file contains enough information to explain a shared item and navigate back.

<a id="configurable-workflow-routes"></a>

<a id="configured-workflows"></a>
#### 2.1.1 Configurable workflow routes

Both viewers shall render one identified company or project configuration from the selected offline JSON. Display its name, applicability basis and issue. The workflow is the navigation root. Show its entry, outcome, lead and ordered activity groups on entry. Inside a group show the steps, decision points, handovers and labelled branches. Show parallel work and explicit return routes. Draw the diagram and generate the keyboard-accessible text route from the same records. Use stable IDs in both views and restore focus to the link used to enter the detail.

Show who performs, reviews and authorises each step, its evidence, related EMS documents and examples. Label each relationship by purpose. Link the same handover from sender and receiver. Show unresolved responsibilities as **To confirm** and examples as **Example**. Display procedure development status separately from project execution evidence. The System explains the work. The Workplan resolves the same activity and product IDs to development assignments, targets and issue status.

Workflow names, roles, prerequisites, conditional decisions and successor links belong to the data. A company variation requires a recorded applicability basis. The offline publisher must detect duplicate or unresolved IDs, unreachable steps and routes that bypass a declared mandatory prerequisite. Reader behaviour for older data and measurable acceptance cases are defined in the [WF07 pilot workplan](workplan/EMS-WF07-Workflow-Pilot-Workplan-v0.7.md). WF07 is the first implemented configuration. See the pilot workplan for sample files and verification scope.

All project-specific workflow, task, document, review and approval views shall follow the versioned JSON Schema contract. On a successful local reload, derive each affected diagram, list, role, status, link and print view from the selected issue. Follow [AGENTS.md §18.3](AGENTS.md#183-schema-driven-ems-content) for validation and acceptance. The [UI workplan](workplan/EMS-UI-Development-Workplan-v0.63.md#schema-review) records current gaps.

For the current schema, render stage and activity relationships from explicit links. Show configured training content and shortcuts only where present. Resolve project signatories from the linked gate. Resolve document approval from the separate EMS document policy. Derive task-type choices from loaded tasks. Validate incoming files against the supported local contract before replacing any loaded state. Issue 3 and earlier supported schema-1 pilot files retain their legacy display. Schema 4 supplies typed node and edge records. Derive the inspector, routes and register links from the validated graph. Keep placement and drawing geometry in map configuration. Preserve the supported earlier numbering and links, and use typed addresses when a document and task share a visible ID. See the [ontology design](docs/EMS-Ontology-Design-v0.4.md) and [P7.16 workplan](workplan/EMS-Ontology-Workplan-v0.16.md). See the field-to-view matrix for applicable views and change cases.

<a id="svg-workflow-map-and-linked-details"></a>

<a id="workflow-map-design"></a>
#### 2.1.2 SVG workflow map and linked details

**Design approved.** Apply [P7.13](#integrated-controls) for workflow numbers, controls and navigation. Use the [v0.6 drawing](test_output/EMS-Engineering-Flow-Map-Preview-v0.6.html) and [workflow details](test_output/EMS-Engineering-Flow-Map-Preview-v0.6.md) for the retained engineering rules. Its older numbering and three continuous bars apply only to the earlier design. The [UI workplan](workplan/EMS-UI-Development-Workplan-v0.63.md#svg-map-plan) owns the sequence and exit criteria.

<a id="table-2.1.2-1"></a> **Table 2.1.2-1 · 2.1.2 SVG workflow map and linked details**

| Area | Approved design |
|---|---|
| Map and route tree | Open Engineering workflow in **Map** mode. Switch between **Map** and **Route tree** in the contextual menu bar. Display one mode at a time. Use the same selected issue and stable IDs for both modes. The keyboard-operable tree groups workflow, gate and path choices by phase and lets users expand or collapse each group. Use [phase selection](#map-phase-details) to open the phase overview in either mode. Selecting an item in either mode opens the shared inspector. Keep the selected item and restore its related control when switching modes or returning from a linked detail. Keep the route tree available on narrow screens and in print. |
| Main map | Give the SVG the full center stage. Use a fixed top row in the map viewport. Place labelled icon buttons for Fit, Zoom in, Zoom out and Pan at the right with the zoom percentage. Give each button a visible focus indicator, a tooltip and an accessible name. Indicate active Pan. Keep the row stationary during zoom and pan. Use equal-sized compact workflow rectangles, uniform gate diamonds and short directional paths. Retain the v0.6 phase boundaries and path labels. At Fit, center the entire SVG, including labels, within the portion of the map viewport below the top row. Use one fit calculation from the diagram and scroll area bounds. Observe the stage size to recalculate when the sidebars or window change. While zoomed in, keep the current view position as the stage changes. Provide **Fit**, **Zoom in**, **Zoom out**, **Pan**, and a zoom readout. Keep panning and diagram scrolling within the stage. On narrow screens users can zoom for legible labels or switch to the route tree. |
| Route lines | Use a solid stroke for main routes, including both parallel branches from WF05 and G5 and the gate routes into WF08. Use a visible dashed stroke for cross-links. Read the presentation role separately from the relationship type. Share one incoming trunk at WF05 and keep each branch independently selectable. Use a fixed SVG marker size that stays stable during selection. Lengthen short vertical approaches where the geometry permits and keep the line shaft clear of the arrowhead. |
| Path chips | Keep one chip for each dashed cross-link and keep the existing chips on solid routes. Apply the [path chip placement rules](#map-inspector-and-chips). Use the issue label. Selecting the line or its chip opens the same detail. Keep both vendor interface arrowheads. |
| Phases and label clearance | Keep the four approved phases. Phase 4 covers site delivery, testing, performance proving and closeout, including parallel WF10 and WF11. Integrate the controls into their gates and phases. Reserve clear space for all phase headings, node text, gate subtitles and path labels. Keep visible route strokes, arrowheads and other chips outside the text bounds. Allow the chip background to cover part of its own line under the placement rules. Reduce visible stroke widths at small Fit scales to preserve clearance. Keep the selectable path width. Check the full text and chip bounds after the SVG renders. |
| Construction inputs | Route G4 from the right tip of its gate to the right of the G3.5 turn. Drop to a lower lane before turning left to WF08. At desktop Fit in both viewers, keep at least 24 CSS px between the two westbound lane centerlines. Keep a distinct WF08 entry for each solid route and keep nearby lines and chips clear. Route G3.5 clear of the shipment subtitle. Preserve the G4 release and G3.5 receipt conditions. |
| Spacing and targets | Use the §6 spacing and colour tokens. Maintain at least 24 CSS px of separately selectable path between adjacent shapes and a hit area at least 24 CSS px across at the minimum interactive scale. Keep neighbouring hit areas distinct near joins and gates. Test targets immediately before, on and after a gate. Design compact geometry and scale together so that Fit includes the whole canvas and retains usable targets. |
| Map legend | Show Workflow, Gate, **VR · Verification and release** and **SA · Statutory and authority requirements** in the viewport row. Use the map badge styles in legend samples. VR has a solid border and a blue tint. SA has a dashed border and an amber tint. Use those same full names for accessible map markers and Route tree links, followed by the location. Keep the accessible Legend disclosure at narrow widths and allow long labels to wrap. Keep Controls as a text-labelled map button. Fit uses the space below the row and any expanded legend. Earlier issues without integrated applications retain the Flow path entry. |
| Workflow inspector | Follow the shared inspector rules in §3.1. Show the selected record in the [map inspector hero](#map-inspector-hero) and keep its related records in one column. For each activity, show ID and title first, then applicable gate and deliverable. Retain the existing lead, inputs, outputs, references, authority, evidence, hold conditions and other record-specific details. |
| Linked details | Open each related record in the same panel. Preserve the selection, map position and route-tree expansion while following links. Apply the [map inspector navigation rules](#map-inspector-and-chips). Move focus to the detail heading and restore focus to the originating control on dismissal. Preserve equivalent IDs and details through the SVG, route tree and sidebar indexes. |
| Activities and Gates | Keep **Activities** and **Gates** in the left sidebar. Remove the secondary navigation panel below the Engineering workflow map. The indexes retain their workflow filters and shared details, and can locate records on the map. Keep project gates distinct from EMS document review and release. |
| Workflow filters | In Map mode, place **Stage** and **Reset filters** under the contextual **Filters** button. Start collapsed. Show the active count when a stage is selected. Keep that selection when closing the disclosure or switching modes. Restore it when the user returns to Map. Route tree shows the complete ordered route and omits the filter controls. Keep every path type available on the diagram and in the path inspector. |
| Data contract | Resolve phases, node membership, explicit paths, path presentation roles, caption placement, gate placement, and details by stable IDs from the selected validated JSON. Represent workflow-to-element as many-to-many. Use the controlled element-to-workflow references to derive the reverse workflow index. An activity references the documents it uses, and a document references its owning element. Document use gives context. It does not silently add a declared element-to-workflow relationship. Verify dangling IDs, duplicate relationships, empty optional links and legacy input behaviour. Visual layout rules may use columns and lanes. Project IDs, names, roles and topology come from JSON. |

The shared map and Gates index apply to both viewers. Use the existing route view for supported issues without map data. The Interactive System uses them for engineering execution. The Interactive Workplan adds the applicable development assignments and document status from the same records.

**Production routes.** Start WF01 → G0 → WF02. Begin WF06 and WF07A together after WF05. Show WF07A and WF07B as groups within WF07, with G2 between them. Show WF07B and WF06 exchanging design inputs. G3 and G4 follow WF06. G3.5 follows WF07B. Use gate controls for verification and statutory requirements. WF08 receives the construction inputs and hands completed systems to WF09. G4 issues each IFC construction work package. A package with no supplier equipment dependency may be issued after its G4 release. Apply G3.5 shipment authority and site receipt checks to the affected equipment-dependent work only. G5 starts WF10 and early WF11 work. G6 acceptance and the completed WF11 dossier support G7. Preserve the field TQ/NCR/redline and as-built feeds and the G7 → WF01 lessons loop. The reversed WF02 → WF01 issue is a reload fixture.

<a id="p713-integrated-gate-and-phase-controls"></a>

<a id="integrated-controls"></a>
#### 2.1.3 P7.13 · Integrated gate and phase controls

**Available in Candidate Issue 11.** Open the [candidate](data/EMS-Data-integrated-controls-candidate.json) in System v0.20 or Workplan v0.22. Earlier data uses its original numbering. The [development registers](workplan/EMS-Development-Registers-v0.21.md#e) define the new IDs. Use the [implementation plan](workplan/EMS-UI-Development-Workplan-v0.63.md#integrated-controls-plan) for migration and acceptance.

**Route and identity.** Use WF01–WF11 as execution workflows. WF07A and WF07B share WF07. WF08 means construction and field engineering only. Give verification and release its own record, VR, and its own activities VR.1–VR.3. Remove the three bottom bars and the separate verification stage. Keep the existing four phases, nine decisions and explicit route conditions. Do not introduce new decision gates or sequence arrows for these controls.

<a id="table-2.1.3-1"></a> **Table 2.1.3-1 · 2.1.3 P7.13 · Integrated gate and phase controls**

| Gate | VR · Verification and release | SA · Statutory and authority requirements |
|---|---|---|
| G0 | — | — |
| G1 | Design basis review | Submission plan and applicable endorsements |
| G2 | Technical bid evaluation endorsement | — |
| G3 | Coordinated design checks | — |
| G3.5 | Shipment readiness | — |
| G4 | IFC readiness for each construction work package | Required plan approvals and permits |
| G5 | — | Applicable connection clearances |
| G6 | — | — |
| G7 | Handover and as-built verification | Required completion and operating clearances |

A dash means there is no control of this type on the approved map. G1 records submission planning. It does not imply that an authority has granted a permit. VR confirms readiness. The authorised party makes the gate decision. Issue the authorised revision under VR.3 after approval. Keep the recorded evidence, hold and return conditions with their responsible parties.

**Layout.** Attach one compact row to the top of each applicable diamond. Place VR before SA when both apply. Keep the gate ID inside the diamond. Each part has its own hit area, visible focus and accessible name, for example **Verification for G4**. Leave workflow titles clear. Reuse the vertical space below the phases to separate the two engineering branches and protect the vendor data chip. Let G6 enter G7 from the left and WF11 from below. Keep the two distinct WF08 entries and the lower G4 lane. Use the §6 theme colours and text labels in both themes.

**Phase controls.** Put one **Controls** button at the top right of each phase. This opens continuous management controls (MC). Spell out the label to avoid confusion with mechanical completion. Show the applicable records from the 14-control register using explicit links. Where assignments await confirmation, state this and provide access to the full register. Do not infer that a control is mandatory from its phase alone.

**Interaction.** Use separate keyboard and pointer actions for the gate, VR, SA, phase heading and Controls. Open the [shared inspector](#map-inspector-hero) with the selected context, purpose, owner, applicable activities, documents, evidence and holds. Provide links back to the gate or phase and to other applicable locations. Restore focus to the exact initiating part. Preserve zoom, map position and tree expansion. In Route tree, put VR and SA under the applicable gate and Controls under each phase. Keep the original gate and phase actions available. Print the equivalent text hierarchy.

**Scale.** At desktop Fit, maintain 24 CSS px targets and selectable path lengths with either inspector state. At smaller scales, give users a Route tree with full text and controls at least 24 CSS px high. Use it as the initial view at 390 CSS px per §3.4. Keep Fit available as an overview. Provide zoom and pan for direct selection at a usable scale. Test 125% and 200% browser zoom. The review measured the prototype, including its limits, in the [layout study](workplan/reports/EMS-Workflow-Renumbering-Design-Review-v0.1.md#results).

**Across both viewers.** Use one Activities table for execution workflow and verification activities. Show all activities in source order, with verification activities after the workflows. The Workflow or process filter selects one parent in the same table. Limit the Map Stage filter to execution workflows. Use the same IDs and explicit relationships in the map, Route tree, Gates, phase overviews, Management controls, search, elements, products, document library, tracker, links and print. For a record with several locations, offer the applicable locations and retain the originating gate when known. Avoid a silent jump to the first match.

**Contract.** In a versioned data contract, identify the parent of an activity as an execution workflow or VR. Give each control application a unique ID and type, an explicit gate or phase reference, and references to its governing records. Resolve activity use, evidence, authority and release conditions from validated data. Keep gate applications distinct from activity IDs. For example, the VR control at G1 cannot establish the applicability of VR.1 by its number. Reject duplicate, missing or incompatible references before publication or display. Identify the affected record and retain the last valid issue on a failed reload.

**Earlier issues.** Interpret IDs in the selected issue only. Keep supported older numbering and tracks under their original contract. Never redirect an old verification bookmark to construction or treat a new WF08 search as VR. On an issue change, reset incompatible saved selections, filters and links. For a reference that uses a different numbering contract, show an instruction to select the matching issue. Qualify revised workflow links that reuse an earlier identifier.

<a id="22-decision-rules"></a>
### 2.2 Decision rules

<a id="table-2.2-1"></a> **Table 2.2-1 · 2.2 Decision rules**

| Meaning | Authoritative source | Display rule |
|---|---|---|
| Workflow and activity | §§7–10 of the workplan and register E | Use the activity ID and action. Register E owns the links to products. Check the reverse entries in G. |
| Product and owner | Registers C, G, H and K | Show the development ID, type, element, proposed lead and distinct controlled number when assigned. |
| Project decision | §11 and register L | Show each applicable gate, evidence, authority and return condition. Confirm activity applicability before displaying a subject-level gate as required. |
| Development timing | §19 and registers G and O | Show PM-01 through PM-09 ahead of P0–P9, with provisional timing and decisions to confirm. Use explicit gate assignments independently of phase numbers. |
| Review and implementation | §§17–18 and registers P and S | Identify development review, trial authorisation, technical endorsement, company approval, publication and adoption separately. |

Allow several gates for one subject. If the register gives no explicit assignment, show “Gate to confirm”. Use “Not applicable” only with a recorded decision. A document review, a project deliverable check and permission to proceed at a gate each need their own authority and evidence.

<a id="3-application-layout"></a>

<a id="layout"></a>
## 3. Application layout

<a id="31-shared-shell"></a>
### 3.1 Shared shell

Use a full-viewport layout with a two-row header, left navigation, center stage, toggleable right inspector and full-width status bar. Apply the shell to every current menu in both viewers. The following markers support repeatable harness measurements. Use `data-shell` with the values in the first column.

<a id="table-3.1-1"></a> **Table 3.1-1 · 3.1 Shared shell**

| Marker | Position and behaviour |
|---|---|
| `titlebar` | Full width at the top. Stack project title, application name and revision with issue date on the left. Place the active view name on the right as plain text with `aria-live="polite"`. |
| `menubar` | Use the [§3.1.2 layout](#menu-bar) below the title. Rebuild the right-aligned `menubar-context` when the route changes. Keep the shared search field in the bar. |
| `left-sidebar` | Use [§3.2](#sidebar-design) for primary page links, grouped icons and pinned Settings and Help. Show the selected item with emphasis and `aria-current="page"`. |
| `content` | Fill the center grid track using `minmax(0, 1fr)`. Keep issue warnings in the shell. Place the filter disclosure and center stage below them. Allow table and page content to scroll in the stage. In Map mode give the SVG the available stage below its viewport row. |
| `filter-area` | Hold the active page’s existing filters. Start collapsed where applicable. The menu bar button shows the active count and expanded state. Keep filter selections when closed and return focus to the button when closing. Keep warnings visible independently. |
| `body` | Contain the active stage content and preserve the skip-to-content target. Restore the page’s selection and scroll position when returning. |
| `right-inspector` | Use one shell-level detail panel. Start closed on entry and reclaim the space for the stage while closed. Keep the Inspector control reachable on pages with selectable details. Open it on explicit record selection. Keep the content single-column and preserve the selected record and originating control. Use a labelled drawer on narrow screens, with Escape dismissal and focus return. |
| `statusbar` | Span the bottom edge. Show the edition status, current selection or result count and any action outcome. |

<a id="inspector-record-lists"></a>

<a id="shared-menu-workspace"></a>
#### 3.1.3 Inspector record lists

Use the same single-column layout in both viewers when a record opens from the workflow map, the route tree, a register, Search or a direct link. Group peer records under their existing section headings. Use a semantic bulleted list with one linked record per item. Show the record ID followed by its title when both are available. Wrap long text within the drawer. Put the applicable gates and deliverable below the activity link. Keep contextual metadata below the linked title when a related document or task has more fields. Keep the existing source order and identifier for each entry.

Use a numbered list for a defined sequence and a label and value for record facts. Use compact text badges for short status values next to the relevant record. Keep navigation actions and document controls as links and buttons. Preserve link destinations, record selection, keyboard focus return and print behavior. Apply the list rules in the inspector. Stage tables and diagrams follow their existing specifications.

<a id="bordered-inspector-details"></a>

<a id="inspector-detail-borders"></a>
#### 3.1.4 Bordered inspector details

Apply this P7.15 rule to the shared right inspector in both viewers, including map, route tree, register, search and direct record links. Keep one column and keep the hero first, with the largest title. Give each main heading one bordered section. Use the shared theme tokens for borders, background, spacing and focus. Section headings are larger than item labels.

Use one semantic bullet per record or labelled fact. Use bold fact labels and place long values below them. Keep activity ID and title linked, with gate and deliverable details below the link. Put grouped metadata inside its item's bullet and use spacing between items. Use numbered lists where sequence matters, compact status chips for short status values, and links or buttons for actions. Keep nested headings within their parent section. The border belongs to the section. Preserve source order, empty-state guidance, link targets, keyboard operation and print access. Leave the stage layout outside this rule. System v0.26 and Workplan v0.28 implement this rule.

<a id="table-3.1.4-1"></a> **Table 3.1.4-1 · 3.1.4 Bordered inspector details**

| Main section | Contents |
|---|---|
| Handover | Input, review, handover, exception and measure where supplied. |
| Activities | One bullet per activity with its gates and deliverable. |
| Path details | From, to and the condition or handover where supplied. |
| Roles and responsibilities | Role, action and expected evidence where supplied. Keep assignments associated with their owner. |
| Gate and control sections | Evidence, authority, hold and release facts under the applicable heading. |
| Related sections | One bullet per document, EMS element, gate, workflow or control. Keep status and other metadata with its record. |

<a id="map-inspector-hero"></a>
#### 3.1.5 Map inspector hero

Start the right inspector detail with one compact hero. Use the shared inspector panel styling and the single-column layout. The hero has one visible heading and an optional supporting line. Keep the inspector header as the drawer label and keep its Close button available. Use the selected issue for record titles, IDs, endpoint names and relationship types.

<a id="table-3.1.5-1"></a> **Table 3.1.5-1 · 3.1.5 Map inspector hero**

| Selection | Hero heading | Supporting line |
|---|---|---|
| Project phase | Phase number and title from the issue | Use the phase summary below the hero. |
| Workflow or workflow group | Selected ID and title | Existing workflow context. For a group, show the parent workflow when supplied. |
| Gate | Gate ID and title | The approved gate subtitle when supplied. |
| VR or SA | Selected check or requirement | Gate ID and title. |
| Controls | Management controls | Phase number and title. |
| Continuous track in an earlier issue | Track title | Continuous track. |
| Flow path | Path label from the issue | Source ID, direction, target ID, and relationship type. Use a two-way arrow only for a bidirectional relationship. |
| Activity or another linked record shown in the map inspector | Selected record ID and title, or the existing approved heading where the record supplies one | Existing record context when supplied. |

For example, the G4 to WF08 path uses **Staggered IFC (CWP)** as the hero heading and **G4 → WF08 · Forward flow** as the supporting line. Keep the full endpoint names, conditions, evidence and related links in the body. Keep the same hero for the line, its chip, the Route tree entry and a direct link to the same ID. Let long headings and supporting text wrap in the narrow drawer. Omit the supporting line when its content is empty.

Use a level-two detail heading as the programmatic focus target when the user opens a selection. Keep Close and Escape dismissal and restore focus to the initiating line, chip, node or tree entry. Keep browser Back available. A resize, filter change or pane refresh must preserve selection and must leave focus on the active control when it remains available. Print the selected hero with its details under the current print rules.

<a id="map-inspector-navigation-and-path-chip-placement"></a>

<a id="map-inspector-and-chips"></a>
#### 3.1.6 Map inspector navigation and path chip placement

**Approved for P7.14.** The [implementation plan](workplan/EMS-UI-Development-Workplan-v0.63.md#map-inspector-chip-plan) records the scope and acceptance cases. System v0.21 and Workplan v0.23 were the original deliveries for this design. P7.15 updates the inspector grouping. See the [verification report](workplan/reports/EMS-Map-Inspector-and-Chips-Verification-v0.1.md).

**Inspector navigation.** Start the detail with its hero. Remove **Back to previous detail**, **Return to map selection** and the corresponding **Return to route selection** link from the Engineering workflow inspector. Apply the rule in Map and Route tree, including when the user follows a related record in the same inspector. Keep links to related records and other applicable locations. Keep the selected location visible through its selection styling. Use browser Back for earlier details. When the user selects Close or presses Escape, dismiss the inspector, preserve the viewport and tree state, and restore focus to the initiating control. If that control is unavailable, focus the relevant visible map or tree control or the Inspector button. At narrow widths, Close and Escape must restore access to the map or tree and its active item.

**Path chip placement.** Put each existing chip partly over a clear horizontal segment of its own path. Keep the text above the line and use an opaque background from the active theme. Show enough line on both sides to identify the route and its direction. Keep the chip clear of bends, arrowheads, gate and workflow shapes, all labels, other chips and every other path. If the segment has insufficient space, put the chip directly beside its own line in a clear position. Use the existing path identifier and label in both cases. The chip, exposed line and corresponding Route tree entry must open the same detail. Keep the solid and dashed line styles and working hit areas.

**Construction inputs.** Place **Staggered IFC (CWP)** at the lower G4 → WF08 lane and **Receipt & OS&D check** at the upper G3.5 → WF08 lane. Apply the clearance check separately to both placements. The G4 release condition, the G3.5 receipt condition and each distinct WF08 entry still apply.

**Verification.** Check the rendered chip, text, line and arrowhead bounds. Permit only the intentional overlap between each chip background and its own line. Reject overlap with other paths and labels or at arrowheads. Preserve the current target size and lane spacing requirements. Use both viewers at Fit, with the inspector open and closed, and at narrow widths and browser zoom as applicable.

<a id="map-fills-and-text-hierarchy"></a>

<a id="map-visual-hierarchy"></a>
#### 3.1.7 Map fills and text hierarchy

Apply these rules in both standalone viewers. Use fill to distinguish element types and text size and weight to show the importance of each label. Retain the existing shapes, labels, border patterns and path styles so the diagram also reads without colour. Use semantic theme tokens for each fill, foreground and border. Specify distinct hover, keyboard focus and selection styles that keep text legible.

<a id="table-3.1.7-1"></a> **Table 3.1.7-1 · 3.1.7 Map fills and text hierarchy**

| Map element | Background and border | Text hierarchy |
|---|---|---|
| Phase | Subtle neutral tint with the existing boundary | Use the largest heading in the SVG. Allow a long heading to wrap inside its phase. |
| Workflow | Neutral surface with a clear border | Make the workflow ID bold and slightly larger than its title. Keep the full title readable in the node. |
| Gate | Distinct accent tint within the diamond | Use a bold gate ID. Keep its subtitle smaller and below the diamond. |
| Verification and release (VR) and statutory and authority requirements (SA) | Use two different muted tints. Distinguish both from the gate fill. | Use the same size and weight for VR and SA. Keep the existing text identifiers. |
| Management controls | Quiet neutral fill with a visible border | Use the same size as the VR and SA labels. Retain the Controls text. |
| Path chip | Opaque neutral fill with a border that follows its own path colour | Use the gate subtitle text size. Keep the text clear of the line and its arrowheads. |

Increase effective label sizes from the measured Fit baseline. Adjust available text width, wrapping and geometry together. Measure rendered text bounds so the revised hierarchy leaves phase boundaries, workflow titles, gate subtitles, chips, arrowheads and adjacent paths clear. Maintain the existing selection target and lane spacing requirements. The baseline measurements are evidence for the change. Establish the final font sizes and line heights in browser verification. Keep Fit available as an overview. Retain Zoom and the full labels in Route tree for small viewports and higher browser zoom.

Check text, fills, focus and selection across all six supported themes under UI-04 in §8. Apply the existing contrast requirements. Verify the hierarchy and rendered bounds in both viewers with the inspector open and closed. Repeat the path chip overlap and fallback checks at the revised text sizes.

<a id="map-phase-details"></a>
#### 3.1.8 Map phase details

Make the phase heading on the SVG map a keyboard-operable link to the phase inspector. Keep the surrounding phase box as the group boundary so it leaves the controls for workflows, gates and paths available. In Route tree, keep the phase expand or collapse control and provide a separate **Open phase details** link. A direct link with the stable phase ID opens the same inspector detail. Opening a phase overview preserves the current map position and the tree expansion state. Follow the [map inspector hero](#map-inspector-hero) for focus on entry and focus return when the inspector closes.

Show the phase number and title in the hero. Put the summary below the hero, then list the linked workflows and gates in a single column. Use the order of `members` for scanning and use the explicit map paths and conditions for sequence and parallel relationships. Open member details in the same inspector. Browser Back restores the previous phase detail. Keep the four phase IDs and provide the phase Controls action. Preserve the original tracks for earlier issues.

Add a non-empty plain-text `summary` to each phase in the new authoring and published JSON contracts. Read it from `workflowMap.phases[]` with the existing `id`, `title`, `box` and `members`. Validate the authoring source before publication and the issued data before loading. Supported older issues can omit the summary and show the phase title and member links.

<a id="table-3.1.8-1"></a> **Table 3.1.8-1 · 3.1.8 Map phase details**

| Phase ID | Approved summary |
|---|---|
| `phase-1` | Confirm the tender basis and contract obligations. Record award and handover at G0, then mobilise the project team. |
| `phase-2` | Validate site conditions and the design basis. Record acceptance and enquiry freeze at G1, then develop the basic design and long-lead enquiry inputs. |
| `phase-3` | Run detailed engineering and procurement in parallel. Use G3 and G4 to control coordinated design and construction release, and G2 and G3.5 to control purchase and shipment. |
| `phase-4` | Complete construction and site testing through G5 custody transfer. Run performance proving and closeout preparation in parallel. Record performance acceptance at G6 before final handover at G7. |

<a id="stage-and-inspector-by-page"></a>
#### 3.1.9 Stage and inspector by page

Use the page-specific controls, stage content and inspector shown below. Keep the approved heading and introduction behavior. Open direct record links in their owning page context. Preserve browser Back, filter and selection state when returning to a page. Refresh the Inspector control and panel on each route change. Preserve current-view printing and the Workplan full-programme print option. Print the ordered phase route and applicable details for Engineering workflow.

<a id="table-3.1.9-1"></a> **Table 3.1.9-1 · 3.1.9 Stage and inspector by page**

| Current pages | Stage and contextual controls | Inspector and local actions |
|---|---|---|
| Engineering workflow | Map or Route tree. Both modes have the view switch. Map mode has Stage under Filters, plus viewport buttons, zoom readout and legend inside the map area. | Workflow, activity, gate, path and linked details. |
| Activities | In All activities, use one table with Activity, Workflow or process, Process owner, Action, Output, Gate and Map. Show all activities by default and filter in place. Use the parent lead role for Process owner. | One row per activity. Keep links to the parent, applicable gates and map locations. Use Engineering workflow in the sidebar for general navigation. |
| Gates, Master Tracker, Development register, Document library | Use a full-width list or register in List mode. For Gates and Document library see §3.1.1. Put its existing filters behind the contextual Filters button. | Selecting a row opens its record in the inspector and preserves the list position. Keep map location links in Activities and Gates. Keep row actions with their row. |
| Development programme, Reviews and approvals or Review and approval, Revision management, Decisions, Issues and updates, Pilot programme | Programme, registers, review evidence and applicable page actions. | Selected phases, tasks, decisions, issues, revisions and pilot evidence open in the inspector where released by the current view. Keep request and publication forms in their existing dialogs. |
| EMS elements, Organisation or Responsibilities, Target EMS, Document development, Management controls, Project application, Learning and examples, Implementation, References | Use §3.1.1 where applicable. Show overview and reference content in the stage, with applicable local actions. | Linked EMS records use the single-column inspector. |
| Search | Keep the [query and scope](#unified-search) in the menu bar. Put grouped results and kind filters in the stage. | Selecting a result opens its record. Keep the query, filters and list position on return. |
| Settings, Help and startup | Full stage for preferences, help and load instructions. Keep startup and data warnings in the shell. | Use the full stage for these pages. |

<a id="311-cards-and-lists"></a>

<a id="cards-and-lists"></a>
#### 3.1.1 Cards and lists

The owner approved this design on 21 December 2026. It applies to the following pages wherever they occur in either viewer. See [P7.20](workplan/EMS-UI-Development-Workplan-v0.63.md#cards-lists-plan) for delivery status. Apply these rules in place of earlier single-view instructions for these pages. Keep existing menu names and routes.

<a id="table-3.1.1-1"></a> **Table 3.1.1-1 · 3.1.1 Cards and lists**

| Page | Initial view | Card content and destination | List content |
|---|---|---|---|
| Activities | All activities | **By workflow** groups activities by workflow or verification process. Select a category to filter the same register. | **All activities** uses the single seven-column register in §3.1. Keep owner, gate and map links. |
| Gates | Cards | Show gate ID, decision, authority and related counts in route order. Open evidence, authority, hold conditions and linked records. | Compare decisions, workflows, authorities, evidence and holds. Keep Map actions. |
| EMS elements | Cards | Show ID, title, owner, scope and linked counts. Open the element with its documents and applicable processes. | Compare the same elements by ID, title, owner and scope. |
| Document library | All documents | **By element** groups documents by explicit classification. Select an element to filter the library. | **All documents** retains document search, filters, revision information and access controls. |
| Responsibilities or Organisation | Cards | Show role guidance and authority boundaries. Open the selected guidance and its links. | Show one row per guidance item, with its responsibilities and links. Keep authority boundaries separate from roles. |
| Reviews and approvals or Review and approval | Cards | Show review and decision groups with their requirements and links. | Show the same groups as rows. Keep the gate register available from either view. |
| Management controls | List | Show control summaries. Use categories only where the issue defines them. | Compare controls and open applicable details and related records. |
| Project application | Cards | Show application subjects, instructions and associated records. | Show the same subjects as rows with guidance and links. |
| Learning and examples | Cards | Show learning subjects, examples and lessons. | Show the same subjects as rows and retain access to examples and supporting records. |

**View selection.** Place a labelled pair of icon and text buttons in the contextual action bar before Filters. Use **Cards** and **List** unless the table specifies different labels. Show the selected button with a visible mark and an accessible pressed state. Keep both choices in one group in the narrow action menu. Support pointer, touch, Tab, Enter and Space. Keep focus on the activated control. Omit the selector for a single supported presentation. A small or empty result set does not remove a supported choice.

Switch in place without loading the file again. Save the choice separately for each page and viewer across sessions. Use session memory if storage fails. Apply a supported saved choice before the page default. Keep search, applicable filters, sort, selection and open inspector. Preserve scroll positions separately for each view. When switching grouping levels, identify the category of the selected record where possible. Keep explicit filters until reset. Keep unclassified records reachable through the complete list. Provide a clear way to remove a category filter.

**Categories and records.** Use the main area for a category with several groups or many records. Show a location trail, a return action and labelled groups with counts. Use the existing inspector for one record. A category with one destination and no separate guidance can open that record directly. Keep individual links available in guidance with several destinations. Back and Forward restore the navigation level, scroll and focus. Return to the originating category after closing its sub-list.

Use the selected validated issue for both views. Count distinct linked IDs within each relationship and state when counts are filtered. Preserve issued order and distinguish applicable documents from check documents. Do not infer assignments from role names, turn guidance into approval rights or invent missing categories. A responsibility matrix needs separately approved role relationships. Keep the current guidance available without that extension. On a valid reload refresh all groups, counts, links, search, inspector and print. Clear obsolete selections and announce the change. On an invalid load keep the last valid view and give recovery instructions.

**Choosing a layout.** The table sets the page defaults. Use the following guidance for other groups. Comparison tasks favour lists. Item counts guide initial presentation only. Never change a user's view when filters or counts change.

<a id="table-3.1.1-2"></a> **Table 3.1.1-2 · 3.1.1 Cards and lists**

| Count | Main categories | Sub-items |
|---|---|---|
| 0–1 | Explain an empty result or show one subject directly. | Provide a reset action for filtered results or direct access to one item. |
| 2–4 | Descriptive cards | Short linked list |
| 5–9 | Standard cards | Structured list |
| 10–16 | Compact cards | Structured list through 12 items. From 13 use a full-height list with search and filters. |
| 17–24 | Prefer a list. Offer compact cards with search. | Full-height searchable list with filters |
| 25–50 | Grouped categories or searchable list | Full-height searchable list with filters |
| 51–200 | Searchable list | Add sorting to the register. |
| Above 200 | Paginate lists under §4.3. | Paginate at 200 rows. |

Prefer 3–12 cards, up to 16 by default and 24 for optional compact layouts. These are design targets. Do not truncate records or disable a supported view. Prefer three or four summary fields. Move dense information into the list or inspector. Limit the summary to three lines only when the full text is accessible. Keep titles readable. Use existing theme tokens, 14 px gaps, a 220 px minimum standard width where space permits and a preferred width of 240–300 px. Use up to five standard or six compact columns. Reflow as the inspector or sidebar changes width. Use one column where needed.

**Interaction.** Highlight the entire actionable card or row on pointer entry and keyboard focus. Use an accent fill, stronger border and pointer cursor on hover. Remove hover on exit without clearing selection. Use a visible focus ring, pressed feedback and a persistent selection mark with an accessible state. Keep these states distinct in all six themes without shifting the layout. Explain unavailable actions. Hover alone never opens a record. A click or tap on a single-destination card or ordinary row cell opens its primary action once. Provide one keyboard target for that action. Keep independent links, buttons and text selection functional. Never nest controls or assign an ambiguous action to a multi-link panel. Retain §7.2 table feedback.

**Available height and return.** Fill the space between the heading and controls and the bottom status area with the main card grid or list panel. Recalculate after resize, zoom, filter changes and inspector changes. Keep the heading and controls accessible. Give the collection one vertical scroll region with a scrollbar on overflow. Keep table headers visible and horizontal overflow local. Keep short rows at their natural height. Avoid nested vertical scrolling. On very short screens allow the page to scroll to keep controls reachable. Do not extend this rule to small inspector lists or dialog previews. Expand the requested content in print under §7.3.

Before reflow, remember the visible record ID and its offset in the collection. After layout, keep the selected item visible below the header. On Escape or return, restore the originating item, offset where possible and keyboard focus. If filtering removes it, focus the nearest available result or the empty result message. Provide a visible result count and announce changes.

<a id="312-menu-bar-and-navigation"></a>

<a id="menu-bar"></a>
#### 3.1.2 Menu bar and navigation

Apply this design to both standalone viewers. [P7.21](workplan/EMS-UI-Development-Workplan-v0.63.md#menu-search-plan) records the delivery status. The following sketch shows the order on Gates. The vertical lines separate groups. They do not enclose buttons.

```text
Navigation │ Data Management ▾   Print ▾   Notices    [ Search gates…   ×   Gates ▾ ]    Cards   List   Filters │ Inspector
```

<a id="table-3.1.2-1"></a> **Table 3.1.2-1 · 3.1.2 Menu bar and navigation**

| Position | Controls and behaviour |
|---|---|
| Far left | Use the left-panel SVG button. Reverse its direction indicator when toggled. Follow [§3.2](#sidebar-design) for desktop Collapse and Expand actions and mobile Show and Hide actions. |
| Global actions | Keep **Data Management**, **Print** and **Notices** together. Use database, printer and bell icons. Show a disclosure indicator for menus. Keep Load, Reload and System-only Publish under §3.7. Show a notice count when applicable. Use the active state only while the associated panel is open. |
| Search | Give the single [search field](#unified-search) a stable position between global and page actions. Include a magnifier, clear action and labelled scope selector. Reserve space for the controls as the query changes. Before a valid load, indicate that data is required. Keep Data Management available. |
| Page actions | Right-align the applicable view pair, then Filters with its active count, then any other local action. Keep Map and Route tree together. Use grid and list SVG icons for §3.1.1. Keep the map legend, Fit, Zoom and Pan in the map viewport. Omit unavailable groups on Settings and Help. |
| Far right | Use the matching right-panel SVG button with **Show inspector** or **Hide inspector**. Show it only where the inspector applies. Retain record selection and focus return. |

**Home and print.** Replace the separate First view button with a keyboard-accessible link on the application name in the title bar. Preserve title styling. Use **Go to Engineering workflow** in System and **Go to Master Tracker** in Workplan as the accessible destination and tooltip. Keep the corresponding first sidebar links. Home returns to the landing route without reloading the issue. Keep the startup instruction available before loading.

Use **Print current view** for the current selection under §7.3. In Workplan offer **Print current view** and **Print entire workplan** in the Print menu at every width. Remove the separate checkbox. System can invoke Print directly when there is only one choice. A previous print choice must never silently expand the next print job.

**Appearance and operation.** Use a theme surface and a subtle bottom divider. Keep normal menu actions transparent and borderless. Use short vertical dividers between groups. Retain a distinct input boundary. Target a 44–48 px row at standard text size, 20 px outer insets, 16 px between groups, 8 px between actions and 6 px between an icon and its label. Use 12 px semibold text, 6 px corner radii and embedded SVG icons of 18 px, or 20 px for panel toggles. Keep targets at least 32 × 32 CSS px, including disclosures and Clear.

Use a soft fill on hover, stronger fill while pressed and an accent tint with an underline for the selected view. Keep keyboard focus visible independently. Meet §6 contrast in all six themes. Use native controls with accessible names. Hide decorative SVGs from assistive technology. Expose the controlled panel and expanded state on toggles. Preserve pressed state on view choices. Follow visual order with Tab. Open buttons with Enter or Space. Escape dismisses the active disclosure and restores focus to its trigger.

<a id="table-3.1.2-2"></a> **Table 3.1.2-2 · 3.1.2 Menu bar and navigation**

| Available width | Arrangement |
|---|---|
| 1280 px and above | Keep one row with labelled actions and the full search field. |
| 881–1279 px | Compact spacing and shorten the scope display while retaining its accessible name. Move secondary actions into labelled overflow as necessary. |
| 541–880 px | Keep search accessible through an expandable control. Put page actions together under **Page controls**. |
| 540 px and below | Keep navigation, Data Management, search and overflow visible. Expand search to the available row width. Keep scope, clear and submit reachable. |

Use measured space after zoom, font scaling, theme changes and resize. Move secondary actions into overflow before controls wrap, overlap or clip. Keep each view pair together. Preserve the state and keyboard access of relocated controls. Never create a second query input when search expands.

<a id="menu-introductions"></a>

<a id="engineering-workflow-titlebar"></a>
#### 3.1.10 Menu introductions

Show a menu overview’s existing introduction below its active title. Use the selected issue’s introduction where the issue supplies it. When the active title is hidden, show the introduction in the main content below the level-one heading. Display one copy on screen. The instruction may slide in once if it fits on one line. Use stationary text when reduced motion is enabled or when it wraps. Keep record descriptions with their record headings. Print the existing menu introductions as stationary text in the content. Apply the Engineering workflow print rules below to that overview.

<a id="engineering-workflow-title-and-guidance"></a>
#### 3.1.11 Engineering workflow title and guidance

On the Engineering workflow overview in both viewers, show the following text in order in the active-view area of the top title bar. The last line applies while detailed route design awaits confirmation.

> **Engineering workflow**\
> Select a stage or open Activities.\
> Detailed workflow routes still need confirmation.

Give the active view area the remaining width after the project identification. Let both text lines wrap within that width. When the title bar hides the active view name at a narrow viewport or high zoom, put the same three lines at the start of the main content and let them wrap. Keep the stage filter, project route and Activities link available. On the wide layout, display the overview title once and keep the content heading at level one for assistive technology. Preserve navigation focus and a visible focus indicator.

Keep the design status stationary. The instruction may slide in once when the overview opens, then stay fully readable. Use stationary text when reduced motion is enabled or the text wraps. Resizing, zooming and filtering do not start the motion again. Announce a changed status once through the existing polite status mechanism. Print the title and any applicable status as stationary text.

Read `workflowRouteDesignStatus` from the selected, validated issue. Show the pending line for `pending_confirmation` and for compatible issues that omit the field. Hide the line for `confirmed`. A pilot route can be available while design confirmation is pending. Preserve the activity overview and present the configured route action when the selected issue supplies one. The [UI workplan](workplan/EMS-UI-Development-Workplan-v0.63.md#workflow-titlebar-plan) records the approved copy and verification for both viewers.

<a id="32-sidebar"></a>

<a id="sidebar-design"></a>
### 3.2 Sidebar

The owner approved this design on 21 December 2026. See [P7.22](workplan/EMS-UI-Development-Workplan-v0.63.md#sidebar-plan) for implementation status. Keep the same page links, destinations and order in both modes of each viewer. A user can open any page with one activation from the compact bar.

<a id="321-modes-and-width"></a>
#### 3.2.1 Modes and width

<a id="table-3.2.1-1"></a> **Table 3.2.1-1 · 3.2.1 Modes and width**

| Viewport in CSS pixels | Initial mode without a saved preference | Action of the left menu button |
|---|---|---|
| 1280 and wider | Expanded, with icons and full labels | **Collapse navigation** leaves a 56 px icon bar. **Expand navigation** restores the previous expanded width. |
| 881–1279 | Compact, with icons only | Switch between the same desktop modes. |
| 541–880 | Hidden | **Show navigation panel** opens a labelled overlay. **Hide navigation panel** closes it. |
| 540 and narrower | Hidden | Open a drawer with icons and full labels. Leave no permanent icon bar. |

Use one native button with `data-shell-toggle="left-sidebar"` and `aria-controls="navigation"`. Keep the button in the same menu position. Match the direction indicator, tooltip and accessible name to the next action. Set `aria-expanded` to true for the expanded panel or open drawer and false for compact or hidden navigation. Keep compact links accessible. Hide the closed mobile drawer from pointer, keyboard and assistive technology.

Start the expanded panel at 235 px. Measure the longest label in the active font and text size. Allow for the icon, gap, padding and selection mark when setting the minimum width. Cap the width at 360 px and wrap long labels when necessary. Use the existing 6 px divider with `data-shell-resize="left-sidebar"`. Support pointer drag, arrow keys, Home and End. Remove the divider and its focus stop in compact and overlay modes.

Save desktop mode and expanded width separately for each viewer. Apply the saved choice where space permits. Keep the choice in memory if storage fails. Entering a narrow layout must preserve the desktop choice. On return, restore it within the current width limits. A 150–200 ms transition may accompany the change. Apply it immediately when reduced motion is selected.

<a id="322-icon-assignments-and-order"></a>

<a id="nav-groups"></a>
#### 3.2.2 Icon assignments and order

The owner approved [P7.23](workplan/EMS-UI-Development-Workplan-v0.63.md#navigation-order) on 21 December 2026. Use one shared set of embedded SVGs keyed by page ID. Each row gives a group in display and keyboard order. Keep all four primary groups open. Keep Settings and Help in their separate pinned area.

In the expanded desktop panel, show the four group names in sentence case at 12 px before text scaling. Use semibold text and allow wrapping. Keep headings outside the tab order. Use separators alone when the primary scroll area has less than 450 CSS px of height, in the 56 px bar and in the drawer. Retain accessible group names in all modes. Keep the existing 36 px minimum link height and 2 px gap. Never reduce the link target to fit a heading.

<a id="table-3.2.2-1"></a> **Table 3.2.2-1 · 3.2.2 Icon assignments and order**

| System group | Pages in order and SVG symbols |
|---|---|
| Engineering execution | **Engineering workflow** — connected workflow nodes. **Activities** — checklist. **Gates** — diamond with a check mark. |
| Responsibilities and controls | **Responsibilities** — group of people. **Reviews and approvals** — clipboard with check mark. **Management controls** — sliders. |
| EMS resources | **EMS elements** — four-square grid. **Document library** — folder with documents. |
| Application and learning | **Project application** — briefcase. **Learning and examples** — open book. |
| Utilities | **Settings** — gear. **Help** — circled question mark. |

<a id="table-3.2.2-2"></a> **Table 3.2.2-2 · 3.2.2 Icon assignments and order**

| Workplan group | Pages in order and SVG symbols |
|---|---|
| Planning and coordination | **Master Tracker** — dashboard with progress bars. **Development register** — register with pencil. **Development programme** — Gantt chart. **Organisation** — hierarchy. |
| Development and implementation | **Document development** — single document with pencil. **Review and approval** — clipboard with check mark. **Pilot programme** — flag. **Implementation** — deployment arrow. |
| Change management | **Revision management** — revision history. **Decisions** — branching arrows. **Issues and updates** — alert circle. |
| EMS framework and references | **Target EMS** — target. **Engineering workflow** — connected workflow nodes. **Activities** — checklist. **Gates** — diamond with a check mark. **References** — bookmarked documents. |
| Utilities | **Settings** — gear. **Help** — circled question mark. |

<a id="323-layout-feedback-and-navigation"></a>
#### 3.2.3 Layout, feedback and navigation

Use the existing navigation theme tokens. Align 20 × 20 px symbols with a 1.8 px stroke. Use 14 px labels with a 10 px icon gap. Allow a minimum item height of 36 px and a 2 px vertical gap. Centre a 40–44 px wide interaction area in the compact bar. Keep the full item clickable. Keep each link's complete accessible name when its label is visually hidden. Hide decorative SVGs from assistive technology.

Scroll only the primary links when they exceed the available height. Pin Settings and Help below a divider in both desktop modes and the open drawer. Keep focused links visible and scroll the current page into view when necessary. Keep tooltips outside the scroll clipping boundary. Never scroll the main workspace to reveal a navigation link.

<a id="table-3.2.3-1"></a> **Table 3.2.3-1 · 3.2.3 Layout, feedback and navigation**

| State or action | Required feedback |
|---|---|
| Normal and hover | Use a transparent background at rest. Highlight the full item on hover. Never expand the bar or navigate on hover. Remove hover feedback on exit. |
| Current page | Set `aria-current="page"` on the corresponding link. Keep a persistent selected fill, accent icon, 3 px left indicator and semibold visible label. Preserve this mark when another link has focus or hover. |
| Keyboard focus | Use a distinct visible outline and show the full name immediately. Use Tab and Shift+Tab in page order, Enter for links and Enter or Space for the toggle. Keep focus on the toggle after changing desktop mode. |
| Pressed or unavailable | Give pressed items stronger feedback. Show unavailable actions in muted colours with an accessible reason. Keep the unloaded navigation inactive until the issue validates. |
| Tooltip | In compact mode show the full page name to the right after about 300 ms of hover. In expanded mode show it when needed. Keep it inside the viewport and readable on hover. Dismiss on Escape, focus loss or pointer departure. |
| Activation and return | Click, tap or Enter opens the existing destination. Keep desktop mode unchanged. Close the mobile overlay after selection and focus the destination. Escape dismisses an open tooltip first, then the drawer and restores focus to its toggle. |

Recalculate card columns, list widths, workflow Fit geometry and inspector space after the width changes. Preserve selection, search scope and query, filters, inspector state and scroll anchors. Keep map selection and manual zoom or pan where applicable. A mode change must not create a navigation history entry or reload data. Retain the existing issue validation, direct links, Home, Back and Forward behaviour. Omit sidebar and tooltips from print.

<a id="33-content"></a>
### 3.3 Content

Use one full-width panel for a process map, a register or a procedure. Allow one, two or three columns for independent summaries where space permits. Place the layout choice in Settings. Apply it only to compatible panels. Put local actions within the relevant panel. State the selected activity or product once in the panel heading. On each top-level view, show a matching title only once when the active view name is visible in the title bar. Keep distinct content headings visible and show the matching heading in the content when the title bar hides the active view name. Keep the level-one heading and its focus role in both layouts. Apply the [Engineering workflow title rules](#engineering-workflow-titlebar) to that overview.

<a id="34-resize-and-zoom"></a>
### 3.4 Resize and zoom

Follow [§3.1.2](#menu-bar) for action priority and overflow. At 1280 and 1920 CSS pixels, fit the actions on one line and fill the remaining width after sidebar resize. At 880 pixels and below, use one column with the navigation drawer initially hidden. Give grouped actions an accessible overflow menu. At 390 pixels, allow a compact title, keep Search and menu access visible and default to the workflow list. Fit the shell without horizontal page scrolling. Wide tables or diagrams may scroll inside their own labelled region. Reflow after browser zoom, font or theme changes.

<a id="35-notices"></a>
### 3.5 Notices

Identify the affected item, the problem and the next available action. For example, “DEV-043 is planned. Open the task sheet for the proposed contents.” Keep a related warning with its item. Use the pinned warning region for faults affecting several items.

<a id="36-status-information"></a>
### 3.6 Status information

Pair action icons with visible text except for the panel toggles and compact controls in §§3.1.2 and 3.2. Give every icon-only control an accessible name and tooltip. Announce changes in results and status politely. Mark provisional schedules, estimates and unassigned roles. Display progress only when an accepted record establishes it.

<a id="37-reader-entry-and-help"></a>

<a id="reader-entry"></a>
### 3.7 Reader entry and Help

Both viewers open on the shared shell with an unloaded content view. In the content area, show “Choose **Data Management → Load data** and select **EMS-Data.json**.” The menu bar must be available at startup. Use the existing content and status styles. Startup does not open an upload modal. Keep file drop as a secondary entry route on the unloaded content view.

<a id="table-3.7-1"></a> **Table 3.7-1 · 3.7 Reader entry and Help**

| State or action | Required behaviour |
|---|---|
| Data Management | Show one Data Management menu in the top menu bar on both viewers. Give the menu an accessible name and visible keyboard focus. It must remain reachable on narrow and zoomed views. |
| Load data | Before the first valid load, show Load data in the menu. Activate it by pointer or keyboard to open the native local JSON file picker. Cancel returns focus to the opening control and leaves the startup instruction visible. |
| Valid first load | Show the normal landing view and its data issue and status date. Replace Load data with Reload data in the same menu. Use the normal menu and action styling. Do not flash, pulse or highlight either control to signal a successful load. Keep ordinary focus feedback. |
| Invalid first load | Keep the startup view and menu available. Show a readable error in the content area and allow retry. |
| Reload data | Open the same JSON picker. Validate the selection before replacing the loaded data. Keep the current data and view after cancellation or rejection. Show actionable feedback on rejection. Apply the same normal styling after a successful reload. |
| Publish data | Show this additional action in the Interactive System menu only. It opens the existing publication interface. Closing that interface returns to the startup view or the previously loaded view. |

Help explains workflow symbols, abbreviations, revision states, keyboard use, print scope, file access and the document control contact route. Provide a clear route back to the item that opened Help.

<a id="38-publication-method"></a>
### 3.8 Publication method

The Interactive System publishes data for both viewers. Data Management reads selected Excel columns, Markdown logs and framework definitions locally. It validates identifiers and effective file references and downloads a candidate JSON. Document Control archives the prior issue and installs the verified replacement. Each viewer reads the file selected by the user. Use the same JSON for both pages. Keep styles, scripts and help in each HTML. No server is required.

Show the data issue and status date on each page. Provide Reload data. Validate the schema, keys, links and current issue before replacing a view. Give a visible error and retain the last usable data after an invalid selection. Reject older issues during the session. On a new session, the reader checks the issue against the distribution record. Never send the file to an external service.

<a id="39-standalone-delivery"></a>
### 3.9 Standalone delivery

Open each HTML file directly from disk. Embed all required CSS, script, icons, help, diagrams and navigation information. Keep the interface operational with the network disabled and with either viewer and the selected JSON. The browser must make zero automatic external requests. Only an explicit user action opens an associated file or portal location under §5. The page must retain its place when the user returns.

<a id="310-data-management-in-the-interactive-system"></a>

<a id="publisher"></a>
### 3.10 Data Management in the Interactive System

In the Interactive System, choose **Data Management → Publish data** to open the offline publication interface. See the [UI work plan](workplan/EMS-UI-Development-Workplan-v0.63.md#tasks).

<a id="table-3.10-1"></a> **Table 3.10-1 · 3.10 Data Management in the Interactive System**

| Panel | Required behaviour |
|---|---|
| Source files | Allow explicit offline file selection. Identify both Excel workbooks, framework configuration, the three Markdown logs and the prior issued JSON. Show selected filenames and dates. Accept selected release PDFs or a selected folder when applicable. Keep JSON reading available at startup. |
| Validation | Validate expected headers, source versions, IDs, task and activity relationships, review and issue states, and required release evidence. Recalculate derived fields from source values. Report input, field and row or record ID. Block export on errors. |
| Change review | Compare with the previous issued JSON. Show added, revised and withdrawn records, outstanding warnings, source cut-offs and the total counts. Distinguish proposed, pending and effective document revisions. |
| Publication | Show prospective issue, status date and compatible schema. Save a candidate JSON explicitly. Offer download even when direct Save As is unavailable. Verify the candidate in both pages before controlled distribution. |

Parse the active record table in each Markdown log by its headers and IDs. Preserve inline links and escaped table separators when finding fields. Treat task and record references as keys. Keep closed history and historic task IDs distinct from active counts. Report duplicates, parse failures and unmatched active references. Select public fields and omit internal locations, names and approval evidence. Display the final source IDs in the publication preview.

Use an offline Excel reader packaged with the System. Read user-selected files only. Validate required PDFs through explicit file selection before export when the issue includes effective file links. Display release evidence for Document Control’s confirmation. Final approval and distribution follow the existing controlled process. On errors or cancellation keep the loaded issue available. Use accessible status and error messages and move keyboard focus to the validation summary after a failed run.

<a id="4-activity-and-development-panels"></a>

<a id="panels"></a>
## 4. Activity and development panels

<a id="41-standard-activity-view"></a>
### 4.1 Standard activity view

<a id="table-4.1-1"></a> **Table 4.1-1 · 4.1 Standard activity view**

| Section | Content |
|---|---|
| Start | Objective, trigger, prerequisites, source of inputs, accepted revision and scope limits |
| Perform | Responsible role, numbered actions, applicable standards and expected intermediate outputs |
| Use documents | Direct links grouped by purpose. Identify required and conditional tools and explain each condition. |
| Check | Checker, independent review where applicable, criteria, evidence and decision authority |
| Hand over | Deliverable, recipient, acceptance evidence, next action and location of records |
| Resolve an exception | Hold condition, affected scope, person to notify, correction, repeat check and return route |

<a id="42-development-task-and-phase-views"></a>
### 4.2 Development task and phase views

For each DEV task, show purpose, required contents, dependencies, source of requirements, product type, related tools, drafting phase, proposed author, checker, approver, estimated effort and due date. Give access to the pilot case, acceptance criteria, implementation arrangements and revision record. Mark unknown values “To confirm”. A proposed role may differ from the person appointed for a project.

Each PM task and phase panel shows its lead, timing, prerequisites, activities, milestones, deliverables, risks, exit evidence and decision owner. Link to each relevant task. Display pilot roles, test inputs, expected evidence, failed-case response and retest requirements together. Give the three pilots direct access from the programme.

<a id="development-and-revision-actions"></a>
#### 4.2.1 Development and revision actions

In Document development, provide the accepted brief, related tools, authoring instructions, proposed steps and controlled records route. In Revision management, show the exact effective issue and any proposed revision in separate fields. Link changes to affected activities, templates, decisions, projects and training. Record the date of the displayed information. For distributed copies, omit private comments, internal paths, sample signatures and personal contact details.

**Prepare review request** opens a local form for a selected candidate. Supply its DEV ID, controlled ID if allocated, title, frozen revision reference, submission purpose, change summary, supporting items, checklist, originator, reviewers and due date. Flag missing required values. Permit preview, cancellation, copying or download for submission through the confirmed channel. Keep any export limited to the permitted audience. Label a prepared request “Awaiting registration”. The controller assigns the review ID and records dispatch in the shared register.

**Prepare approval request** identifies the reviewed revision, dispositions, trial record, quality confirmation, endorsement, requested scope, proposed effective date and designated authority. List missing evidence and unresolved blockers. Allow a readiness check even if formal submission is pending. Send the verified package through the controlled route in [§17](workplan/EMS-Master-Workplan-v0.24.md#lifecycle). Display a signed decision only from the published register extract.

A local action can prepare a request or open an authorised record. The controlled system holds assignments, signatures, permissions and decisions. Keep the submission and approval features in a labelled demonstration context until the responsible roles and routes are confirmed. A demonstration must never write to a live location or generate a real notification.

<a id="43-registers"></a>
### 4.3 Registers

Use the [tracker rules](workplan/EMS-Master-Tracking-Register-v0.31.xlsx) for the working view. Show phase, task, owner, status, next action, due date, open decisions and issues, latest update and evidence. Expand a phase into tasks and a task into subtasks or linked DEV products. Restore the selected row on return. Keep historical preparation records outside active counts.

Provide filters for assignee, phase, status, due date and record type. Include quick access to work ready to start, overdue work, pending decisions, open issues, reviews, recent updates and accepted deliverables. Open a task to see instructions, predecessors, decision history, issue references and verification evidence. Display the snapshot date. Publish only permitted summaries. Direct edits to the working register.

Test the PM-01 decision route, an unresolved issue, a task with two predecessors and the link back from a DEV item. Reconcile scope counts by record type. Confirm the published view preserves the recorded status date and omits private evidence.

Use the full available height for main registers under [§3.1.1](#cards-and-lists), including activity, document and development registers. Keep headers stable above independently scrolling rows. Show the total matching count. Keep headings and cells aligned during scroll and resize. Above 200 results, paginate at 200 rows per page. Reset to page one when filters change. Print the complete requested selection.

<a id="44-detail-and-return"></a>
### 4.4 Detail and return

Use the selection and return rules in §3.1.1. A row opens one detail at a time. Use a named button with expanded state. Selecting a second row closes the first. A document may open a full-width detail view. On return, restore the originating row, search term, filters and focus. Keep browser Find available.

<a id="45-worked-acceptance-example"></a>
### 4.5 Worked acceptance example

A requisition engineer selects WF07.1. The page shows the approved duty as an input and the enquiry package as an output. It links to the DEV-042 procedure, DEV-043 datasheet template, DEV-050 supplier document list and DEV-083 completeness check. Each record links back to WF07.1. The user can follow WF07.2 to the G2 purchase decision and WF07.3 to the G3.5 shipment decision and DEV-076 checklist. A missing required witness record leads to the hold and correction route.

<a id="5-document-access-and-issue-control"></a>

<a id="documents"></a>
## 5. Document access and issue control

Keep a short summary with every file link. Display the title, ID, revision, issue status, applicability, owner, effective date when assigned, format and available access route. Show the file's purpose before the user opens it. Keep internal source names, private references and personal drive paths out of the shared edition.

<a id="table-5-1"></a> **Table 5-1 · 5. Document access and issue control**

| Available material | User action | Publication check |
|---|---|---|
| Embedded information | Open the relevant section by fragment. | Resolve each unique target in the same HTML. |
| Authorised file in the offline package | Open a relative link such as `Templates/Example.xlsx`. Label the file type and “Requires offline package”. | Resolve from the HTML location. Check the exact file, case, revision and permissions after moving the complete package. |
| Controlled online document | Show “Open controlled copy · Online” and the document ID. Use an approved HTTPS destination. | Verify the target and permissions with the intended user role. Keep the offline summary available. |
| Proposed item | Open its task sheet and planned contents. | Suppress file actions until a file is issued for the stated use. |
| Restricted or unavailable copy | Offer the reference permitted for the audience and a document control contact route. | Explain how to request access or obtain the matching package. |
| Superseded or withdrawn revision | Show its status and the successor when known. | Remove active-use links to obsolete copies. Retain permitted history. |

Use native links for file destinations and buttons for interface actions. Label links that open another window. Resolve package paths within the distribution folder. Account for spaces and non-ASCII names. Provide a way to copy the document ID and a plain-language recovery instruction before leaving the page. A local browser may report an unavailable file outside the HTML. Verify targets during publication and avoid claims of live availability.

<a id="51-adding-or-replacing-a-file"></a>
### 5.1 Adding or replacing a file

1. The owner selects the task or requests a new entry. Document control checks the permanent ID, affected workflow steps, issue purpose and intended users.
2. On receipt of a candidate, store the review copy under its revision and record the restricted location in the register. The team edition shows permitted metadata and the task sheet. Apply permissions at the storage location.
3. For an authorised issue, confirm release conditions and date. Check the exact file against its decision, then update the effective link and distribution manifest. Preserve an earlier effective link while a draft or future issue is pending.
4. Publish the revised JSON and check the return links and issue labels in both pages. When a copy is withdrawn, provide the replacement or withdrawal notice. Record the recipients and recall the previous distribution. Each standalone copy reflects the version distributed on its issue date.
5. Use the [proposed register fields](workplan/EMS-Development-Registers-v0.21.md#register-design) and [revision rules](workplan/EMS-Development-Registers-v0.21.md#revision-states). Store permitted summaries in the shared JSON. Keep working registers and approval evidence under controlled access.

An editable form opens as a template for a new working copy. Show where the completed record goes. Keep trial files visibly marked with their permitted scope. Document control confirms revision, effective date and authorised destination before publication. Status changes require a dated decision in the controlled record system.

<a id="6-visual-standard"></a>

<a id="visual"></a>
## 6. Visual standard

Define one shared set of EMS styles for both pages. Use semantic CSS variables for surfaces, text, borders, focus, accent, navigation states and status colours. Embed the same definitions in both files. Use the six themes `light`, `dark`, `sky`, `ocean`, `presentation` and `contrast`. The initial light theme uses navy title, navigation and status areas, a white menu and white content panels. In every theme keep the selected page, links and keyboard focus distinct.

<a id="table-6-1"></a> **Table 6-1 · 6. Visual standard**

| Property | Standard |
|---|---|
| Font | Use `--font-ui` for interface and diagram text. Use 'Segoe UI', system-ui, -apple-system, 'Inter', 'Source Sans Pro', Roboto, Helvetica, Arial, sans-serif. |
| Header | Project 17 px/600, application 12 px/500, issue metadata 11 px/400. Stack with 2 px gaps. Active view 16 px/600. |
| Body and controls | Body 13 px/400 with 1.45 line height. Section title 13 px/600. Control text 12 px/600. Navigation 14 px/400 and 600 when selected. |
| Spacing | Use 4, 8, 12, 16, 24, 32 or 48 px for normal spacing. Use one 14 px gap between adjacent panels. Use 20 px header insets and 8 px between actions. |
| Corners | Panels and table surrounds 10 px, cards and inputs 8 px, buttons 6 px. Use a single outer border on tables. |
| Contrast | Maintain at least 4.5 to 1 for normal text and 3 to 1 for essential visual boundaries and focus indicators. Measure real foreground and background pairs, including highlighted rows. |
| Settings | Offer Theme, text size and supported panel layout. Retain preferences when browser storage permits. Fall back to usable defaults when storage is unavailable. |

<a id="7-controls-and-accessibility"></a>

<a id="controls"></a>
## 7. Controls and accessibility

<a id="71-actions-and-search"></a>
### 7.1 Actions and search

Use native controls with text or accessible labels. Provide a visible focus indicator. Use a 32 px minimum control height. Keep the active choice and disabled reason clear. Use the [single scoped search field](#unified-search) for the collection and All EMS. Keep structured filters separate.

Allow relevant filters for role, discipline, project class, workflow, element, subject stream, document type, status and gate. The development register also supports phase. Combine values within one dimension by OR and different dimensions by AND. Show unassigned records explicitly. Clearing every value in a dimension gives zero results until the user resets or selects a value.

<a id="711-one-search-field-with-selectable-scope"></a>

<a id="unified-search"></a>
#### 7.1.1 One search field with selectable scope

Use one labelled menu-bar search form for both viewers. Remove the separate global Search button, collection search boxes and results-page input. Keep a visible scope name beside the query. A placeholder such as **Search gates…** supplements the accessible label. Use **All EMS** for the loaded issue. All searches run offline.

<a id="table-7.1.1-1"></a> **Table 7.1.1-1 · 7.1.1 One search field with selectable scope**

| Starting context | Initial scope and choices |
|---|---|
| Activities, Gates, EMS elements, Document library, Responsibilities, Reviews and approvals, Management controls, Project application, Learning and examples | Search the current collection. Offer **All EMS**. Use user-facing names such as **Activities**, **Gates** and **Documents**. |
| Workplan registers, programme, Organisation and other searchable collections | Use the relevant collection name and **All EMS**. Apply the same rules to corresponding pages in both viewers. |
| A selected category with sub-items | Start with that category. Offer its parent collection and **All EMS**. For example, show **EL13**, **All EMS elements** and **All EMS**. |
| Engineering workflow, Settings, Help, global results and pages without a searchable collection | Use **All EMS**. Preserve the map stage filter separately. |

**Interaction and return**

1. Focus the field by pointer, touch or the slash key. Ignore the shortcut during text editing, composition and modal interaction. Preserve browser Find. An expandable control brings focus to the same field.
2. Apply a local query after a short typing pause. Enter submits immediately. Keep the collection in place and show the matching and total counts. Start a changed query on page one. Announce result counts politely without moving focus.
3. Keep the term when the user changes scope. Search the selected scope immediately for a non-empty term. Offer **Search all EMS for “…”** below local results, including zero matches. For an empty local result name the collection, show active filters and offer **Clear search** and **Reset filters** separately. Never widen scope silently.
4. Keep structured filters independent. Apply the query and active filters together. Clear search removes only the term. Reset filters retains the term. Preserve local filters when widening scope. Do not apply them to unrelated records in All EMS. Show applicable filters and counts on return.
5. Show All EMS results in the main stage. Group by record kind and offer an All results choice and kind filters with counts. Show ID, title, location and the reason for a match where it is not obvious. Keep the query in the menu bar. Explain empty global results and offer recovery. Apply §4.3 pagination and §7.3 print rules.
6. Open individual records in the inspector. Open page and map destinations on their correct routes. Keep a named return action such as **Return to Gates**. Closing details restores the invoking result. Back and Forward restore the query, scope, filters, kind, sort, presentation, page, scroll anchor and focus. Escape dismisses the nearest open popup or expanded search field before it affects the inspector. It preserves the term.
7. Retain the query and scope when switching presentations. For category cards, show categories with matching child records and the matching counts. Preserve direct category matches. Distinguish category totals from record totals. On ordinary navigation initialise the new context or restore its saved session state. Never carry a local restriction silently into an unrelated page.

**Record coverage and ranking**

Build one search index from the selected validated issue before rendering cards or lists. Use stable record kind and ID together. Preserve distinct document and task identities even if their displayed IDs coincide. Index applicable workflows, activities, gates, elements, documents, controls, responsibilities, review and approval content, guidance, examples, tasks, decisions and other published records. Include accessible page destinations. Use the owning page for guidance without an independent record ID. Do not infer authority, search private working data or fetch linked files.

Use the same case-insensitive matching and abbreviation rules in both scopes. Include permitted titles, identifiers, document numbers, scope, owners, roles, authority, evidence, hold conditions, descriptions, actions, outputs and explicit relationships. Keep literal matches when expanding abbreviations. Search the full record even when a card omits a field. For a fixed scope, term and filters, compute matching IDs once before grouping, sorting or pagination. Both presentations must expose the same matching records.

Rank exact record ID first, followed by exact document number, exact title, ID prefix, title keywords, recognised abbreviation, descriptive field and related record. Preserve issue order for ties. Put the group containing the best match first. Show each record once with its strongest reason. For example, a search for **permits** should identify the evidence field on G4 even if the summary omits it.

On successful reload replace the index and the displayed issue together. Reapply valid criteria, update results and eliminate stale links. Announce a removed scope or selection and offer the nearest valid scope. On cancellation or rejection keep the previous index, query, results and context. Show the loader recovery message.

<a id="712-result-counts"></a>

<a id="result-counts"></a>
#### 7.1.2 Result counts

Follow [P7.24](workplan/EMS-UI-Development-Workplan-v0.63.md#count-table-plan). Give each collection one polite status beside its heading or above its cards. Use muted text, a specific noun and correct singular or plural. Avoid duplicate counts in the status bar and search feedback. Keep pagination separate. Use validated issue data before pagination. Sorting, switching presentation and paging do not activate filters.

<a id="table-7.1.2-1"></a> **Table 7.1.2-1 · 7.1.2 Result counts**

| State | Example from Issue 12 | Rule |
|---|---|---|
| Default | 36 activities · 107 documents · 9 gates | Show the total for the current scope. Each example belongs to a separate page. |
| Filter only | 3 of 36 activities | Compare with the unfiltered collection in the current scope. Indicate active filters even when all items pass. |
| Local search within WF01 | 1 of 3 activities | Compare with the records left after structured filters. Keep the search term, widening action and any match evidence. |
| Grouped cards | 12 process groups (11 workflows and VR under [Table D.2-1](workplan/EMS-Development-Registers-v0.21.md#table-d.2-1)) | Count visible groups separately from their children. Show the activity or document count once per card. Preserve direct group matches. |
| Empty | No activities found | Give one message. Offer only applicable recovery actions. Clearing search retains filters. Resetting filters retains search. An empty source requires no filter reset. |

Keep distinct tracker expansion information, related group counts and business metrics. Retain the separate All EMS search scope and its paging.

<a id="72-tables-and-keyboard-use"></a>
### 7.2 Tables and keyboard use

Use semantic tables with a caption, header associations and consistent column widths. Keep each word in every column heading intact. Multiword headings can wrap between words. On narrow screens, keep horizontal overflow inside the scrollable table area. Verify aligned headings and readable print layouts. Align numeric values to the right. Preserve full titles through wrapping or accessible details. Use the [row and focus rules](#table-feedback). Use arrow keys within interactive grids. Provide equivalent touch actions.

<a id="table-feedback"></a>
**Table feedback.** Apply a subtle row tint on pointer hover, starting at 5% theme accent. Restore the previous background on exit. Keep borders stable. Underline the hovered link only. Do not shade the column, change its header, outline the cell or underline the cell edge. Keep the selected row visible with a 12% accent tint and a 3 px leading indicator. Hover must preserve selection. Give the focused control a contrasting 2 px outline on keyboard focus. Retain the stronger card hover background and accent border. Exclude transient effects from print.

Support Tab and Shift+Tab through controls, Enter to follow links, Enter or Space to activate buttons and Escape to close temporary panels. Contain focus in modal dialogs and return it to the opener. Expose expansion, selection and sort order to assistive technology. A diagram must have an equivalent text route.

<a id="73-print"></a>
### 7.3 Print

Offer the current activity, task, phase, checklist or register selection as applicable. Offer the entire workplan in the [Print menu](#menu-bar) at every width. Print the edition, revision, status and date. Expand all relevant detail and release scroll limits. Repeat table headings across pages. Keep checklist items with their criteria. Remove navigation, temporary highlights and controls. Check A4 output for clipping, missing rows and unreadable diagrams.

<a id="8-layout-harness-and-acceptance-tests"></a>

<a id="tests"></a>
## 8. Layout harness and acceptance tests

Test each delivered HTML file. A source inspection verifies structure. Browser measurements verify layout and interaction. Use the [workplan adoption record](workplan/EMS-UI-Development-Workplan-v0.63.md#evidence) for ownership and reporting.

<a id="81-harness-setup"></a>
### 8.1 Harness setup

Configure a target for each file, for example `ems-system` and `ems-workplan`. Point each target at its delivered HTML. Use the EMS specification and the shell after file selection. Declare an inline classic script if used. The layout harness must run structural and browser geometry checks on both pages. Keep each configuration with the EMS test resources. Supply the harness with the correct target and specification path.

For the existing layout harness, use Tier 1 for structure and Tier 2 for geometry. Adapt the rendered table, interaction and contrast checks from Tiers 4, 5 and 8 for loaded content. Where a generic tier requires a loaded sheet or skips a measurement, run the equivalent EMS browser test. Record which check executed and the actual number of elements measured. Treat an empty sample as a coverage gap.

<a id="82-required-cases"></a>
### 8.2 Required cases

<a id="table-8.2-1"></a> **Table 8.2-1 · 8.2 Required cases**

| ID | Method | Acceptance evidence |
|---|---|---|
| UI-10a | Both viewers, layout | Check all applicable defaults, both directions, reload, unavailable storage and hidden single choices. At 1280 × 720, 1920 × 1080 and 390 × 844 repeat with zoom, filters and inspector. Verify remaining height, sticky headings, local overflow and reachable controls. |
| UI-10b | Issue substitution | Load two valid issues into identical files. Change IDs, order, links, owners and counts. Verify both views, grouped totals, filters, search, details and print. Test zero, one, 16, 17, 24, 25, 200 and 201 results. Reject invalid data without losing context. |
| UI-10c | Interaction | Test keyboard, pointer and touch in all six themes. Confirm one action per activation, persistent selection, visible focus and hover exit. Switch while filtered and scrolled with details open. Check category return, Back, Forward and Escape, including WF04.2 after width changes. |
| UI-11a | Menu and navigation | Test both viewers at 1920, 1280, 880 and 390 px, 125% and 200% browser zoom, all themes and Extra large text. Include Presentation at 1280 px. Check one desktop row, 32 px minimum targets, focus, both panel states, title destinations, startup, overflow and full Workplan print at 390 px. |
| UI-11b | Scope and recovery | Confirm one query input across pages and results. Enter DEV-042 in Activities with Issue 12. Extend to All EMS without retyping and open the exact document. Verify slash, Enter, Escape, browser Find, independent reset actions, local counts and empty results. |
| UI-11c | Matching and coverage | With Issue 12, permits finds G4 in both presentations and Resources and competence finds control 9.1 in All EMS. Verify abbreviation IFC, exact ID priority, ID collisions, hidden-field reasons, grouped destinations and equivalent matching IDs before pagination. |
| UI-11d | Navigation and issue change | Verify scoped category counts, result paging, inspector return, Back and Forward with pointer, keyboard and touch. Load a second valid issue into unchanged HTML. Check additions, removals, roles, order, links, print and removed scope recovery. Reject an unsupported issue without losing the previous results. |
| UI-12a | Icon and route coverage | Compare all 10 System and 16 Workplan primary links plus Settings and Help in each viewer with §3.2.2. Check order, grouping, unique destinations, accessible names and shared symbols. Exercise every link in both desktop modes. Verify inactive startup, valid load, rejection and recovery with two supported issues. |
| UI-12b | Geometry and preferences | Test 1920 × 1080, 1440 × 900, 1366 × 768, 1280 × 720 and 1024 × 600. Check both sides of the 1280, 881 and 541 px boundaries and 390 × 844. Measure 56 px compact width, divider removal, expanded width restoration, pointer and keyboard clamps, scrolling and pinned utilities. Test reload, viewer isolation and unavailable storage. |
| UI-12c | Interaction and accessibility | In all six themes check hover, pressed, selected and focus states, §6 contrast, tooltip timing, edge placement, Escape, touch activation and drawer return. Repeat at Extra large text, 125% and 200% zoom and with reduced motion. No clipped labels, obscured links or unexpected expansion. |
| UI-12d | Workspace and regression | Toggle with a filtered register, scoped search, cards, map and inspector open in applicable combinations. Verify reflow, position, selection, no new history entry, Back and Forward, full print exclusion and offline operation. Record actual visible item counts after separators. |
| UI-13a | Primary navigation order | Check all four groups per viewer against §3.2.2. Preserve landing pages, full link names, routes, icons, keyboard order and pinned utilities in all modes. |
| UI-13b | Group visibility | Check default and Extra large text, the 450 px threshold, both desktop modes, mobile drawer and print. At default text show all ten System links at 1280 × 720 and the first eight Workplan links at 1024 × 600. Measure visible counts after grouping. |
| UI-14a | Counts | Verify both viewers, singular and plural, filter alone, search alone, combined scope, category cards, no results, clear and reset, issue changes and page boundaries. Check one announcement per collection. |
| UI-14b | Table feedback | Across six themes verify subtle row hover, unaltered column, header and borders, pointer exit, selection, keyboard focus, card emphasis and print. |
| UI-01 | Layout harness Tier 1 | Both targets declare the viewport, inline assets, all shell markers, sidebar toggle and resize markers. Check native controls, unique IDs and absence of automatic external dependencies. |
| UI-02 | Layout harness Tier 2 | Measure header and content order, desktop compact mode, mobile drawer, width clamp, restored width, warning bounds, visible focus, 14 px panel gaps and bottom bar. Test 1280×720 and 1920×1080. Repeat resize checks at 880 and 390 px and browser zoom at 125% and 200%. No clipped actions or horizontal page scroll. |
| UI-03 | Browser, tables and interaction | Visit every menu item. Test keyboard and pointer use, filters, exact search, empty results, header alignment after scroll, detail return, invalid fragments and pagination when applicable. Verify the same activity through diagram and list. |
| UI-04 | Browser, visual checks | Select all six themes through Settings. Measure text and focus contrast including hover and selection. Test text scaling, saved preferences and unavailable storage. |
| UI-05 | Relationship and decision checks | Resolve every activity and product link in both directions. Check the §4.5 example, multiple decisions on C07 and an unassigned gate case. Changing a drafting phase must preserve project decisions. Verify the correct authority for each release. |
| UI-06 | Offline, package and access | Open each viewer from disk with the network disabled. Confirm the startup instruction and menu are visible, with no startup modal. Open Load data by keyboard and pointer, select a valid JSON and confirm the normal Reload data styling with no success animation. Check cancellation, retry and the System-only Publish data action. Test replacement, stale data, malformed input, invalid paths and recovery. Exercise search, help and navigation. Check for automatic requests and script errors. Test a relocated package, a missing file, a superseded revision, a proposed item and a restricted destination. Verify portal access separately with authorised users. |
| UI-07 | Print and content review | Print an activity, long register, multi-page checklist and complete workplan as applicable. Compare first and last records, totals, headers and revision labels with the selected content. Check the printed and published material for private source identifiers. |
| UI-08 | Edition comparison | Verify common labels, terms, IDs, owner roles, release status and applicable decisions across pages and the controlled index. Confirm the correct landing views, phase handoffs and pilot links. Record discrepancies and repeat affected checks. |
| UI-09 | Timed user trial | Time three users finding the site hold decision, guarantee test and factory checklist. Record the correct destination, revision, assistance and elapsed time for all nine attempts. Target less than 90 seconds per attempt. |

For the v0.13 planning baseline, reconcile 12 workflows, 36 activities, 14 continuous controls, 16 elements, 107 proposed products, 220 activity links, 42 subjects across nine streams, nine gates including G3.5, three pilot scenarios and 13 cases. Check the relationships as well as totals. Use the applicable approved register for later editions.

<a id="83-pre-mobilisation-evidence"></a>
### 8.3 Pre-mobilisation evidence

Run the [DEV-042 demonstration](workplan/EMS-Development-Registers-v0.21.md#demo) before distribution. Include these cases in UI-03, UI-05, UI-06 and UI-08.

<a id="table-8.3-1"></a> **Table 8.3-1 · 8.3 Pre-mobilisation evidence**

| Case | Expected result |
|---|---|
| Prepare, cancel and export a review request | Required fields and the exact copy are clear. The shared state remains pending until the controller registers it. |
| Incomplete approval evidence or returned comments | The user can identify the missing record, owner and return route. A prepared request cannot imply approval. |
| New draft during an effective issue | The team view identifies the current copy. The workplan labels the candidate separately. |
| Future issue, missing replacement or withdrawal | Check the previous issue stays in effect when permitted. A withdrawal without replacement removes the active link. |
| Simulated issue and refresh | Both regenerated views show consistent revision details and back-links. Private working locations and real decisions are absent from the sample. |

<a id="84-release-evidence"></a>
### 8.4 Release evidence

PM-08 verifies the briefing files with isolated examples. P7 repeats affected checks with authorised files and real permissions. Record live-only cases against T7.3. UI-01 through UI-08 are required for the features and files in the proposed release. Log the reason for any inapplicable subcase. A required test that fails or lacks evidence prevents acceptance of that scope. UI-09 is a pilot target. Review every miss with the pilot lead. Use separate pass, fail, skipped and manual results. Record the actual edition, environment, check, result and evidence location. Repeat failed checks after correction.

<a id="ui-09-browser-publication"></a>

<a id="publication"></a>
### 8.5 UI-09 Browser publication

Select valid and invalid workbooks, framework inputs, logs, prior JSON and release files. Compare changed data in both readers. Verify a failed or cancelled publication preserves the current issue. Test download, keyboard and narrow screens with networking disabled.

<a id="9-publication-and-maintenance"></a>
## 9. Publication and maintenance

1. The content owner verifies the publication scope, active revisions, authority, effective dates and permitted summaries.
2. The digital lead prepares both files from the agreed content. The document controller verifies the package contents, links and supersession list.
3. The tester runs §8 against the distribution copies. Record corrections and repeat affected tests. Verify changes to common controls in both editions.
4. The release authority records the decision. Document control issues the dated copies and withdraws superseded material. The page shows the issue status and instructions for checking the current revision.
5. For a changed product, review every linked workflow, task, form, decision, print view and example. Reissue affected editions after verification.

<a id="10-consolidated-workplan-reference"></a>

<a id="reference-navigation"></a>
## 10. Consolidated workplan reference

Owner approval on 22 December 2026 covers [RW01.8](workplan/EMS-Review-Management-Workplan-v0.23.md#navigation) in the generated reading copy. Use the reference palette and type. Allow a compact sticky 52 px title bar and 44 px chapter bar. Display the publication revision by the title. Place one search field at the right. Move the date, source revisions, change summary and publication history into expandable details. Anchor destinations must clear the actual header height.

Generate chapter links from the publication list in programme order. Indicate the active chapter with text emphasis and an underline. Track manual scrolling and reveal the active link. Keep a single line with overflow arrows and touch scrolling. At phone widths show a workplan selector and a search button that opens the field. Keep Sections available in the second row. Derive its hierarchy from the active plan's headings. Support keyboard navigation, Back and Forward and return to Contents.

Search all workplans by default or limit search to the current workplan. Retain the query during navigation. Search literal text and IDs without case sensitivity across headings, lists, paragraphs, table cells, revision records and diagram labels. Rank exact IDs above partial references. Group matches by source with section, context and counts. Show a single empty message. Allow clear, previous and next controls. Slash focuses search. Enter and Shift+Enter step through results. Escape dismisses the open panel. Preserve browser Find. Reveal collapsed ancestors and scroll wide tables into view. Use soft match highlights and a distinct active highlight. Omit controls and highlighting from print.

Verify the generated file offline at wide, medium and narrow widths. Test anchor offsets, scope changes, data replacement, search recovery, keyboard and pointer input, print and removal of superseded content. Keep executable code local and allow only the publication script through the page security policy.

<a id="101-controlled-references"></a>
### 10.1 Controlled references

Show the document number below each workplan title. Include numbered sections in navigation and link the contents to permanent anchors. Allow the reader to collapse revision history. Highlight direct targets. Rank the primary indexed record ahead of mentions on exact ID searches. Keep previous anchor destinations and expose captions for tables and diagrams. Check search, deep links, closed history, print and responsive layout.


<a id="102-review-access-and-decision-boundaries"></a>
### 10.2 Review access and decision boundaries

The reading copy preserves permanent section and record targets. In a review workbook, selecting the question opens the copied evidence. Open source navigates to the referenced chapter and Open record navigates to the named register entry. If a companion file is unavailable, use the local evidence and identify the missing document to Document Control.

DC08 defines a future Interactive Workplan interface. Offer the issued workbook, source proposal, decision, dependencies and status from the validated issue. Display the subject ID, source revision and decision status. Keep unissued subjects selectable. Explain how to request the file by ID. Separate an unavailable file from an unissued review. Never imply approval from access. Retain focus on return and expose the same actions to keyboard users. Verify two supported issues, missing files, stale references, invalid input recovery, narrow views and print under §§8 and 9 before release.
