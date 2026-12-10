# Front-End Projects

A collection of front-end practice projects and UI challenges built with semantic HTML, modern CSS (Flexbox, CSS Grid, custom properties, logical properties), and JavaScript.

## Table of Contents

- [Overview](#overview)
- [Projects Included](#projects-included)
- [Built With](#built-with)
- [Project Structure](#project-structure)
- [Running Locally](#running-locally)
- [Deployment](#deployment)
- [Author](#author)

## Overview

This repository houses individual front-end builds and challenges organized into standalone project folders. Each project focuses on responsive layouts, interactive states, DOM manipulation, accessibility details (such as `aria-*` attributes and `inert` state handling), or data/API-driven interfaces.

## Projects Included

| Project | Folder | Focus & Highlights | Live Demo |
| :--- | :--- | :--- | :--- |
| **Age Calculator App** | `age-calculator-app-main` | Date validation, leap-year/month-end day calculation, and responsive card layout | [Live Link](https://front-end-projects-age-calculator-a.vercel.app) |
| **Bento Grid** | `bento-grid-main` | Responsive CSS Grid (`grid-template-areas`), CSS custom properties, and logical properties | *Add Vercel URL* |
| **Interactive Rating Component** | `interactiveRatingComponent` | Rating selection state, form submission view toggle, and hover/active styling | *Add Vercel URL* |
| **Typing Speed Test** | `typing-speed-test` | Interactive typing interface and responsive styling | *Add Vercel URL* |
| **Weather App** | `weather-app` | Weather forecast UI and API-driven display | *Add Vercel URL* |

> Update the table above whenever you add a new challenge folder or publish a new Vercel deployment URL.

## Built With

- **HTML5 & Accessibility** — Semantic landmarks (`<header>`, `<main>`, `<aside>`, `<nav>`), responsive `<picture>` elements, ARIA state attributes (`aria-expanded`, `aria-controls`), and the boolean `inert` attribute for focus management
- **Modern CSS Architecture** — Design tokens via custom properties (`:root`), CSS Grid (`grid-template-areas`, `minmax()`), Flexbox, CSS logical properties (`padding-inline`, `margin-inline`, `max-inline-size`), and mobile-first media queries
- **Vanilla JavaScript (ES6+)** — Event-driven DOM manipulation, `window.matchMedia` viewport listeners, client-side form/date validation, and accessible UI state synchronization
- **Development & Deployment** — Git version control, GitHub, VS Code, and continuous deployment via Vercel

## Project Structure

Each sub-folder in the repository is self-contained with its own markup, styles, scripts, and assets:

```text
Front-end-projects/
├── age-calculator-app-main/
├── bento-grid-main/
├── interactiveRatingComponent/
├── typing-speed-test/
├── weather-app/
└── README.md
