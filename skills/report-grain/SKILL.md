---
name: report-grain
description: "Prevent double counting in joined dashboard metrics. Use when the decision depends on metric definition, row grain, joins and reporting period."
---

# Report Grain

Prevent double counting in joined dashboard metrics. Start from the project’s metric definition, row grain, joins and reporting period. Check the installed version against its [reference](https://cloud.google.com/looker/docs/best-practices/how-to-use-the-relationship-parameter-correctly) when behavior depends on the platform.

Name the unit counted by each measure and the unique key of every input. Identify fanout before summing. Aggregate independent children to compatible grain or isolate measures before joining. Define treatment of empty groups, partial periods and time zone cutoffs.

## Evidence

Reconcile a synthetic parent with two items and three payments against source totals. Include equal valued distinct payments, zero children and a boundary timestamp. Avoid DISTINCT on amounts as a repair.



## Routing boundary

“Redesign dashboard visual hierarchy using already verified metrics” belongs to `enterprise-ui-ux`. Use that specialist only when this separate outcome is requested.
