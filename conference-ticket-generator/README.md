# Conference Ticket Generator solution

This is my solution to the Conference Ticket Generator. It is built with plain HTML, CSS and JavaScript, with no frameworks.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [How it works](#how-it-works)
  - [What I learned](#what-i-learned)
  - [Challenges I ran into](#challenges-i-ran-into)
  - [Continued development](#continued-development)
  - [AI collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form with their details (avatar, full name, email address, GitHub username)
- Receive validation messages if:
  - any field is missed
  - the email address is not formatted correctly
  - the avatar upload is too big or the wrong image format
- Complete the form using only the keyboard
- Have inputs, hints and error messages announced by a screen reader
- See the generated conference ticket when the form is submitted successfully
- View the optimal layout for their screen size
- See hover and focus states for all interactive elements

### Screenshot

![](https://github.com/muhammad-hafizuddin/Front-end-projects/blob/db1f7a9924af10961862668daf17e7a7bf93bcef/conference-ticket-generator/ticket%20generator.png)

### Links

- Live Site URL: [Conference ticket generator](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties, Flexbox and media queries
- Inconsolata font from Google Fonts
- Vanilla JavaScript: File API, `FileReader`, drag-and-drop events, regular expressions
- ARIA attributes (`aria-invalid`, `aria-describedby`, `role="alert"`) for accessible errors

### How it works

1. The user picks an image by clicking or dragging a file onto the upload box.
2. `validateAvatarFile()` checks the file type (PNG or JPEG) and size (500KB maximum).
3. If the file is valid, `FileReader` turns it into a data URL and the box shows a preview with **Remove image** and **Change image** buttons.
4. The name, email and GitHub username are validated with regular expressions, on `blur` and while typing once an error is showing.
5. On submit, every field is validated again. If any fails, focus moves to the first invalid field.
6. If everything is valid, the form is hidden and the ticket is filled with the user's details, their avatar and a random ticket number.

### What I learned

**The File API**

- A `File` object has `.type` and `.size` (in bytes), so a 500KB limit is `500 * 1024`.
- `FileReader.readAsDataURL()` reads a file asynchronously. The `onload` callback receives the result as a string that can be used directly as an image `src`.
- Setting `input.value = ''` is the way to clear a chosen file.
- For drag and drop, `dragover` and `drop` need `preventDefault()`, otherwise the browser opens the dropped file. Assigning `e.dataTransfer.files` to the input and dispatching a `change` event lets one handler serve both click and drop uploads.

**Validation**

- One `showError(input, errorEl, message)` and one `clearError(input, errorEl)` function handle every field, so the validation functions stay short.
- Regular expressions describe each field's shape. The email pattern only checks for text, an `@`, text, a dot and text:

```js
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

- `.trim()` before checking stops a field containing only spaces from counting as filled in.
- Validating on submit as well as on blur is needed, because someone can tab straight to the button without touching the fields.

**Accessibility**

- `aria-invalid` tells a screen reader a field currently fails validation, and `aria-describedby` links a field to its hint and error text.
- `role="alert"` makes an error message announced when it appears.
- After a failed submit, moving focus to the first invalid field helps keyboard and screen-reader users.
- Setting text with `textContent` instead of `innerHTML` stops user input from being treated as HTML.

**CSS and structure**

- Gradient text uses `background-image`, `background-clip: text` and a transparent text fill.
- The page background is made of several stacked images (background, lines, squiggles, circles) in a fixed container, with different images for mobile, tablet and desktop.
- Wrapping the script in an IIFE keeps its variables out of the global scope.
- Array destructuring in `forEach` let me wire the same blur and input listeners to three fields in one loop:

```js
[
  [nameInput, nameError, validateName],
  [emailInput, emailError, validateEmail],
  [usernameInput, usernameError, validateUsername]
].forEach(([input, errorEl, validateFn]) => {
  input.addEventListener('blur', validateFn);
});
```

### Challenges I ran into

- Matching the ticket shape, text positions and the rotated ticket number at three screen sizes took a lot of trial and error with fixed widths.
- Keeping two stylesheets (`styles.css` and `mobile.css`) in sync led to duplicated and conflicting rules, such as the same class declared twice with different margins.
- Making the avatar box behave like a real form field (error styling, focus ring, filled state) when the real input is a hidden file input.
- Typos in class names (`clas` instead of `class`) and in the visible text broke styles and differed from the design without any error message.

### Continued development

Things I know still need work:

- Make the file input keyboard-focusable. It is hidden with `display: none`, which removes it from the tab order, so a visually-hidden pattern is needed.
- Remove `overflow-y: hidden` from `html` so small screens can scroll to the button.
- Rebuild the CSS mobile-first with `min-width` breakpoints and one stylesheet, and replace fixed pixel widths with `width: 100%` and `max-width`.
- Add hover and focus styles to the Generate button, and a clearer focus ring on the inputs.
- Show the avatar error in place of the hint, with an icon, as in the design.
- Allow more names in the name pattern, for example accented letters and `a/l` or `a/p`.
- Rewrite the project in React with Tailwind CSS.

### AI collaboration

I used Claude as a tutor and code reviewer: to explain concepts, compare my code with the design and point out bugs. It helped most when I wrote the code first and asked why something failed, and least when I copied a solution I could not explain afterwards. Next time I will write the whole first version myself and use AI only after I am stuck.

## Author

- GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
- Linkedin - [@muhammad-hafizuddin](www.linkedin.com/in/hafizuddin99)
