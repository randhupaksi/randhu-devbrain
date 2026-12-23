---
name: cms-preview
description: "Isolate headless CMS drafts from public content. Use when the decision depends on preview entry, content revision and cache layers."
---

# CMS Preview

Isolate headless CMS drafts from public content. Start from the project’s preview entry, content revision and cache layers. Check the installed version against its [reference](https://www.contentful.com/developers/docs/references/content-preview-api/) when behavior depends on the platform.

Trace preview authorization from editor entry to server fetch. Keep privileged credentials server side. Validate return destinations, scope draft access and bypass shared caches for previews. Resolve linked items and locales under the same visibility rules. Require approval for access changes or publishing.

## Evidence

Compare signed out and authorized synthetic reads before and after preview exit, publish and unpublish. Inspect linked assets and cached pages for stale or draft content. Avoid real publishing.



## Routing boundary

“Review canonical and sitemap coverage for published pages” belongs to `technical-seo`. Use that specialist only when this separate outcome is requested.
