let gamSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];
let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector("h2");
let highScoreSpan = document.getElementById("high-score");
let restartBtn = document.getElementById("restart-btn");

document.addEventListener("keydown", function () {
    if (started === false) {
        startGame();
    }
});

restartBtn.addEventListener("click", function () {
    startGame();
});

function startGame() {
    started = true;
    level = 0;
    gamSeq = [];
    userSeq = [];
    h2.innerText = `Level ${level + 1}`;
    document.body.style.backgroundColor = "white";
    levelUp();
}

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 1000);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random() * btns.length);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gamSeq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gamSeq[idx]) {
        if (userSeq.length === gamSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if (level - 1 > highScore) {
            highScore = level - 1;
            highScoreSpan.innerText = `High Score: ${highScore}`;
        }
        h2.innerHTML = `Game Over! Your score was<br>${level - 1}</br>Press any key or Restart.`;
        document.body.style.backgroundColor = "red";
        setTimeout(function () {
            document.body.style.backgroundColor = "white";
        }, 150);
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (const btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gamSeq = [];
    userSeq = [];
    level = 0;
}