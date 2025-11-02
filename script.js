const emojis = ["🍎", "🍌", "🍇", "🍉", "🍒", "🍋", "🥝", "🍑"];
let cardsArray = [...emojis, ...emojis];
cardsArray.sort(() => 0.5 - Math.random());

const gameBoard = document.querySelector(".game-board");
const movesDisplay = document.getElementById("moves");
const winPopup = document.getElementById("win-popup");
const finalMoves = document.getElementById("final-moves");
const flipSound = document.getElementById("flip-sound");
const matchSound = document.getElementById("match-sound");

let hasFlipped = false;
let lockBoard = false;
let firstCard, secondCard;
let moves = 0;
let matchedPairs = 0;

cardsArray.forEach((emoji) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <div class="front"></div>
    <div class="back">${emoji}</div>
  `;
  card.addEventListener("click", flipCard);
  gameBoard.appendChild(card);
});

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flip");
  flipSound.play();

  if (!hasFlipped) {
    hasFlipped = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesDisplay.textContent = moves;
  checkForMatch();
}

function checkForMatch() {
  const isMatch =
    firstCard.querySelector(".back").textContent ===
    secondCard.querySelector(".back").textContent;

  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  matchedPairs++;
  matchSound.play();
  if (matchedPairs === emojis.length) showWinPopup();
  resetBoard();
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 800);
}

function resetBoard() {
  [hasFlipped, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

function showWinPopup() {
  finalMoves.textContent = moves;
  winPopup.classList.remove("hidden");
}
