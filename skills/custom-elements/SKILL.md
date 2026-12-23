---
name: custom-elements
description: "Define custom element upgrade and reconnect behavior. Use when the decision depends on element registration, property setters and DOM consumers."
---

# Custom Elements

Define custom element upgrade and reconnect behavior. Start from the project’s element registration, property setters and DOM consumers. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements) when behavior depends on the platform.

Map attributes to typed properties, including removal and boolean presence. Handle values assigned before definition without shadowing prototype setters. Make connection work repeatable and release listeners on disconnect. Specify bubbling and composed behavior for public events crossing a shadow root.

## Evidence

Set a property before upgrade, then attach, detach and reattach. Confirm the intended value survives and a single user action emits one observable event.



## Routing boundary

“Specify shared spacing and typography tokens for counter variants” belongs to `design-system-architect`. Use that specialist only when this separate outcome is requested.
