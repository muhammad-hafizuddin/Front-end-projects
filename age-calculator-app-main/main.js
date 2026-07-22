
const emptySubmit = document.querySelectorAll('error-msg');

emptySubmit.forEach(span =>{
    if(!span.textContent.trim()){
        span.textContent = 'This field is required';
    }
});
// if empty placeholder for day && month && year

// span will show text "this field is required"