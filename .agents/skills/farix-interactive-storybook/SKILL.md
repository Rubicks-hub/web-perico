---
name: farix-interactive-storybook
description: Design and implement mobile-first interactive digital storybooks with tactile page turns, responsive layouts, interactive characters, concealed details, accessible motion, and visual quality checks.
---

# Farix Interactive Storybook

Use this skill for the Cumpleaños de Farix digital storybook and related interactive book experiences. Build a readable, intimate story that feels physical on touchscreens while remaining accessible and fast on a wide range of devices.

## Art direction and assets

- Do not use AI-generated images or generated visual assets. This is a firm project constraint.
- Prefer photographs with compatible licenses, CC0 or public-domain resources, original illustrations supplied by the honoree, manually authored SVG, and CSS/JavaScript animation.
- Record source and license/attribution for external media. Preserve supplied artwork and do not modify it in ways that change its intent without instruction.
- Keep decorative treatments lightweight and subordinate to the story and supplied art.

## Book structure and page turning

- Model the book as pages/spreads with explicit current-page state, bounds, and predictable keyboard and touch controls.
- Use perspective, layered page surfaces, shadows, and curl/hinge motion to suggest a realistic page turn without expensive filters or excessive DOM work.
- Keep text selectable and semantic; avoid rasterizing text into page artwork.
- Provide clear next/previous controls and progress/position feedback. Support keyboard navigation and avoid trapping focus.
- Prevent accidental turns while users select text or activate embedded controls. Handle rapid repeated input safely and keep page state synchronized.

## Mobile-first and tactile interaction

- Design first for narrow portrait screens, then adapt for tablets and desktop spreads. Ensure page content remains readable without horizontal scrolling.
- Support tap targets with comfortable sizes, swipe gestures with sensible thresholds, and pointer input where available. Do not make swipe the only way to turn pages.
- Respect browser/system gesture conventions and avoid blocking pinch zoom or assistive input unnecessarily.
- Use responsive page ratios and fluid type/spacing; account for safe areas and changing viewport height.

## Interactive characters and hidden details

- Make character interactions discoverable, reversible, and operable by touch, pointer, and keyboard. Provide accessible names and visible focus.
- Reveal partly hidden elements through purposeful interaction, with a non-visual cue and an accessible equivalent. Do not make essential story information available only through color, hover, or sight.
- Keep hidden elements within the page bounds at every breakpoint and avoid obscuring reading content or controls.

## Performance and accessibility

- Prefer transform and opacity animation; avoid animating layout-heavy properties during page turns.
- Keep event listeners and animation work bounded. Use `requestAnimationFrame` or CSS transitions appropriately, clean up listeners, and avoid unnecessary dependencies.
- Respect `prefers-reduced-motion`; provide a reduced or instant page transition while retaining state feedback.
- Use semantic landmarks, headings, buttons, sufficient contrast, visible focus, descriptive alternatives for meaningful images, and logical reading/focus order.
- Ensure page content remains understandable with animation disabled and on screen readers. Announce page changes politely without repeated or noisy announcements.

## Visual checking

- Inspect the actual rendered experience at phone, tablet, and desktop sizes.
- Check page-turn geometry, clipping, text legibility, safe areas, focus, reduced-motion behavior, tap targets, and hidden/revealed content.
- Exercise touch/pointer and keyboard page changes. Capture screenshots at representative sizes and visually inspect them when tooling is available.
- Fix overflow, awkward wrapping, visual jumps, inaccessible controls, or motion that obscures reading before handoff.
