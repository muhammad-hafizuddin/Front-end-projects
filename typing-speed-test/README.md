# Frontend Mentor - Weather App solution

This is my solution to the Weather App challenge on [Frontend Mentor](https://www.frontendmentor.io). It uses the free [Open-Meteo](https://open-meteo.com/) APIs (no API key needed) and is built with plain HTML, CSS and JavaScript.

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

- Search for a city and see its weather
- View current conditions: temperature, weather icon, location and date
- See feels-like temperature, humidity, wind and precipitation
- Browse a 7-day forecast with daily high and low temperatures
- View an hourly forecast and switch the day with a dropdown
- Switch between metric and imperial units, or change temperature, wind speed and precipitation units individually
- See loading, error and no-results states
- View the optimal layout for their screen size, with hover and focus states on interactive elements

### Screenshot

![](./screenshot.jpg)

_Add a screenshot of your solution here._

### Links

- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties, Grid, Flexbox and media queries
- Local variable font (DM Sans) loaded with `@font-face`
- Vanilla JavaScript (`fetch`, `async/await`, DOM events)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) and [Forecast API](https://open-meteo.com/en/docs)

### How it works

```
user types a city
  → Geocoding API returns matching cities (name, country, latitude, longitude)
  → user picks one
  → Forecast API is called with those coordinates
  → raw data is stored in one variable
  → every section (card, details, daily, hourly) is rendered from that data
```

Because the raw data is stored once and converted when it is displayed, changing units never calls the API again.

### What I learned

**Working with APIs**

- Two APIs are needed: the geocoding API turns a city name into coordinates, and the forecast API needs those coordinates.
- The values returned depend on the parameters I request (`current=`, `hourly=`, `daily=`). If I forget one, such as `relative_humidity_2m`, it is simply missing from the response.
- `timezone=auto` makes the times match the searched city instead of UTC.
- Reading the raw JSON in the browser or the Network tab is the fastest way to understand a response before writing code for it.
- The daily and hourly data come as parallel arrays. Index `i` in `time` matches index `i` in `temperature_2m_max`, `weathercode` and so on.

**Rendering data**

- `array.map()` with a template literal followed by `.join('')` builds lists of cards, and `innerHTML` places them on the page.
- Hourly data arrives as 7 days × 24 hours in one flat array. Day `n` is `slice(n * 24, n * 24 + 24)`.
- `data-*` attributes (`data-lat`, `data-lng`, `data-day`, `data-unit`) store values on elements so click handlers can read them with `dataset`.
- A lookup function maps the numeric weather code to an icon and a text description.
- One `showState('loading' | 'error' | 'no-results' | 'weather')` function hides everything and shows only the requested section, so two states can never be visible together.

**Units**

- The conversion functions read a `units` object, so one function handles all three categories:

```js
const convertTemp = (celsius) => {
  if (units.temperature === 'fahrenheit') {
    return Math.round((celsius * 9 / 5) + 32) + '°';
  }
  return Math.round(celsius) + '°';
};
```

- A dynamic selector such as `` `.${type}-option[data-unit="${value}"]` `` lets one function update every unit category.

**Events and UI**

- Event delegation: one listener on the list handles clicks on all its items, including items created later by JavaScript.
- CSS for elements created by JavaScript (`.search-result-item`, `.day-card`, `.hourly-item`) has to be written before those elements exist.
- A skeleton loading screen uses a CSS `@keyframes` pulse animation so the layout does not jump when real data arrives.
- Dropdowns close on outside clicks, and `stopPropagation()` stops the click that opens one from closing it immediately.

### Challenges I ran into

- A placeholder was left inside a URL template string, and the API answered with a 400 error. Logging the final URL before calling `fetch` showed it immediately.
- The font files returned 404 because they had not been copied into the project's `assets/fonts` folder.
- Class names and data values did not match between HTML, CSS and JS (`precip` vs `precipitation`, `km/h` vs `kmh`, `covertTemp` vs `convertTemp`).
- The units listener was attached to the dropdown panel instead of the button that opens it.
- `renderHourlyForecast` was given a DOM element instead of a day index, and an early version hardcoded `slice(1, 25)`, so it always showed tomorrow.
- A button cannot contain another button or a `div`, so the hourly header had to be restructured.
- The first loading state hid everything instead of showing skeleton placeholders matching the final layout.

### Continued development

- Remember the chosen units in `localStorage`.
- Add a debounce to the city search so it does not call the API on every keystroke.
- Ignore outdated search responses when the user keeps typing (a race condition).
- Improve keyboard support for the dropdowns with `aria-expanded` and focus management.
- Rebuild it in React with Tailwind CSS.

### AI collaboration

I used Claude as a tutor: to explain concepts, review my code and help me debug. It helped most when I wrote the code first and asked why it failed, and least when I copied a solution I could not explain afterwards. Next time I will write the whole first version myself and use AI only after I am stuck.

## Author

- GitHub - [@muhammad-hafizuddin](https://github.com/muhammad-hafizuddin)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
