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