# Florie Visual Refinement

## Intent

Make Florie feel like one warm botanical publication rather than a collection of generated interface sections. Preserve the cursive personality inside the flower cards, but make the page structure, form, navigation, and longer writing calmer and easier to read.

## Chosen approach: botanical editorial

Use two related type voices with clear jobs:

- Cursive remains for the Florie wordmark, flower names, “A note from [flower],” and the flower’s short meaning line.
- A Baskerville-style serif is used for page headings, navigation, form controls, buttons, labels, descriptions, and footer text.

The serif has calligraphic character, so it pairs more naturally with the script than the current humanist sans-serif. Long paragraphs and controls must never be cursive.

## Approaches considered

### Botanical editorial — selected

Cursive is reserved for the personal flower moments, while one serif carries the functional interface and longer reading. This preserves Florie’s personality without sacrificing readability.

### Romantic display

Cursive would also appear in page headings and form-group headings. This would feel more decorative, but it would continue the current title-heavy repetition and make the hierarchy less clear.

### All cursive

This would create the strongest visual consistency, but long descriptions, navigation, selects, and form instructions would become harder to scan and less accessible. It is not suitable for Florie’s accessibility goal.

## Smoother page structure

Remove interface text that exists only to announce the next piece of interface:

- Remove “A guide to meaningful flowers.”
- Remove “The catalog.”
- Remove “A thoughtful starting point.”
- Remove the separate “How Florie chooses” box.
- Remove numbered form-group titles.

Keep meaningful content:

- Keep “Flowers have something to say.” as the catalog page heading, but set it in the serif rather than cursive.
- Keep “Choose a flower” as the catalog section heading.
- Keep “Who are the flowers for?” or shorten it to “Find a flower” on the form page.
- Keep “A note from [flower]” because it belongs to the opening-card concept and is not an interface divider.
- Keep short labels such as “Scent” and “Good for,” but use sentence case rather than small uppercase text.

## Header and skip link

- Keep Florie at the left as the only site-level cursive wordmark.
- Replace the rounded navigation pills with plain serif links.
- Show the current page with an underline and color change, not a filled capsule.
- Keep the skip link hidden until keyboard focus, then show it at the top left with at least 16px text and high contrast.
- Maintain a generous touch target without making the navigation look like oversized buttons.

## Catalog and flower cards

- Use a very subtle warm off-white paper texture behind the page, created with low-opacity CSS gradients rather than a large image.
- Keep each flower on a nearly solid warm card so petals and text remain distinct from the page texture.
- Preserve the bloom and unfolding-note motion.
- Keep cursive for flower names, “A note from [flower],” and the short meaning.
- Use the serif for symbolism, scent, occasions, and the open/close hint.
- Replace 11–13px uppercase metadata with sentence-case labels at 14–16px.
- Keep paragraph text at approximately 17px with a line height around 1.55–1.65.

## Recommendation form

Return to the earlier compact form structure:

- One contained warm paper form area.
- Paired fields arranged with Flexbox on larger screens and stacked on smaller screens.
- No numbered groups and no decorative section headings between every pair.
- Keep all questions and the current transparent recommendation rules.
- Place one short sentence near the submit button: Florie compares the answers with each flower and explains every match.
- Show results directly below the form using the same restrained typography as the catalog.

## Footer

Use a useful two-part footer without another decorative title:

- Florie and one sentence about flower meanings and thoughtful giving.
- Plain links to Catalog, Find a flower, and Sources/credits.

On small screens the two parts stack naturally.

## Accessibility requirements

- Normal reading text: at least 16px; target 17px.
- Secondary hints and metadata: at least 14px.
- Controls and navigation: at least 16px.
- Line height: at least 1.5 for paragraphs.
- Maintain at least WCAG AA 4.5:1 contrast for normal text.
- Do not place important text directly on a visibly uneven texture; cards and form surfaces remain nearly solid.
- Preserve visible keyboard focus, semantic headings, labels, fieldsets where needed for meaning, live announcements, skip navigation, and reduced-motion behavior.
- Check both pages at approximately 390px and a large desktop width, including 200% zoom and horizontal overflow.

## What does not change

- Flower data and researched meanings
- Filters and their result count
- Opening-card JavaScript behavior
- Recommendation scoring and explanations
- The 13-flower catalog
- Illustration style and natural color variety
