
const form = document.querySelector('#age-form');
const dayInput    = document.querySelector('#day');
const monthInput  = document.querySelector('#month');
const yearInput   = document.querySelector('#year');
const dayError = document.querySelector('#day-error');
const monthError = document.querySelector('#month-error');
const yearError = document.querySelector('#year-error');

form.addEventListener('click', (e) => {
  e.preventDefault();

  // 1. clear previous errors first
  dayError.textContent   = '';
  monthError.textContent = '';
  yearError.textContent  = '';

  // 2. get the values
  const day   = dayInput.value.trim();
  const month = monthInput.value.trim();
  const year  = yearInput.value.trim();

   // 3. check if empty — check the INPUT value, not the span
  let hasError = false;

  if (!day) {
    dayError.textContent = 'This field is required';
    hasError = true;
  }

  if (!month) {
    monthError.textContent = 'This field is required';
    hasError = true;
  }

  if (!year) {
    yearError.textContent = 'This field is required';
    hasError = true;
  }

  // 4. stop here if any field is empty
  if (hasError) return;

});



// if empty placeholder for day && month && year

// span will show text "this field is required"