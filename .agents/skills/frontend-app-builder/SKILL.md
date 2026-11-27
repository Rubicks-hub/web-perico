---
name: frontend-app-builder
description: Use for new frontend applications, dashboards, games, creative websites, hero sections, and visually driven UI from scratch, or for redesigns and modernization. Guides concept planning, faithful implementation, responsive behavior, interactions, and visual verification.
---

# Frontend App Builder

Use this skill to plan and implement polished frontend experiences. Follow the project's existing framework and conventions. Work from an agreed visual direction, then implement and inspect the rendered interface at desktop and mobile sizes.

## Project-specific art and media rules (highest priority)

For the Cumpleaños de Farix project, the user explicitly prohibits AI-generated images. This instruction overrides any generic image-generation, generated-asset, or imagegen workflow described by this skill or its upstream source. Never call an image-generation tool and never ask for generated visual assets. Prefer compatible licensed photography, CC0 or public-domain assets, original illustrations supplied by the honoree, manually authored SVG, and CSS/JavaScript animation. Track attribution and license details for third-party media. Use CSS, SVG, and code for interface visuals where appropriate; do not present rough placeholders as final art.

## Design and implementation

- Understand the requested surface, audience, required content, interactions, and responsive needs before coding.
- Establish a cohesive visual system: palette, typography, spacing, component styles, icon treatment, and motion.
- Keep interface text and controls semantic and code-native. Use the project's framework when established; choose a lightweight approach when not.
- Make meaningful controls work, provide clear focus states, and respect `prefers-reduced-motion`.
- Keep layouts stable and responsive. Avoid unnecessary dependencies and oversized assets.

## Visual verification

- Run the application and inspect the rendered interface, not only source code or a build result.
- Check the main flow and responsive layouts, including a mobile-sized viewport.
- Capture screenshots when available and inspect them for clipping, overflow, hierarchy, contrast, and interaction feedback.
- Fix visible issues before handoff and report the viewports and interactions checked.

## Upstream source

This skill is adapted from OpenAI's `openai/plugins` repository at `plugins/build-web-apps/skills/frontend-app-builder`. Its upstream image-generation instructions are intentionally superseded by the project-specific rule above.
