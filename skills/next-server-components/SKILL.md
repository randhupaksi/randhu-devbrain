---
name: next-server-components
description: "Define server and client boundaries in the Next.js App Router. Use when the decision depends on route segment, import graph, data reads and client events."
---

# Next.js Server Components

Define server and client boundaries in the Next.js App Router. Start from the project’s route segment, import graph, data reads and client events. Check the installed version against its [reference](https://nextjs.org/docs/app/getting-started/server-and-client-components) when behavior depends on the platform.

Trace imports from each client entry. Keep privileged reads in server modules and move event handling to a small client leaf. Pass only permitted serializable view data or server rendered children through that boundary. Check the installed router and framework version before choosing APIs.

## Evidence

Inspect the client import chain for server modules and private fields. Check direct requests and client navigation for working interaction and equivalent authorized content.



## Routing boundary

“Correct a leaking timer inside an existing client toggle” belongs to `react-effects`. Use that specialist only when this separate outcome is requested.
