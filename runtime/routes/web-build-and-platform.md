### Build and platform

- Separate Kubernetes startup, readiness and liveness → `kubernetes-probes`
- Adapt web handlers to edge isolate constraints → `edge-runtime`
- Resolve production bundle paths and missing chunks → `web-build-assets`
- Repair workspace task order and cache inputs → `monorepo-build-graph`
