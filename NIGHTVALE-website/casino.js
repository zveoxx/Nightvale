// NIGHTVALE CASINO — casual mini-games only. No wagering or real-money features.
const $ = (id) => document.getElementById(id);

// Lucky Number
$("guess-btn").addEventListener("click", () => {
  const input = $("guess-input");
  const guess = Number(input.value);
  const result = $("guess-result");
  if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
    result.textContent = "Please enter a whole number from 1 to 10.";
    return;
  }
  const answer = Math.floor(Math.random() * 10) + 1;
  result.textContent = guess === answer
    ? `You got it! The number was ${answer}.`
    : `The number was ${answer}. Try another round!`;
});
$("guess-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") $("guess-btn").click();
});

// Memory Match
const symbols = ["✦", "♠", "♦", "☾"];
let deck = [];
let firstCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function setupMemory() {
  deck = shuffle([...symbols, ...symbols]);
  firstCard = null; lockBoard = false; moves = 0; matches = 0;
  $("memory-result").textContent = "Moves: 0";
  const board = $("memory-board");
  board.innerHTML = "";
  deck.forEach((symbol, index) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.type = "button";
    card.textContent = "·";
    card.setAttribute("aria-label", "Hidden card");
    card.dataset.symbol = symbol;
    card.dataset.index = index;
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}
function flipCard(card) {
  if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) return;
  card.classList.add("flipped");
  card.textContent = card.dataset.symbol;
  card.setAttribute("aria-label", `Card ${card.dataset.symbol}`);
  if (!firstCard) { firstCard = card; return; }
  moves++;
  $("memory-result").textContent = `Moves: ${moves} · Pairs: ${matches}/4`;
  if (firstCard.dataset.symbol === card.dataset.symbol) {
    firstCard.classList.add("matched"); card.classList.add("matched");
    matches++; firstCard = null;
    $("memory-result").textContent = matches === 4
      ? `All pairs found in ${moves} moves. Well played!`
      : `Moves: ${moves} · Pairs: ${matches}/4`;
  } else {
    lockBoard = true;
    const previous = firstCard;
    firstCard = null;
    setTimeout(() => {
      [previous, card].forEach(item => {
        item.classList.remove("flipped");
        item.textContent = "·";
        item.setAttribute("aria-label", "Hidden card");
      });
      lockBoard = false;
    }, 750);
  }
}
$("memory-reset").addEventListener("click", setupMemory);
setupMemory();

// Card Draw — a random card, with no stakes.
const suits = [
  {name:"♥", color:"red"}, {name:"♦", color:"red"},
  {name:"♣", color:"black"}, {name:"♠", color:"black"}
];
const ranks = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
$("draw-btn").addEventListener("click", () => {
  const suit = suits[Math.floor(Math.random() * suits.length)];
  const rank = ranks[Math.floor(Math.random() * ranks.length)];
  const card = $("drawn-card");
  card.classList.toggle("red", suit.color === "red");
  card.querySelector("span").textContent = `${rank}${suit.name}`;
  $("card-result").textContent = `You drew ${rank} of ${suit.name === "♥" ? "Hearts" : suit.name === "♦" ? "Diamonds" : suit.name === "♣" ? "Clubs" : "Spades"}.`;
});

// Dice Challenge
const dieFaces = ["⚀","⚁","⚂","⚃","⚄","⚅"];
$("roll-btn").addEventListener("click", () => {
  const one = Math.floor(Math.random() * 6);
  const two = Math.floor(Math.random() * 6);
  $("die-one").textContent = dieFaces[one];
  $("die-two").textContent = dieFaces[two];
  $("dice-result").textContent = `Total: ${one + two + 2}`;
});
