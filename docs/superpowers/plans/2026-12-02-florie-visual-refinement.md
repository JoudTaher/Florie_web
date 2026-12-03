# Florie Visual Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine Florie into a cohesive botanical-editorial interface with smoother copy flow, a compact form, and verified accessible typography and contrast.

**Architecture:** HTML removes artificial divider copy and restores the paired-field form structure. Shared CSS assigns cursive only to botanical accents, uses a Baskerville serif for functional text, creates a subtle CSS paper texture with solid reading surfaces, and restyles the header/footer without changing JavaScript behavior.

**Tech Stack:** Semantic HTML, shared CSS, existing vanilla JavaScript, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-02-florie-visual-refinement-design.md`

## Global Constraints

- Keep “A note from [flower]” and the cursive flower-card personality.
- Use at least 16px for controls and reading text; secondary hints and metadata must be at least 14px.
- Maintain WCAG AA 4.5:1 contrast for normal text.
- Preserve all current catalog, filter, card, and recommendation behavior.
- Do not add a UI library or external dependency.

## Review Focus

- At 390px, header, form, cards, and footer must not cause horizontal scrolling.
- At 200% zoom, text and controls must reflow without overlap or clipping.
- Texture must not reduce text contrast because reading surfaces stay nearly solid.
- Each page must retain one clear `h1`, labeled controls, skip navigation, live announcements, and visible focus.
- Recommendation submission and explained top-three results must remain unchanged.

---

### Task 1: Cohesive accessible visual system

**Files:**
- Modify: `index.html`
- Modify: `recommend.html`
- Modify: `css/style.css`
- Modify: `tests/site-structure.test.js`
- Modify: `docs/testing-log.md`

**Interfaces:**
- Consumes: existing card/filter/form DOM hooks used by `js/script.js`.
- Produces: simplified semantic page structure and shared accessible visual system without changing those hooks.

- [ ] **Step 1: Write failing structure tests**

Add checks that artificial eyebrow and numbered-form copy is absent, the compact form surface and paired rows exist, footer navigation exists, and CSS defines serif/script roles plus accessible minimum text sizes.

- [ ] **Step 2: Verify the focused tests fail**

Run: `node --test tests/site-structure.test.js`

- [ ] **Step 3: Simplify both pages**

Remove eyebrow dividers and the separate matching-note box, restore paired form rows, keep current input names/ids, add the useful footer links, and preserve the card note wording.

- [ ] **Step 4: Implement the botanical-editorial CSS**

Use Baskerville for functional text, cursive only for the wordmark and card accents, add the subtle warm texture and solid surfaces, remove pill navigation, and enforce the stated text-size and focus requirements.

- [ ] **Step 5: Verify behavior and accessibility**

Run `npm test`, calculate contrast, inspect computed text sizes, check 390px and desktop layouts, test 200% zoom, and confirm no console errors.

- [ ] **Step 6: Record evidence and commit**

Update `docs/testing-log.md` with the typography, contrast, viewport, and zoom results, then commit the verified refinement.
