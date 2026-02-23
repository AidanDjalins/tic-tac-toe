// Gameboard Object
const Gameboard = (() => {
    let rows = 3;
    let columns = 3;
    let board = [];
    const winningCombinations = [
        [[0,0], [0,1], [0,2]],
        [[1,0], [1,1], [1,2]],
        [[2,0], [2,1], [2,2]],
        [[0,0], [1,0], [2,0]],
        [[0,1], [1,1], [2,1]],
        [[0,2], [1,2], [2,2]],
        [[0,0], [1,1], [2,2]],
        [[0,2], [1,1], [2,0]]
    ];
    const initBoard = () => {
        for (let i = 0; i < rows; i++) {
            board[i] = [];
            for (let j = 0; j < columns; j++) {
                board[i][j] = null;
            }
        }
    };
    const placeMarker = (row, col, marker) => {
        const placementCheck = isValidMove(row, col);
        if(!placementCheck) {
            return false;
        } 
        board[row][col] = marker;
        return true;
    };
    const isValidMove = (row, col) => {
        if (row < 0 || row >= rows) {
            return false;
        } else if (col < 0 || col >= columns) {
            return false;
        } else if (board[row][col] !== null) {
            return false;
        } return true;
    };
    const checkWinner = () => {
        for (const combination of winningCombinations) {
            const first = combination[0];
            const second = combination[1];
            const third = combination[2];

            const firstVal = board[first[0]][first[1]];
            const secondVal = board[second[0]][second[1]];
            const thirdVal = board[third[0]][third[1]];

            if (!firstVal) {
                continue;
            };

            if ((firstVal === secondVal) && (firstVal === thirdVal)) {
                return firstVal;
            };
        };

        return null;
    };
    const isFull = () => {
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < columns; j++) {
                if (board[i][j] === null) {
                    return false;
                };
            };
        };
        
        return true;
    };

    const getBoard = () => board;

    return { initBoard, placeMarker, checkWinner, isFull, getBoard };
})();

// Player Object Factory
function Player(name, marker) {
    return {name, marker};
}

// Game Controller

const GameController = (() => {
    let players;
    let currentPlayer;
    let gameOver;
    let winner;

    const startGame = (playerOneName, playerTwoName) => {
        const player1 = Player(playerOneName, "X");
        const player2 = Player(playerTwoName, "O");
        players = [player1, player2];
        currentPlayer = players[0];
        gameOver = false;
        winner = null;

        Gameboard.initBoard();

        return players;
    };

    const playTurn = (row, col) => {
        if (gameOver) {
            return {status: "finished"};
        };

        const placed = Gameboard.placeMarker(row, col, currentPlayer.marker);

        if (!placed) {
            return {status: "invalid"}; 
        };

        if (Gameboard.checkWinner()) {
            winner = currentPlayer;
            gameOver = true;

            return {status: "win", winner};
        } 
        
        if (Gameboard.isFull()) {
            gameOver = true;

            return {status: "tie"};
        } 
        
        // switching players
        currentPlayer = currentPlayer === players[0]
        ? players[1]
        : players[0];

        return {status: "continue"};
    };

    const getCurrentPlayer = () => {
        return currentPlayer;
    };

    const getWinner = () => {
        return winner;
    };

    const isGameOver = () => {
        return gameOver;
    };

    return {startGame, playTurn, getCurrentPlayer, getWinner, isGameOver};
})();

// DOM Elements & Implementation

const cells = document.querySelectorAll(".cell");
const gameText = document.getElementById("gameText");
const restartBtn = document.getElementById("restartBtn");

// Start game on load

GameController.startGame("Player 1", "Player 2");

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

function handleCellClick(e) {
    // read col and row from dataset
    const row = e.target.dataset.row;
    const col = e.target.dataset.col;

    // call the play turn function
    const result = GameController.playTurn(Number(row), Number(col));

    // re-render board with update message
    updateBoard();
    updateMessage(result);
}

function updateBoard() {
    const board = Gameboard.getBoard();

    cells.forEach(cell => {
        const row = cell.dataset.row;
        const col = cell.dataset.col;
        cell.textContent = board[row][col] || "";
    });
}

function updateMessage(result) {
    if (!result) return;

    switch (result.status) {
        case "invalid":
            break;

        case "win":
            gameText.textContent = result.winner.name + " wins!";
            break;

        case "tie":
            gameText.textContent = "It's a tie!";
            break;

        case "continue":
            const current = GameController.getCurrentPlayer();
            gameText.textContent = current.name + "'s turn";
            break;
    
        default:
            break;
    }
}

restartBtn.addEventListener("click", () => {
    GameController.startGame("Player 1", "Player 2");
    updateBoard();
    gameText.textContent = "Player 1's turn";
})