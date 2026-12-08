# Florie

Florie is a three-page educational flower guide built with HTML, CSS, and JavaScript. The catalog contains 13 original watercolor-style flower illustrations. Each flower opens into a handwritten botanical note with its meaning, symbolism, scent, and suitable occasions.

The second page asks about the gift and recommends three flowers. The matching is deliberately simple: purpose, occasion, relationship, closeness, color, and scent each count as one match. Results are sorted by the number of matches and displayed as three centered illustrations. Age and gender are optional context and do not rank flowers.

The third page presents a personal bouquet of orchid, peony, lily, and greenery. Opening it reveals a note explaining the choice.

## Run the project

Open `index.html` directly, or start a local server from this folder:

```sh
python3 -m http.server 8765
```

Then visit `http://127.0.0.1:8765/index.html`.

Run the small automated check set with:

```sh
npm test
```

## Course concepts demonstrated

- Semantic headings, navigation, buttons, forms, labels, fieldsets, and live status messages
- CSS Grid for the responsive catalog and Flexbox for navigation, form rows, results, and footer content
- Media queries for one, two, and three catalog columns
- CSS animations, visible focus, and a reduced-motion alternative
- JavaScript arrays, objects, loops, array methods, conditionals, event listeners, form data, sorting, and DOM updates

## Original contributions

- A flower card that blooms and unfolds into a handwritten botanical note
- One consistent watercolor/colored-pencil illustration collection with recognizable natural colors
- A spacious responsive flower collection that leads users to the separate recommendation form for guided matching
- A shared wordmark/navigation header, botanical intro artwork, favicon, and credited editorial footer
- A transparent rule-based recommendation form with a centered three-flower result row
- A personal bouquet that blooms and unfolds into a written reflection
- Wording that acknowledges flower meanings vary by culture, time, and flower color

## Project evidence

- `docs/content-sources.md`: flower information and artwork credits
- `docs/troubleshooting-log.md`: unsuccessful approaches, revisions, and lessons
- `docs/testing-log.md`: automated and manual checks
- `docs/hours-log.md`: template for the student to enter real working times
- `docs/presentation-notes.md`: a focused four-minute presentation outline

The Pinterest poster and E Greet page were visual inspiration only. Their image files and exact designs are not included. If outside artwork is used later, obtain the necessary permission or license and credit the original artist and source—not Pinterest alone.
