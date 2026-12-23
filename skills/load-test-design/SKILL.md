---
name: load-test-design
description: "Model bounded load and latency acceptance thresholds. Use when the decision depends on traffic mix, arrival pattern and service objectives."
---

# Load Test Design

Model bounded load and latency acceptance thresholds. Start from the project’s traffic mix, arrival pattern and service objectives. Check the installed version against its [reference](https://grafana.com/docs/k6/latest/using-k6/thresholds/) when behavior depends on the platform.

Choose arrivals for externally paced demand or concurrency for users who wait. Separate warmup and measurement. Bound duration, concurrency and stop criteria. Use isolated authorized targets and synthetic records. Track generator saturation and dropped iterations alongside response errors.

## Evidence

Report achieved load, failures, percentiles by route and threshold outcomes. Preserve timeouts in the denominator. Treat an overloaded generator or missed demand as inconclusive for capacity.



## Routing boundary

“Locate and repair an observed runtime bottleneck across API and UI” belongs to `fullstack-performance-optimization`. Use that specialist only when this separate outcome is requested.
