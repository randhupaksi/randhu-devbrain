# UI Interaction Intelligence

## Responsibility

This module owns the shared reasoning for translating an interface element's meaning and actual behavior into useful visual feedback. `core/ui-ux-principles.md` owns broader experience quality; `core/ui-design-intelligence.md` owns visual hierarchy and art direction; `core/design-system-intelligence.md` owns reusable tokens and component contracts. `ui-interaction-design` handles one or a few named controls. `ui-interaction-sweep` handles a complete screen or explicitly scoped surface family. Load only the owner that fits the requested scope.

## Start with the control contract

Before adding an effect, identify:

- what the element is and what action it performs;
- whether it is a link, button, toggle, input, menu trigger, selectable item, navigation item, or a noninteractive display;
- which state changes actually exist in the application;
- which input modes the project supports and which existing tokens or component conventions apply.

Use real behavior and project evidence. Do not make a passive element look interactive, invent a persistent state, or imply an action succeeded before its result is known.

## Distinguish states

| State | Meaning | Design check |
|---|---|---|
| Hover | A hover-capable pointer is over an actionable target | Optional pointer affordance; never the only way to discover or complete an action |
| Focus-visible | Keyboard or another modality has placed visible focus on a control | Keep a clear, high-contrast indicator; never remove the focus outline without an equally clear replacement |
| Pressed | A pointer or keyboard activation is currently being held | Brief feedback such as inset depth or a small position change; do not treat it as persistent selection |
| Selected/current | Application state says an item or mode is chosen or represents the current location | Show persistent state only when the actual product contract supplies it; use the correct semantics such as `aria-pressed` for a toggle or `aria-current` for current navigation |
| Expanded | A disclosure or popup is open | Follow the actual expanded state and preserve the trigger relationship and keyboard behavior |
| Loading/pending | An action is in progress | Reflect the real pending state, avoid duplicate submission where appropriate, and keep status understandable |
| Confirmed/failed | The action result is known | Show the actual result and a useful recovery path; announce status accessibly when it is not otherwise apparent |
| Disabled/unavailable | The control cannot currently perform its action | Use the product's actual availability semantics and explain the reason when users need it to proceed |

“Clicked” is an event, not a durable interface state. A click may start work, change a selection, open a menu, fail validation, or do nothing because the action is unavailable. Derive feedback from the resulting application state instead of treating every click as success.

## Match feedback to meaning

Choose the smallest treatment that makes the state or action easier to perceive. Depending on the product language, this can be a surface fill, border, underline, text or icon change, focus ring, elevation, inset depth, subtle movement, progress indicator, or status message. Check hierarchy, contrast, motion, and nearby controls together. Keep an existing visual system unless the requested work explicitly changes it.

A red outlined circular action may fill with red on hover when that action's meaning, contrast, and established visual language support the change. A subtle tinted surface may be clearer for an icon-only action. A pressed state can use a slight inset treatment. Persistent selection belongs only to a real toggle or selection contract. The shape and base color alone do not decide the treatment.

## Support every input mode

- Keep all actions usable with keyboard and touch. Do not make hover reveal the only label, explanation, or action.
- Use `:focus-visible` or the framework's equivalent for a distinct keyboard focus indicator. Preserve logical focus order and visible focus in forced-colors/high-contrast contexts where supported.
- Apply hover-only styling inside a hover-capability check such as `@media (hover: hover)` when the project uses CSS. A touch tap must not depend on hover persisting.
- Keep semantic controls and accessible names. Use native buttons, links, inputs, and state attributes when their behavior matches the contract.
- Respect reduced-motion preferences and existing motion tokens. Avoid movement that changes layout, causes disorientation, or delays input feedback.
- Preserve sufficient target size, text/icon contrast, zoom behavior, localization growth, and responsive layout.

## Review before applying a pattern broadly

For a single control, inspect its actual action, surrounding hierarchy, component variant, existing states, and visual tokens before changing it. For a whole-screen pass, inventory the actionable controls and group them by behavior before defining shared timing, focus, and feedback conventions. Apply a shared rule only after checking its consumers; similar appearance does not prove identical semantics.

Do not apply hover, pressed, selected, loading, or motion states to every element by default. Static labels, decorative marks, and passive containers should not gain false affordances. Avoid stacking color, movement, shadow, scale, and glow when one signal is enough. Reuse existing tokens and primitives when available; define a shared interaction contract only when actual reuse justifies it.

## Scope and reporting

For a component-level request, provide or implement a concise state-to-feedback map for the named control(s), including states that do not apply and why. For a surface-wide request, inventory control groups, define a coherent shared interaction language, then map only relevant states to each group. Preserve existing product behavior and report the files and checks actually changed or performed.

Use `ui-interaction-design` for one or a few named controls. Use `ui-interaction-sweep` for a whole screen or defined group of screens. Use `creative-ui-ux` when cross-surface visual direction is the primary outcome, and keep that skill's art direction distinct from this module's state-to-feedback reasoning. Use enterprise or accessibility specialists only for their separate task or review deliverable.
