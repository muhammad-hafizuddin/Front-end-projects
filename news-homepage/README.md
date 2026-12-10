# News Homepage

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
- See hover and focus states for all interactive elements on the page

### Screenshot

![](https://github.com/muhammad-hafizuddin/Front-end-projects/blob/1a4d6b971db6cd3311e6e927d11cb0509814ea57/news-homepage/new_home_page.png)

### Links

- Live Site URL: [News Homepage](https://your-news-homepage-url.vercel.app)

## My process

### Built with

- Semantic HTML5 markup (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<article>`, `<footer>`)
- `<picture>` and `<source>` for responsive art-directed hero images
- CSS custom properties (variables)
- CSS Grid & Flexbox
- Responsive media queries (`max-width: 480px`)
- Vanilla JavaScript (DOM manipulation, `window.matchMedia`, keyboard & resize events)
- Google Fonts (Inter)

### What I learned

**HTML**

- Using the `<picture>` element with `<source media="(max-width: 480px)" srcset="assets/images/image-web-3-mobile.jpg">` serves the mobile-cropped hero image on small screens while falling back to the desktop image on wider viewports.
- Adding accessibility attributes (`aria-label`, `aria-expanded`, and `aria-controls="primary-nav"`) to the mobile menu buttons makes the off-canvas drawer understandable for screen readers.
- Understanding the **`inert` boolean attribute**: adding `inert` to a closed mobile navigation drawer disables clicks, pointer/hover events, keyboard `Tab` focus, and screen-reader access for hidden off-screen links until the menu opens.

**CSS**

- Defining colour tokens (`--clr-soft-orange`, `--clr-soft-red`, `--clr-off-white`, `--clr-grayish-blue`, `--clr-dark-grayish-blue`, `--clr-very-dark-blue`) and a fluid `rem` typography scale in `:root` keeps styles consistent across the header, hero section, sidebar, and numbered footer cards.
- Combining a 2-column CSS Grid (`grid-template-columns: 2fr 1fr`) on `<main>` with a 3-column CSS Grid (`grid-template-columns: repeat(3, 1fr)`) on `.footer`, then collapsing both to `1fr` on mobile (`max-width: 480px`).
- Building a sliding mobile drawer with `position: fixed`, `transform: translateX(100%)` -> `translateX(0)`, and a dimmed `.nav-overlay` backdrop.

**JavaScript**

- Synchronizing the `inert` boolean attribute with both the mobile breakpoint (`window.matchMedia('(max-width: 480px)')`) and the drawer's `.is-open` state so desktop navigation stays interactive while closed mobile drawers remain inaccessible to background tabbing:

```js
const MOBILE_QUERY = window.matchMedia('(max-width: 480px)');

function syncInertState() {
  if (!MOBILE_QUERY.matches) {
    // Desktop: navigation is visible, never inert
    nav.removeAttribute('inert');
    return;
  }

  // Mobile: inert only while drawer is closed
  const isClosed = !nav.classList.contains('is-open');
  if (isClosed) {
    nav.setAttribute('inert', '');
  } else {
    nav.removeAttribute('inert');
  }
}
```

- Supporting multiple ways to dismiss the mobile navigation drawer: clicking the close button (`×`), clicking the dimmed backdrop overlay, pressing the `Escape` key, or resizing the browser window past `480px`.

### Challenges I ran into

- **Hardcoding `inert` on `<nav>` broke desktop hover and pointer styling:** Leaving `inert` directly in the HTML markup disabled pointer interaction on desktop widths (`> 480px`), preventing `:hover` color changes and `cursor: pointer` from appearing on the header navigation links. Solved by removing `inert` from the initial HTML and managing it dynamically in JavaScript with `syncInertState()` and `window.matchMedia('(max-width: 480px)')`.
- **Ensuring `syncInertState()` runs on initial load and viewport changes:** Calling `syncInertState()` on page load and listening for viewport changes keeps the attribute accurate when switching between mobile and desktop widths without reloading.

### Continued development

- Call `syncInertState()` on initial page load and listen to `MOBILE_QUERY.addEventListener('change', syncInertState)` so the mobile drawer starts `inert` automatically on small screens without needing a hardcoded attribute in HTML.
- Add `:focus-visible` outlines alongside `:hover` styles for all navigation links, the `Read more` button, and article headings to strengthen keyboard accessibility.
- Add an intermediate tablet breakpoint (between `481px` and `900px`) so the 2-column hero/aside layout and 3-column footer don't feel cramped before reaching `480px`.

### AI collaboration

I used AI as a tutor while building this: to debug why hover styles were blocked on the desktop navigation bar, understand how the HTML `inert` boolean attribute affects pointer and focus behavior, and structure responsive JavaScript state syncing with `matchMedia`. It worked best when I built the layout and drawer toggle first and then asked targeted questions when an attribute caused unexpected side effects.

## Author

- GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
- Linkedin - [@muhammad-hafizuddin](www.linkedin.com/in/hafizuddin99)
