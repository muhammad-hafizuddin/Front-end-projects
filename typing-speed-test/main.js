//Personal best result WPM and accuracy
const pbValue =document.getElementById('pb-value');

//Left header stats
const statWpm =document.getElementById('stat-wpm');
const statAccuracy =document.getElementById('stat-accuracy');
const statTime =document.getElementById('stat-time');

// multiple elements — use querySelectorAll
const diffButtons  = document.querySelectorAll('.btn-difficulty');
const modeButtons  = document.querySelectorAll('.btn-mode');

//Passage area
const passageArea =document.getElementById('.passage-area');
const passageText =document.getElementById('passage-text');
const btnStart =document.getElementById('btn-start');
const startOverlay = document.querySelector('.start-overlay');


//Result screen stats
const resultScreen  = document.querySelector('.result-screen');

// icons — JS swaps between them
const iconComplete = document.getElementById('icon-complete');
const iconPb       = document.getElementById('icon-pb');

// result titles — JS swaps between them
const titleBaseline  = document.getElementById('title-baseline');
const titleHighscore = document.getElementById('title-highscore');
const titleComplete  = document.getElementById('title-complete');

// result subtitles
const subtitleBaseline  = document.getElementById('subtitle-baseline');
const subtitleHighscore = document.getElementById('subtitle-highscore');
const subtitleComplete  = document.getElementById('subtitle-complete');

//Result stat card
const resultWpm =document.getElementById('result-wpm');
const resultAccuracy =document.getElementById('result-accuracy');
const charCorrect=document.getElementById('char-correct');
const charIncorrect=document.getElementById('char-incorrect');
const btnAction=document.getElementById('btn-action');

// confetti
const confetti     = document.getElementById('confetti');

// these change as the test runs
let timer        = null;  // holds the setInterval reference
let timeLeft     = 60;    // countdown
let isRunning    = false;  // is test currently active?
let currentIndex = 0;     // which character is the user on?
let correctChars = 0;     // how many correct
let wrongChars   = 0;     // how many wrong
let passage      = '';    // the current passage text
let difficulty   = 'easy'; // selected difficulty
let mode         = 'timed'; // selected mode


// LOAD PASSAGE — fetches data.json and picks a random passage
// ✓ correct — async unlocks await inside the function
const loadPassage = async () => {

    // ✓ with try/catch — errors are handled gracefully
    try{
        // ✓ with await — JS waits until file is fully loaded
        const response = await fetch('data.json');

        //fetch returns a Response object — not your actual data yet. It is
        //  like receiving a sealed box. .json() opens the box and converts 
        // the contents into a JavaScript object you can use:
        // data = { easy: [...], medium: [...], hard: [...] } ← opened box
        const data = await response.json();
    
   
        //data.difficulty   // ✗ looks for key literally named "difficulty" — undefined!
        // ✓ looks for key "easy" — correct!
        const passages = data[difficulty];

        // returns decimal between 0 (inclusive) and 1 (exclusive)
        // Math.floor rounds DOWN to nearest whole number
        const randomIndex = Math.floor(Math.random() * passages.length);

        // randomPassage = { id: "easy-7", text: "The cat sat..." }
        const randomPassage = passages[randomIndex];

        // After picking a random passage from the array, randomPassage holds 
        // one object from data.json which is text properties.
        passage = randomPassage.text;


        // step 1 — split() breaks string into array of characters
        // step 2 — map() transforms each character into a span string
        // step 3 — join() merges array back into one string
        // step 4 — innerHTML puts it into the DOM
        passageText.innerHTML = passage
        
        .split('')
        .map(char =>`<span>${char}</span>`)
        .join('');
    }
     catch (error) {
        // if ANYTHING in try{} fails — JS jumps here instead of crashing
        console.error('Failed to load passage:', error);
        // you could show a message to the user here
        passageText.textContent = 'Failed to load passage. Please refresh.';
    }
};

//UPDATE TIMER COLOR — changes color based on time left
const updateTimerColor = () => {
    //passage color
    if (mode === 'passage') {
    statTime.style.color = 'var(--neutral-0)'; // always white
    return;
     }

     //time mode color
    if (timeLeft >= 40) {
        statTime.style.color = 'var(--green-500)';
    } else if (timeLeft >= 20) {
        statTime.style.color = 'var(--yellow-400)';
    } else {
        statTime.style.color = 'var(--red-500)';
    }
};

//START BUTTON TO START TEST
const startTest = async () => {

    //already running? don't start again
    if (isRunning) return;

     // clear any previous timer
    if (timer) clearInterval(timer);

    // load passage
     await loadPassage(); 

    //hide start overlay
    startOverlay.classList.add('hidden');

    //remove blur from message
    passageText.classList.add('active');

    // set running state
    isRunning = true;

    //reset counter
    currentIndex = 0;
    correctChars = 0;
    wrongChars = 0;

    //update time display
    // in startTest() — reset based on mode
    timeLeft = mode === 'timed' ? 60 : 0;
    statTime.textContent = timeLeft;

    //start one timer handle both modes
    timer = setInterval(() => {
    if (mode === 'timed') {
        timeLeft--;                          // decrease time
    if (timeLeft === 0) endTest();           // stop when reaches zero
    } else {
        timeLeft++;                         // counts UP in passage mode
    }
    statTime.textContent = timeLeft;        // update display
    updateTimerColor();                      // update color based on time left
    }, 1000);

};


const resetEsc = () => {

    //reset counter
        timeLeft = 60; // ← resets the display number
        currentIndex = 0;
        correctChars = 0;
        wrongChars = 0;

        isRunning = false; // mark test as not running


        // clear timer
        clearInterval(timer); // ← stops the background process
        timer = null; // ← clears the reference (good practice)
};

document.addEventListener('keydown', (event) => {
    if (!isRunning) return;   // only run if test is active

    // Get the key pressed and select all the 
    // span elements in the passageText
    const key = event.key;
    const spans = passageText.querySelectorAll('span');

    //Handle Escape key (Reset Passage)
    if (key === 'Escape') {
        resetTest(); // Call your reset function
        return;
    }
    //handle backspace — move back one character
    if (key === 'Backspace') {

        // only go back if we're not already at the first character
        if (currentIndex > 0) {

            // without the check:
            //currentIndex--;        // 0 - 1 = -1
            //spans[-1].className = ''; // ✗ spans[-1] doesn't exist — ERROR!
            currentIndex--;

            //// '' means empty string — removes ALL classes from that span either correct or incorrect
            spans[currentIndex].className = ''; 
        }
        return;// exit early, don't check for correctness
    }

    if (key.length !== 1) return; // ignore non-character keys (Shift, Ctrl, etc.)

    // check if the pressed key matches the current character in the passage    
    if(key === passage[currentIndex]){
        spans[currentIndex].classList.add('correct'); // correct and incorrect from css classes for text color
        correctChars++; //Increments the correct character counter by 1. 
    } else {
        spans[currentIndex].classList.add('incorrect');
        wrongChars++; //Increments the incorrect character counter by 1.
    }
    currentIndex++; //Moves forward to the next character — AFTER the correct/wrong check:

    // length      → total count of items
    //         → use when checking if you've gone PAST the end
    //         → use with > or === after incrementing

    // length - 1  → index of the last item
    //         → use when ACCESSING the last item directly
    //         → use with === when checking if you're ON the last item

    // ✓ length — checking completion AFTER currentIndex++
    if (currentIndex === passage.length) 
        endTest();

    updateStats(); // Update WPM and accuracy after each keystroke
});

 const updateStats = () => {
        //minute elapsed = time started ate 60
        const minutesElapsed = (60 - timeLeft) / 60;

        //WPM = avoid division by zero
        //the calculation for WPM is based on the number of correct characters typed,
        //divided by 5 (the average word length), and then divided by the number of
        //minutes elapsed. The result is rounded to the nearest whole number.
        const WPM = minutesElapsed > 0
        ? Math.round((correctChars / 5) / minutesElapsed)
        : 0;
        // ❌ WITHOUT THE CHECK (minutesElapsed = 0):
        // Renders in browser: <h1>WPM: Infinity</h1>
        // ✅ WITH THE GUARD / TERNARY (minutesElapsed = 0):
        // Renders in browser: <h1>WPM: 0</h1>

        //accuracy
        const total = correctChars + wrongChars;

        //correctChars=90  wrongChars=10  → 90/100  * 100 = 90%
        //correctChars=75  wrongChars=25  → 75/100  * 100 = 75%
        const accuracy = total > 0
        ? Math.round((correctChars / total) * 100)
        // shows 100% at start — makes sense, no errors yet ✓
        : 100;

        //update display
        statWpm.textContent = WPM;
        statAccuracy.textContent = accuracy + '%';

        //custom accuracy color
        if(accuracy >= 85){
            statAccuracy.style.color = 'var(--green-500)';
        } else if(accuracy >= 60){
            statAccuracy.style.color = 'var(--yellow-400)';
        } else{
            statAccuracy.style.color = 'var(--red-500)';
        }
};

const endTest = () => {

        clearInterval(timer); // stop the timer
        isRunning = false; // mark test as not running

        //calculate final WPM and accuracy
        const finalWpm = parseInt(statWpm.textContent);
        const finalAccuracy = parseInt(statAccuracy.textContent);

        //update result screen stats
        passageText.classList.remove('active'); 
        resultScreen.classList.remove('hidden');

        // hide main on mobile when test ends
        document.querySelector('main').classList.add('test-complete');
        //passage text hidden
        passageText.textContent = '';
       

        //update result card
        resultWpm.textContent = finalWpm;
        resultAccuracy.textContent = finalAccuracy + '%';
        charCorrect.textContent = correctChars;
        charIncorrect.textContent = wrongChars;

        //check personal best from localStorage
        const savedPb = localStorage.getItem('personalBest');

        //Database      → stores data on a SERVER
        //               → multiple users can share data
        //               → needs backend (Node.js, MongoDB etc)
        //               → complex setup

        // localStorage  → stores data in the BROWSER
        //               → only for ONE user on ONE device
        //               → no backend needed
        //               → simple — built into every browser

        // first test ever?
        if(!savedPb){
            localStorage.setItem('personalBest', finalWpm);
            titleBaseline.removeAttribute('hidden');
            titleBaseline.classList.remove('hidden');
            subtitleBaseline.removeAttribute('hidden');
            subtitleBaseline.classList.remove('hidden');

            //childNodes is a property that returns ALL child nodes 
            // inside an element — including text nodes, elements, and comments.
            btnAction.childNodes[0].textContent = 'Beat This Score ';

        } 
        //new personal best?
        else if(finalWpm > parseInt(savedPb)){
            localStorage.setItem('personalBest', finalWpm);
            titleHighscore.removeAttribute('hidden');
            subtitleHighscore.removeAttribute('hidden');
            titleHighscore.classList.remove('hidden');
            subtitleHighscore.classList.remove('hidden');
            btnAction.childNodes[0].textContent = 'Beat This Score ';
            iconComplete.hidden = true;
            iconPb.hidden       = false;
            confetti.hidden     = false;
        }
        //normal score
        else{
            titleComplete.removeAttribute('hidden');
            titleComplete.classList.remove('hidden');
            subtitleComplete.removeAttribute('hidden');
            subtitleComplete.classList.remove('hidden');
            btnAction.childNodes[0].textContent = 'Go Again ';
        }
        // update personal best in header
        const updatedPb = localStorage.getItem('personalBest');
        pbValue.textContent = updatedPb;
};

const resetTest = async () => { //await ensures passage loads with new difficulty

        // show main again on mobile
        document.querySelector('main').classList.remove('test-complete');

        resultScreen.classList.add('hidden');//hide the result screen
        
        // passageText.innerHTML = '';//clear passage text
        passageText.classList.remove('active'); // add blur from message
        startOverlay.classList.remove('hidden');//show start overlay
        
        //reset counter
        timeLeft = mode === 'timed' ? 60 : 0;// ← resets the display number
        currentIndex = 0;
        correctChars = 0;
        wrongChars = 0;

        isRunning = false; // mark test as not running


        // clear timer
        clearInterval(timer); // ← stops the background process
        timer = null; // ← clears the reference (good practice)

        
        //reset timer color and display
        statTime.style.color = 'var(--neutral-0)';
        statAccuracy.style.color = 'var(--neutral-0)';
        statTime.textContent = timeLeft;
        statWpm.textContent = '0';
        statAccuracy.textContent = '100%';

        //hide all result titles and subtitles
        titleBaseline.classList.add('hidden');
        subtitleBaseline.classList.add('hidden');
        titleHighscore.classList.add('hidden');
        subtitleHighscore.classList.add('hidden');
        titleComplete.classList.add('hidden');
        subtitleComplete.classList.add('hidden');
        
        //hide confetti and icons
        iconPb.hidden       = true;
        confetti.hidden     = true;
        iconComplete.hidden = false;
        
        await loadPassage(); // ← await ensures difficulty is used correctly
        
};

btnStart.addEventListener('click', startTest);
passageText.addEventListener('click', startTest);
btnAction.addEventListener('click', resetTest);

diffButtons.forEach(button => {
    button.addEventListener('click', () => {
        //remove active class from all buttons
        diffButtons.forEach(btn => btn.classList.remove('active'));
        //add active class to clicked button
        button.classList.add('active');
        
        passageText.classList.remove('active'); // add blur from message
        //update difficulty
        difficulty = button.dataset.difficulty;
        

        //reset test
        resetTest();
    });
    });

modeButtons.forEach(button => {
    button.addEventListener('click', () => {
        //remove active class from all buttons
        modeButtons.forEach(btn => btn.classList.remove('active'));
        //add active class to clicked button
        button.classList.add('active');
        //update mode
        mode = button.dataset.mode;
        //reset test with new mode
        resetTest();
    });
});

window.addEventListener('load', () => {
    //load personal best from localStorage
    const savedPb = localStorage.getItem('personalBest');
    if(savedPb){
        pbValue.textContent = savedPb;
    } 
    //load first passage immediately on page load
    loadPassage();
});

// mobile version

// toggle dropdown open/close
document.getElementById('difficulty-dropdown')
  .querySelector('.dropdown-btn')
  .addEventListener('click', () => {
    const menu = document.querySelector('#difficulty-dropdown .dropdown-menu');
    menu.classList.toggle('open');
  });

// handle option selection
document.querySelectorAll('#difficulty-dropdown .dropdown-item')
  .forEach(item => {
    item.addEventListener('click', () => {
      // update radio circles
      document.querySelectorAll('#difficulty-dropdown .radio-circle')
        .forEach(radio => radio.classList.remove('selected'));
      item.querySelector('.radio-circle').classList.add('selected');

      // update button text
      document.querySelector('#difficulty-dropdown .dropdown-btn')
        .childNodes[0].textContent = item.dataset.value.charAt(0).toUpperCase() 
        + item.dataset.value.slice(1) + ' ';

      // update difficulty state
      difficulty = item.dataset.value;

      // close menu
      document.querySelector('#difficulty-dropdown .dropdown-menu')
        .classList.remove('open');

      resetTest();
    });

    
   });
   // mode dropdown toggle
    document.getElementById('mode-dropdown')
    .querySelector('.dropdown-btn')
    .addEventListener('click', () => {
        const menu = document.querySelector('#mode-dropdown .dropdown-menu');
        menu.classList.toggle('open');
    });

    // mode dropdown item selection
    document.querySelectorAll('#mode-dropdown .dropdown-item1')
    .forEach(item => {
        item.addEventListener('click', () => {
        document.querySelectorAll('#mode-dropdown .radio-circle')
            .forEach(radio => radio.classList.remove('selected'));
        item.querySelector('.radio-circle').classList.add('selected');

        document.querySelector('#mode-dropdown .dropdown-btn')
            .childNodes[0].textContent = item.textContent.trim() + ' ';

        mode = item.dataset.value;

        document.querySelector('#mode-dropdown .dropdown-menu')
            .classList.remove('open');

        resetTest();
        });

        // close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
        const diffDropdown = document.getElementById('difficulty-dropdown');
        const modeDropdown = document.getElementById('mode-dropdown');

        if (!diffDropdown.contains(e.target)) {
            diffDropdown.querySelector('.dropdown-menu').classList.remove('open');
        }
        if (!modeDropdown.contains(e.target)) {
            modeDropdown.querySelector('.dropdown-menu').classList.remove('open');
        }
        });
  });
