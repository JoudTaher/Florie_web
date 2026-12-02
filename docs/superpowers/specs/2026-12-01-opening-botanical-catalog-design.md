# Florie Design

## Source of Truth

This design comes from the project proposal, the grading rubric, and the decisions made in this chat.

### From the proposal and course goals

- Build the site with HTML, CSS, and JavaScript.
- Display 12–16 flowers in a responsive catalog: 3–4 columns on larger screens and fewer columns on smaller screens.
- Give each flower a subtle animation and a keyboard-accessible detail view.
- Show its meaning, scent, and suitable occasions.
- Filter flowers by meaning or occasion with clear labels and visible selected states.
- Create an accessible form that recommends flowers and explains why.
- Test keyboard navigation, VoiceOver reading order and announcements, form labels, focus, contrast, and reduced motion.
- Treat a chatbot and AI bouquet images as optional work only if time remains.

### Added by the user in this chat

- The flower itself opens like a botanical card.
- Meaning and symbolism are the main information revealed.
- The recommendation form is a second page.
- The form asks about age, sex or gender, purpose, occasion, relationship, closeness, and preferences.
- All flower illustrations follow one soft, minimal watercolor/colored-pencil style.
- Flowers keep their recognizable natural colors; consistency comes from the illustration technique, not one pink palette.
- Opening a card should feel like unfolding a handwritten botanical note, not opening a dashboard panel.
- Cursive type is used for expressive headings and flower names, while longer text stays in a readable sans-serif font.
- The reference images and E Greet are inspiration, not material to copy.

## Page 1: Flower Catalog

The homepage contains 12–16 flower cards. Each card uses a real button. Opening a card reveals:

- Meaning
- Symbolism
- Scent
- Suitable occasions
- A short note when a meaning changes across cultures or traditions

Only one card is open at a time. The same button closes it. Keyboard users can open and close every card, focus remains visible, and reduced-motion settings remove the animation.

Filters let users narrow the catalog by meaning or occasion. The selected filter and number of visible flowers are clear on screen and announced to screen readers.

## Page 2: Flower Recommendation Form

The form asks about:

- Recipient age or age group
- Recipient sex or gender
- Purpose of the flowers
- Occasion
- Relationship to the recipient
- How close the giver is to the recipient
- Flower, color, or scent preferences

JavaScript compares the answers with the information attached to each flower and returns suitable choices. Each recommendation explains which answers matched the flower’s meaning or usual occasion. The form uses clear labels, validation messages, keyboard access, and an announced results area.

The matching is intentionally transparent: each answer adds points when it matches a flower's tags, the highest scores are shown first, and the result lists the matching answers. Age and gender must never be used to stereotype a recipient; they may only break an otherwise equal score or be treated as optional context.

## Visual Direction

The site is minimal and consistent:

- Warm light background
- Dark readable text
- Soft watercolor/colored-pencil flowers
- Equal image size and spacing across cards
- One shared card style
- Subtle motion rather than large effects
- A bloom animation followed by a paper-note unfolding animation
- Simple written lines instead of rows of pill-shaped labels

Artwork must be original or appropriately licensed. Reference-site images will not be copied.

## Course Concepts Used

- Semantic HTML for headings, buttons, forms, labels, and page landmarks
- CSS Grid for the flower catalog and Flexbox for navigation and form layout
- Media queries for smaller and larger screens
- CSS focus, hover, open, and reduced-motion states
- JavaScript arrays and objects for flower information
- Loops and array methods to display and filter flowers
- Event listeners for opening cards and submitting the form
- Conditionals for simple recommendation rules
- DOM updates for filter counts, card details, errors, and recommendations

## Files

- `index.html`: flower catalog
- `recommend.html`: recommendation form
- `css/style.css`: shared design, grid, animation, and accessibility states
- `js/flowers.js`: flower facts and matching terms
- `js/script.js`: card, filter, and form interactions
- `images/flowers/`: consistent flower artwork
- `tests/`: a few focused checks for the main JavaScript behaviors
- `docs/`: sources, work hours, testing, and troubleshooting notes

## Development Order

1. Build the two page structures and shared style.
2. Make three flower cards open and close correctly.
3. Add the remaining flowers and catalog filters.
4. Build the recommendation form and simple matching rules.
5. Test accessibility, validate HTML/CSS, and fix problems.
6. Record hours, unsuccessful attempts, fixes, and presentation lessons.

## Rubric Evidence

The project documentation will include:

- An hours log supporting the required 18–25 hours
- A troubleshooting log explaining attempts and fixes
- Accessibility test results
- A short list of original contributions and lessons for the four-minute presentation

## Not Included in the Required Version

- Shopping or checkout
- Accounts or saved bouquets
- Chatbot
- AI bouquet generation
- Copied artwork or code
