# Bento Grid

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Challenges I ran into](#challenges-i-ran-into)
  - [Continued development](#continued-development)
  - [AI collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size

### Screenshot

![](./preview.jpg)

### Links

- Live Site URL: [Bento Grid](https://your-bento-grid-url.vercel.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (variables)
- CSS Grid (`grid-template-areas`)
- Responsive media queries
- Google Fonts (DM Sans)

### What I learned

**HTML**

- Structuring the eight bento cards with `<section class="card ...">` inside a single `.bento-grid` container keeps the markup clean and semantic while letting CSS Grid handle the desktop placement
- Using descriptive `alt` attributes for each card's illustration (`create-post`, `five-star`, `schedule-post`, `ai-content`, `multi-platform`, `consistent-schedule`, `audience-growth`, `growth-follower`) makes the content clearer for screen readers

**CSS**

- Defining colours (`--clr-purple-100`, `--clr-purple-500`, `--clr-yellow-100`, `--clr-yellow-500`, `--clr-white`, `--clr-black`) and font sizes (`--fs-reg`, `--fs-md`, `--fs-lg`, `--fs-xl`) in `:root` keeps the design tokens consistent across all eight cards
- Defining scoped custom properties with fallback values on `.bento-grid > *` (such as `--bento-card-surface`, `--bento-card-image-width`, `--bento-card-image-order`, and `--heading-font-size`) lets each `:nth-child()` card override only what it needs without repeating layout rules
- Mapping named grid areas (`one` through `eight`) inside `@media (width > 960px)` makes the asymmetric desktop layout easy to read and adjust:

```css
.bento-grid {
  display: grid;
  gap: 14px;
  max-inline-size: 1200px;
  margin-inline: auto;

  @media (width > 960px) {
    grid-template-areas:
      "one two two three"
      "one five six three"
      "four five six three"
      "four seven eight eight";
  }
}
```

- Using `order: var(--bento-card-image-order)` with `-1` flips the visual order so the image appears above the heading on cards 5 and 8 without changing the HTML source order
- Using `filter: drop-shadow()` wraps a shadow around the silhouette of transparent PNG/WebP graphics instead of drawing a rectangular border like `box-shadow`
- Using `overflow: clip` cleanly crops oversized illustrations (such as card 3's `180%` image width and card 6's negative bottom margin) without creating hidden scrollbars

### Challenges I ran into

- Getting transparent cutout graphics (like the social platform icons in card 5) to cast a clean shadow without showing a rectangular box around the image file—solved by switching from `box-shadow` to `filter: drop-shadow()`
- Extending illustrations past the card boundaries on desktop (cards 3, 5, and 6) without breaking the rounded card corners or causing horizontal overflow—solved by combining `overflow: clip` on `.bento-grid > *` with custom image width variables and negative margins
- Rearranging the desktop column order compared to the mobile stacked order—solved by assigning each card a `grid-area` (`one` to `eight`) and rearranging them with `grid-template-areas` above `960px`

### Continued development

- Add a dedicated tablet breakpoint (around `660px` to `960px`) so intermediate screen sizes transition smoothly between the single-column mobile stack and the four-column desktop layout
- Refactor `:nth-child()` selectors to use the semantic card class names (`.create-card`, `.hero-card`, `.schedule-card`, etc.) already present in `index.html` so styles are not tied to DOM order
- Add subtle hover transitions or scroll-reveal animations to the bento cards

### AI collaboration

I used AI as a tutor while building this: to explain CSS Grid concepts, review my layout code, and help troubleshoot image overflow and shadow issues. It worked best when I structured the HTML and grid areas myself first and then asked targeted questions when an illustration or alignment behaved unexpectedly.

## Author

- GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
- Linkedin - [@muhammad-hafizuddin](www.linkedin.com/in/hafizuddin99)
