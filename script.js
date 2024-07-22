let timer;
let seconds = 0;
let isPaused = false;

const display = document.getElementById('display');
const startButton = document.getElementById('startButton');
const pauseButton = document.getElementById('pauseButton');
const resetButton = document.getElementById('resetButton');

function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    display.textContent = formatTime(seconds);
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        if (!isPaused) {
            seconds++;
            updateDisplay();
        }
    }, 1000);
}

startButton.addEventListener('click', () => {
    isPaused = false;
    startTimer();
});

pauseButton.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseButton.textContent = isPaused ? 'Resume' : 'Pause';
});

resetButton.addEventListener('click', () => {
    clearInterval(timer);
    seconds = 0;
    isPaused = false;
    pauseButton.textContent = 'Pause';
    updateDisplay();
});

window.onload = () => {
    updateDisplay();
};