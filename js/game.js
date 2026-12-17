
// ==============================
// NEON BEAT - GAME LOGIC
// ==============================

// HTML ELEMENTS

const beatBoard = document.getElementById("beatBoard");
const lanes = document.querySelectorAll(".beat-lane");

const scoreDisplay = document.getElementById("beatScore");
const highScoreDisplay = document.getElementById("beatHighScore");
const timeDisplay = document.getElementById("beatTime");
const comboDisplay = document.getElementById("beatCombo");
const message = document.getElementById("beatMessage");

const startBtn = document.getElementById("beatStart");
const pauseBtn = document.getElementById("beatPause");
const restartBtn = document.getElementById("beatRestart");


// GAME CONSTANTS

const GAME_DURATION = 30;
const WIN_SCORE = 1500;

const keys = ["d", "f", "j", "k"];


// GAME VARIABLES

let score = 0;
let combo = 0;
let timeLeft = GAME_DURATION;

let highScore =
    Number(localStorage.getItem("neonBeatHighScore")) || 0;

let isPlaying = false;
let isPaused = false;

let notes = [];

let gameTimer = null;
let spawnTimer = null;
let movementTimer = null;

let speed = 3;

highScoreDisplay.textContent = highScore;


// ==============================
// UPDATE STATISTICS
// ==============================

function updateStats() {

    scoreDisplay.textContent = score;
    comboDisplay.textContent = combo;
    timeDisplay.textContent = timeLeft;
    highScoreDisplay.textContent = highScore;

}


// ==============================
// CREATE A RANDOM NOTE
// ==============================

function createNote() {

    if (!isPlaying || isPaused) {
        return;
    }

    // Select a random lane

    const laneIndex = Math.floor(Math.random() * 4);

    // Create a new HTML element

    const noteElement = document.createElement("div");

    noteElement.classList.add("beat-note");

    lanes[laneIndex].appendChild(noteElement);

    // Store the note's information

    const note = {
        element: noteElement,
        lane: laneIndex,
        y: 0
    };

    notes.push(note);

}


// ==============================
// MOVE FALLING NOTES
// ==============================

function moveNotes() {

    if (!isPlaying || isPaused) {
        return;
    }

    // Loop backwards to safely remove notes

    for (let i = notes.length - 1; i >= 0; i--) {

        const note = notes[i];

        note.y += speed;

        note.element.style.top = note.y + "px";

        // Check if the player missed the note

        if (note.y > beatBoard.clientHeight - 15) {

            removeNote(i);

            combo = 0;

            message.textContent = "Miss!";
            message.style.color = "#ff4b68";

            updateStats();

        }
    }
}


// ==============================
// REMOVE A NOTE
// ==============================

function removeNote(index) {

    notes[index].element.remove();

    notes.splice(index, 1);

}


// ==============================
// CHECK PLAYER INPUT
// ==============================

function hitNote(laneIndex) {

    if (!isPlaying || isPaused) {
        return;
    }

    const target =
        lanes[laneIndex].querySelector(".beat-target");

    // Calculate the center of the target

    const targetY =
        target.offsetTop + target.offsetHeight / 2;

    let closestIndex = -1;
    let closestDistance = Infinity;

    // Find the closest note in the selected lane

    for (let i = 0; i < notes.length; i++) {

        if (notes[i].lane === laneIndex) {

            const noteY =
                notes[i].y + notes[i].element.offsetHeight / 2;

            const distance = Math.abs(noteY - targetY);

            if (distance < closestDistance) {

                closestDistance = distance;
                closestIndex = i;

            }
        }
    }

    // Check the accuracy of the hit

    if (closestIndex !== -1 && closestDistance <= 15) {

        score += 100;
        combo++;

        message.textContent = "PERFECT! +100";
        message.style.color = "#22c55e";

        removeNote(closestIndex);

    } else if (closestIndex !== -1 &&
               closestDistance <= 40) {

        score += 50;
        combo++;

        message.textContent = "GOOD! +50";
        message.style.color = "#83b5ef";

        removeNote(closestIndex);

    } else {

        combo = 0;

        message.textContent = "MISS!";
        message.style.color = "#ff4b68";

    }

    // Save a new high score

    if (score > highScore) {

        highScore = score;

        localStorage.setItem(
            "neonBeatHighScore",
            highScore
        );

    }

    flashTarget(target);

    updateStats();

}


// ==============================
// VISUAL HIT EFFECT
// ==============================

function flashTarget(target) {

    target.classList.add("flash");

    setTimeout(() => {

        target.classList.remove("flash");

    }, 120);

}


// ==============================
// START GAME
// ==============================

function startGame() {

    // Remove any previous timers

    stopTimers();

    // Remove old notes

    notes.forEach(note => {
        note.element.remove();
    });

    notes = [];

    // Reset game variables

    score = 0;
    combo = 0;
    timeLeft = GAME_DURATION;
    speed = 3;

    isPlaying = true;
    isPaused = false;

    pauseBtn.disabled = false;
    pauseBtn.textContent = "Pause";

    message.textContent = "Get ready!";
    message.style.color = "#83b5ef";

    updateStats();

    // Create a note every 650 milliseconds

    spawnTimer = setInterval(createNote, 650);

    // Move notes approximately 60 times per second

    movementTimer = setInterval(moveNotes, 16);

    // Start the countdown

    gameTimer = setInterval(() => {

        if (isPaused) {
            return;
        }

        timeLeft--;

        // Increase difficulty

        if (timeLeft === 20 || timeLeft === 10) {

            speed += 1;

        }

        updateStats();

        if (timeLeft <= 0) {

            endGame();

        }

    }, 1000);

}


// ==============================
// PAUSE AND RESUME
// ==============================

function pauseGame() {

    if (!isPlaying) {
        return;
    }

    isPaused = !isPaused;

    if (isPaused) {

        pauseBtn.textContent = "Resume";
        message.textContent = "Game Paused";

    } else {

        pauseBtn.textContent = "Pause";
        message.textContent = "Keep going!";

    }

    message.style.color = "#83b5ef";

}


// ==============================
// STOP ALL GAME TIMERS
// ==============================

function stopTimers() {

    clearInterval(gameTimer);
    clearInterval(spawnTimer);
    clearInterval(movementTimer);

}


// ==============================
// END GAME
// ==============================

function endGame() {

    isPlaying = false;
    isPaused = false;

    stopTimers();

    notes.forEach(note => {
        note.element.remove();
    });

    notes = [];

    pauseBtn.disabled = true;
    pauseBtn.textContent = "Pause";

    if (score >= WIN_SCORE) {

        message.textContent =
            "YOU WIN! Final Score: " + score;

        message.style.color = "#22c55e";

    } else {

        message.textContent =
            "GAME OVER! Final Score: " + score;

        message.style.color = "#ff4b68";

    }
}


// ==============================
// BUTTON EVENTS
// ==============================

startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", startGame);

pauseBtn.addEventListener("click", pauseGame);


// ==============================
// KEYBOARD CONTROLS
// ==============================

document.addEventListener("keydown", event => {

    if (event.repeat) {
        return;
    }

    const key = event.key.toLowerCase();

    const laneIndex = keys.indexOf(key);

    if (laneIndex !== -1) {

        hitNote(laneIndex);

    }

});


// ==============================
// MOUSE AND MOBILE CONTROLS
// ==============================

lanes.forEach((lane, index) => {

    const target = lane.querySelector(".beat-target");

    target.addEventListener("click", () => {

        hitNote(index);

    });

});
