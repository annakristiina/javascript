const game = document.getElementById("game");
const target = document.getElementById("target");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const startButton = document.getElementById("start");

let score = 0;
let time = 15;
let timer;

// Siirretään pallo satunnaiseen paikkaan
function moveTarget() {
    const maxX = game.clientWidth - target.offsetWidth;
    const maxY = game.clientHeight - target.offsetHeight;

    target.style.left = Math.random() * maxX + "px";
    target.style.top = Math.random() * maxY + "px";
}

// Aloitetaan peli
function startGame() {
    score = 0;
    time = 15;

    scoreText.textContent = "Pisteet: " + score;
    timerText.textContent = "Aikaa: " + time;

    target.style.display = "block";
    startButton.disabled = true;

    moveTarget();

    timer = setInterval(function() {
        time--;
        timerText.textContent = "Aikaa: " + time;

        if (time === 0) {
            clearInterval(timer);
            target.style.display = "none";
            startButton.disabled = false;
            alert("Peli päättyi! Sait " + score + " pistettä.");
        }
    }, 1000);
}

// Pallon klikkaaminen
target.addEventListener("click", function() {
    score++;
    scoreText.textContent = "Pisteet: " + score;

    moveTarget();
});

// Aloituspainike
startButton.addEventListener("click", startGame);

// Sijoitetaan pallo uudelleen näytön koon muuttuessa
window.addEventListener("resize", function() {
    if (target.style.display === "block") {
        moveTarget();
    }
});