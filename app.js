let gameSeq = [];
let userSeq = [];

let btns = ["red", "blue", "green", "yellow"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let startBtn = document.getElementById("startBtn");
let resetBtn = document.getElementById("resetBtn");

startBtn.addEventListener("click", function () {
    if (started == false) {
        console.log("Game has started.");
        started = true;

        levelUp();
    }
});

resetBtn.addEventListener("click", function () {
    console.log("Game reset.");
    reset();
    h2.innerText = "Press start to begin";
});

function btnFlash(simonBtn) {
    simonBtn.classList.add("flash");
    setTimeout(function () {
        simonBtn.classList.remove("flash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randomInx = Math.floor(Math.random() * 4);
    let randomClr = btns[randomInx];
    gameSeq.push(randomClr);
    console.log(gameSeq);

    let i = 0;
    let playInterval = setInterval(function () {
        let btn = document.querySelector(`.${gameSeq[i]}`);
        btnFlash(btn);
        i++;
        if (i >= gameSeq.length) {
            clearInterval(playInterval);
        }
    }, 600);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over. Your score was <b>${level}</b> <br>Press Start to play again.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "#ebf4f5";
        }, 150);
        reset();
    }
}

function btnPress() {
    if (!started) return;

    let btn = this;
    btnFlash(btn);

    let userClr = btn.getAttribute("id");
    userSeq.push(userClr);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".simonBtn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}
