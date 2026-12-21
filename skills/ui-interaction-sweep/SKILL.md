---
name: ui-interaction-sweep
description: Audit or design coherent, component-specific interaction behavior across a complete screen or explicitly scoped interface family. Inventory controls and apply only semantically appropriate states.
---

# UI Interaction Sweep

Make interaction behavior coherent across a complete screen or clearly bounded group of screens while allowing each control to respond according to its real role. A sweep creates a shared interaction language; it does not put the same effects on every element.

## When this skill applies

Use this skill when the user asks for a whole-page, all-controls, or multi-screen interaction pass: consistent hover/focus/pressed feedback, button and control behavior, a motion pass, or a review of whether each interactive element responds appropriately.

Use `ui-interaction-design` for one or a few named components. Use `creative-ui-ux` when an overall visual thesis, composition, or cross-surface art direction is the primary outcome; use this skill when the main requested result is the interface's state-to-feedback system.

## Sweep the actual surface

1. Confirm the requested screen or surface family, its users, real actions, product identity, existing design tokens, framework conventions, and input modes.
2. Inventory actionable elements and group them by behavior: navigation, primary/secondary actions, toggles, selection controls, form inputs, disclosures, menus, rows/cards that are truly interactive, and asynchronous actions.
3. For each group, identify which states the application actually supports: hover, focus-visible, pressed, selected/current, expanded, pending, confirmed, failed, and disabled/unavailable.
4. Define a small shared interaction grammar for applicable timing, focus treatment, motion and feedback hierarchy. Preserve existing tokens and primitives. If a new shared contract is necessary, check its consumers before applying it.
5. Map only meaningful states to each control group. Implement the requested scope without changing product behavior or inventing successful outcomes.
6. Review representative controls and exceptions across keyboard, pointer and touch, responsive layouts, contrast, reduced motion, accessible names, and relevant loading/error states. Report any surface or state that could not be checked.

## Build consistency without blanket effects

Consistency comes from predictable signals and timing, not identical animation. A primary action may gain a clear fill and restrained press response; a text link may use underline or color; a toggle may expose persistent selected state; a menu trigger may reflect actual expanded state; an icon-only tool may use a modest target surface plus an accessible name. Passive text and decorative elements gain no interactive styling.

Treat hover as optional and pointer-capability-specific; never make it the only affordance. Keep a visible keyboard focus indicator, use pressed only as transient feedback, and derive persistent or asynchronous states from actual application state. Do not announce a click as successful before the result is known. Preserve semantic HTML and accessibility state semantics. Respect reduced motion, contrast, touch targets, zoom, localization growth, and the project's supported platform conventions.

Do not inject a universal scale, glow, lift, shadow, color shift, ripple, cursor, or transition across all controls. Avoid global selectors that unintentionally style noninteractive or unrelated components. Choose effects only where they reinforce the action, affordance, hierarchy, or state and remain coherent with the product.

For substantial reasoning, consult the DevBrain `core/ui-interaction-intelligence.md` module when it is available. This skill remains self-contained when installed without the core repository.

## Deliverable

For the full requested surface, provide an inventory or grouped matrix showing each control class, actual actions, applicable states, chosen feedback, and important exceptions. When implementation is requested, update the screen or bounded family, check shared consumers when a common primitive changes, and report files and validation actually performed. Do not claim a complete sweep if any requested surface was not inspected.

## Conditional handoffs

- Use `creative-ui-ux` only when a separately requested art direction needs to shape the interaction grammar; pass the task and state requirements that must remain legible.
- Use `enterprise-ui-ux` only when operational workflow, dense information, or domain states are separate outcomes; pass the control inventory and behavior constraints.
- Use `design-system-architect` only when a shared token or component contract affects multiple consumers; pass the inventory and proposed compatibility boundary.
- Use `accessibility-audit` only for a separately requested audit or broader barrier finding; this sweep still includes proportionate keyboard, contrast, motion, and touch checks.

Input: A complete screen or explicitly bounded surface family, real control behaviors, and current design-system context. Output: A coherent surface-wide interaction map or implementation with per-control state decisions and honest coverage reporting.
