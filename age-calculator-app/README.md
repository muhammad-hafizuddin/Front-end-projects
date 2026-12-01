# Age Calculator App 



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

- View an age in years, months and days after submitting a valid date of birth
- Receive validation errors if:
  - any field is empty when the form is submitted
  - the day is not a valid day (1 to 31)
  - the month is not a valid month (1 to 12)
  - the date is in the future
  - the date is not real (for example 31 April or 29 February in a non-leap year)
- View the optimal layout depending on their device's screen size
- See hover and focus states for all interactive elements

### Screenshot

![](age-calculator.png)


### Links

- Live Site URL: [Age Calculator]([https://front-end-projects-age-calculator-a.vercel.app](https://front-end-projects-age-calculator-a.vercel.app))

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (variables)
- Flexbox
- Mobile-first workflow with media queries
- Vanilla JavaScript (DOM, `Date`, events)
- Google Fonts (Poppins)

### What I learned

**HTML**

- A `<label>` must point to exactly one input through `for` / `id`, so three inputs need three labels. This also makes the label clickable and readable by screen readers.
- Wrapping the inputs in a `<form>` means the button works with the Enter key too, and I can listen to the `submit` event instead of `click`.
- Icon-only buttons need an `aria-label`, and purely decorative images get an empty `alt=""`.
- `id` is for one unique element that JavaScript needs to find. `class` is for styling shared by many elements. I can use both on the same element.

**CSS**

- Defining colours and fonts once as variables in `:root` means a design change is a one-line edit.
- `box-sizing: border-box` in a reset stops padding from making elements wider than I set.
- Inputs and buttons do not inherit `font-family`, so it has to be set on them explicitly.
- To put the round button on top of the divider line: `position: relative` on the wrapper, `position: absolute` on the button, then `top: 50%` with `transform: translateY(-50%)` to centre it.
- `visibility: hidden` keeps the element's space, `display: none` removes it. I hit this when a hidden divider still created a gap.
- Reserving space with `min-height` on the error message stops the layout from jumping when an error appears.

**JavaScript**

- `querySelector` returns one element and `querySelectorAll` returns a list. Calling `addEventListener` on a list crashes.
- Input values are always strings, even with `type="number"`, so I convert with `parseInt` before comparing or calculating.
- A `hasError` flag lets me check every field and show all the errors at once, instead of stopping at the first one.
- `getMonth()` is zero-indexed (January is 0), so I add 1.
- The day-0 trick gives the number of days in a month, including leap years:

```js
const getDaysInMonth = (month, year) => new Date(year, month, 0).getDate();
```

- The age calculation works like subtraction with borrowing. If the days are negative I borrow a month, and if the months are negative I borrow a year:

```js
if (days < 0) {
  months--;
  const prevMonth = currentMonth - 1 === 0 ? 12 : currentMonth - 1;
  days += getDaysInMonth(prevMonth, currentYear);
}
if (months < 0) {
  years--;
  months += 12;
}
```

- Validation in layers: empty fields first, then ranges, then whether the date really exists.

### Challenges I ran into

- Declared the same variables and listeners three times in one file, which causes redeclaration errors.
- Checked the error `<span>` for text instead of checking the input's value, so the empty-field check was wrong.
- Mixed `click` and `submit` listeners, which fired the logic twice.
- Typos in variable names (`modeButton` vs `modeButtons`) that only showed up in the console.
- Results did not appear because the result `<span>` elements had no `id`, so `querySelector` returned `null` and writing to it failed silently.

### Continued development

- Add the count-up animation for the result numbers.
- Rewrite the project in React to practise components and state.
- Replace plain CSS with Tailwind CSS.
- Write a few unit tests for the age calculation, especially around month ends and leap years.

### AI collaboration

I used Claude as a tutor while building this: to explain concepts, review my code and help me debug. It worked best when I wrote the code first, then asked why something failed. It worked less well when I copied a solution, because I could not explain it afterwards. Next time I will write the first version completely on my own and only ask for help after I get stuck.

## Author

- GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
- Linkedin - [@muhammad-hafizuddin](www.linkedin.com/in/hafizuddin99)


