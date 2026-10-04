// ─── SELECTORS ────────────────────────────────────

// header
const unitsBtn      = document.getElementById('units-btn');
const unitsDropdown = document.getElementById('units-dropdown');
const unitsToggleBtn = document.getElementById('units-toggle-btn');

// search
const searchInput    = document.getElementById('search-input');
const btnSearch      = document.getElementById('btn-search');
const searchDropdown = document.getElementById('search-dropdown');
const searchResults  = document.getElementById('search-results');
const searchInProgress = document.getElementById('search-in-progress');

// states
const stateLoading   = document.getElementById('state-loading');
const stateError     = document.getElementById('state-error');
const stateNoResults = document.getElementById('state-no-results');
const weatherContent = document.getElementById('weather-content');
const btnRetry       = document.getElementById('btn-retry');

// weather card
const locationName   = document.getElementById('location-name');
const currentDate    = document.getElementById('current-date');
const weatherIcon    = document.getElementById('weather-icon');
const temperature    = document.getElementById('temperature');

// detail cards
const feelsLike      = document.getElementById('feels-like');
const humidity       = document.getElementById('humidity');
const wind           = document.getElementById('wind');
const precipitation  = document.getElementById('precipitation');

// forecast
const dailyList      = document.getElementById('daily-list');
const hourlyList     = document.getElementById('hourly-list');
const daysBtn        = document.getElementById('days-btn');
const daysList       = document.getElementById('days-list');


// ─── STATE ────────────────────────────────────────
let weatherData    = null;  // raw API response stored here
let selectedLat    = null;  // coordinates of selected city
let selectedLng    = null;
let selectedCity   = '';    // city name
let selectedDay    = 0;     // which day is selected in hourly (0 = today)
let units = {
  temperature:   'celsius',    // 'celsius' or 'fahrenheit'
  windSpeed:     'kmh',    // 'kmh' or 'mph'
  precipitation: 'mm',    // 'mm' or 'inch'
};