
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCounter = 0;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');
const themeBtn = document.getElementById('themeBtn');
const themeIcon = document.querySelector('.theme-icon');

function formatTime(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const ms = Math.floor((milliseconds % 1000) / 10);

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(ms).padStart(2, '0')}`;
}

function updateDisplay() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  display.textContent = formatTime(elapsedTime);
}

function start() {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
    isRunning = true;

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;

    startBtn.style.animation = 'none';
  }
}

function pause() {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;

    startBtn.disabled = false;
    pauseBtn.disabled = true;
  }
}

function reset() {
  clearInterval(timerInterval);
  isRunning = false;
  startTime = 0;
  elapsedTime = 0;
  lapCounter = 0;

  display.textContent = '00:00:00';
  lapsList.innerHTML = '';

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
}

function recordLap() {
  if (isRunning) {
    lapCounter++;
    const lapTime = formatTime(elapsedTime);

    const lapItem = document.createElement('li');
    lapItem.className = 'lap-item';

    const lapNumber = document.createElement('span');
    lapNumber.className = 'lap-number';
    lapNumber.textContent = `Lap ${lapCounter}`;

    const lapTimeSpan = document.createElement('span');
    lapTimeSpan.className = 'lap-time';
    lapTimeSpan.textContent = lapTime;

    lapItem.appendChild(lapNumber);
    lapItem.appendChild(lapTimeSpan);

    lapsList.insertBefore(lapItem, lapsList.firstChild);
  }
}

function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');

  if (currentTheme === 'dark') {
    html.removeAttribute('data-theme');
    themeIcon.textContent = '🌙';
  } else {
    html.setAttribute('data-theme', 'dark');
    themeIcon.textContent = '☀️';
  }
}

function handleKeyPress(event) {
  if (event.code === 'Space') {
    event.preventDefault();
    if (isRunning) {
      pause();
    } else {
      start();
    }
  } else if (event.code === 'KeyR') {
    reset();
  } else if (event.code === 'KeyL' && isRunning) {
    recordLap();
  }
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);
themeBtn.addEventListener('click', toggleTheme);

document.addEventListener('keydown', handleKeyPress);

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeIcon.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  localStorage.setItem('theme', currentTheme === 'dark' ? 'dark' : 'light');
});
