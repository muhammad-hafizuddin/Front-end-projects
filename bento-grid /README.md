# Bento Grid

## Table of contents

* [Overview](#overview)
  * [The challenge](#the-challenge)
  * [Screenshot](#screenshot)
  * [Links](#links)
* [My process](#my-process)
  * [Built with](#built-with)
  * [What I learned](#what-i-learned)
  * [Challenges I ran into](#challenges-i-ran-into)
  * [Continued development](#continued-development)
  * [AI collaboration](#ai-collaboration)
* [Author](#author)

## Overview

### The challenge

Users should be able to:

* View the optimal layout for the interface depending on their device's screen size

### Screenshot

![](./preview.jpg)

### Links

* Live Site URL: [Bento Grid](https://your-bento-grid-url.vercel.app)

## My process

### Built with

* Semantic HTML5 markup
* CSS custom properties (variables)
* CSS Grid (`grid-template-areas` & `minmax()`)
* CSS logical properties (`padding-inline`, `margin-block`, `max-inline-size`, `margin-inline`)
* Mobile-first responsive media queries
* Google Fonts (DM Sans)

### What I learned

**HTML**

* Structuring the eight bento cards with `<section class="card ...">` inside a single `.bento-grid` container keeps the markup clean and semantic while letting CSS Grid handle both mobile and desktop placement
* Using descriptive `alt` attributes for each card's illustration (`create-post`, `five-star`, `schedule-post`, `ai-content`, `multi-platform`, `consistent-schedule`, `audience-growth`, `growth-follower`) makes the content clearer for screen readers

**CSS**

* Defining colours (`--clr-purple-100`, `--clr-purple-500`, `--clr-yellow-100`, `--clr-yellow-500`, `--clr-white`, `--clr-black`) and font sizes (`--fs-reg`, `--fs-md`, `--fs-lg`, `--fs-xl`) in `:root` keeps the design tokens consistent across all eight cards
* Defining scoped custom properties with fallback values on `.bento-grid > *` (such as `--bento-card-surface`, `--bento-card-image-width`, `--bento-card-image-order`, and `--heading-font-size`) lets each `:nth-child()` card override only what it needs without repeating layout rules
* Using CSS logical properties (`padding-inline: 16px`, `margin-block: 24px`, `max-inline-size: 1200px`, `margin-inline: auto`) to center the grid container cleanly with side gutters on narrow viewports
* Defining explicit mobile-first `grid-template-areas` (`two`, `five`, `six`, `three`, `eight`, `seven`, `one`, `four`) so the hero and key cards appear first on mobile, then switching to a 4-column asymmetric layout (`repeat(4, minmax(0, 1fr))`) at `@media (width > 960px)`:

```css
.bento-grid {
  display: grid;
  gap: 14px;
  padding-inline: 16px;
  margin-block: 24px;
  max-inline-size: 1200px;
  margin-inline: auto;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "two"
    "five"
    "six"
    "three"
    "eight"
    "seven"
    "one"
    "four";

  @media (width > 960px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-areas:
      "one two two three"
      "one five six three"
      "four five six three"
      "four seven eight eight";
  }
}
```

* Using `minmax(0, 1fr)` on grid tracks to prevent wide child content or oversized illustrations from forcing grid columns to blow out past their allotted width
* Using `order: var(--bento-card-image-order)` with `-1` flips the visual order so the image appears above the heading on cards 5 and 8 without changing the HTML source order
* Using `filter: drop-shadow()` wraps a shadow around the silhouette of transparent PNG/WebP graphics instead of drawing a rectangular border like `box-shadow`
* Using `overflow: clip` cleanly crops oversized illustrations (such as card 3's `180%` image width and card 6's negative bottom margin) without creating hidden scrollbars

### Challenges I ran into

* Reordering the mobile stack so the hero card (`two`) appears first instead of following the desktop HTML source order—solved by assigning every card a named `grid-area` (`one` to `eight`) and defining a custom single-column `grid-template-areas` order for mobile before switching to the 4-column layout above `960px`
* Preventing oversized illustrations (`150%` and `180%` widths) from stretching grid tracks horizontally—solved by using `minmax(0, 1fr)` on `grid-template-columns` alongside `overflow: clip` on `.bento-grid > *`
* Getting transparent cutout graphics (like the social platform icons in card 5) to cast a clean shadow without showing a rectangular box around the image file—solved by switching from `box-shadow` to `filter: drop-shadow()`

### Continued development

* Add a dedicated tablet breakpoint (around `660px` to `960px`) so intermediate screen sizes transition smoothly between the single-column mobile stack and the four-column desktop layout
* Refactor `:nth-child()` selectors to use the semantic card class names (`.create-card`, `.hero-card`, `.schedule-card`, etc.) already present in `index.html` so styles are not tied to DOM order
* Add subtle hover transitions or scroll-reveal animations to the bento cards

### AI collaboration

I used AI as a tutor while building this: to explain CSS Grid concepts, logical properties, and track sizing (`minmax(0, 1fr)`), review my layout code, and help troubleshoot image overflow and shadow issues. It worked best when I structured the HTML and grid areas myself first and then asked targeted questions when an illustration or alignment behaved unexpectedly.

## Author

* GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
* Linkedin - [@muhammad-hafizuddin](https://www.linkedin.com/in/hafizuddin99)
