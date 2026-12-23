---
name: marketing-portfolio-ui-ux
description: Design, implement, or review brand-led public websites, landing pages and their supporting information or action pages, portfolios, and case studies with clear narrative, authentic proof, and responsive behavior. Use Creative UI/UX when distinct cross-surface art direction is a central outcome.
---

# Marketing & Portfolio UI/UX

Build public-facing marketing and portfolio experiences that make the message clear, give the work an identity, and invite the next relevant action. The scope can include a landing page and related detail, information, enquiry, application, booking, confirmation, or recovery pages. Let the supplied brand, audience, and story determine whether the result is quiet, vivid, editorial, technical, playful, or something else; do not make minimalism or a premium look the default. Optimize for visitor understanding, credible proof, and a coherent route journey, not operational data density.

## Scope and priority

- Use this skill for product marketing sites, landing pages, public information and action journeys, personal portfolios, agency sites, showcase pages, and case studies. Use `enterprise-ui-ux` for operational task flow, CRUD, and data-heavy workflows. A public journey may include a form or account step; preserve its real behavior and hand off a distinct validation, state, API, or identity problem to its owner.
- Use `creative-ui-ux` when distinctive cross-surface art direction or expressive interaction is itself a central outcome. This skill continues to own the public narrative, authentic proof, and visitor journey; creative direction is not limited to a particular page category.
- Follow the active user request first. Preserve the project's visual identity, tokens, shared components, conventions, content, and behavior unless the task explicitly changes them.
- Do not invent client logos, testimonials, metrics, awards, customers, project outcomes, or product claims. Use real supplied or existing project content. Omit unsupported claims; ask for material missing facts rather than inventing proof.
- Do not add dependencies, replace the design system, or change API/auth/business behavior merely to make a page look better.

## Understand the page before styling

For new pages or meaningful redesigns, establish proportionately:

1. the audience, page goal, primary message, desired action, and credibility needed;
2. the product, person, project, service, or work being presented and what proof is available;
3. the project's Visual DNA: tokens, typography, brand, imagery, component patterns, motion language, responsive conventions, and screen precedents;
4. the visitor's route: likely entry points, decisions, supporting information, action, confirmation, and recovery paths in the requested scope;
5. the content hierarchy: what must be understood immediately, explored next, and acted on last.

Use composition, typography, contrast, spacing, imagery, and interaction to make the story clear. Do not copy a familiar landing-page structure unless it supports the message and audience.

For a new or substantially changed visual direction, connect the brand, content, audience, and page goal to a specific page concept. Treat the product category as a clue, not a style recipe. Briefly state the design thesis and the composition, type, color, imagery, density, or motion decisions that express it. Keep the direction flexible when new product evidence appears.

For a public route family, read [Creative Public Experiences](references/creative-public-experiences.md) for visitor roles, narrative, and continuity. When distinct art direction is central, use creative-ui-ux and its playbook to form the cross-surface visual concept; keep this skill's public purpose, proof, and visitor path in view. A recurring motif, transition, or media sequence is optional and must express real product meaning. Do not reuse a reference's identity, section order, assets, copy, palette, or code.

Use brand tokens and supplied visual assets as the palette and imagery source. When those are absent, propose a small set of semantic color roles and concrete values that support the story; do not choose colors from an industry stereotype. Prefer the product's own screens and user-provided references. Use public examples only when research is allowed, and translate the principle rather than copying a layout, copy, or asset.

## Visual direction and interaction

- Minimal means low visual noise, not empty space or missing information. Give each section a distinct job and visual reason to exist.
- Build hierarchy through type scale, alignment, grouping, rhythm, and contrast before reaching for gradients, cards, shadows, or decorative effects.
- Build a recognizable visual grammar from the project's own identity and content. If a motif or transition recurs, define the meaning and role it carries; do not repeat a flourish just to make sections look related.
- Across supporting routes, carry the product identity through semantic tokens, type roles, voice, and interaction feedback. Let information, action, confirmation, and recovery pages use their own task-first composition instead of repeating the landing page's hero or motion.
- Choose an attention sequence that fits the story: visitors need orientation, the main proposition or work, its supporting evidence, and an appropriate next action. This sequence can be quiet or highly expressive; do not make every section equally loud or make essential meaning depend on scrolling motion.
- Use the brand and project design system as the source of truth. If the project has no usable foundation, create only the small, reusable foundation needed by the active outcome.
- Make interaction feel responsive and purposeful: clear hover/focus states, restrained transitions, and motion that supports orientation or emphasis. Respect reduced-motion preferences.
- Reuse a primitive or section pattern when its structure and behavior are genuinely shared. Keep one-off editorial composition local to the page or feature.

## Story and conversion

- Make the first viewport answer the visitor's most important question: what this is, who it helps, and why it matters.
- Arrange sections as a coherent journey: proposition, explanation, proof, showcase, deeper detail, and an appropriate next action. The exact order is contextual.
- Let portfolio work demonstrate thinking and contribution, not only final screenshots. Case studies should distinguish problem, role, approach, and outcome when evidence exists.
- Use CTAs deliberately. A single primary action is often clearer than repeated competing buttons; secondary paths should have a real purpose.

## Avoid generic output

Do not default to gradients, glass, blobs, glow, floating cards, stock-like copy, oversized hero text, repetitive two-column sections, fake social proof, or motion for decoration. Every treatment must improve meaning, trust, hierarchy, recognition, or action.

- Read [references/anti-ai-slop.md](references/anti-ai-slop.md) for design/cleanup reviews and whenever the direction risks looking template-like.
- Read [references/marketing-patterns.md](references/marketing-patterns.md) for landing pages, product marketing, campaigns, and conversion surfaces.
- Read [references/portfolio-patterns.md](references/portfolio-patterns.md) for personal portfolios, selected work, and case studies.
- Read [references/visual-storytelling.md](references/visual-storytelling.md) for a new page or meaningful composition redesign.
- Read [references/creative-public-experiences.md](references/creative-public-experiences.md) for substantial creative direction, a landing page with supporting routes, or a public journey with information, action, and confirmation states.

## Implementation and review

- Use semantic HTML, descriptive controls, keyboard access, visible focus states, sufficient contrast, and responsive layouts that are intentionally recomposed—not merely shrunk.
- Keep page weight reasonable: use existing image/media optimization patterns, avoid heavy decorative assets, and do not let animation block content or interaction.
- Before finishing, check message clarity, visual hierarchy, authenticity of claims, CTA priority, section rhythm, responsive behavior, accessibility, and unnecessary decoration.

If an explicit design request would cause a serious usability or accessibility issue, state the concern and implement the closest safe interpretation rather than silently ignoring it.

## Interface and page language

Carry the public brand voice through action labels and state messages while preserving actual capabilities and evidence. Use `humanize` only for a separately requested substantial editorial or voice pass.

## Collaboration by artifact

Verify CTA destinations and form outcomes against real routes. Never fabricate testimonials, clients, metrics or a successful conversion.

Input: Supplied brand, audience, proof, and conversion goal. Output: Responsive narrative interface with authentic claims.

- Consider `humanize` only for a distinct subtask; pass dedicated voice or long-form editorial pass.
- Consider `frontend-performance` only for a distinct subtask; pass measured media/loading bottleneck.

For a distinct technical-seo task, pass public route intent and actual crawlable content to an available `technical-seo` skill; do not load it for routine supporting work.

- Use it for a distinct complex field-validation, submission-error mapping, or form-recovery task. Pass the observed form contract and affected routes. Route the separate outcome to `forms-validation`.
- Use it for distinct cross-route draft ownership, resume behavior, or asynchronous form state. Pass the route flow and observed state timing. Route the separate outcome to `frontend-state-management`.
- Use it for distinct locale routing, message resources, date or number formatting, or RTL behavior. Pass supported locales and affected public routes. Route the separate outcome to `internationalization-localization`.
