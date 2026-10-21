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
 


function getWeatherIcon(code) {
  if (code === 0) return './assets/images/icon-sunny.webp';
  if ([1, 2].includes(code)) return './assets/images/icon-partly-cloudy.webp';
  if (code === 3) return './assets/images/icon-overcast.webp';
  if ([45, 48].includes(code)) return './assets/images/icon-fog.webp';
  if ([51, 53].includes(code)) return './assets/images/icon-drizzle.webp';
  if ([61,63,65].includes(code)) return './assets/images/icon-rain.webp';
  if ([71, 73, 75].includes(code)) return './assets/images/icon-snow.webp';
  if ([80, 81, 82].includes(code)) return './assets/images/icon-rain.webp';
  if (code === 95) return './assets/images/icon-storm.webp';
  if ([96, 99].includes(code)) return './assets/images/icon-storm.webp';
  
  return './assets/images/icon-sunny.webp';
}

const getWeatherDescription = (code) => {
    if (code === 0) return 'Clear sky';
    if ([1, 2].includes(code)) return 'Partly cloudy';
    if (code === 3) return 'Overcast';
    if ([45, 48].includes(code)) return 'Fog';
    if ([51, 53].includes(code)) return 'Drizzle';
    if ([61, 63, 65].includes(code)) return 'Rain';
    if ([71, 73, 75].includes(code)) return 'Snow';
    if ([80, 81, 82].includes(code)) return 'Rain showers';
    if ([95, 96, 99].includes(code)) return 'Thunderstorm';

    return 'Clear sky';
};

// converts a date string to short day name
const getDayName = (dateString, short = true) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: short ? 'short' : 'long'
  });
  };

  //temperature conversion
  const convertTemp = (celsius) =>{
    if(units.temperature === 'fahrenheit'){
        return Math.round((celsius * 9/5) + 32)+ '°';
    }
    return Math.round(celsius) + '°'
  };

  //wind speed conversion
  const convertWind = (kmh) =>{
    if(units.windSpeed === 'mph'){
        return Math.round(kmh * 0.621371)+ ' mph';
    }
    return Math.round(kmh) + '  kmh'
  };

  //Precipitation conversion
  const convertPrecip = (mm) =>{
    if(units.precipitation === 'inch'){
        return (mm * 0.0393701).toFixed(2) + ' in';  
    }
    return mm + ' mm';
  };

  //showState helper function
  const showState = (state) => {

    //hide All section first
    stateLoading.classList.add('hidden');
    stateError.classList.add('hidden');
    stateNoResults.classList.add('hidden');
    weatherContent.classList.add('hidden');

    // show only when requested one
    if(state === 'loading') stateLoading.classList.remove('hidden');
    if(state === 'error') stateError.classList.remove('hidden');
    if(state === 'no-results') stateNoResults.classList.remove('hidden');
    if(state === 'weather') weatherContent.classList.remove('hidden');
  };

  const searchCities = async () =>{
    const query = searchInput.value.trim();

    // dont search if input is empty
    if(!query) return;

    //show search in progress
    searchInProgress.classList.remove('hidden');
    searchDropdown.classList.remove('hidden');

     try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=5&language=en`
    );
    const data = await response.json();

    // hide progress indicator
    searchInProgress.classList.add('hidden');

    // no results found
    if (!data.results || data.results.length === 0) {
      showState('no-results');
      return;
    }

    // build city suggestion list
    searchResults.innerHTML = data.results.map(city => `
      <li class="search-result-item"
          data-lat="${city.latitude}"
          data-lng="${city.longitude}"
          data-name="${city.name}, ${city.country}">
        ${city.name}, ${city.country}
      </li>
    `).join('');

    // show dropdown
    searchDropdown.classList.remove('hidden');

  } catch (error) {
    searchInProgress.classList.add('hidden');
    showState('error');
    console.error('Search failed:', error);
  }
  };

  const fetchWeather = async () => {
  showState('loading'); // show loading first

  // prevents calling API with null coordinates
  if (selectedLat === null || selectedLng === null) {
    showState('error');
    return;
  }

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?` +
      `latitude=${selectedLat}&longitude=${selectedLng}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,windspeed_10m,weathercode` +
      `&hourly=temperature_2m,weathercode` +
      `&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_sum` +
      `&timezone=auto`
    );

    const data = await response.json();

    // store raw data for unit conversion later
    weatherData = data;

    // display the data
    showState('weather');
    displayWeather();

  } catch (error) {
    showState('error');
    console.error('Weather fetch failed:', error);
  }
};
const displayWeather = () => {
  const current = weatherData.current;
  const daily   = weatherData.daily;
  const hourly  = weatherData.hourly;

  // ── weather card ──────────────────────────────
  locationName.textContent = selectedCity;

  // format today's date — "Tuesday, Aug 5, 2025"
  const today = new Date();
  currentDate.textContent = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month:   'short',
    day:     'numeric',
    year:    'numeric'
  });

  // weather icon and temperature
  weatherIcon.src = getWeatherIcon(current.weathercode);
  weatherIcon.alt = getWeatherDescription(current.weathercode);
  temperature.textContent = convertTemp(current.temperature_2m);

  // ── detail cards ──────────────────────────────
  feelsLike.textContent     = convertTemp(current.apparent_temperature);
  humidity.textContent      = current.relative_humidity_2m + '%';
  wind.textContent          = convertWind(current.windspeed_10m);
  precipitation.textContent = convertPrecip(current.precipitation);

  // ── daily forecast ────────────────────────────
  renderDailyForecast();

  // ── hourly forecast ───────────────────────────
  renderDaySelector();
  renderHourlyForecast(selectedDay);
  // pass selected day index
};


//daily forecast rendering
const renderDailyForecast = () => {
  const daily = weatherData.daily;

  dailyList.innerHTML = daily.time.map((date, i) => `
    <div class="day-card">
      <p class="day-name">${getDayName(date, true)}</p>
      <img src="${getWeatherIcon(daily.weathercode[i])}"
           alt="${getWeatherDescription(daily.weathercode[i])}">
      <div class="day-temps">
        <span class="day-high">${convertTemp(daily.temperature_2m_max[i])}</span>
        <span class="day-low">${convertTemp(daily.temperature_2m_min[i])}</span>
      </div>
    </div>
  `).join('');
};

const renderDaySelector = () => {
  const daily = weatherData.daily;

  daysList.innerHTML = daily.time.map((date, i) => `
    <li class="${i === selectedDay ? 'active' : ''}"
        data-day="${i}">
      ${getDayName(date, false)}
    </li>
  `).join('');

  // update button text to show selected day
  daysBtn.childNodes[0].textContent = getDayName(
    daily.time[selectedDay], false
  ) + ' ';
};

const renderHourlyForecast = (dayIndex) => {
  const hourly = weatherData.hourly;
  const start  = dayIndex * 24;
  const end    = start + 24;

  const hours        = hourly.time.slice(start, end);
  const temps        = hourly.temperature_2m.slice(start, end);
  const weatherCodes = hourly.weathercode.slice(start, end);

  hourlyList.innerHTML = hours.map((time, i) => {
    const hour = new Date(time).toLocaleTimeString('en-US', {
      hour:   'numeric',
      hour12: true
    });
    return `
      <li class="hourly-item">
        <p class="hour">${hour}</p>
        <img src="${getWeatherIcon(weatherCodes[i])}"
             alt="${getWeatherDescription(weatherCodes[i])}">
        <p class="hour-temp">${convertTemp(temps[i])}</p>
      </li>
    `;
  }).join('');
};
  
// called whenever the user changes any unit setting
// checks if weather data exists before re-rendering
// prevents crash if user changes units before searching a city
const updateUnits = () => {
  if (weatherData) {
    displayWeather(); // re-render everything with new units
  }
};

// called when user clicks a specific unit option
// e.g. handleUnitOption('temperature', 'fahrenheit')
// type  → which category: 'temperature', 'speed', or 'precip'
// value → which unit was selected: 'celsius', 'fahrenheit', 'kmh', 'mph', 'mm', 'inch'
const handleUnitOption = (type, value) => {

  // update the global units object so all conversion functions use the new unit
  // e.g. units.temperature = 'fahrenheit'
  // convertTemp() reads units.temperature — so next render uses fahrenheit
  units[type] = value;

  // remove active class and hide checkmark from ALL options in this category
  // e.g. if type is 'temperature' — removes active from both celsius AND fahrenheit
  // .temperature-option targets all li elements with that class in HTML
  document.querySelectorAll(`.${type}-option`)
    .forEach(opt => {
      opt.classList.remove('active');
      // hide the checkmark svg inside each option
      opt.querySelector('.checkmark').style.display = 'none';
    });

  // find the specific option that was clicked using its data-unit attribute
  // e.g. finds the li with data-unit="fahrenheit" inside .temperature-option elements
  const selected = document.querySelector(`.${type}-option[data-unit="${value}"]`);

  // mark it as visually active
  selected.classList.add('active');

  // show its checkmark — confirms to user which option is currently selected
  selected.querySelector('.checkmark').style.display = 'block';

  // re-render all weather data with the newly selected unit
  updateUnits();
};

// handleunit toggle()

// called when user clicks "Switch to Imperial" or "Switch to Metric" button
// switches ALL three units at once instead of one by one
// this is the shortcut button at the top of the units dropdown
const handleUnitsToggle = () => {

  // check current mode by reading the temperature unit
  // if temperature is celsius → currently metric → switch to imperial
  // if temperature is fahrenheit → currently imperial → switch to metric
  const isMetric = units.temperature === 'celsius';

  if (isMetric) {
    // currently metric — switch everything to imperial
    // temperature: celsius → fahrenheit
    handleUnitOption('temperature', 'fahrenheit');
    // wind speed: km/h → mph
    handleUnitOption('windSpeed', 'mph');
    // precipitation: mm → inch
    handleUnitOption('precipitation', 'inch');
    // update button text to offer the reverse switch
    unitsToggleBtn.textContent = 'Switch to Metric';
  } else {
    // currently imperial — switch everything back to metric
    handleUnitOption('temperature', 'celsius');
    handleUnitOption('windSpeed', 'kmh');
    handleUnitOption('precipitation', 'mm');
    unitsToggleBtn.textContent = 'Switch to Imperial';
  }
};

// ─── EVENT LISTENERS ──────────────────────────────

// opens/closes the units dropdown panel when gear button is clicked
// e.stopPropagation() prevents the document click handler below from
// immediately closing the dropdown that was just opened
unitsBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  unitsDropdown.classList.toggle('hidden');
});

// handles clicking any individual unit option (celsius, fahrenheit, km/h etc)
// reads data-unit-type to know WHICH category (temperature/speed/precip)
// reads data-unit to know WHICH value was selected
document.querySelectorAll('.unit-option').forEach(option => {
  option.addEventListener('click', () => {
    // data-unit-type tells us the category
    // you need to add data-unit-type="temperature" etc to your HTML unit options
    const type  = option.dataset.unitType;
    // data-unit tells us the specific unit value
    const value = option.dataset.unit;
    handleUnitOption(type, value);
  });
});

// "Switch to Imperial/Metric" button — toggles all units at once
unitsToggleBtn.addEventListener('click', handleUnitsToggle);

// search button — triggers city search when clicked
btnSearch.addEventListener('click', searchCities);

// allows user to press Enter instead of clicking Search button
// checks if the pressed key is Enter — if yes calls searchCities
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchCities();
});

// handles clicking a city in the search dropdown
// uses event delegation — one listener on the ul handles all li clicks
// checks if clicked element has search-result-item class
searchDropdown.addEventListener('click', (e) => {
  if (e.target.classList.contains('search-result-item')) {
    // read the stored coordinates and city name from data attributes
    // these were set when JS built the li elements in searchCities()
    selectedLat  = e.target.dataset.lat;
    selectedLng  = e.target.dataset.lng;
    selectedCity = e.target.dataset.name;
    // hide the dropdown — user made their selection
    searchDropdown.classList.add('hidden');
    // clear the input field
    searchInput.value = '';
    // now fetch weather using the selected coordinates
    fetchWeather();
  }
});

// opens/closes the day selector dropdown in hourly forecast header
// e.stopPropagation() prevents document click from closing it immediately
daysBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  daysList.classList.toggle('hidden');
});

// handles clicking a day in the hourly forecast day dropdown
// uses event delegation — one listener on the ul handles all li clicks
// tagName === 'LI' confirms the click was on a list item not the ul itself
daysList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    // read which day index was stored in data-day attribute
    // parseInt converts "2" string to 2 number for slice calculation
    selectedDay = parseInt(e.target.dataset.day);
    // close the dropdown
    daysList.classList.add('hidden');
    // update the dropdown button text to show newly selected day
    renderDaySelector();
    // re-render hourly list for the newly selected day
    renderHourlyForecast(selectedDay);
  }
});

// retry button — re-attempts the last weather fetch after an error
// selectedLat and selectedLng are still stored from the failed attempt
// so fetchWeather() uses the same city coordinates
btnRetry.addEventListener('click', fetchWeather);

// closes ALL dropdowns when user clicks anywhere outside them
// runs on every click on the document
// the stopPropagation() calls above prevent this from firing
// when clicking INSIDE a dropdown
document.addEventListener('click', () => {
  // hide units dropdown
  unitsDropdown.classList.add('hidden');
  // hide search dropdown
  searchDropdown.classList.add('hidden');
  // hide days dropdown
  daysList.classList.add('hidden');
});