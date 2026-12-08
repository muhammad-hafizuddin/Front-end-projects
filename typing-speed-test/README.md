# Typing Speed Test solution

This is my solution to the Typing Speed Test challenge. It is built with plain HTML, CSS and JavaScript, with no frameworks.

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

- Start a test with the start button, or by clicking the passage and typing
- Choose a difficulty (Easy, Medium, Hard)
- Switch between **Timed (60s)** mode and **Passage** mode (the timer counts up with no limit)
- Restart at any time to get a new random passage
- See live WPM, accuracy and time while typing
- See correct characters in green and mistakes in red with an underline
- Correct mistakes with backspace (original errors still count against accuracy)
- See results (WPM, accuracy, correct/incorrect characters) when the test ends
- See "Baseline Established!" on the first test, and "High Score Smashed!" with confetti when beating their personal best
- Keep their personal best between visits (saved in `localStorage`)
- View the optimal layout for their screen size, with hover and focus states on interactive elements

### Screenshot

![](https://github.com/muhammad-hafizuddin/Front-end-projects/blob/8249a0719e9c8bef5bb86caf7f0be6fb5a79785c/typing-speed-test/typing-speed%20test.png)



### Links

- Solution URL: [Add solution URL here](https://github.com/muhammad-hafizuddin/FrontEndMentorExercise)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties, Flexbox and media queries
- Local variable font (Sora) loaded with `@font-face`
- Vanilla JavaScript (`fetch`, `async/await`, DOM events, `setInterval`)
- `localStorage` for the personal best
- Mobile-first, with a custom dropdown on small screens

### How it works

1. `loadPassage()` fetches `data.json`, picks a random passage for the chosen difficulty and renders every character inside its own `<span>`.
2. `startTest()` hides the start overlay, removes the blur and starts one timer.
3. A `keydown` listener compares each key with the expected character, colours that `<span>` and updates the counters.
4. `updateStats()` recalculates WPM and accuracy after every keystroke.
5. `endTest()` stops the timer, shows the results screen and compares the score with the saved personal best.
6. `resetTest()` puts everything back to its starting state.

### What I learned

**Async JavaScript and data**

- `fetch` returns a response, not the data. I need `await response.json()` to get the object, and `try/catch` so a failed request does not crash the app.
- Bracket notation lets a variable choose the key: `data[difficulty]` works, `data.difficulty` does not.
- A random item from an array: `Math.floor(Math.random() * passages.length)`.

**The typing logic**

- Splitting text into characters with `split('')`, turning each into a `<span>` with `map`, and joining with `join('')` is what makes per-character colouring possible.
- The spans are rebuilt for every passage, so I select them inside the `keydown` handler instead of once at the top of the file.
- `e.key.length !== 1` is a simple way to ignore Shift, Ctrl, Enter and other special keys.
- The test is complete when `currentIndex === passage.length`, checked after the index has moved forward.
- WPM is `(correctChars / 5) / minutesElapsed`. A ternary guards against dividing by zero at the very start.

```js
const WPM = minutesElapsed > 0
  ? Math.round((correctChars / 5) / minutesElapsed)
  : 0;
```

**State and timers**

- `setInterval` keeps running until `clearInterval(timer)` is called. Resetting the `timeLeft` number does not stop it.
- One timer can handle both modes (count down for timed, count up for passage).
- An `isRunning` flag stops a second click on Start from creating a second timer.

**Saving data**

- `localStorage` only stores strings, so the saved score needs `parseInt` before comparing.
- Three outcomes need three branches: no saved score (first test), a higher score (update and celebrate), a lower score (leave the saved one alone).

**HTML and CSS**

- The `hidden` HTML attribute and a `.hidden` CSS class are separate things. Removing one does not remove the other.
- A start overlay is an absolutely positioned element on top of a blurred passage.
- Setting an element's `textContent` replaces everything inside it, so to change a button's text without losing its icon I changed only `childNodes[0]`.
- The options inside a native `<select>` cannot be styled, so on mobile I built a custom dropdown with a button, a list and a small amount of JavaScript.
- Colour rings around the success icon are made with stacked `box-shadow` values.

### Challenges I ran into

- Two `setInterval` calls in one function created two timers, and the first became impossible to stop.
- The results screen was outside `<main>`, so the class that hides the main content could not reach it.
- Mobile dropdown code ended up nested inside another `forEach` by mistake, so it only ran for some elements.
- Clicking a new difficulty showed the old passage, because `loadPassage()` is async and `resetTest()` did not `await` it.
- Typos in variable names (`diffButton` vs `diffButtons`) only showed up as console errors.
- Class names in JavaScript did not match the CSS (`auto-complete-item` vs `autocomplete-item`), so styles silently did not apply.

### Continued development

- Store the personal best separately for each difficulty and mode.
- Add keyboard support and `aria` attributes to the custom dropdowns.
- Show a history of past results.
- Rebuild it in React with Tailwind CSS as a component and state-management exercise.

### AI collaboration

I used Claude as a tutor: to explain concepts, review my code and help me debug. It helped most when I wrote the code first and asked why it failed, and least when I copied a solution I could not explain afterwards. Next time I will write the whole first version myself and use AI only after I am stuck.

## Author

- GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
- Linkedin - [@muhammad-hafizuddin](www.linkedin.com/in/hafizuddin99)
