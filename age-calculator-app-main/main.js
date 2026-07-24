const form        = document.querySelector('#age-form');
const dayInput    = document.querySelector('#day');
const monthInput  = document.querySelector('#month');
const yearInput   = document.querySelector('#year');
const dayError    = document.querySelector('#day-error');
const monthError  = document.querySelector('#month-error');
const yearError   = document.querySelector('#year-error');
const dayLabel    = document.querySelector('label[for="day"]');
const monthLabel  = document.querySelector('label[for="month"]');
const yearLabel   = document.querySelector('label[for="year"]');
const yearSpan    = document.querySelector('#result-years');
const monthSpan   = document.querySelector('#result-months');
const daySpan     = document.querySelector('#result-days');

// ── helpers ──────────────────────────────────────────

function setError(input, label, errorEl, message) {
  input.classList.add('error');
  label.classList.add('error-label');
  errorEl.textContent = message;
}

function clearError(input, label, errorEl) {
  input.classList.remove('error');
  label.classList.remove('error-label');
  errorEl.textContent = '';
}

function getDaysInMonth(month, year) {
  // passing 0 as the day gives the last day of the previous month
  return new Date(year, month, 0).getDate();
}

// paste after all your const declarations
// and before the form.addEventListener('submit') block

function blockNonNumeric(e) {
  const allowed = ['Backspace','Delete','Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter'];
  if (allowed.includes(e.key)) return;
  if (!/^\d$/.test(e.key)) e.preventDefault();
}

dayInput.addEventListener('keydown', blockNonNumeric);
monthInput.addEventListener('keydown', blockNonNumeric);
yearInput.addEventListener('keydown', blockNonNumeric);

dayInput.addEventListener('input', () => {
  if (dayInput.value > 31)   dayInput.value = 31;
  if (dayInput.value < 0)    dayInput.value = '';
});

monthInput.addEventListener('input', () => {
  if (monthInput.value > 12)  monthInput.value = 12;
  if (monthInput.value < 0)   monthInput.value = '';
});

yearInput.addEventListener('input', () => {
  if (yearInput.value > 3000) yearInput.value = 3000;
  if (yearInput.value < 0)    yearInput.value = '';
});
// ── main submit handler ───────────────────────────────

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // 1. clear all previous errors
  clearError(dayInput,   dayLabel,   dayError);
  clearError(monthInput, monthLabel, monthError);
  clearError(yearInput,  yearLabel,  yearError);

  // 2. get values as numbers
  const day   = parseInt(dayInput.value);
  const month = parseInt(monthInput.value);
  const year  = parseInt(yearInput.value);

  const today        = new Date();
  const currentYear  = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // 0-indexed
  const currentDay   = today.getDate();

  let hasError = false;

  // 3. empty checks
  if (!dayInput.value.trim()) {
    setError(dayInput, dayLabel, dayError, 'This field is required');
    hasError = true;
  }

  if (!monthInput.value.trim()) {
    setError(monthInput, monthLabel, monthError, 'This field is required');
    hasError = true;
  }

  if (!yearInput.value.trim()) {
    setError(yearInput, yearLabel, yearError, 'This field is required');
    hasError = true;
  }

  if (hasError) return;

  // 4. range checks
  if (day < 1 || day > 31) {
    setError(dayInput, dayLabel, dayError, 'Must be a valid day');
    hasError = true;
  }

  if (month < 1 || month > 12) {
    setError(monthInput, monthLabel, monthError, 'Must be a valid month');
    hasError = true;
  }

  if (year > currentYear) {
    setError(yearInput, yearLabel, yearError, 'Must be in the past');
    hasError = true;
  }

  if (hasError) return;

  // 5. check day is valid for the given month (e.g. April 31 doesn't exist)
  const maxDays = getDaysInMonth(month, year);
  if (day > maxDays) {
    setError(dayInput, dayLabel, dayError, 'Must be a valid date');
    hasError = true;
  }

  if (hasError) return;

  // 6. calculate the age
  let years  = currentYear  - year;
  let months = currentMonth - month;
  let days   = currentDay   - day;

  // borrow days from previous month if negative
  if (days < 0) {
    months--;
    days += getDaysInMonth(currentMonth - 1 === 0 ? 12 : currentMonth - 1, currentYear);
  }

  // borrow months from previous year if negative
  if (months < 0) {
    years--;
    months += 12;
  }

  // 7. display the result
  yearSpan.textContent  = years;
  monthSpan.textContent = months;
  daySpan.textContent   = days;
});