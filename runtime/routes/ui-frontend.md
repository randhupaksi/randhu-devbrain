# UI and frontend routes

Paths are relative to the DevBrain root. Read the matching base guidance and add modules only when their stated conditions apply. For a distinct backend contract or implementation outcome, also use [backend and data](backend-data.md).

| Task / need | Modules to select | Primary skill when relevant |
|---|---|---|
| State feedback for one or a few named UI controls | `core/ui-ux-principles.md`, `core/ui-interaction-intelligence.md`, relevant project UI/token context | `ui-interaction-design` |
| Interaction consistency audit or implementation across a whole screen or defined surface family | `core/ui-ux-principles.md`, `core/ui-interaction-intelligence.md`, relevant project UI/token context | `ui-interaction-sweep` |
| Distinctive visual art direction or expressive composition on any UI surface | `core/ui-ux-principles.md`, `core/ui-design-intelligence.md`, `core/ui-product-contexts.md`, `core/ui-direction-library.md`; add `core/ui-interaction-intelligence.md` when interaction states are a distinct outcome; add `core/data-visualization.md` when analytical meaning is material; read `skills/creative-ui-ux/references/creative-direction-playbook.md` for a substantial direction | `creative-ui-ux` when art direction is primary; use `ui-interaction-design` or `ui-interaction-sweep` only when state-to-feedback work is also a distinct deliverable |
| Product UI, dashboard, CRUD | `core/ui-ux-principles.md`, `workflows/ui-task.md`; add `core/ui-design-intelligence.md` for a new surface, substantial redesign, or visual-hierarchy critique, `core/ui-product-contexts.md` for a relevant user/task lens, `core/ui-direction-library.md` for material style/composition choices, and `core/data-visualization.md` for analytical charts | `enterprise-ui-ux`; use `creative-ui-ux` when a distinctive cross-surface art direction is a central outcome, including for dashboards |
| Landing page, portfolio, public information/action journey, case study | `core/ui-ux-principles.md`, `workflows/ui-task.md`; add `core/ui-design-intelligence.md` for a new surface, substantial redesign, or visual-hierarchy critique, `core/ui-product-contexts.md` for a relevant user/task lens, and `core/ui-direction-library.md` for material style/composition choices; follow the selected skill for conditional references | `marketing-portfolio-ui-ux` for visitor narrative and conversion; use `creative-ui-ux` when distinct art direction is central |
| Contextual placeholder wording for user-specified form fields or forms | `core/ui-ux-principles.md`, applicable project form contracts, product voice, and existing design tokens | `form-placeholder-writing`; use `forms-validation` only for a separate validation/submission outcome |
| Platform-specific UI behavior or framework integration | `core/ui-platform-adaptation.md` plus the project's installed framework/platform documentation | Match the affected UI surface; use an engineering skill only for a distinct code or behavior outcome |
| Chart or analytical visualization choice | `core/data-visualization.md`, `core/ui-ux-principles.md`, and `workflows/ui-task.md` | `enterprise-ui-ux` |
| Dedicated accessibility audit or fix | `core/ui-ux-principles.md`, `workflows/verification-reporting.md` | `accessibility-audit` |
| Tokens, primitives, shared patterns, design-system migration | `core/design-system-intelligence.md`, `core/ui-design-intelligence.md` when direction is part of the outcome, `workflows/ui-foundation-pass.md` | `design-system-architect` |
| Frontend state/query correctness | `core/frontend-and-fullstack.md` | `frontend-state-management`; structural extraction uses `architecture-refactor` |
| Frontend performance investigation or optimization | `core/performance.md`, `workflows/verification-reporting.md` | `frontend-performance` |

| Requested outcome | Primary skill |
|---|---|
| Connect an existing frontend route, interactions, and established API into a working feature | `frontend-feature-engineering` |
| Form data, validation, submission, and error recovery | `forms-validation` |
| Locale selection, translation resources and internationalized application behavior | `internationalization-localization` |
| Public URL discovery, rendering and indexing-signal consistency | `technical-seo` |
