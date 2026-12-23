---
name: kubernetes-probes
description: "Separate Kubernetes startup, readiness and liveness. Use when the decision depends on pod lifecycle, endpoint behavior and startup timings."
---

# Kubernetes Probes

Separate Kubernetes startup, readiness and liveness. Start from the project’s pod lifecycle, endpoint behavior and startup timings. Check the installed version against its [reference](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) when behavior depends on the platform.

Map slow initialization to startup, traffic eligibility to readiness and locally unrecoverable hangs to liveness. Avoid restart cascades from a shared dependency outage. Derive timing budgets from observed startup distribution, thresholds and timeout behavior. Treat live rollout as a separate authorized action.

## Evidence

Model slow cold start, dependency outage, recovery and local deadlock against the manifest. Distinguish endpoint observations from actual traffic removal and restart events. Use isolated fixtures.



## Routing boundary

“Design cluster network topology and capacity across regions” belongs to `cloud-infrastructure-engineering`. Use that specialist only when this separate outcome is requested.
