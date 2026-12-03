# Florie Testing Log

Tested December 3, 2026.

## Completed checks

| Check | Result | Evidence |
| --- | --- | --- |
| Automated JavaScript and structure checks | Pass | `npm test`: 18 tests, 18 passed, 0 failed |
| Catalog open and close behavior | Pass | One real button opens at a time; the same button closes it; focus stays on the button; Escape closes the open note |
| Catalog filters | Pass | Gratitude showed Rose, Daisy, Carnation, Camellia, and Sunflower and announced “Showing 5 of 13 flowers.” |
| Form choice coverage | Pass | Every purpose, occasion, relationship, closeness, color, and scent option matches at least one flower; Hyacinth supplies the sourced apology match |
| Form labels and reading order | Pass | Browser accessibility tree exposed every select with its visible label and kept headings in logical order |
| Form result focus | Pass | After submission, focus moved to “Your flower suggestions” and the three explanations were announced in order |
| Recommendation example | Pass | Love + anniversary + partner + very close + red + fragrant returned Rose, Peony, and Camellia with visible matching reasons |
| Large-screen layout | Pass | Four-column catalog; an open note occupies two columns instead of the entire row |
| Small-screen layout | Pass | At 390 × 844, document width equaled viewport width (390 px), with no horizontal scrolling; catalog used two 169.5 px columns |
| Open flower note on small screens | Pass | The opened button and note both remained inside the card; the note text was visible and the document stayed 390 px wide |
| 200% zoom equivalent | Pass | At a 525 px CSS viewport (half the desktop width), the recommendation page remained 525 px wide with no horizontal overflow |
| Browser console | Pass | No errors or warnings on the catalog or completed recommendation flow |
| Image delivery | Pass | Images resized from 1254 px to 700 px, total PNG weight reduced to about 5.5 MiB, and catalog images use lazy loading and asynchronous decoding |
| CSS syntax | Pass | Brace-balance check completed with no unclosed or extra braces |
| Reduced-motion support | Pass by code inspection | `prefers-reduced-motion: reduce` shortens all animation and transition durations |

## Contrast measurements

The text/background pairs were calculated using the WCAG relative-luminance formula:

| Pair | Ratio |
| --- | ---: |
| Main ink `#342d2a` on paper `#f8f3ea` | 12.22:1 |
| Muted text `#6f625d` on paper | 5.31:1 |
| Dark rose `#7f4049` on paper | 6.95:1 |
| Revised sage `#647260` on card `#fffdf8` | 5.02:1 |
| White button text on dark rose | 7.69:1 |

The original sage was 4.29:1, so it was darkened before completion.

## Validation note

The installed macOS `tidy` program was tried on both pages, but that old version reports valid HTML5 elements such as `header`, `main`, `nav`, `section`, and `aside` as unknown. Those messages are tool limitations, not actionable HTML5 errors. Both pages were instead checked through browser parsing, the structural test suite, the accessibility tree, and visual inspection. CSS syntax was checked locally.

## Short final checks for the student

These require the student's own macOS settings and should be completed before presenting:

- Turn on VoiceOver and read through both pages once.
- Turn on Reduce Motion in macOS and confirm the bloom/unfold motion becomes nearly instant.
- Enter the real start and end times in `docs/hours-log.md`; do not estimate or invent hours after the fact.
