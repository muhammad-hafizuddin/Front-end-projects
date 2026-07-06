
const form = document.querySelector(".ticket-form");

form.addEventListener('submit', (event)=>{
    event.preventDefault();
    console.log('Form submission intercepted successfully! ✅');
})