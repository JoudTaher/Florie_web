# Florie Catalog and Recommendation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the two-page Florie project described in the proposal: an accessible flower catalog and a JavaScript flower recommendation form.

**Architecture:** Florie uses two HTML pages, one shared stylesheet, one flower-information file, and one interaction file. The flower list supplies the catalog, filters, and recommendation form so the same facts are not typed in several places. JavaScript opens cards, filters flowers, reads the form, and compares the answers with each flower’s information.

**Tech Stack:** HTML5 forms, CSS Grid and Flexbox, vanilla JavaScript, and a few focused Node.js tests.

**Spec:** `docs/superpowers/specs/2026-12-01-opening-botanical-catalog-design.md`

## Global Constraints

- Follow the proposal and approved design; do not add unrelated features.
- Build 12–16 flowers in a responsive 3–4-column catalog with fewer columns on smaller screens.
- Cards reveal meaning, symbolism, scent, and suitable occasions.
- Add filters for meaning and occasion.
- Put the recommendation form on a second page.
- Ask about age, sex or gender, purpose, occasion, relationship, closeness, and preferences.
- Use one consistent watercolor/colored-pencil flower style.
- Use real buttons, visible focus, reduced-motion support, clear labels, and announced updates.
- Use CSS Grid for the flower catalog and Flexbox for navigation and form layout.
- Use JavaScript event listeners, arrays, loops, conditionals, form validation, and DOM updates.
- Keep automated testing small: protect the opening card, filters, and recommendation result without building a large test system.
- Keep chatbot and AI bouquet generation out of the required version.
- Keep an hours log and troubleshooting log for the rubric.

## Review Focus

- A flower with missing information should not create a broken card; tested in Task 2.
- Opening a new card should close the previous card; tested in Task 3.
- Filters with zero matches should show and announce zero results; tested in Task 4.
- An incomplete form should show clear errors without deleting answers; tested in Task 5.
- Recommendation results should explain their matches instead of listing names alone; tested in Task 5.

---

### Task 1: Two-Page Site Structure

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `recommend.html`
- Create: `css/style.css`
- Create: `js/script.js`
- Create: `tests/site-structure.test.js`
- Create: `docs/hours-log.md`
- Create: `docs/troubleshooting-log.md`

**Interfaces:**
- Produces: shared navigation, `#flower-catalog`, `#filter-status`, `#recommendation-form`, and `#recommendation-results`.

- [ ] **Step 1: Write the failing page-structure tests**

Test that both pages exist and include the shared stylesheet, JavaScript file, main heading, and main content area.

- [ ] **Step 2: Verify the tests fail**

Run: `node --test tests/site-structure.test.js`  
Expected: FAIL because the pages do not exist.

- [ ] **Step 3: Build the two semantic page shells**

Add the catalog heading and empty catalog area to `index.html`. Add the labeled form and empty results area to `recommend.html`. Use CSS Grid for the catalog and Flexbox for navigation and form groups.

- [ ] **Step 4: Verify the tests pass**

Run: `npm test`  
Expected: PASS.

- [ ] **Step 5: Record work and commit**

Update `docs/hours-log.md` and `docs/troubleshooting-log.md`, then commit the task.

### Task 2: Three Flower Cards

**Files:**
- Create: `js/flowers.js`
- Create: `tests/flowers.test.js`
- Create: three original flower images in `images/flowers/`
- Modify: `index.html`
- Modify: `js/script.js`

**Interfaces:**
- Produces: a `flowers` array. Each flower has `id`, `name`, `image`, `alt`, `meaning`, `symbolism`, `scent`, `occasions`, and terms used later by the form.

- [ ] **Step 1: Write failing flower-data tests**

Test that Rose, Tulip, and Lily have the required flower information and unique IDs.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- tests/flowers.test.js`  
Expected: FAIL because the flower data and images do not exist.

- [ ] **Step 3: Add the first three flowers**

Create three consistent original illustrations. Research and write concise meanings, symbolism, scent, and occasions; record sources in `docs/content-sources.md`.

- [ ] **Step 4: Display the three cards**

Loop through `flowers` and add the cards to `#flower-catalog`. Use a real button for each flower.

- [ ] **Step 5: Verify and record work**

Run: `npm test`. Update the hours and troubleshooting logs, then commit.

### Task 3: Opening Card Interaction

**Files:**
- Create: `tests/script.test.js`
- Modify: `js/script.js`
- Modify: `css/style.css`

**Interfaces:**
- Produces: `initializeCatalog(documentObject, flowerList)`, which displays the cards and controls their open state.

- [ ] **Step 1: Write failing interaction tests**

Test the main behavior only: activating a card opens its details and opening another card closes the first. The implementation will still use attributes that tell screen readers whether each card is open.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- tests/script.test.js`  
Expected: FAIL because the interaction is not implemented.

- [ ] **Step 3: Add the open and close behavior**

Use click and keyboard event listeners. Keep focus on the selected button. Update `aria-expanded` and `hidden` together.

- [ ] **Step 4: Add the shared animation**

Animate every card with the same small bloom and detail reveal. Add visible focus and a `prefers-reduced-motion: reduce` rule.

- [ ] **Step 5: Verify and record work**

Run: `npm test`. Test the three cards with a keyboard. Update the logs, then commit.

### Task 4: Full Catalog and Filters

**Files:**
- Modify: `js/flowers.js`
- Modify: `js/script.js`
- Modify: `index.html`
- Modify: `css/style.css`
- Modify: `tests/flowers.test.js`
- Modify: `tests/script.test.js`
- Add: remaining flower images in `images/flowers/`

**Interfaces:**
- Produces: 12–16 complete flowers and `initializeFilters(documentObject, flowerList)`.

- [ ] **Step 1: Write failing catalog and filter tests**

Require 12–16 complete flowers. Test one meaning filter, one occasion filter, and a zero-result message.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test`  
Expected: FAIL because only three flowers exist and filters are missing.

- [ ] **Step 3: Complete the catalog**

Add the remaining flowers, consistent artwork, researched descriptions, and sources. Keep the proposal’s 3–4-column desktop grid and fewer columns on smaller screens.

- [ ] **Step 4: Add the two filters**

Add clearly labeled meaning and occasion controls. Filter the cards, show the selected state, and update the visible result count.

- [ ] **Step 5: Verify and record work**

Run: `npm test`. Test filters using only the keyboard. Update the logs, then commit.

### Task 5: Recommendation Page

**Files:**
- Modify: `recommend.html`
- Modify: `js/flowers.js`
- Modify: `js/script.js`
- Modify: `css/style.css`
- Modify: `tests/script.test.js`

**Interfaces:**
- Produces: `getRecommendations(answers, flowerList)` and `initializeRecommendationForm(documentObject, flowerList)`.

- [ ] **Step 1: Write failing form and recommendation tests**

Test an incomplete submission and one completed submission that returns explained flower recommendations.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- tests/script.test.js`  
Expected: FAIL because the form behavior does not exist.

- [ ] **Step 3: Finish the accessible form**

Build the form in HTML with labeled inputs for age, sex or gender, purpose, occasion, relationship, closeness, and preferences. Arrange the form with CSS Flexbox and use JavaScript for validation and submission.

- [ ] **Step 4: Add simple JavaScript matching**

Compare each answer with the matching terms in the flower list. Count the matches, return the three strongest matches, and explain the matched meaning, purpose, occasion, relationship, or preference. Do not add unexplained weights or AI.

- [ ] **Step 5: Show and announce results**

Render the recommendations as text with flower names and explanations. Move focus to the results heading after successful submission.

- [ ] **Step 6: Verify and record work**

Run: `npm test`. Test the form using only the keyboard. Update the logs, then commit.

### Task 6: Accessibility, Validation, and Presentation Evidence

**Files:**
- Create: `README.md`
- Create: `docs/testing-log.md`
- Modify: any file needed to fix discovered problems

**Interfaces:**
- Produces: a tested site and documentation for the rubric and four-minute presentation.

- [ ] **Step 1: Run the automated tests**

Run: `npm test`  
Expected: PASS with no warnings.

- [ ] **Step 2: Complete the proposal’s manual tests**

Test keyboard-only navigation, VoiceOver reading order and announcements, form labels, focus when cards open and close, color contrast, and reduced motion.

- [ ] **Step 3: Validate and inspect the site**

Validate both HTML pages and the stylesheet. Check the catalog at large and small screen sizes and fix clipping or horizontal scrolling.

- [ ] **Step 4: Document evidence for the rubric**

Finish the 18–25 hour log. Record at least three unsuccessful attempts or fixes, the accessibility results, original contributions, and lessons learned.

- [ ] **Step 5: Final verification and commit**

Run `npm test` again. Confirm both pages work without console errors, then commit the verified project.
