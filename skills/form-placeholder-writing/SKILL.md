---
name: form-placeholder-writing
description: Write or refine useful, specific placeholder text for one or more named form fields, a form, or an explicitly requested set of forms. Preserve field meaning, product voice, and the existing design system.
---

# Form Placeholder Writing

Write placeholder text that helps someone answer a field with less guesswork. Make each cue specific to the field and form while preserving the product's labels, business rules, voice, visual hierarchy, and design system.

## When this skill applies

Use this skill when placeholder copy is the requested outcome. The user sets scope in the prompt: one field, several fields, one form, or all forms. Follow that target and do not make separate skills or an unnecessary scope question for each size.

When the user says “all forms,” identify and inventory the app's relevant form surfaces and fields before editing. Keep a record of which forms were inspected, and claim full coverage only after checking them all. If the requested form cannot be identified from the prompt or project, resolve that ambiguity before changing copy.

The scope includes input and textarea placeholders, plus the initial cue of a select only when the prompt or project treats it as placeholder copy. It does not own form validation, error recovery, whole-form UX, or general editorial voice work.

## Read the field before writing

For each target field, inspect the project evidence available for:

- its visible label and what the user needs to provide;
- the form's purpose, audience, product voice, and nearby field order;
- actual input constraints, accepted formats, examples, requiredness, and conditional behavior;
- existing helper text, option labels, validation errors, and other instructions;
- the project's component styles, design tokens, theme behavior, and responsive conventions.

Separate supplied facts from assumptions. Do not infer a domain restriction, file format, naming convention, date range, answer length, or business policy from a field label alone. If a useful example depends on a missing rule, omit the example or state the uncertainty instead of guessing.

## Write a useful cue

- Give a concrete example, expected format, or useful starting cue when it reduces uncertainty.
- Keep the wording short enough to scan in the field at supported widths and in the project's locales.
- Do not repeat the visible label or paraphrase helper text. If the label and persistent helper already do the job, omit the placeholder.
- Do not treat the placeholder as the label. Keep labels visible and programmatically associated with their controls.
- Do not place important policy, required instructions, validation, or recovery guidance only in placeholder text. Use persistent helper or error text for information people may need while entering or reviewing a value.
- Distinguish an example from a required format. Use only examples that are consistent with known field constraints.
- Prefer ordinary, direct wording in the product's established voice; avoid stock phrases, vague prompts, filler, fake personalization, and sales language.

## Match the product's visual system

The placeholder's visual treatment follows the active product theme, field component, visual hierarchy, and design-system tokens. Inspect the actual project styles before changing UI code. Do not introduce an arbitrary gray, opacity value, font, spacing rule, or one-off component style to make the placeholder look muted.

Placeholder text is usually subordinate to the persistent label and to a value typed into the field. Use the existing placeholder or muted-text token when the system defines one. Keep it readable against the field surface in supported themes; it must not look disabled or disappear into the background. A lower-emphasis token is not permission to make essential instructions faint. If a format cue needs stronger or persistent emphasis, move it to the project's helper-text pattern instead of forcing the placeholder to carry it.

When the task is copy-only, do not change colors or component styles. When UI implementation is requested, preserve the design system and check the actual field state, surface, theme, focus treatment, and responsive text fit. If a visual-token change is explicitly requested, follow the applicable design-system guidance instead of inventing an isolated value. Do not claim contrast or rendered-state verification unless it was actually checked.

## Keep context changes stable and honest

A placeholder may change when an actual form state changes the field's meaning—for example, a selected contact method reveals a different kind of address. Verify the state contract first, keep the label and accessible name correct, and make the new cue fit that field. Do not rotate placeholder text for decoration, change its meaning on focus, or rewrite it on every keystroke. When a form has no relevant conditional state, keep the placeholder stable.

Placeholders are cues, not values or interaction feedback. Do not use them for loading, success, failure, or disabled state. Do not put submitted values in placeholder attributes. A click or selection is not proof that a form action succeeded; result messaging belongs to the actual application state.

## Scope, implementation, and output

For a copy proposal, return the target fields and proposed text, plus a brief reason for any field intentionally left without a placeholder. Use a table only when it makes a multi-field review easier. For direct copy-only requests, provide the copy without an audit wrapper.

For implementation requests, change only the requested placeholder text and the UI code necessary to apply it. Preserve input types, labels, validation, submission behavior, helper/error states, and shared tokens. Check the target fields in their actual context, including long values or translated text and light/dark themes when supported. Report only checks actually performed.

Use `forms-validation` when validation rules, submission, or error recovery are a separate outcome. Use `humanize` only for a distinct deep voice/editorial pass. Use `ui-interaction-design` or `ui-interaction-sweep` only when interaction-state feedback is separately requested. This skill stays focused on placeholder copy and its correct placement in the existing visual system.

Input: User-selected field/form scope, field semantics, project voice, and applicable UI tokens. Output: Context-specific placeholder copy or a scoped implementation that preserves form and design-system contracts.

## Conditional handoffs

- Use it when a shared placeholder token or field-component contract is separately requested and affects multiple consumers. Pass the token or component contract and affected consumers. Route the separate outcome to `design-system-architect`.
