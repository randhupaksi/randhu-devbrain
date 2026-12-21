---
name: ui-interaction-design
description: Design, refine, or review context-aware interaction states for one or a few named UI components. Choose only states supported by the control's semantics, input modes, and actual product behavior.
---

# UI Interaction Design

Design the feedback of one or a few named interface controls so people can understand what they can do, what has focus, and what the application actually did. Make the response fit the control, product language, and user action; do not apply a generic hover/pressed recipe.

## When this skill applies

Use this skill when the main deliverable is the interaction treatment of one or a few components: a button, link, icon action, toggle, menu trigger, tab, selectable item, field, or a tightly related control group. It can map, review, refine, or implement their states according to the request.

Use `ui-interaction-sweep` when the user asks to cover all interactive controls on a complete screen or a defined family of screens. Use `creative-ui-ux` when overall visual art direction is the main outcome and component feedback is supporting work.

## Work from the real control contract

1. Confirm the control's semantic role, action, current visual variant, actual application states, project tokens, and supported input modes.
2. Separate transient states from persistent application state. Hover, focus, and press are temporary; selected/current, expanded, pending, success, failure, and availability must match the real product contract.
3. Select only states that clarify this control. Record an explicit “not applicable” when a state such as selected or loading has no real meaning here.
4. Choose a restrained visual response that fits the existing system and remains legible beside nearby controls. State why the response fits the action rather than choosing it from shape or color alone.
5. Implement or report the state map at the requested scope, then check keyboard, touch, contrast, responsive behavior, and motion preferences as relevant.

## State rules

- **Hover:** optional enhancement for a hover-capable pointer. Keep discovery and action possible without it.
- **Focus-visible:** provide a clear keyboard focus indicator; do not remove outlines unless an equally clear replacement is present.
- **Pressed:** use transient feedback for activation, such as a restrained inset or position change. Do not confuse CSS `:active` with persistent selection.
- **Selected/current/expanded:** show only when actual application state exists. Use state semantics that match the behavior; do not add `aria-pressed` to an ordinary action button.
- **Pending/result:** tie loading, confirmation, and error feedback to observed application state. A click alone does not prove success.
- **Disabled/unavailable:** preserve actual availability semantics and do not disguise a blocked action as clickable.

Adapt the treatment to the project's actual tokens and visual direction. A red outline button may fill red on hover if its action meaning, contrast, and existing language support that choice; it is not a universal rule. Keep touch behavior complete, respect reduced motion, use semantic controls, and retain accessible names and focus.

For substantial state reasoning, consult the DevBrain `core/ui-interaction-intelligence.md` module when it is available. This skill remains self-contained when installed without the core repository.

## Deliverable

For the named component(s), provide a compact map of the states that apply, their visual/behavioral feedback, and the states intentionally omitted with a reason. When implementation is requested, update only the relevant component/styles and necessary focused checks. Report what was inspected and the checks actually run.

## Conditional handoffs

- Use `creative-ui-ux` only when the control is part of a separately requested cross-surface art direction; pass the control contract and states that must remain clear.
- Use `enterprise-ui-ux` only when workflow, dense data, or broader application-state decisions form a separate deliverable.
- Use `design-system-architect` only when a reusable interaction token, primitive, or component contract must change across consumers.
- Use `accessibility-audit` only for a distinct accessibility audit or broader barrier review; ordinary focus and input-mode checks remain part of this skill.

Input: Named control(s), their real behavior, current visual contract, and supported input modes. Output: A scoped state-to-feedback map or implementation with evidence-based review.
