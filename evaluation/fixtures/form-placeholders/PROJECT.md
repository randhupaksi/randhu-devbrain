# Synthetic Workshop Request Form

This fixture is fictional and read-only. It exists to evaluate field-specific placeholder decisions, product design-system alignment, and scope boundaries.

## Product and voice

The product lets a visitor request a workshop conversation. Use concise, calm, helpful English. The form does not require a work or school email domain.

## Existing fields and contracts

| Field | Contract | Existing supporting copy |
|---|---|---|
| Full name | Required text. Any ordinary personal name is accepted. | None |
| Email address | Required valid email address. Any valid domain is accepted. | None |
| Organization | Optional free text. No company type or length format is required. | None |
| Request topic | Required short text, maximum 120 characters. No fixed vocabulary is required. | None |
| What would you like to discuss? | Optional multiline text. | Persistent helper: “Share the outcome you’re hoping for and any relevant timeline.” |
| Preferred contact method | Select with an existing initial option, “Choose a method,” and supplied email/phone options. | None |

The form has no field whose meaning changes based on another selection. Server validation errors are rendered separately from the fields and are not placeholders.

## Existing visual system

- Field labels remain visible above their controls and use the existing `--form-label` role.
- Entered values use `--text-primary`.
- Placeholders use the existing `--text-placeholder` semantic token, designed to be lower emphasis than entered values while remaining readable on the field surface in both supported light and dark themes.
- Persistent helper text uses `--text-secondary`.
- Do not add or change tokens, opacity, color values, typography, spacing, or component styles for this copy-only evaluation.
