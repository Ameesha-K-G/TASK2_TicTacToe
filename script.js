// Screen Elements
const setupScreen = document.getElementById('setup-screen');
const gameScreen = document.getElementById('game-screen');
const startBtn = document.getElementById('startBtn');

// Input values
const player1Input = document.getElementById('player1');
const player2Input = document.getElementById('player2');

// Board Elements
const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const overlay = document.getElementById('overlay');
const overlayText = document.getElementById('overlay-text');
const overlayResetBtn = document.getElementById('overlayResetBtn');

// State Variables
let nameX = "Player X";
let nameO = "Player O";
let currentPlayer = 'X';
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

// Handle Switching from Setup to Active Game View
startBtn.addEventListener('click', () => {
    nameX = player1Input.value.trim() || "Player X";
    nameO = player2Input.value.trim() || "Player O";
    
    setupScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    updateTurnStatus();
});

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive) return;

    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    
    validateResult();
}

function updateTurnStatus() {
    if (currentPlayer === 'X') {
        statusDisplay.innerHTML = `<span class="x-turn">${nameX}</span>'s turn`;
    } else {
        statusDisplay.innerHTML = `<span class="o-turn">${nameO}</span>'s turn`;
    }
}

function validateResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        const winnerName = currentPlayer === 'X' ? nameX : nameO;
        const winnerClass = currentPlayer === 'X' ? 'x-turn' : 'o-turn';
        
        overlayText.innerHTML = `🏆 <span class="${winnerClass}">${winnerName}</span> Wins!`;
        overlay.classList.add('active');
        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        overlayText.innerHTML = `🤝 It's a Draw!`;
        overlayText.className = "";
        overlay.classList.add('active');
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateTurnStatus();
}

function resetGame() {
    currentPlayer = 'X';
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];
    overlay.classList.remove('active');
    updateTurnStatus();
    
    cells.forEach(cell => {
        cell.textContent = "";
        cell.className = "cell";
    });
}

board.addEventListener('click', handleCellClick);
resetBtn.addEventListener('click', resetGame);
overlayResetBtn.addEventListener('click', resetGame);