---
name: web-threat-model
description: "Map proposed web data flows to preventive controls. Use when the decision depends on design diagram, actors, assets and trust assumptions."
---

# Web Threat Model

Map proposed web data flows to preventive controls. Start from the project’s design diagram, actors, assets and trust assumptions. Check the installed version against its [reference](https://owasp.org/www-community/Threat_Modeling) when behavior depends on the platform.

Trace one sensitive operation through browser, application, storage and external processors. Mark trust transitions, authority at each hop and ownership of each control. Prioritize by plausible harm and exposure. Label unverified assumptions and keep design review read only.

## Evidence

Map each priority risk to a control owner, observable acceptance condition and residual uncertainty. Include revoked access and downstream failure. Avoid live probing or presenting a hypothetical design gap as an observed incident.



## Routing boundary

“Specify the role matrix for editing shared documents” belongs to `auth-security`. Use that specialist only when this separate outcome is requested.

## Conditional handoffs

- Use it for a distinct personal-data lifecycle review. Pass traced fields, processors, cache behavior, and retention gaps. Route the separate outcome to `privacy-data-flow`.
