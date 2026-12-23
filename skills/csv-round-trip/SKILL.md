---
name: csv-round-trip
description: "Preserve values across CSV import and export. Use when the decision depends on column contract, dialect, encoding and historical samples."
---

# CSV Round Trip

Preserve values across CSV import and export. Start from the project’s column contract, dialect, encoding and historical samples. Check the installed version against its [reference](https://www.rfc-editor.org/rfc/rfc4180) when behavior depends on the platform.

Define quoting, delimiter, newline, header aliases and missing versus empty values. Use a real parser and keep identifiers as strings. Separate faithful interchange from spreadsheet safe presentation for untrusted cells. Validate rows before authorized persistence and retain useful row errors.

## Evidence

Round trip synthetic leading zeros, embedded quotes, multiline fields and Unicode. Read an old file and export again. Compare typed values including empty cells and surface malformed rows without partial writes.



## Routing boundary

“Define protected storage and download access for uploaded CSV files” belongs to `file-storage-uploads`. Use that specialist only when this separate outcome is requested.
