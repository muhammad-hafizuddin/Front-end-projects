# Interactive Rating Component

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

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![](https://github.com/muhammad-hafizuddin/Front-end-projects/blob/1476416f42a48aa6778f3247cd3ddb93e9f7c2d1/interactiveRatingComponent/rating-component.png)

### Links

- Live Site URL: [Interactive Rating Component](https://interactive-rating-component-eta-liart.vercel.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (variables)
- Flexbox & CSS Grid
- Vanilla JavaScript (DOM manipulation & event listeners)
- Google Fonts (Overpass)

### What I learned

**HTML**

- Separating the rating view (`.main`) and the confirmation view (`.submit-card`) into two distinct card containers makes toggling between UI states straightforward.
- Grouping the five rating buttons (`1` through `5`) inside a `.ratings` container keeps the interactive controls organized and easy to style together.

**CSS**

- Defining the colour palette (`--White`, `--Light-grey`, `--Dark-Blue`, `--Very-Dark-Blue`, `--Light-grey-opacity`, and `--Orange`) in `:root` keeps styling consistent across both cards.
- Centering the component vertically and horizontally on the viewport using Flexbox (`display: flex`, `justify-content: center`, `align-items: center`, `height: 100vh`) on `body`.
- Styling circular buttons with equal `width` and `height` (`50px`) alongside `border-radius: 50%` and interactive `:hover` and `:active` states.

**JavaScript**

- Using `querySelectorAll('.rating')` to attach click listeners to every rating button, clearing `.selected` from all buttons before adding `.selected` to `this` so only one rating is active at a time:

```js
const ratingButtons = document.querySelectorAll('.rating');
ratingButtons.forEach(btn => {
  btn.addEventListener('click', function () {
    ratingButtons.forEach(b => b.classList.remove('selected'));
    this.classList.add('selected');
  });
});
```

- Validating that a rating has been selected before switching from `.main` (`display: none`) to `.submit-card` (`display: grid`) and dynamically updating `.selected-rating` with template literals:

```js
submitButton.addEventListener('click', function () {
  const selected = document.querySelector('.rating.selected');
  if (selected) {
    const ratingValue = selected.textContent;
    selectedRating.textContent = `You selected ${ratingValue} out of 5`;
    mainCard.style.display = 'none';
    submitCard.style.display = 'grid';
  } else {
    alert('Please select a rating before submitting.');
  }
});
```

### Challenges I ran into

- Ensuring only one rating button stays highlighted when a user changes their mind—solved by looping through all `.rating` elements to remove `.selected` before adding it to the newly clicked button.
- Preventing empty submissions when a user clicks **SUBMIT** without picking a number—solved by checking `document.querySelector('.rating.selected')` before hiding the main card.

### Continued development

- Add a dedicated `.rating.selected` CSS rule so the chosen rating stays visibly highlighted until the user clicks submit.
- Replace the browser `alert()` with an inline validation message inside the card for a smoother user experience.
- Add `aria-pressed` attributes and keyboard focus styles (`:focus-visible`) to improve accessibility.
- Make the card width responsive (`max-width: 360px; width: 90%`) so it adapts smoothly on screens smaller than `360px`.

### AI collaboration

I used AI as a tutor while building this: to review my DOM manipulation logic, refine CSS layout alignment, and help structure my documentation. It worked best when I wrote the HTML, CSS, and JavaScript event handlers first and then asked targeted questions to polish edge cases.

## Author

- GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
- Linkedin - [@muhammad-hafizuddin](www.linkedin.com/in/hafizuddin99)
