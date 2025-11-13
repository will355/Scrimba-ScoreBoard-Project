let homeScore = 0;
let guestScore = 0;
let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")

function plusOne() {
    homeScore += 1
    homeScoreEl.textContent = homeScore
}

function plusTwo() {
    homeScore += 2
    homeScoreEl.textContent = homeScore
}

function plusThree() {
    homeScore += 3
    homeScoreEl.textContent = homeScore
}


function plusOneForG() {
    guestScore += 1
    guestScoreEl.textContent = guestScore
}

function plusTwoForG() {
    guestScore += 2
    guestScoreEl.textContent = guestScore
}

function plusThreeForG() {
    guestScore += 3
    guestScoreEl.textContent = guestScore
}

let newGameBtn = document.getElementById("new-game-btn")

function restartGame() {
    homeScore = 0;
    guestScore = 0;
    homeScoreEl.textContent = homeScore;
    guestScoreEl.textContent = guestScore;
}
