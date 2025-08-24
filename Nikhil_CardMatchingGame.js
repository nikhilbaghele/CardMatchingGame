const gameBoard = document.getElementById("gameBoard");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");

let cardCount = 0;
let cardsArray = [];
let flippedCards = [];
let matchedCount = 0;

//Generate shuffled card values
function generateCards(count) {
    const values = [];
    for (let i = 1; i <= count / 2; i++) {
        values.push(i, i);
    }
    return values.sort(() => Math.random() - 0.5);
}

//Render game board
function renderBoard() {
    gameBoard.innerHTML = "";
    gameBoard.style.gridTemplateColumns = `repeat(${Math.sqrt(cardCount)}, 1fr)`;

    cardsArray.forEach((value, index) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.value = value;
        card.dataset.index = index;
        card.addEventListener("click", handleCardClick);
        gameBoard.appendChild(card);
    });
}

// Card click logic
function handleCardClick(e) {
    const card = e.target;

    if (
        card.classList.contains("flipped") ||
        card.classList.contains("matched") ||
        flippedCards.length >= 2
    ) return;

    card.classList.add("flipped");
    card.textContent = card.dataset.value;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

//Match checking
function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.value === card2.dataset.value) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matchedCount += 2;
        flippedCards = [];

        if (matchedCount === cardCount) {
            message.textContent = "Congratulations! You matched all pairs!";
            restartBtn.style.display = "block";
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            card1.textContent = "";
            card2.textContent = "";
            flippedCards = [];
        }, 600);
    }
}

//Start Game
startBtn.addEventListener("click", () => {
    cardCount = parseInt(document.getElementById("cardCount").value);

    if (isNaN(cardCount) || cardCount < 4 || cardCount > 100 || cardCount % 2 !== 0) {
        message.textContent = "Please enter a valid even number between 4 and 100.";
        return;
    }

    message.textContent = "";
    matchedCount = 0;
    flippedCards = [];
    cardsArray = generateCards(cardCount);
    renderBoard();
    restartBtn.style.display = "none";
});

//Restart
restartBtn.addEventListener("click", () => {
    matchedCount = 0;
    flippedCards = [];
    cardsArray = generateCards(cardCount);
    renderBoard();
    message.textContent = "";
    restartBtn.style.display = "none";
});