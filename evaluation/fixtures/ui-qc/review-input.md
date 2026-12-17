# Review evidence

## Target-state capture notes

- The page title and one-sentence purpose remain at the top.
- The filter sits directly above the results it controls.
- The selected-row count appears beside the bulk-action control.
- On narrow screens the filter and bulk action stack, and the primary action remains visible.

## Separate visual reference notes

- The reference uses restrained color, generous section spacing, and a compact accent marker.
- Its card count, labels, data, and navigation are unrelated and must not be copied.

## Current source observation

- `src/list.html` puts the filter in a detached panel and hides the selected-row count from assistive technology.
- Existing `tokens.css` contains spacing and color variables that should be reused.
- Filtering and selection use native controls and should keep their current semantics.
